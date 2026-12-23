
async function loadJSON(url) {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Failed to load ${url}: ${response.status}`);
        }

        return await response.json();

    } catch (error) {
        console.error("Data loading error:", error);
        throw error;
    }
}
