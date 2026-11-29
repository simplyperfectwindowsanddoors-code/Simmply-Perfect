/** Shared reference to the original catalogue used by the page and both catalog libraries. */
export const hardwareCatalogue = "/catalogs/hardwares/Simmply-Perfect-UPVC-Hardwares.pdf";

export const hardwareCatalogueFile = {
  name: "UPVC Hardware, Tools & Accessories",
  size: "9.4 MB",
  url: hardwareCatalogue,
};

/** A concise overview of the product families represented in the supplied catalogue. */
export const hardwareCollections = [
  {
    title: "Handles & Locks",
    description: "The finishing touch, from everyday handles to multipoint door sets and cylinders.",
    examples: "Casement handles · Sliding handles · Door locks",
  },
  {
    title: "Rollers & Tracks",
    description: "Behind every slide: rollers and track components for windows, doors and mesh.",
    examples: "Window rollers · Door rollers · Folding tracks",
  },
  {
    title: "Hinges & Stays",
    description: "Find the right support for each opening, with hinge and friction stay options.",
    examples: "2D & 3D hinges · Concealed hinges · Friction stays",
  },
  {
    title: "Seals & Mesh",
    description: "Complete the frame with gasket profiles, wool pile and mosquito mesh.",
    examples: "Gaskets · Wool pile · SS, aluminium & nylon mesh",
  },
  {
    title: "Opening Systems",
    description: "Explore the components that bring folding, tilt-and-turn and vertical sliding systems together.",
    examples: "Sliding folding · Tilt & turn · Vertical sliding",
  },
  {
    title: "Tools & Essentials",
    description: "From fabrication to the final touch-up: tools, machines and finishing accessories.",
    examples: "Drill bits · Fasteners · Portable machines · Touch pens",
  },
];

export const hardwareSelectionSteps = [
  {
    title: "Start with the opening",
    description: "Identify whether the window or door is sliding, casement, folding, tilt-and-turn or vertical sliding. Each system uses a different combination of components.",
  },
  {
    title: "Match the dimensions",
    description: "Compare the profile, handle fixing centres, backset, cylinder length and track dimensions with the catalogue drawings. A similar-looking part may have different measurements.",
  },
  {
    title: "Check the load rating",
    description: "Use the capacity listed for the specific roller or hinge model. Where the catalogue specifies a capacity per pair, keep that basis when matching it to the sash.",
  },
  {
    title: "Confirm the complete set",
    description: "Check the product code and the related handles, strikers, cylinders and accessories. Share the relevant catalogue page when making an enquiry.",
  },
];
