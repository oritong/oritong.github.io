(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const preview = document.body.classList.contains('entry-preview');
  if (!preview) {
    // The standalone preview embeds the site as its screen.
    if (window !== window.top && new URLSearchParams(location.search).get('entry') === 'off') return;
    // Only play the entry animation when landing on the home page, not on subpages.
    const isHomeRoute = (() => {
      try {
        const [path] = location.hash.replace(/^#[/]?/, '').split('?');
        const parts = path.split('/').filter(Boolean).map(decodeURIComponent);
        return parts.length === 0 || (parts.length === 1 && parts[0] === 'home');
      } catch {
        return false;
      }
    })();
    if (!isHomeRoute) return;
    try {
      const key = 'oritong-entry';
      if (sessionStorage.getItem(key)) return;
      // A skip or a reload mid-transition also counts as this tab's first visit.
      sessionStorage.setItem(key, 'played');
    } catch {
      // Don't keep showing an introduction if the browser can't remember it.
      return;
    }
    if (reduced.matches || matchMedia('print').matches) return;
  }

  const screen = document.getElementById('site-shell');
  const again = document.getElementById('again');
  const listeners = new AbortController();
  const { signal } = listeners;
  const scan = document.createElement('div');
  scan.className = 'entry-scan';
  scan.setAttribute('aria-hidden', 'true');
  screen.append(scan);
  const lobby = document.createElement('section');
  lobby.id = 'lobby';
  lobby.tabIndex = -1;
  lobby.setAttribute('aria-label', '个人空间入口');
  lobby.innerHTML = `
    <canvas id="ribbon" aria-hidden="true"></canvas>
    <div class="axis" aria-hidden="true"></div>
    <header class="mast">
      <div class="brand">
        <div class="brand-title">ORITONG</div>
        <span>PERSONAL ARCHIVE</span>
        <b>ENTRY <strong>OS</strong></b>
      </div>
      <div class="clock">
        <div class="ticks" aria-hidden="true"></div>
        <time></time><sup></sup>
        <div class="date"></div>
      </div>
    </header>
    <div class="annotations" aria-hidden="true">
      <div class="callout high"><span>01</span> VOXEL CORE</div>
      <div class="callout low"><span>02</span> RHYTHM</div>
      <div class="margin"><b>PORTAL</b><span>ORT — 01</span></div>
    </div>
    <section class="terminal" aria-label="动画控制">
      <div class="plate" aria-hidden="true">
        <div class="indicator"><i></i> STANDBY</div>
        <div class="seal">
          <svg class="symbol" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 100 93.3 75V33.8L71.7 46.3v16.2L50 75 28.3 62.5v-25L50 25V0L6.7 25v50Z"/>
            <path fill="var(--orange)" d="m55.5 3.2 38 21.8-21.8 12.5-16.2-9.3Z"/>
          </svg>
          <strong>ORITONG</strong>
          <span>PERSONAL SPACE</span>
        </div>
      </div>
      <button id="pause" type="button" aria-pressed="false">
        <svg width="32" height="20" viewBox="0 0 36 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M18 10C13 4 11 2 8 2a8 8 0 0 0 0 16C15 18 21 2 28 2a8 8 0 0 1 0 16c-3 0-5-2-10-8Z"/>
        </svg>
        <span>暂停动效</span><i class="bars" aria-hidden="true"></i>
      </button>
    </section>
    <article class="file" aria-label="个人档案">
      <div class="file-head"><span>个人档案 &nbsp; / &nbsp; PROFILE</span><i class="barcode" aria-hidden="true"></i></div>
      <div class="file-body">
        <div class="photo">
          <img width="1200" height="1200" alt="Oritong 玻璃方块">
          <span>FIG. 01</span>
        </div>
        <div class="bio">
          <small>CREATOR &nbsp; / &nbsp; 01</small>
          <h2>ORITONG</h2>
          <strong id="name">哦里冻</strong>
          <p id="role"></p>
        </div>
      </div>
      <div class="file-foot"><i></i><i></i><i></i><span>PERSONAL SPACE</span></div>
      <button id="enter" type="button">
        <span>进入个人空间</span>
        <kbd>ENTER</kbd>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>
      </button>
    </article>
    <div id="dial" aria-hidden="true">
      <i></i><i></i><i></i><span>OPENING</span>
      <div class="progress"></div>
    </div>
    <footer>
      <span>01 &nbsp; / &nbsp; ORITONG</span>
      <div id="notice" role="status">欢迎来到我的个人空间</div>
      <button id="skip-entry" type="button">跳过动画 <kbd>ESC</kbd></button>
    </footer>`;
  const $ = selector => lobby.querySelector(selector);
  $('.photo img').src = new URL('assets/voxel.webp', document.currentScript.src).href;
  document.body.prepend(lobby);
  const terminal = $('.terminal');
  const plate = $('.plate');
  const pause = $('#pause');
  const enter = $('#enter');
  const file = $('.file');
  const dial = $('#dial');
  const rings = dial.querySelectorAll('i');
  const dialLabel = dial.querySelector('span');
  const notice = $('#notice');
  const portrait = matchMedia('(orientation:portrait)');
  const canvas = $('#ribbon');
  const ctx = canvas.getContext('2d');
  const { sin, cos, PI } = Math;
  const clamp = n => Math.max(0, Math.min(1, n));
  function ease(t, from, to) {
    const v = clamp((t - from) / (to - from));
    return v * v * (3 - 2 * v);
  }

  // Sweep a stack of solid plates around a 3D figure eight. Each plate has
  // its own moving tangent, two twisting transverse axes and six faces.
  const scale = (v, k) => v.map(n => n * k);
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  const unit = v => scale(v, 1 / Math.hypot(...v));
  let width, height, anchor, count;
  const colors = Array.from({ length:256 }, (_, i) => 'rgb(' + i + ',' + (i-4) + ',' + (i-12) + ')');
  function resize() {
    width = innerWidth;
    height = innerHeight;
    anchor = terminal.getBoundingClientRect();
    const pixelRatio = Math.min(devicePixelRatio, 1.65);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    ctx?.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    count = portrait.matches ? 236 : 370;
  }

  function ribbon(time, burst) {
    if (!ctx) return;
    const small = portrait.matches;
    const span = (small ? Math.min(width*.405, height*.191) : Math.min(width*.306, height*.543)) * (1 + burst*.84);
    const cx = small ? width/2 : width * (.448 - burst*.15);
    const cy = small ? anchor.top + anchor.height/2 : height * .505;
    const phase = time * .67;
    const pieces = [];
    const step = 2*PI/count;
    ctx.clearRect(0,0,width,height);
    for (let i = 0; i < count; ++i) {
      const u = i * step + time * .056;
      const wave = .51 + .026*sin(time*.56);
      const offset = burst * (.55 + .45*cos(i*.37));
      const center = [
        sin(u) * (1 + offset*.13),
        -wave*sin(2*u) + .03*sin(u+phase*.5) + offset*.13*sin(i*1.73),
        .34*cos(u) + offset*.28*sin(i*.37)
      ];
      const direction = [cos(u), -2*wave*cos(2*u)+.03*cos(u+phase*.5), -.34*sin(u)];
      const tangent = unit(direction);
      const n = unit([-tangent[1],tangent[0],0]);
      const b = cross(tangent,n);
      const angle = 1.5*u - phase + .48*sin(2*u+phase) + offset*2.4;
      const across = n.map((value, j) => value*cos(angle) + b[j]*sin(angle));
      const depth = cross(tangent,across);
      const section = .174 + .016*cos(u*4-phase);
      // Orient all three visible faces towards the camera for painter's order.
      const axes = [tangent,across,depth].map(v => v[2] < 0 ? scale(v,-1) : v);
      const radii = [step*Math.hypot(...direction)*.36, section, section*.53];
      pieces.push({ center, axes, radii, i });
    }
    pieces.sort((a,b) => a.center[2]-b.center[2]);
    for (const { center, axes, radii, i } of pieces) {
      const [a,b,c] = axes.map((v,k) => scale(v,radii[k]));
      const xy = [];
      for (let v = 0; v < 8; v++) {
        const j = v&1 ? 1:-1, k = v&2 ? 1:-1, l = v&4 ? 1:-1;
        const z = center[2]+a[2]*j+b[2]*k+c[2]*l;
        const perspective = span * 4.6 / (4.6 - z);
        xy.push([cx + (center[0]+a[0]*j+b[0]*k+c[0]*l)*perspective,
                 cy + (center[1]+a[1]*j+b[1]*k+c[1]*l)*perspective]);
      }
      const faces = [[1,3,7,5],[2,6,7,3],[4,5,7,6]];
      for (let f=0; f<3; f++) {
        const normal = axes[f];
        const light = -.36*normal[0] - .77*normal[1] + .53*normal[2];
        const ao = 13*center[2] + 5*sin(i*.19+phase);
        const shade = (f === 0 ? 162 + 43*light + burst*32 : 218 + 45*light) + ao;
        ctx.fillStyle = colors[Math.min(255,Math.max(90,Math.round(shade)))];
        ctx.beginPath();
        for (const v of faces[f]) ctx.lineTo(xy[v][0],xy[v][1]);
        ctx.closePath();
        ctx.fill();
        if (f && normal[2]>.18) {
          ctx.strokeStyle = 'rgba(255,252,235,.33)';
          ctx.lineWidth = .55;
          ctx.stroke();
        }
      }
    }
  }

  // Transform the live document without navigating or replacing its contents.
  function positionSite(fold, opacity, sweep) {
    const dx = anchor.left + anchor.width/2 - width/2;
    const dy = anchor.top + anchor.height/2 - height/2;
    const size = 1 - fold*(1 - anchor.width/width);
    const angle = sin(fold*PI);
    screen.style.transform = 'perspective(' + Math.max(width*1.2,800) + 'px) translate(' +
      dx*fold + 'px,' + dy*fold + 'px) rotateY(' + (-angle*18) + 'deg) rotateZ(' +
      (-angle*2.3) + 'deg) scale(' + size + ')';
    screen.style.opacity = opacity;
    const crop = Math.max(0,(height - width * anchor.height/anchor.width)/2);
    screen.style.clipPath = 'inset(' + crop * ease(fold,.62,1) + 'px 0)';
    screen.style.setProperty('--scan', (sweep*110-55) + '%');
    scan.style.opacity = clamp(20*fold + 4*sweep);
  }

  const accents = [$('.mast'),$('.annotations'),$('.axis'),$('footer'),pause];
  function panels(visible, slide) {
    for (const target of accents) target.style.opacity = visible;
    file.style.opacity = visible;
    file.style.translate = (slide * 75) + '% 0';
  }

  const profile = window.SITE_CONTENT?.profile;
  if (profile) {
    $('#name').textContent = profile.name;
    $('.bio h2').textContent = profile.handle;
    $('#role').innerText = profile.role.split(' · ').join('\n');
  }
  function updateClock() {
    const date = new Date();
    const [hours, minutes, seconds] = date.toTimeString().split(' ')[0].split(':');
    $('.clock time').textContent = hours + ':' + minutes;
    $('.clock sup').textContent = seconds;
    $('.date').textContent = date.toLocaleDateString('en-GB',{weekday:'short',day:'2-digit',month:'short',year:'numeric'}).toUpperCase();
  }

  let phase = 'start';
  let frame = 0;
  let elapsed = 0;
  let last = 0;
  let lastDraw = 0;
  let spin = 0;
  let paused = false;
  let clock;
  const setPhase = value => {
    document.body.dataset.phase = phase = value;
    elapsed = 0;
  };
  function refresh() {
    if (!frame && !document.hidden && phase !== 'site' && phase !== 'start') frame = requestAnimationFrame(tick);
  }
  function tick(stamp) {
    frame = 0;
    if (document.hidden || phase === 'site') return;
    // Keep the idle loop below 60 fps even on high refresh rate panels.
    if (phase === 'wait' && stamp - lastDraw < 16 && !paused && !reduced.matches) {
      refresh();
      return;
    }
    lastDraw = stamp;
    // Use visible wall time so slower frames don't extend the automatic entry.
    const delta = last ? Math.max(0,stamp-last) : 0;
    last = stamp;
    if (!paused && !reduced.matches) {
      elapsed += delta;
      spin += delta / 1000;
    }
    const t = elapsed;
    if (phase === 'fold') {
      const fold = ease(t,190,1180);
      const visible = ease(t,650,1250);
      panels(visible,1-visible);
      plate.style.opacity = ease(t,1030,1350);
      positionSite(fold,1-ease(t,1060,1350),ease(t,0,550));
      ribbon(spin,0);
      if (t >= 1350) standby();
    } else if (phase === 'wait') {
      ribbon(spin,0);
      if (!preview && !paused && t >= 1500) open();
    } else if (phase === 'check') {
      const p = ease(t,0,860);
      const slide = ease(t,850,1310);
      const burst = ease(t,880,1870);
      const zoom = ease(t,1300,2110);
      dial.style.opacity = ease(t,0,140) - ease(t,820,1040);
      dial.style.setProperty('--p',p);
      if (t >= 700 && t - delta < 700) dialLabel.textContent = 'READY';
      rings.forEach((ring,i) => ring.style.transform = 'rotate(' + ((i===1?-1:1)*p*(540+i*200)) + 'deg)');
      file.style.setProperty('--scan-y', 100*p + '%');
      if (t >= 720 && t - delta < 720) notice.textContent = '欢迎来到' + (profile?.name || 'Oritong') + '的个人空间';
      panels(1-slide,slide);
      plate.style.opacity = 1-(portrait.matches ? ease(t,0,160) : ease(t,880,1150));
      ribbon(spin+2*burst,burst);
      if (t > 920) {
        screen.style.visibility = 'visible';
        positionSite(1-zoom,ease(t,920,1160),1);
        scan.style.opacity = 1-ease(t,1830,2110);
      }
      if (t >= 2110) showSite();
    }
    if (phase === 'wait' && (paused || reduced.matches)) { last = 0; return; }
    refresh();
  }

  function standby() {
    setPhase('wait');
    panels(1,0);
    plate.style.opacity = 1;
    pause.hidden = reduced.matches;
    pause.disabled = enter.disabled = false;
    refresh();
  }
  function start() {
    cancelAnimationFrame(frame);
    frame = last = lastDraw = 0;
    clearInterval(clock);
    clock = setInterval(updateClock,1000);
    updateClock();
    lobby.inert = false;
    screen.inert = true;
    if (again) again.hidden = true;
    screen.style.visibility = '';
    dial.style.opacity = 0;
    notice.textContent = preview ? '欢迎来到我的个人空间' : '即将自动进入个人空间';
    enter.querySelector('span').textContent = '进入个人空间';
    enter.disabled = pause.disabled = true;
    pause.hidden = reduced.matches;
    setPhase('fold');
    resize();
    lobby.focus({ preventScroll:true });
    if (reduced.matches || paused) return standby();
    positionSite(0,1,0);
    panels(0,1);
    plate.style.opacity = 0;
    refresh();
  }
  function open() {
    if (phase !== 'wait') return;
    if (reduced.matches || paused) return showSite();
    enter.disabled = pause.disabled = true;
    enter.querySelector('span').textContent = '正在进入';
    notice.textContent = '正在打开个人空间…';
    dialLabel.textContent = 'OPENING';
    setPhase('check');
    refresh();
  }
  function showSite() {
    if (phase === 'site') return;
    cancelAnimationFrame(frame);
    clearInterval(clock);
    frame = 0;
    setPhase('site');
    lobby.inert = true;
    screen.removeAttribute('style');
    screen.inert = false;
    if (preview) {
      again.hidden = false;
      document.getElementById('site').focus({preventScroll:true});
      return;
    }
    listeners.abort();
    delete document.body.dataset.phase;
    lobby.remove();
    scan.remove();
    window.dispatchEvent(new Event('entryend'));
  }
  $('#skip-entry').addEventListener('click',showSite,{ signal });
  enter.addEventListener('click',open,{ signal });
  pause.addEventListener('click',() => {
    paused = !paused;
    pause.setAttribute('aria-pressed',String(paused));
    pause.querySelector('span').textContent = paused ? '继续动效' : '暂停动效';
    if (!preview) notice.textContent = paused ? '已暂停自动进入' : '即将自动进入个人空间';
    last = 0;
    refresh();
  },{ signal });
  document.addEventListener('keydown',event => {
    if (phase === 'site' || event.isComposing || event.repeat) return;
    if (event.key === 'Escape') showSite();
    if (event.key === 'Enter' && !event.target.closest('a,button')) open();
  },{ signal });
  document.addEventListener('visibilitychange',() => {
    if (phase === 'site') return;
    last = 0;
    if (!document.hidden) { updateClock(); refresh(); }
  },{ signal });
  window.addEventListener('resize',() => {
    if (phase !== 'site') { resize(); refresh(); }
  },{ signal });
  reduced.addEventListener('change',() => {
    if (!preview || phase === 'check') showSite();
    else if (phase !== 'site') standby();
  },{ signal });
  if (preview) {
    again.addEventListener('click',start);
    window.addEventListener('load',start,{once:true});
  } else {
    // Leave the document usable when navigating away, restoring the tab or printing.
    window.addEventListener('hashchange',showSite,{ signal });
    window.addEventListener('pagehide',showSite,{ signal });
    window.addEventListener('beforeprint',showSite,{ signal });
    // Reserve the screen now, but don't fold it until app.js has rendered the route.
    screen.inert = true;
    lobby.inert = true;
    setPhase('start');
    document.addEventListener('DOMContentLoaded', start, { once:true, signal });
  }
})();
