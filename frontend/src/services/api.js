const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

const REQUEST_TIMEOUT_MS = 15000;

export async function apiRequest(endpoint, options = {}) {
  // Endpoints are fixed paths inside the app; never let one point at another host.
  if (typeof endpoint !== "string" || !endpoint.startsWith("/")) {
    throw new Error("Invalid API endpoint.");
  }

  // Give up on a request that hangs instead of waiting forever.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response;

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      credentials: "omit", // the API is public: never send cookies
      signal: controller.signal,
      headers: {
        ...(options.body instanceof FormData
          ? {}
          : { "Content-Type": "application/json" }),
        ...options.headers,
      },
    });
  } catch (err) {
    throw new Error(
      err.name === "AbortError"
        ? "The server took too long to respond. Please try again."
        : "Unable to reach the server. Please check your connection.",
      { cause: err },
    );
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));

    const error = new Error(
      errorData.detail ||
        errorData.message ||
        `API request failed: ${response.status}`,
    );

    // Keep the response so callers can show field-level validation errors.
    error.status = response.status;
    error.data = errorData;
    throw error;
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export default apiRequest;
