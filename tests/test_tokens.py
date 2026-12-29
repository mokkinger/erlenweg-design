"""Aufruf im Repo: python3 -m unittest discover tests"""
import json,pathlib,shutil,sys,tempfile,unittest
root=pathlib.Path(__file__).parent.parent
sys.path.insert(0,str(root/'src'))
import tokens

class Tokens(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory(); self.ordner=pathlib.Path(self.tmp.name)/'tokens'
        shutil.copytree(root/'tokens',self.ordner)
    def tearDown(self): self.tmp.cleanup()
    def aendere(self,datei,fn):
        p=self.ordner/f'{datei}.tokens.json'; d=json.loads(p.read_text()); fn(d); p.write_text(json.dumps(d))
    def bricht_ab(self,text):
        with self.assertRaisesRegex(SystemExit,text): tokens.baue(self.ordner)

    def test_erzeugte_dateien_sind_aktuell(self):
        css,flat=tokens.baue()
        self.assertEqual(css,(root/'src/tokens.css').read_text())
        self.assertEqual(flat,json.loads((root/'src/tokens.json').read_text()))
    def test_unbekannter_verweis(self):
        self.aendere('dark',lambda d:d['color']['accent'].update({'$value':'{palette.blue.999}'})); self.bricht_ab('blue.999')
    def test_rohwert_statt_verweis(self):
        self.aendere('light',lambda d:d['color']['accent'].update({'$value':{'colorSpace':'srgb','components':[0,0,0],'hex':'#000000'}})); self.bricht_ab('kein Rohwert')
    def test_token_fehlt_in_einem_modus(self):
        self.aendere('light',lambda d:d['color'].pop('accent')); self.bricht_ab('color.accent')
    def test_hex_passt_nicht(self):
        self.aendere('palette',lambda d:d['palette']['blue']['275']['$value'].update({'hex':'#000000'})); self.bricht_ab('passen nicht')
    def test_ein_rohwert_wirkt_ueberall(self):
        self.aendere('palette',lambda d:d['palette']['blue']['275'].update({'$value':{'colorSpace':'srgb','components':[1,0,0],'hex':'#FF0000'}}))
        _,flat=tokens.baue(self.ordner)
        self.assertEqual((flat['color']['accent'][0],flat['color']['gradient-from'][0]),('#FF0000','#FF0000'))

if __name__=='__main__': unittest.main()
