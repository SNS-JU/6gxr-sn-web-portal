/**
 * UWP Service for Unified Web Portal 6G-XR
 *
 * This service provides methods for interacting with the Unified Web Portal's
 * functionalities, including retrieving Trial IDs. It uses the Unified Web Portal API
 * as the base URL.
 * 
 * Unified Web Portal: http://localhost:3002/unified-web-portal
 * 
 * Endpoints:
 * - /trial: Retrieve list of Trial IDs
 *
 * This service makes HTTP requests using the Fetch API.
 */

// const UWP_BASE_URL = " http://193.166.32.46/"; // Actual UWP server URL
// const UWP_BASE_URL = "http://localhost:3002/unified-web-portal"; // Mock or development endpoint
   const UWP_BASE_URL = import.meta.env.VITE_UWP_BASE_URL;

/**
 * Retrieve all Trial IDs
 * @param {string} sessionId - The session ID for authentication
 * @returns {Promise<Array>} List of Trial IDs
 */
export async function getTrialIds(sessionId) {
  const url = `${UWP_BASE_URL}/trials`;
  const params = new URLSearchParams({ sessionId });

  try {
    const response = await fetch(`${url}?${params}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch Trial IDs: ${response.statusText}`);
    }

    const trialIds = await response.json();
    return trialIds;
  } catch (error) {
    console.error("Error fetching Trial IDs:", error);
    throw error;
  }
}

export default {
  getTrialIds,
};
