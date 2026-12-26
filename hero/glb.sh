PYTHONPATH=/root/w/bpy:. python3 export.py > exp.log 2>&1; grep -i "tris\|baked\|error" exp.log
npx --yes @gltf-transform/cli@4.5.1 optimize chair_raw.glb site/chair.glb --compress meshopt --texture-compress false --simplify false --flatten false --join false --instance false --palette false --prune-attributes false 2>&1 | tail -1

python3 -c "
import numpy as np;from PIL import Image;from scipy.ndimage import gaussian_filter as g
a=np.load('floor.npy');Image.fromarray((np.clip(g(a,1.2),0,1)*255).astype('uint8')).save('site/floor.webp',quality=92)"
