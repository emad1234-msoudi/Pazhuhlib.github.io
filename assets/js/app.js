(() => {
  "use strict";

  const registryUrl = new URL("data/projects.json", document.baseURI);
  const elements = {
    grid: document.querySelector("#project-grid"),
    search: document.querySelector("#search"),
    category: document.querySelector("#category"),
    dialog: document.querySelector("#viewer"),
    frame: document.querySelector("#project-frame"),
    title: document.querySelector("#viewer-title"),
    description: document.querySelector("#viewer-description"),
    open: document.querySelector("#open-project"),
    fullscreen: document.querySelector("#fullscreen"),
    close: document.querySelector("#close-viewer")
  };

  let projects = [];

  function showMessage(message) {
    elements.grid.replaceChildren();
    const paragraph = document.createElement("p");
    paragraph.className = "status";
    paragraph.textContent = message;
    elements.grid.append(paragraph);
  }

  function projectUrl(project) {
    // Resolve from the site base so the same code works on a GitHub Pages project site.
    return new URL(project.entry, document.baseURI).href;
  }

  function renderProjects() {
    const query = elements.search.value.trim().toLocaleLowerCase("fa");
    const category = elements.category.value;
    const filtered = projects.filter(project => {
      const searchable = [project.title, project.description, ...(project.tags || [])]
        .join(" ").toLocaleLowerCase("fa");
      return searchable.includes(query) && (category === "all" || project.category === category);
    });

    elements.grid.replaceChildren();
    if (!filtered.length) {
      showMessage("پژوهشی با این مشخصات پیدا نشد.");
      return;
    }

    for (const project of filtered) {
      const article = document.createElement("article");
      article.className = "project-card";

      const thumb = document.createElement("div");
      thumb.className = "card-thumb";
      thumb.setAttribute("aria-hidden", "true");
      thumb.textContent = project.icon || "⌘";

      const body = document.createElement("div");
      body.className = "card-body";

      const categoryLabel = document.createElement("span");
      categoryLabel.className = "card-category";
      categoryLabel.textContent = project.categoryLabel || project.category;

      const title = document.createElement("h2");
      title.textContent = project.title;

      const description = document.createElement("p");
      description.textContent = project.description;

      const tags = document.createElement("div");
      tags.className = "tags";
      for (const value of (project.tags || [])) {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = value;
        tags.append(tag);
      }

      const button = document.createElement("button");
      button.className = "open-card";
      button.type = "button";
      button.textContent = "مشاهده پژوهش";
      button.addEventListener("click", () => openProject(project));

      body.append(categoryLabel, title, description, tags, button);
      article.append(thumb, body);
      elements.grid.append(article);
    }
  }

  function openProject(project) {
    const url = projectUrl(project);
    elements.title.textContent = project.title;
    elements.description.textContent = project.description;
    elements.open.href = url;
    elements.frame.src = url;
    elements.dialog.showModal();
  }

  function closeProject() {
    elements.dialog.close();
    elements.frame.removeAttribute("src");
  }

  async function start() {
    try {
      const response = await fetch(registryUrl, { cache: "no-cache" });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const data = await response.json();
      if (!Array.isArray(data.projects)) throw new Error("Invalid project registry");

      projects = data.projects;
      const categories = [...new Map(projects.map(project => [
        project.category,
        project.categoryLabel || project.category
      ])).entries()];

      for (const [value, label] of categories) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        elements.category.append(option);
      }
      renderProjects();
    } catch (error) {
      console.error("PazhuhLib registry error:", error);
      showMessage("بارگذاری کتابخانه ناموفق بود. اتصال و فایل data/projects.json را بررسی کن.");
    }
  }

  elements.search.addEventListener("input", renderProjects);
  elements.category.addEventListener("change", renderProjects);
  elements.close.addEventListener("click", closeProject);
  elements.dialog.addEventListener("click", event => {
    if (event.target === elements.dialog) closeProject();
  });
  elements.fullscreen.addEventListener("click", async () => {
    try {
      if (!document.fullscreenElement) await elements.frame.requestFullscreen();
      else await document.exitFullscreen();
    } catch (error) {
      console.error("Fullscreen request failed:", error);
    }
  });
  elements.dialog.addEventListener("close", () => elements.frame.removeAttribute("src"));

  start();
})();
