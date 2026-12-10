import sys,asyncio,json
from playwright.async_api import async_playwright
root=sys.argv[1]; ids=sys.argv[2].split(',') if len(sys.argv)>2 else []
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':844})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
    await pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    await pg.goto('file://'+root+'/index.html#s-path'); await pg.wait_for_timeout(400)
    print('home:',(await pg.inner_text('.hero'))[:160].replace('\n',' | '))
    for h in ['s-phys','fluids','transcript','block1']:
      await pg.evaluate(f"location.hash='{h}'"); await pg.wait_for_timeout(200)
    for id in ids:
      await pg.evaluate(f"location.hash='{id}'"); await pg.wait_for_timeout(250)
      tabs=await pg.eval_on_selector_all('.steps button','e=>e.map(x=>x.dataset.tab)')
      for t in tabs:
        await pg.click(f'.steps button[data-tab="{t}"]'); await pg.wait_for_timeout(120)
        if t=='learn':
          for _ in range(8):
            n=await pg.query_selector('[data-vz=next]')
            if n: await n.click(); await pg.wait_for_timeout(60)
        if t=='lab':
          await pg.click('[data-lab]')
        if t=='rounds':
          for _ in range(14):
            c=await pg.query_selector('[data-rnext]')
            if c: await c.click(); await pg.wait_for_timeout(60); continue
            q=await pg.query_selector('.rounds button.opt:not([disabled])')
            if q: await q.click(); await pg.wait_for_timeout(60); continue
            break
        for sel in ['data-lq','data-q','data-c']:
          while True:
            q=await pg.query_selector(f'button[{sel}]:not([disabled])')
            if not q: break
            await q.click(); await pg.wait_for_timeout(30)
      txt=await pg.inner_text('h1.lh'); pct=await pg.inner_text('.lh + p')
      print(id,tabs,'|',txt,'|',pct)
    await pg.screenshot(path='/tmp/last.png',full_page=False)
    print('ERRORS:',errs[:10])
    await b.close()
asyncio.run(main())
