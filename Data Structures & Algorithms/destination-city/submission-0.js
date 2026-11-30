class Solution {
    /**
     * @param {string[]} words
     * @return {string}
     */
    destCity(paths) {
        const startingCities = new Set();

        // Store all cities that have outgoing paths
        for (const [from, to] of paths) {
            startingCities.add(from);
        }

        // Find the city that never appears as a starting city
        for (const [from, to] of paths) {
            if (!startingCities.has(to)) {
                return to;
            }
        }
        }
}
