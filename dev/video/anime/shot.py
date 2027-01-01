import sys
from playwright.sync_api import sync_playwright as P
import cv2,numpy as np
with P() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':390,'height':844});g.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    g.goto('file:///home/claude/medpath-academy/index.html#'+sys.argv[1]);g.wait_for_timeout(1200);print('scrollW',g.evaluate('document.documentElement.scrollWidth'));g.screenshot(path='/tmp/f.png',full_page=True);b.close()
a=cv2.imread('/tmp/f.png');h=a.shape[0];n=int(np.ceil(h/2000));C=[]
for i in range(n):
    c=a[i*2000:(i+1)*2000];C.append(np.vstack([c,np.full((2000-c.shape[0],a.shape[1],3),255,np.uint8)]))
cv2.imwrite('/tmp/f.jpg',np.hstack(C));print(a.shape)
