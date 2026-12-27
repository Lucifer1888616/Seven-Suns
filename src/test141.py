import os,tempfile
from playwright.sync_api import sync_playwright
# What a released copy must do: run from a file, keep saves, and import its own checkpoints.
game=os.path.abspath('../SevenSuns.html')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox'])
 page=b.new_page(accept_downloads=True)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 def ready():page.wait_for_function('Object.values(I).every(i=>!i.decode||i.complete)')
 page.goto('file://'+game);ready()
 assert page.title()=='Seven Suns'
 credits=page.text_content('details pre')
 assert 'GNU General Public License, version 3' in credits and 'github.com/Lucifer1888616/Seven-Suns' in credits
 assert 'END OF TERMS AND CONDITIONS' in credits and 'GPLTEXT' not in credits
 page.evaluate("muted=true;begin(5);mode='pause';save(1)")
 page.reload();ready()
 assert page.evaluate('slots[1]&&slots[1].run')==5
 page.evaluate("muted=true;loadSlot(1);mode='pause'")
 with tempfile.TemporaryDirectory() as folder:
  copy=os.path.join(folder,'checkpoint.html')
  with page.expect_download() as download:page.keyboard.press('x')
  download.value.save_as(copy)
  page.evaluate("mode='menu';ferry()")
  page.set_input_files('#journey',copy)
  page.wait_for_function('!!transfer',timeout=30000)
  assert page.evaluate('transfer.run')==5
  page.keyboard.press('Enter')
  assert page.evaluate("mode!=='menu'&&run===5")
  # The downloaded copy is itself a playable game holding the checkpoint.
  page.goto('file://'+copy);ready()
  assert page.evaluate('slots[2]&&slots[2].run')==5
 assert not errors,errors
 print('test141 passed')
