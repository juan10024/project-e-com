// This is the test file for our main App component.
// We use Vitest as the test runner and React Testing Library (RTL) for rendering and interacting with components.
import { render, screen, waitFor } from '@testing-library/react'; // Import functions from RTL.
import { describe, it, expect, vi } from 'vitest'; // Import functions from Vitest.
import App from './App'; // Import the component we are testing.

// Mock the global `fetch` function.
// This is crucial because we don't want our tests to make actual network requests.
// Instead, we intercept the call and provide a controlled, mock response.
global.fetch = vi.fn();

// A helper function to create a mock fetch response.
const createFetchResponse = (data: unknown, ok = true): Response => {
  // It returns a promise that resolves to an object matching the Fetch API's Response interface.
    return new Response(JSON.stringify(data), {
        status: ok ? 200:500,
        headers: { 'Content-Type': 'application/json' }
    })
};

// Start the test suite for the App component.
describe('App', () => {
  // This test case verifies that the component renders correctly and fetches the health status.
  it('should render the component and fetch health status', async () => {
    // --- Arrange ---
    // Define the mock data that we expect our API to return.
    const mockHealthStatus = {
      status: 'success',
      message: 'API is healthy and running!',
      timestamp: new Date().toISOString(),
    };

    // Set up our mock `fetch` to return the mock data when called.
    // `vi.mocked(fetch)` is a Vitest utility for typed mocks.
    // `.mockResolvedValueOnce` makes it return our created response just for the next call.
    vi.mocked(fetch).mockResolvedValueOnce(createFetchResponse(mockHealthStatus));

    // --- Act ---
    // Render the App component into the virtual DOM.
    render(<App />);

    // --- Assert ---
    // Initially, the component should show a "Loading status..." message.
    // `screen.getByText` finds an element by its text content.
    expect(screen.getByText('Loading status...')).toBeInTheDocument();

    // Now, we need to wait for the asynchronous `fetch` call and subsequent state updates to complete.
    // `waitFor` from RTL is perfect for this. It waits until the expectations within its callback no longer throw an error.
    await waitFor(() => {
      // Once the data has loaded, we expect to see the message from our mock response displayed on the screen.
      // We use a regular expression `/API is healthy/i` for a case-insensitive match.
      expect(screen.getByText(/API is healthy/i)).toBeInTheDocument();
    });

    // We can also assert that the loading message is no longer present.
    // `screen.queryByText` is used here because it returns `null` if the element is not found, instead of throwing an error.
    expect(screen.queryByText('Loading status...')).not.toBeInTheDocument();
  });
});
