# Changelog

What changed in ShrinkKit, newest first. Versions are the GitHub releases.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- Links to Blackline, the companion redaction tool, and its redaction guides, on the page and in the README.
- A White-Label license, offered in the README and in the page's FAQ.

### Fixed

- A photo that could not get smaller came back as the original file with its EXIF and GPS data still inside. It now comes back with the same pixels and the metadata cut out.
- Dropping a folder on the page added nothing. It now adds every image inside, sub-folders too.
- "Inspect metadata" called WebP and other files clean without reading them. It now reads WebP, and says so when it cannot read a file.
- Safari cannot write WebP, so files named `.webp` were really PNG. It now gives JPEG or PNG with the right name.
- Transparent images turned black when saved as JPEG. They now get a white background.
- Two images with the same final name could overwrite each other in the ZIP.
- Settings are remembered from the moment Pro is activated, not only after a reload.
- The buy links open the checkout with the right plan already chosen.
- The page called the source MIT; it is source-available.

### Changed

- The license changed from MIT to source-available: free to read the code and to use the hosted tool for up to 20 images per batch.
- The Sponsor button now points to ShrinkKit Pro on Gumroad instead of a tip jar.
- Docs: a clearer README, rewritten in plain English with a new share and support footer and a "You might also like" row of other apps.

## [1.0.0] - 2026-09-21

### Added

- Drop in a whole folder of images and get them back compressed, resized and converted (WebP, JPEG, PNG), one by one or as one ZIP. Everything runs in your browser; nothing is uploaded, and it never hands back a file bigger than the one you gave it.
- Free for 20 images per batch, with an optional one-off Pro license (unlimited batch size, batch rename patterns) bought on Gumroad.
- A free EXIF/GPS metadata inspector: camera, lens, serial number, owner, editing software, timestamps and GPS position with a map link, all read locally.
- Metadata (EXIF, GPS, XMP) is stripped when images are re-encoded.
- Installable as an app that works offline after the first visit.
- An article on what EXIF/GPS metadata is and how to strip it in bulk, linked from the FAQ.
- Search-friendly page: a FAQ section, sharing previews, a sitemap and robots.txt.
- Docs: a README, a cover image and a Sponsor button (Buy Me a Coffee).
