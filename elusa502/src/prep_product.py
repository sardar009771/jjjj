# -*- coding: utf-8 -*-
"""elusa 502: Flasche aus produkt.png freistellen (GrabCut, Rechteck + sichere Vordergrund-Zonen) -> build/bottle.png"""
import os, cv2, numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); B = os.path.join(ROOT, "build")
img = cv2.imread(os.path.join(ROOT, "produkt.png")); H, W = img.shape[:2]; s = 1.266
P = lambda x, y: (int((x - 60) * s), int((y - 560) * s))   # Koordinaten aus dem Screenshot (924er Anzeige)
mask = np.full((H, W), cv2.GC_BGD, np.uint8)
(x0, y0), (x1, y1) = P(322, 628), P(608, 1378); mask[y0:y1, x0:x1] = cv2.GC_PR_FGD
for a, b in ((P(390, 650), P(540, 830)), (P(370, 960), P(560, 1190))): cv2.rectangle(mask, a, b, cv2.GC_FGD, -1)
bg, fg = np.zeros((1, 65)), np.zeros((1, 65))
cv2.grabCut(img, mask, None, bg, fg, 8, cv2.GC_INIT_WITH_MASK)
m = np.where((mask == 1) | (mask == 3), 255, 0).astype(np.uint8)
n, lab = cv2.connectedComponents(m); cx, cy = P(465, 1080); m = np.where(lab == lab[cy, cx], 255, 0).astype(np.uint8)
m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8)); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
a = cv2.GaussianBlur(cv2.erode(m, np.ones((3, 3), np.uint8)), (7, 7), 1.6)
x, y, w, h = cv2.boundingRect(m)
cv2.imwrite(os.path.join(B, "bottle.png"), np.dstack([img, a])[y:y + h, x:x + w])
print("bottle", w, h)
