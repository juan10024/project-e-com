/**
 * @file App.test.tsx
 * @description Test suite for te App component
 *
 * This file include:
 * - Clear naming for test cases.
 * - Resetting mocks beetween test for isolation.
 * - Testing both success and error scenarios.
 * - Verifying side effects (fetch called with the right URL).
 */

import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';

import App from './App';

global.fetch = vi.fn();

/**
 * Utility function to simulate a Fetch API response.
 * @param data - The JSON data to return.
 * @param ok - Whether the response should be successful (status 200) or an error (status 500).
 */
const createFetchResponse = (data: unknown, ok = true): Response =>
  new Response(JSON.stringify(data), {
    status: ok ? 200 : 500,
    headers: { 'Content-Type': 'application/json' },
  });

describe('App', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('Shows the API status after be charge', async () => {
    const mockHealthStatus = {
      status: 'success',
      message: 'API is healthy and running!',
      timestamp: new Date().toISOString(),
    };

    vi.mocked(fetch).mockResolvedValueOnce(createFetchResponse(mockHealthStatus));

    render(<App />);

    expect(screen.getByText('Loading status...')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(/Api is healthy/i)).toBeInTheDocument();
    });

    expect(fetch).toHaveBeenCalledWith('/api/health');

    expect(screen.queryByText('Loading Status')).not.toBeInTheDocument();
  });

  it('if the Api response is 500, then show a error message', async () => {
    // Arrange: Mock failed API response
    vi.mocked(fetch).mockResolvedValueOnce(createFetchResponse({ error: 'fail' }, false));

    // Act: Render the component
    render(<App />);

    // Assert: Eventually shows error message
    await waitFor(() => {
      expect(screen.getByText(/error/i)).toBeInTheDocument();
    });
  });
});
