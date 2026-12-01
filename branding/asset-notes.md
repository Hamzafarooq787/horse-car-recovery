# Branding and image notes

Selected palette: forest #09231f, mint #a1e7c7 and ivory #f6f5ea. Three SVG logo options are saved alongside this file. Option 1 is used: a compact horse silhouette and clear wordmark with balanced mint and ivory contrast. The site icon derives from that horse symbol. The open graph image is 1200×630 WebP.

Six supplied Horse Car Recovery photographs are converted to WebP. The hero uses recovery-6.webp, services use selected real photographs, and all six photographs appear in the gallery. The generated jump-start image is illustrative and does not depict a completed business job. Imagegen was used, then its output was encoded as the final WebP asset.

Jump-start generation prompt: “Photorealistic professional website service photograph, landscape 3:2: a roadside recovery technician wearing a clean dark forest green work jacket and high visibility safety vest safely connecting a compact professional jump starter to the battery of a modern silver car with bonnet open, on a quiet residential North London street in daylight. Natural realistic hands and correct red positive black negative clamp connections, car stationary, parking brake, technician standing beside wing. Premium editorial photography, soft cool daylight, subtle mint green palette, no text, no branding, no watermark, no tyre fitting, no fire, no sparks.”

Image sources are stored in assets/public as base64 text for transport through the connected GitHub tool. build.py decodes them into actual WebP / PNG files during the build. Website requests serve normal image files, not base64 documents.
