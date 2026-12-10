import os,sys,asyncio
from playwright.async_api import async_playwright
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); jobs=sys.argv[1:]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=1)
    await pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    await pg.goto('file://'+root+'/index.html#s-path'); await pg.wait_for_timeout(300)
    await pg.evaluate("localStorage.clear()")
    for j in jobs:
      h,tab,step,sel=(j.split(':')+['','',''])[:4]
      await pg.evaluate(f"location.hash='{h}'"); await pg.wait_for_timeout(300)
      if tab: await pg.click(f'.steps button[data-tab="{tab}"]'); await pg.wait_for_timeout(200)
      if tab=='lab' and step=='on': await pg.click('[data-lab]'); await pg.wait_for_timeout(500)
      if tab=='learn' and step:
        for _ in range(int(step)): await pg.click('[data-vz=next]'); await pg.wait_for_timeout(100)
        await pg.wait_for_timeout(1300)
      el=await pg.query_selector(sel or 'body')
      await el.screenshot(path=f'/tmp/{j.replace(":","_").replace(".","")}.png')
    await b.close()
asyncio.run(main())
