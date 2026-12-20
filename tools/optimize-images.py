"""Genera img/NAME.webp (completa) e img/t/NAME.webp (miniatura 400 px) a partir de img/*.jpg.
Uso: python3 tools/optimize-images.py   (requiere opencv-python)"""
import cv2, glob, os
for f in sorted(glob.glob('img/*.jpg')):
    n = os.path.basename(f)[:-4]
    im = cv2.imread(f)
    cv2.imwrite(f'img/{n}.webp', im, [cv2.IMWRITE_WEBP_QUALITY, 82])
    h, w = im.shape[:2]
    t = cv2.resize(im, (400, round(h * 400 / w)), interpolation=cv2.INTER_AREA)
    cv2.imwrite(f'img/t/{n}.webp', t, [cv2.IMWRITE_WEBP_QUALITY, 78])
