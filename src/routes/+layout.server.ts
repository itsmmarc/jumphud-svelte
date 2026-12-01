import { backgrounds } from "$lib/mockups/backgrounds";

// Picked on the server, so it doesn't change while the page loads. Switching
// between the mockups keeps it.
export const load = () => ({
    background: Math.floor(Math.random() * backgrounds.length),
});
