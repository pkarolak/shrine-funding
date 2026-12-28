import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";

import { dataset, projectId } from "./env";

/* fixed-size JPEG for link previews (and later e-mails), cropped around the hotspot */
export const photoUrl = (source: SanityImageSource, width: number, height: number) =>
  createImageUrlBuilder({ projectId, dataset }).image(source).size(width, height).fit("crop").format("jpg").quality(80).url();
