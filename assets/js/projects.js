async function loadProjects() {
    const projectsGrid = document.getElementById("projects-grid");

    try {
        const projects = await loadJSON("data/projects.json");

        projectsGrid.innerHTML = projects.map(project => `
            <div class="project-card">
                <div class="project-image">
                    <img src="${project.image}" alt="${project.title}">
                </div>

                <div class="project-details">
                    <span class="project-category">
                        ${project.category}
                    </span>

                    <h3>${project.title}</h3>

                    <p>${project.description}</p>

                    <div class="project-tech">
                        ${project.technologies.map(technology =>
                            `<span>${technology}</span>`
                        ).join("")}
                    </div>

                    <a href="${project.link}" class="project-link">
                        View Project
                    </a>
                </div>
            </div>
        `).join("");

    } catch (error) {
        console.error("Error loading projects:", error);
        projectsGrid.innerHTML = "<p>Projects could not be loaded.</p>";
    }
}