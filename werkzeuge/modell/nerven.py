"""Nervendicke: Das Quellmodell zeichnet mehrere Beinnerven und Armnerven viel zu dünn. Hier wird nur der Radius
angehoben, bis der Querschnitt dem veröffentlichten Mittelwert entspricht. Verlauf und Verzweigung bleiben unverändert."""
import numpy as np,trimesh
from scipy.sparse import coo_matrix
# Zielquerschnitt in mm² als (oben, unten)
B='https://journals.lww.com/md-journal/fulltext/2022/07010/cross_sectional_area_reference_values_for.22.aspx'
A='https://onlinelibrary.wiley.com/doi/full/10.1111/ene.14759';F='https://pmc.ncbi.nlm.nih.gov/articles/PMC7664720'
ZIEL={'median_nerve':(8.3,8.3,A),'ulnar_nerve':(6.6,5.2,A),'radial_nerve':(5.1,5.1,A),'tibial_nerve':(24.7,15.6,B),'common_fibular_nerve':(11.4,12.5,B),'superficial_fibular_nerve':(2.6,2.6,B),'deep_fibular_nerve':(2.1,2.1,B),'sural_nerve':(3.3,3.8,B),'lateral_femoral_cutaneous_nerve':(3.0,3.0,B),'femoral_nerve':(24.8,24.8,F)}
def radius(v,t):
    m=trimesh.Trimesh(v,t,process=False);n=m.vertex_normals;nn=0
    p=trimesh.proximity.max_tangent_sphere if 0 else None
    best=None
    for sg in(1,-1):
        o=v-n*sg*2e-5;loc,ri,_=m.ray.intersects_location(o,-n*sg,multiple_hits=False);d=np.full(len(v),np.nan);d[ri]=np.linalg.norm(loc-o[ri],axis=1)
        if best is None or np.isfinite(d).sum()>np.isfinite(best[0]).sum():best=(d,sg)
    d,sg=best;d[~np.isfinite(d)]=np.nanmedian(d);r=d/2;r=np.minimum(r,np.percentile(r,90))
    e=m.edges_unique;W=coo_matrix((np.ones(2*len(e)),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(len(v),)*2).tocsr();g=np.maximum(np.asarray(W.sum(1)).ravel(),1)
    for _ in range(4):r=.5*r+.5*(W@r)/g
    return r,n*sg
def flaeche(v,t):r,_=radius(v,t);return np.pi*np.median(r)**2*1e6
def dicker(name,v,t):
    b=name.split('.')[1][:-2];z=ZIEL.get(b)
    if not z:return v
    r,n=radius(v,t);h=(v[:,1]-v[:,1].min())/np.ptp(v[:,1]);soll=np.sqrt((z[1]+(z[0]-z[1])*h)/np.pi)*1e-3;k=np.maximum(soll/np.median(r),1);neu=np.minimum(r*k,soll*1.1);return v+n*np.maximum(neu-r,0)[:,None]
if __name__=='__main__':
    import pickle;R=pickle.load(open('netze.pkl','rb'))
    for b in ZIEL:
        r=R[f'nervous.{b}_r'];w=dicker(f'nervous.{b}_r',r['v'],r['t']);print(b,'vorher',round(flaeche(r['v'],r['t']),2),'nachher',round(flaeche(w,r['t']),2),'Ziel',ZIEL[b][:2],'grob',round(flaeche(r['ve'],r['te']),2),round(flaeche(dicker(f'nervous.{b}_r',r['ve'],r['te']),r['te']),2))
