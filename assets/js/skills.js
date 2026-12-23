async function loadSkills() {
    const skillsGrid = document.getElementById("skills-grid");

    try {
        const skills = await loadJSON("data/skills.json");

        skillsGrid.innerHTML = skills.map(skill => `
            <div class="skill-card">
                <span class="skill-number">${skill.number}</span>

                <h3>${skill.title}</h3>

                <div class="skill-tags">
                    ${skill.skills.map(item =>
                        `<span>${item}</span>`
                    ).join("")}
                </div>
            </div>
        `).join("");

    } catch (error) {
        console.error("Error loading skills:", error);
        skillsGrid.innerHTML = "<p>Skills could not be loaded.</p>";
    }
}