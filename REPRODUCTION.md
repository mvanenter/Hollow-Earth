# Technical and reproduction guide

## Run the exhibition
Download the v1.0.0 repository archive and unpack it. Open docs/index.html locally with a WebGL 2 browser. Alternatively, from the repository root run `python -m http.server 8000 --bind 127.0.0.1 --directory docs` and open http://127.0.0.1:8000. No API keys, build or external asset downloads are needed. GitHub Pages serves the docs directory from main.

View Artwork and Plan individually. Terrain displays the ground mesh. In 3D caves, disable isolation to see the provisional relationship. Adjust opacity and the cutting plane, enable hypothetical links, drag to orbit, scroll to zoom or reset. The clipping plane leaves open faces.

## Inspect the released data
The HTML and gallery.js load a WebP print preview, SVG paths and a local Three.js r160 renderer. Each model.js record holds name, interpretation class, colour, XYZ vertices and triangle indices. The last two fields are Base64-encoded little-endian float32 and uint32 triplets respectively. The origin is local, in metres. The terrain represents sample heights. The cave solids are inferred. See METHODS.md before interpreting the geometry.

## Reproduce the exhibition print
Download the approved PDF or PNG from the [release](https://github.com/mvanenter/Hollow-Earth/releases/tag/v1.0.0) alongside SHA256SUMS.txt. Run `sha256sum -c SHA256SUMS.txt` in the download folder, or compare `Get-FileHash -Algorithm SHA256` results in PowerShell. Print the PDF portrait at 100%, 420 × 594 mm. Disable page scaling. It includes vector lettering and inset and a cropped render placed at about 314 ppi. The RGB PNG is 4961 × 7016 at 300 dpi. Ask the printer about the stock profile and bleed before conversion. No bleed is included. Retain the embedded credits and accompanying licence notice.

The archive reproduces the exhibition and finished print. Editable Blender and ArcGIS projects, absolute trial tables and earlier editions are private. The public files do not support rebuilding every modelling step from the source surveys.
