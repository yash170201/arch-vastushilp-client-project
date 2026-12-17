import apiRequest from "./api";

// Fetch all published projects
export async function getProjects(category = null) {
  const params = category ? `?category=${encodeURIComponent(category)}` : "";

  const data = await apiRequest(`/projects/${params}`);

  return Array.isArray(data) ? data : data.results || [];
}

// Fetch featured projects
export async function getFeaturedProjects() {
  const data = await apiRequest("/projects/?featured=true");

  return Array.isArray(data) ? data : data.results || [];
}

// Fetch an individual project using its slug
export async function getProjectBySlug(slug) {
  return apiRequest(`/projects/${encodeURIComponent(slug)}/`);
}
