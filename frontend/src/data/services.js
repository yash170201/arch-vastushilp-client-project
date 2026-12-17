import images from "./images";

// Single source of truth for the studio's services. Used by the Home page,
// the Services page and the Contact form's service dropdown.
// Service photos come from data/images.js.
const services = [
  {
    id: "architecture",
    title: "Architecture Design",
    short:
      "Thoughtful architectural planning and design that balances aesthetics, functionality and context.",
    description:
      "Architectural concepts, building planning, elevations and design solutions for residential and commercial buildings, shaped by the site, the climate and the way you want to live or work.",
    includes: [
      "Site study and concept design",
      "Floor plans, elevations and sections",
      "Working drawings for construction",
      "Approvals and statutory drawings",
    ],
    image: images.services.architecture,
  },
  {
    id: "interior",
    title: "Interior Design",
    short:
      "Beautifully composed interiors designed around comfort, character and everyday living.",
    description:
      "Interior concepts that combine functionality, materials, lighting and colour into one cohesive design language, from a single room to an entire home or office.",
    includes: [
      "Concept boards and material palettes",
      "Furniture and lighting layouts",
      "Custom joinery and detail drawings",
      "Styling and finishing guidance",
    ],
    image: images.services.interior,
  },
  {
    id: "landscaping",
    title: "Landscaping",
    short:
      "Landscape design that enhances the beauty and usefulness of outdoor spaces.",
    description:
      "Gardens, courtyards, terraces and approaches designed to belong to the building: planting, paving, water and lighting that make outdoor space as livable as the inside.",
    includes: [
      "Garden and terrace layouts",
      "Planting and material selection",
      "Outdoor lighting and water features",
      "Seating, shade and pathways",
    ],
    image: images.services.landscaping,
  },
  {
    id: "turnkey",
    title: "Turnkey Work Solutions",
    short:
      "From design through construction and handover, one team manages the whole project.",
    description:
      "One team takes your project from design through construction, finishes and handover, coordinating contractors, schedules and quality so you don't have to.",
    includes: [
      "Design and execution under one roof",
      "Contractor and vendor coordination",
      "Budget and schedule tracking",
      "Site supervision through handover",
    ],
    image: images.services.turnkey,
  },
  {
    id: "visualization",
    title: "3D Visualization",
    short:
      "Realistic views that let you experience the design before it is built.",
    description:
      "Architectural and interior visualizations that help you understand and refine the proposed design, from materials and light to furniture and landscape, before anything is built.",
    includes: [
      "Exterior and interior renders",
      "Material and lighting studies",
      "Walkthrough-style views",
      "Revisions before construction",
    ],
    image: images.services.visualization,
  },
  {
    id: "planning",
    title: "Space Planning",
    short:
      "Layouts that improve circulation, usability and how a space feels.",
    description:
      "Carefully considered layouts that improve circulation, usability and the overall experience of a space, ideal for renovations and for getting more from the area you already have.",
    includes: [
      "Layout options and zoning",
      "Circulation and furniture planning",
      "Renovation and remodelling plans",
      "Storage and utility planning",
    ],
    image: images.services.planning,
  },
];

export const serviceTitles = services.map((service) => service.title);

export default services;
