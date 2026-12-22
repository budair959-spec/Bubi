# Packt die Netze (*.bin aus finish-model.py) als Base64-JSON nach daten/.  Aufruf: python3 daten-packen.py ./modell
import base64,glob,json,os,sys
Z=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','daten')
for p in glob.glob(os.path.join(sys.argv[1],'*.bin')):
    n=os.path.basename(p)[:-4]
    with open(os.path.join(Z,n+'.json'),'w') as f: json.dump(base64.b64encode(open(p,'rb').read()).decode(),f)
