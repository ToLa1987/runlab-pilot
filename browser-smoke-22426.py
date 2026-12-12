"""Run against a locally served app: python browser-smoke-22426.py URL."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium')
    errors=[]
    for width in (320,390,430):
        page=browser.new_page(viewport={'width':width,'height':844})
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.on('console',lambda m: errors.append(m.type+': '+m.text) if m.type in ('error','warning') else None)
        page.goto(sys.argv[1],wait_until='load')
        intro=page.locator('#fl-intro')
        if intro.is_visible(): intro.click()
        for tab in ('training','development','profile','home'):
            page.locator(f'nav [data-tab="{tab}"]').click()
            assert page.locator(f'#{tab}').is_visible(),tab
        page.close()
    browser.close()
    assert not errors,errors
