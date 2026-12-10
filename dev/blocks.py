import os,sys,asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':844})
    errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    await pg.goto('file://'+os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/index.html#s-path'); await pg.wait_for_timeout(500)
    n=await pg.evaluate("document.querySelectorAll('[href^=\"#p-\"],[data-l^=\"p-\"]').length")
    print("path roadmap links",n)
    await pg.evaluate("location.hash='#atlas'"); await pg.wait_for_timeout(600)
    print("atlas cards",await pg.evaluate("document.querySelectorAll('.dza,.dzc,[href^=\"#dz-\"]').length"))
    for blk in sys.argv[1:]:
      await pg.evaluate(f"location.hash='#{blk}'"); await pg.wait_for_timeout(500)
      t=await pg.evaluate("document.body.innerText.slice(300,700).replace(/\\n/g,' | ')")
      print(blk,t)
    await pg.evaluate("location.hash='#s-phys'"); await pg.wait_for_timeout(500)
    print("phys links",await pg.evaluate("document.querySelectorAll('[href^=\"#ph\"],[href^=\"#\"]').length"))
    print("errors",errs)
    await b.close()
asyncio.run(main())
