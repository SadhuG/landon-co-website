import {
  createImageUrlBuilder,
  type ImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";
import { dataset, projectId } from "@/sanity/env";

const builder = createImageUrlBuilder({ projectId, dataset });

/** Image URL for a Sanity image, honouring its crop and focal point. */
export function urlFor(source: SanityImageSource): ImageUrlBuilder {
  return builder.image(source);
}
