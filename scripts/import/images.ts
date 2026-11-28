/**
 * Which design file belongs to which project and person.
 * Single source for the site's local images (`pnpm images`, phase 02) and the
 * Sanity import (phase 12). Paths are relative to `assets/design/`.
 *
 * `gallery` is in caption order: four photos per project, paired with the four
 * captions in projects.json. Most projects' first gallery photo is their main
 * image (the page never shows it twice); Villa Aranya has four of its own.
 *
 * `drawings` are the three drawings in the Drawings band on the project page,
 * with their captions. They are copied ungraded.
 */
export type DrawingFile = { file: string; caption: string };

export const PROJECT_IMAGES: Record<
  string,
  { main: string; gallery: string[] }
> = {
  "P—021": {
    main: "generated/basalt-house/set-a/a4-finished.png",
    gallery: [
      "generated/basalt-house/set-a/a4-finished.png",
      "generated/basalt-house/set-a/a2-interior.png",
      "generated/basalt-house/set-a/a3-construction.png",
      "generated/basalt-house/basalt-model.png",
    ],
  },
  "P—014": {
    main: "photos/villa-aranya.jpg",
    gallery: [
      "generated/aranya/court.png",
      "generated/aranya/veranda.png",
      "generated/aranya/bedroom.png",
      "generated/aranya/kitchen.png",
    ],
  },
  "P—012": withShoot("generated/hero/terrace-house.png", "terrace-house"),
  "P—011": withShoot("generated/hero/kanak-offices.png", "kanak-offices"),
  "P—017": withShoot("generated/hero/studio-pavilion.png", "studio-pavilion"),
  "P—008": withShoot(
    "generated/projects/stepwell-residence.png",
    "stepwell-residence",
  ),
  "P—006": withShoot(
    "generated/projects/haveli-restoration.png",
    "haveli-restoration",
  ),
  "P—018": withShoot(
    "generated/projects/monsoon-pavilion.png",
    "monsoon-pavilion",
  ),
  "P—016": withShoot("generated/projects/linen-room.png", "the-linen-room"),
  "P—009": withShoot("generated/projects/banyan-studio.png", "banyan-studio"),
  "P—015": withShoot("generated/projects/salt-house.png", "salt-house"),
  "P—010": withShoot("generated/projects/kiln-cafe.png", "kiln-co-cafe"),
};

/** Drawing captions, copied from generated/drawings/<folder>/captions.json. */
const DRAWING_CAPTIONS: Record<string, string[]> = {
  "banyan-studio": [
    "Site plan",
    "Upper-floor plan",
    "Section through the banyan court",
  ],
  "basalt-house": [
    "Site plan",
    "Ground floor plan",
    "Section through the living room and pool",
  ],
  "haveli-restoration": [
    "Site plan",
    "Courtyard floor plan",
    "Section through the forecourt",
  ],
  "kanak-offices": [
    "Site plan",
    "Top-floor plan",
    "Section through the shaded façade",
  ],
  "kiln-co-cafe": [
    "Warehouse site plan",
    "Café ground floor plan",
    "Section through the trusses and mezzanine",
  ],
  "monsoon-pavilion": [
    "Site plan",
    "Pavilion floor plan",
    "Section through the deck and ridge",
  ],
  "salt-house": [
    "Site plan",
    "Ground floor plan",
    "Section through the pool court",
  ],
  "stepwell-residence": [
    "Site plan",
    "Water court floor plan",
    "Section through the sunken water court",
  ],
  "studio-pavilion": [
    "Site plan",
    "Pavilion floor plan",
    "Section through the workshop and plinth",
  ],
  "terrace-house": [
    "Site plan",
    "First-floor plan",
    "Section through the planted terraces",
  ],
  "the-linen-room": [
    "Bedroom and reading corner plan",
    "Apartment floor plan",
    "Interior elevation of the oak joinery",
  ],
};

/**
 * Drawings band, by project code. Villa Aranya's three are the original
 * drawings (captions verbatim from Figma 186:12679, 12682, 12685); the others
 * come with a captions.json next to the files.
 */
export const PROJECT_DRAWINGS: Record<string, DrawingFile[]> = {
  "P—014": [
    { file: "generated/site-plan.png", caption: "Site plan" },
    { file: "generated/ground-floor-plan.png", caption: "Ground floor plan" },
    {
      file: "generated/section-court.png",
      caption: "Section through the court",
    },
  ],
  "P—021": drawingSet("basalt-house"),
  "P—012": drawingSet("terrace-house"),
  "P—011": drawingSet("kanak-offices"),
  "P—017": drawingSet("studio-pavilion"),
  "P—008": drawingSet("stepwell-residence"),
  "P—006": drawingSet("haveli-restoration"),
  "P—018": drawingSet("monsoon-pavilion"),
  "P—016": drawingSet("the-linen-room"),
  "P—009": drawingSet("banyan-studio"),
  "P—015": drawingSet("salt-house"),
  "P—010": drawingSet("kiln-co-cafe"),
};

/** Team portraits keyed by the person's name exactly as in projects.json. */
export const TEAM_PORTRAITS: Record<string, string> = {
  "Meera Landon": "generated/team/meera-landon.png",
  "Kabir Sethi": "generated/team/kabir-sethi.png",
  "Joseph D’Souza": "generated/team/joseph-dsouza.png",
  "Ishita Rao": "generated/team/ishita-rao.png",
  "Arjun Menon": "generated/team/arjun-menon.png",
  "Tanvi Kulkarni": "generated/team/tanvi-kulkarni.png",
  "Rohan Patil": "generated/team/rohan-patil.png",
  "Farah Sheikh": "generated/team/farah-sheikh.png",
};

/** Main image + the project's shoot (02–04 show captions 2–4). */
function withShoot(main: string, folder: string) {
  const shoot = ["02", "03", "04"].map(
    (n) => `generated/projects/${folder}/${n}.png`,
  );
  return { main, gallery: [main, ...shoot] };
}

/**
 * Three drawings in generated/drawings/<folder>/ (1–3.png). Captions are
 * copied into DRAWING_CAPTIONS from its captions.json, so the map works
 * without assets/ on disk (assets/ is not in git, and the content layer
 * stays free of `fs`); a test and `pnpm images` check they still match.
 */
function drawingSet(folder: string): DrawingFile[] {
  const captions = DRAWING_CAPTIONS[folder];
  return captions.map((caption, i) => ({
    file: `generated/drawings/${folder}/${i + 1}.png`,
    caption,
  }));
}
