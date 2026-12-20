(() => {
  'use strict';

  const findProject = (data, projectId) =>
    [...(data?.projects || []), ...(data?.participations || [])].find(project => project.id === projectId);

  window.registerWikiPage = (projectId, page) => {
    const data = window.SITE_CONTENT;
    const project = findProject(data, projectId);
    if (!project || !page || !page.id) return false;
    if (!Array.isArray(project.pages)) project.pages = [];
    const existingIndex = project.pages.findIndex(item => item.id === page.id);
    if (existingIndex >= 0) project.pages[existingIndex] = page;
    else project.pages.push(page);
    return true;
  };
})();
