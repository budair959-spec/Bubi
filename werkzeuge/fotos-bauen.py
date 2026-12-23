# Schreibt daten/fotos/ und daten/fotos.json aus Commons-Fotos (ORDNER mit meta.json und <szene>.img)
# und aus CC-BY-Artikeln (fotos-pmc.json, lädt die Bilder von PubMed Central).  Aufruf: python3 fotos-bauen.py ORDNER
import io,json,os,subprocess,sys,urllib.request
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
# Ohne meta.json bleiben die Commons-Fotos, wie sie sind.
M=json.load(open(Q+'/meta.json')) if os.path.exists(Q+'/meta.json') else {};D={} if M else json.load(open(Z+'/fotos.json'))
for k,m in M.items():
    p=f'{Q}/{k}.img'
    if k not in TEXT or not os.path.exists(p):print('ohne Bild:',k);continue
    b=ImageOps.exif_transpose(Image.open(p)).convert('RGB');b.thumbnail((1400,1400));b.save(f'{Z}/fotos/{k}.jpg',quality=82)
    liz={'Public domain':'gemeinfrei'}.get(m['liz'],m['liz'])
    D[k]=dict(text=TEXT[k],autor=AUTOR.get(k,m['autor']),liz=liz,lurl=m['lurl'],page=m['page'],w=b.width,h=b.height)
for k,v in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'fotos-pmc.json'))).items():
    B='https://pmc-oa-opendata.s3.amazonaws.com/%s.1/'%v['pmc'];box=v['box']
    def holen(url,p):
        if not os.path.exists(p):open(p,'wb').write(urllib.request.urlopen(url,timeout=90).read())
        return p
    if 'pdfbild' in v: # im PDF steckt dasselbe Bild in höherer Auflösung (Programm pdfimages)
        pdf=holen(B+v['pmc']+'.1.pdf',f"{Q}/{v['pmc']}.pdf");T=v['pdfbild'];T=[f"{Q}/{v['pmc']}-{t}" for t in ([T] if isinstance(T,str) else T)];p=T[0];box=v.get('pdfbox')
        if not os.path.exists(p):subprocess.run(['pdfimages','-all',pdf,f"{Q}/{v['pmc']}"],check=True)
    else:p=holen(B+v['bild']+'.jpg',f"{Q}/{v['bild']}.jpg")
    b=Image.open(p).convert('RGB')
    if 'pdfbild' in v and len(T)>1: # im PDF in Streifen zerlegt
        S=[Image.open(t).convert('RGB') for t in T];b=Image.new('RGB',(b.width,sum(s.height for s in S)));y=0
        for s in S:b.paste(s,(0,y));y+=s.height
    b=b.crop(box) if box else b;b.thumbnail((1536,1536));b.save(f'{Z}/fotos/{k}.jpg',quality=85)
    D[k]=dict(text=v['text'],autor=v['autor'],liz='CC BY '+v.get('liz','4.0'),lurl=f"https://creativecommons.org/licenses/by/{v.get('liz','4.0')}/",page=f"https://pmc.ncbi.nlm.nih.gov/articles/{v['pmc']}/",quelle='PubMed Central',art='Ausschnitt' if v['box'] else '',w=b.width,h=b.height)
    if 'kurz' in v:D[k]['kurz']=v['kurz']
json.dump(D,open(Z+'/fotos.json','w'),ensure_ascii=False,indent=1);print(len(D),'Fotos')
