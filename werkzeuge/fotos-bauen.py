# Verkleinert die Commons-Fotos und schreibt daten/fotos.json.  Aufruf: python3 fotos-bauen.py ORDNER  (meta.json und <szene>.img)
import json,os,sys
from PIL import Image,ImageOps
Q=sys.argv[1];Z=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','daten');os.makedirs(Z+'/fotos',exist_ok=True)
Image.MAX_IMAGE_PIXELS=None
TEXT={
 'herzgewebe':'Herzmuskel im Lichtmikroskop, rosa und violett angefärbt (HE). Die Zellkerne liegen in der Mitte der Zellen.',
 'neuron':'Nervenzelle aus dem Thalamus, einem Teil des Zwischenhirns, im Lichtmikroskop.',
 'photorez':'Stäbchen und Zapfen in der Netzhaut eines Primaten im Rasterelektronenmikroskop.',
 'glomerulus':'Nierenrinde des Menschen im Lichtmikroskop.',
 'hepatozyt':'Leberzellen im Lichtmikroskop, stark vergrößert (HE). Man erkennt die Zellkerne und darin die Kernkörperchen.',
 'osteon':'Kompakter Knochen im Lichtmikroskop.',
 'faser':'Skelettmuskel im Lichtmikroskop, 400-fach vergrößert.',
 'sarkomer':'Skelettmuskel des Menschen, längs geschnitten, im Elektronenmikroskop. Das Streifenmuster zeigt die einzelnen Sarkomere.',
 'zotten':'Zotten aus dem letzten Abschnitt des Dünndarms, quer geschnitten, im Lichtmikroskop (HE).',
 'mikrovilli':'Mikrovilli einer Dünndarmzelle des Menschen im Elektronenmikroskop. Jeder ist etwa 1 µm lang und 0,1 µm dick.',
 'alveole':'Fresszelle (Makrophage) in einem Lungenbläschen eines Säugetiers im Elektronenmikroskop. In der Mitte liegt der große Zellkern.',
 'ery':'Rotes Blutkörperchen, Blutplättchen und weißes Blutkörperchen (von links) im Rasterelektronenmikroskop, nachträglich gefärbt.',
 'mito':'Zwei Mitochondrien in der Lunge eines Säugetiers im Elektronenmikroskop.',
 'epidermis':'Oberhaut und Lederhaut im Lichtmikroskop, 10-fach (HE). In der Lederhaut liegt ein gutartiges Muttermal.',
 'kollagen':'Kollagenfasern vom Typ I in der Lunge eines Säugetiers im Elektronenmikroskop.'}
AUTOR={'neuron':'Mikael Häggström','zotten':'Mikael Häggström','ery':'National Cancer Institute, Frederick','mikrovilli':'Louisa Howard, Katherine Connolly'}
M=json.load(open(Q+'/meta.json'));D={}
for k,m in M.items():
    p=f'{Q}/{k}.img'
    if k not in TEXT or not os.path.exists(p):print('ohne Bild:',k);continue
    b=ImageOps.exif_transpose(Image.open(p)).convert('RGB');b.thumbnail((1400,1400));b.save(f'{Z}/fotos/{k}.jpg',quality=82)
    liz={'Public domain':'gemeinfrei'}.get(m['liz'],m['liz'])
    D[k]=dict(text=TEXT[k],autor=AUTOR.get(k,m['autor']),liz=liz,lurl=m['lurl'],page=m['page'],w=b.width,h=b.height)
json.dump(D,open(Z+'/fotos.json','w'),ensure_ascii=False,indent=1);print(len(D),'Fotos')
