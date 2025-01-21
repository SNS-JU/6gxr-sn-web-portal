/**
 * SNA Service for South Node Adapter 6G-XR
 *
 * This service provides methods for interacting with the South Node Adapter's
 * functionalities, including retrieving applications, slices, experiments,
 * and GPSI. It uses the South Node Adapter API as the base URL.
 * 
 * South Node Adapter: http://10.15.125.12:8080
 * 
 * Endpoints:
 * - /applications: Retrieve application details
 * - /gpsis: Retrieve GPSI list of supported UEs
 * - /slices: Retrieve TC slice ids list
 * - /experiment: Query and manage network service templates
 * - /experiment/{trialId}: Query and terminate an experiment
 *
 * This service makes HTTP requests using the Fetch API.
 */

// const BASE_URL = "http://10.15.125.12:8080";  // Actual SNA server URL
const BASE_URL = "http://localhost:3001/south-node-adapter/v3"  // Mockoon endpoint with 3.1.0 swagger data

/**
 * Retrieve all applications
 * @param {string} sessionId - The session ID for authentication
 * @returns {Promise<Array>} List of applications
 */
export async function getApplications(sessionId) {
  const url = `${BASE_URL}/applications`;
  const params = new URLSearchParams({ sessionId });

  try {
    const response = await fetch(`${url}?${params}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch applications: ${response.statusText}`);
    }

    const applications = await response.json();
    return applications;
  } catch (error) {
    console.error("Error fetching applications:", error);
    throw error;
  }
}

/**
 * Retrieve GPSI list of supported UEs
 * @param {string} sessionId - The session ID for authentication
 * @returns {Promise<Array>} List of GPSI values
 */
export async function getGpsis(sessionId) {
  const url = `${BASE_URL}/gpsis`;
  const params = new URLSearchParams({ sessionId });

  try {
    const response = await fetch(`${url}?${params}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch GPSI list: ${response.statusText}`);
    }

    const gpsis = await response.json();
    return gpsis;
  } catch (error) {
    console.error("Error fetching GPSI list:", error);
    throw error;
  }
}

/**
 * Retrieve TC slice ids list
 * @param {string} sessionId - The session ID for authentication
 * @returns {Promise<Array>} List of TC slice ids
 */
export async function getSlices(sessionId) {
  const url = `${BASE_URL}/slices`;
  const params = new URLSearchParams({ sessionId });

  try {
    const response = await fetch(`${url}?${params}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch slices: ${response.statusText}`);
    }

    const slices = await response.json();
    return slices;
  } catch (error) {
    console.error("Error fetching slices:", error);
    throw error;
  }
}

/**
 * Retrieve all experiments
 * @param {string} sessionId - The session ID for authentication
 * @returns {Promise<Array>} List of experiments
 */
export async function getExperiments(sessionId) {
  const url = `${BASE_URL}/experiment`;
  const params = new URLSearchParams({ sessionId });

  try {
    const response = await fetch(`${url}?${params}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch experiments: ${response.statusText}`);
    }

    const experiments = await response.json();
    return experiments;
  } catch (error) {
    console.error("Error fetching experiments:", error);
    throw error;
  }
}

/**
 * Create and start an experiment
 * @param {string} sessionId - The session ID for authentication
 * @param {Object} experimentData - The experiment details
 * @returns {Promise<Object>} The response from the experiment creation
 */
export async function createExperiment(sessionId, experimentData) {
  const url = `${BASE_URL}/experiment`;
  const params = new URLSearchParams({ sessionId });

  try {
    const response = await fetch(`${url}?${params}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(experimentData),
    });

    if (!response.ok) {
      throw new Error(`Failed to create experiment: ${response.statusText}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error creating experiment:", error);
    throw error;
  }
}

/**
 * Query experiment status by trial ID
 * @param {string} sessionId - The session ID for authentication
 * @param {string} trialId - The trial ID for the experiment
 * @returns {Promise<Object>} The experiment status
 */
export async function getExperimentStatus(sessionId, trialId) {
  const url = `${BASE_URL}/experiment/${trialId}`;
  const params = new URLSearchParams({ sessionId });

  try {
    const response = await fetch(`${url}?${params}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch experiment status: ${response.statusText}`);
    }

    const experimentStatus = await response.json();
    return experimentStatus;
  } catch (error) {
    console.error("Error fetching experiment status:", error);
    throw error;
  }
}

/**
 * Terminate an experiment by trial ID
 * @param {string} sessionId - The session ID for authentication
 * @param {string} trialId - The trial ID for the experiment to terminate
 * @returns {Promise<string>} Confirmation of experiment termination
 */
export async function terminateExperiment(sessionId, trialId) {
  const url = `${BASE_URL}/experiment/${trialId}`;
  const params = new URLSearchParams({ sessionId });

  try {
    const response = await fetch(`${url}?${params}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`Failed to terminate experiment: ${response.statusText}`);
    }

    const confirmation = await response.text();
    return confirmation;
  } catch (error) {
    console.error("Error terminating experiment:", error);
    throw error;
  }
}

export default {
  getApplications,
  getGpsis,
  getSlices,
  getExperiments,
  createExperiment,
  getExperimentStatus,
  terminateExperiment,
};
