/**
 * Which design file belongs to which project and person.
 * Single source for the site's local images (`pnpm images`, phase 02) and the
 * Sanity import (phase 12). Paths are relative to `assets/design/`.
 *
 * `gallery` is in caption order. Projects with only one image list it as their
 * single gallery file, so they get one gallery item (main image + first caption);
 * their remaining captions wait until more images exist.
 */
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
  "P—012": mainOnly("generated/hero/terrace-house.png"),
  "P—011": mainOnly("generated/hero/kanak-offices.png"),
  "P—017": mainOnly("generated/hero/studio-pavilion.png"),
  "P—008": mainOnly("generated/projects/stepwell-residence.png"),
  "P—006": mainOnly("generated/projects/haveli-restoration.png"),
  "P—018": mainOnly("generated/projects/monsoon-pavilion.png"),
  "P—016": mainOnly("generated/projects/linen-room.png"),
  "P—009": mainOnly("generated/projects/banyan-studio.png"),
  "P—015": mainOnly("generated/projects/salt-house.png"),
  "P—010": mainOnly("generated/projects/kiln-cafe.png"),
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

function mainOnly(main: string) {
  return { main, gallery: [main] };
}
