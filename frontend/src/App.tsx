// This is our main App component.
import { useState, useEffect } from 'react'; // Import React hooks for state and side effects.
import { healthCheckSchema, HealthCheckResponse } from '../../backend/src/schemas/health.schema'; // Import the shared Zod schema and TypeScript type from the backend project. This is a key benefit of a monorepo!

// Define the main component function.
function App() {
  // Use the `useState` hook to manage the state of our health check data.
  // It is initialized to `null` and will be populated with data from the API.
  // The type is `HealthCheckResponse | null`, meaning it can hold the response data or be null.
  const [healthStatus, setHealthStatus] = useState<HealthCheckResponse | null>(null);

  // Use the `useState` hook to manage loading state.
  // This is a boolean that tells our UI when we are waiting for a network request to complete.
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Use the `useState` hook to manage error state.
  // This will hold any error message if the API call fails.
  const [error, setError] = useState<string | null>(null);

  // Use the `useEffect` hook to perform a side effect: fetching data from our API.
  // The empty dependency array `[]` means this effect will only run once, when the component first mounts.
  useEffect(() => {
    // Define an async function to fetch the health status.
    const fetchHealthStatus = async () => {
      try {
        // Set loading to true before starting the fetch.
        setIsLoading(true);
        // Reset any previous errors.
        setError(null);

        // Make a GET request to our backend's health check endpoint.
        // Thanks to the Vite proxy, we can use a relative path '/api/health'.
        const response = await fetch('/api/health');

        // Check if the network response was successful.
        if (!response.ok) {
          // If not, throw an error to be caught by the catch block.
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Parse the JSON body of the response.
        const data = await response.json();

        // Validate the received data against our shared Zod schema.
        // This is a crucial step for frontend robustness, ensuring the API is returning the data shape we expect.
        const validatedData = healthCheckSchema.parse(data);

        // If validation succeeds, update our component's state with the data.
        setHealthStatus(validatedData);
      } catch (err) {
        // If any error occurs during the fetch or validation...
        // We update the error state with a user-friendly message.
        if (err instanceof Error) {
          setError(`Failed to fetch health status: ${err.message}`);
        } else {
          setError('An unknown error occurred.');
        }
        // Also set the health status to null in case of an error.
        setHealthStatus(null);
      } finally {
        // The `finally` block always executes, whether the try block succeeded or failed.
        // We set loading to false here to indicate that the request is complete.
        setIsLoading(false);
      }
    };

    // Call the function to fetch the data.
    fetchHealthStatus();
  }, []); // Empty dependency array ensures this runs only once on mount.

  // --- Render Logic ---
  // The JSX that defines the component's UI.
  return (
    <div style={{ fontFamily: '-san-serif', textAlign: 'center', marginTop: '50px' }}>
      <h1>Sharid Electronic Components</h1>
      <h2>API Health Check Status</h2>

      {/* Conditional rendering based on the loading state */}
      {isLoading && <p>Loading status...</p>}

      {/* Conditional rendering based on the error state */}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* Conditional rendering based on the healthStatus data */}
      {healthStatus && (
        <div style={{ border: '1px solid #ccc', padding: '10px', display: 'inline-block' }}>
          <p>
            <strong>Status:</strong> <span style={{ color: 'green' }}>{healthStatus.status}</span>
          </p>
          <p>
            <strong>Message:</strong> {healthStatus.message}
          </p>
          <p>
            <strong>Timestamp:</strong> {new Date(healthStatus.timestamp).toLocaleString()}
          </p>
        </div>
      )}
    </div>
  );
}

// Export the component so it can be used in other files.
export default App;
