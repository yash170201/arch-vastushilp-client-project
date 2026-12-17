import apiRequest from "./api";

// Save an enquiry so the studio receives it even if the visitor never sends
// the WhatsApp message.
export function createEnquiry(enquiry) {
  return apiRequest("/enquiries/", {
    method: "POST",
    body: JSON.stringify(enquiry),
  });
}
