// ============================================================================
//  ALL WEBSITE IMAGES LIVE HERE
// ============================================================================
//
//  To use your own photo:
//    1. Copy the image into  public/media/   (for example home-hero.jpg)
//    2. Change the matching line below to  media("home-hero.jpg")
//
//  Example:
//      homeHero: media("home-hero.jpg"),
//
//  Until then the lines below point at stock photos from Unsplash.
//  (Project photos are not listed here: add those in the Django admin.)
// ============================================================================

const MEDIA_FOLDER = "/media/";

// Turns a file name in public/media/ into the address the browser needs.
// Only plain file names are accepted, so a typo can never point elsewhere.
export function media(fileName) {
  if (!/^[\w][\w.-]*$/.test(fileName)) {
    throw new Error(
      `Invalid image file name "${fileName}". Use letters, numbers, dashes and dots only.`,
    );
  }

  return `${MEDIA_FOLDER}${fileName}`;
}

const images = {
  // Home page
  homeHero:
    "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=2000",
  homeAbout:
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000",

  // About page
  aboutStory:
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1400",
  // Replace with a real photo of Ar. Chetan Agrawal
  aboutArchitect:
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1000",

  // Services (shown on the Home and Services pages)
  services: {
    architecture:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400",
    interior:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400",
    landscaping:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1400",
    turnkey:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1400",
    visualization:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1400",
    planning:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400",
  },
};

export default images;
