async function loadProfile() {
    try {
        const profile = await loadJSON("data/profile.json");

        document.getElementById("profile-name").textContent =
            profile.name;

        document.getElementById("profile-headline").textContent =
            profile.headline;

        document.getElementById("profile-introduction").textContent =
            profile.introduction;
            const emailLink = document.getElementById("contact-email");
            const linkedinLink = document.getElementById("contact-linkedin");
            const githubLink = document.getElementById("contact-github");
            
            if (emailLink) {
                emailLink.href = `mailto:${profile.email}`;
            }
            
            if (linkedinLink) {
                linkedinLink.href = profile.linkedin;
            }
            
            if (githubLink) {
                githubLink.href = profile.github;
            }

    } catch (error) {
        console.error("Error loading profile:", error);
    }
}