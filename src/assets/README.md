# Website media

- `media/`: all image and video asset pointers together, including Indian community photographs, the site-plan image, the retained film and its poster.

The `.asset.json` files reference the original media in Lovable asset storage.
Import a pointer and use its `.url` to display it. Shared photographs are
exposed through `photos` in `src/lib/site.ts`.

Moving a pointer does not move or delete the stored media. Listing image and
gallery URLs remain valid. Add new media with `lovable-assets`, retaining the
returned pointer in the appropriate folder rather than committing binaries.
- `documents/`: downloadable files such as the Vidhi World layout plan PDF.
