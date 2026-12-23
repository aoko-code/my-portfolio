async function loadExperience() {
    const timeline = document.getElementById("experience-timeline");

    try {
        const experiences = await loadJSON("data/experience.json");

        timeline.innerHTML = experiences.map(experience => `
            <div class="experience-item">
                <div class="experience-marker"></div>

                <div class="experience-card">
                    <span class="experience-label">
                        ${experience.type}
                    </span>

                    <h3>${experience.role}</h3>

                    <h4>${experience.organisation}</h4>

                    <p>${experience.description}</p>

                    <ul>
                        ${experience.responsibilities.map(item =>
                            `<li>${item}</li>`
                        ).join("")}
                    </ul>
                </div>
            </div>
        `).join("");

    } catch (error) {
        console.error("Error loading experience:", error);
        timeline.innerHTML = "<p>Experience could not be loaded.</p>";
    }
}