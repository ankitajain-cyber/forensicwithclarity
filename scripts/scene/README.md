# The flat in the mock crime scene

These scripts make the files in `public/scene/`. They are not part of the site build. Run them only to change the room.

They need Python with `bpy` (Blender 5), `numpy`, `Pillow`, `opencv-python-headless` and `OpenEXR`. Run them from one working folder, in this order:

1. `tex.py` paints the surfaces.
2. `bake.py on 2048 72`, then `bake.py off 2048 72`, builds `room.py` and calculates its light with the tube on and off.
3. `dn.py` cleans the light. `out.py on off` writes it to `public/scene/`.
4. `hands.py` models the hands.
5. `gltf-transform meshopt room.glb public/scene/room.glb --level medium`, and the same for `hands.glb`.
