import os,asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':844})
    await pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    await pg.goto('file://'+os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/index.html#s-'+sys.argv[1]); await pg.wait_for_timeout(600)
    t=await pg.evaluate("document.body.innerText")
    print(t[:3000])
    await b.close()
asyncio.run(main())
