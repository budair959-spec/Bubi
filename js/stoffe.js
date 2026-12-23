// Oberflächen: ein PBR-Material für alle Gewebe. Farbe, Gewebeart, Verdeckung und Faserkoordinate kommen
// je Eckpunkt aus den Netzen; feine Struktur (Poren, Faserbündel, Körnung) rechnet der Shader dazu.
import * as T from 'three';
// Reihenfolge wie "arten" in daten/atlas.json
export const ART={bone:0,cartilage:1,muscle:2,tendon:3,ligament:4,fascia:5,artery:6,vein:7,nerve:8,organ:9,gland:10,mucosa:11,brain:12,skin:13,lymph:14,fluid:15,eye:16,tooth:17,insertion:18,hair:19,other:20};
const RAUSCHEN=`
uint mischen(uvec3 q){uvec3 v=q*uvec3(1597334673u,3812015801u,2798796415u);uint h=v.x^v.y^v.z;h=(h^(h>>16u))*2246822519u;return h^(h>>13u);}
float wuerfel(ivec3 i){return float(mischen(uvec3(i+ivec3(1048576)))&0xffffu)/65535.;}
// Wertrauschen mit Ableitung: xyz = Gradient, w = Wert 0..1
vec4 rauschen(vec3 x){ivec3 i=ivec3(floor(x));vec3 w=fract(x),u=w*w*w*(w*(w*6.-15.)+10.),du=30.*w*w*(w*(w-2.)+1.);
 float a=wuerfel(i),b=wuerfel(i+ivec3(1,0,0)),c=wuerfel(i+ivec3(0,1,0)),d=wuerfel(i+ivec3(1,1,0)),e=wuerfel(i+ivec3(0,0,1)),f=wuerfel(i+ivec3(1,0,1)),g=wuerfel(i+ivec3(0,1,1)),h=wuerfel(i+ivec3(1,1,1));
 float k1=b-a,k2=c-a,k3=e-a,k4=a-b-c+d,k5=a-c-e+g,k6=a-b-e+f,k7=-a+b+c-d+e-f-g+h;
 return vec4(du*vec3(k1+k4*u.y+k6*u.z+k7*u.y*u.z,k2+k5*u.z+k4*u.x+k7*u.z*u.x,k3+k6*u.x+k5*u.y+k7*u.x*u.y),a+k1*u.x+k2*u.y+k3*u.z+k4*u.x*u.y+k5*u.y*u.z+k6*u.z*u.x+k7*u.x*u.y*u.z);}
`;
const KOPF_V=`attribute vec4 farbe;attribute vec4 teil;uniform sampler2D zustand;
varying vec4 vF;varying vec3 vP;varying vec4 vI;
#ifdef FASER
attribute vec3 faser;varying vec3 vS;
#endif
vec4 lage(){float n=teil.z+teil.w*256.;return texelFetch(zustand,ivec2(int(n)&63,int(n)>>6),0);}
`;
export class Stoffe{
  constructor(){this.u={zustand:{value:null},fein:{value:1},bild:{value:0},umgebung:{value:1},akzent:{value:new T.Color('#ff4f7d')},schnitt:{value:0}};this.alle={}}
  // art: normal | faser | klar
  holen(art,fein){const k=art+(fein?'+':'');if(this.alle[k])return this.alle[k];
    const m=new T.MeshStandardMaterial({color:'#ffffff',roughness:.5,metalness:0,side:T.DoubleSide});
    if(art==='klar')Object.assign(m,{transparent:true,opacity:.24,depthWrite:false,roughness:.04});
    if(art==='ansatz')Object.assign(m,{polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6});
    m.defines={};if(art==='faser')m.defines.FASER=1;if(fein)m.defines.FEIN=1;
    m.onBeforeCompile=s=>{Object.assign(s.uniforms,this.u);
      s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+KOPF_V)
        .replace('#include <project_vertex>',`#include <project_vertex>
        vec4 z=lage();vF=vec4(pow(farbe.rgb,vec3(2.2)),farbe.a);vP=position;vI=vec4(teil.x/255.,teil.y,z.g,z.b);
        #ifdef FASER
        vS=faser;
        #endif
        if(z.r>.5)gl_Position=vec4(2.,2.,2.,1.);`);
      s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
        varying vec4 vF;varying vec3 vP;varying vec4 vI;uniform float fein,bild;uniform vec3 akzent;
        #ifdef FASER
        varying vec3 vS;
        #endif
        ${RAUSCHEN}
        float glanz_=.5;vec2 dH=vec2(0.);
        // eine Rauschlage: Koordinate q, Frequenz f (1/m), Höhe h (m); blendet aus, bevor sie flimmert
        float lage(vec3 q,float f,float h){vec3 dx=dFdx(q)*f,dy=dFdy(q)*f;float a=1.-smoothstep(.25,.8,max(length(dx),length(dy)));if(a<=0.)return .5;vec4 n=rauschen(q*f);dH+=a*h*vec2(dot(n.xyz,dx),dot(n.xyz,dy));return mix(.5,n.w,a);}
        vec3 oberflaeche(vec3 c){int k=int(vI.y+.5);float w=vF.a;
          float g=rauschen(vP*38.).w;
          if(k==0||k==17){ // Knochen, Zahn
            glanz_=k==17?.16:.56;c*=mix(.93,1.05,g);
            #ifdef FEIN
            if(k==0){float p=lage(vP,1300.,.00007*(1.-w)),q=lage(vP,300.,.00010*(1.-w));c*=mix(1.,.86+.26*p,1.-w);c=mix(c,c*vec3(.93,.86,.74),(1.-w)*smoothstep(.55,.9,q)*.5);}
            #endif
            glanz_=mix(glanz_,.24,w);
            c=mix(c*vec3(.86,.74,.58),c,smoothstep(.05,.75,vI.x));
          }else if(k==2){ // Muskel, w = Sehnenanteil
            glanz_=mix(.46,.36,w);
            #ifdef FASER
            float b1=rauschen(vS*180.).w;c*=mix(.88,1.1,b1);
            #ifdef FEIN
            float a=lage(vS,1700.,.00016),b=lage(vS,620.,.0004);
            vec3 hell=mix(c,vec3(.83,.66,.58),.5);
            c=mix(c*mix(.72,1.2,a),hell,smoothstep(.60,.86,b)*.42*(1.-w));c*=mix(.86,1.1,b);
            c=mix(c,vF.rgb*mix(.86,1.08,a),w);
            #endif
            #endif
          }else if(k==3||k==4||k==5){glanz_=.42;c*=mix(.94,1.04,g);
            #ifdef FEIN
            c*=.93+.14*lage(vP,900.,.00012);
            #endif
          }else if(k==6||k==7){glanz_=.33;
            #ifdef FEIN
            c*=.95+.1*lage(vP,700.,.00005);
            #endif
          }else if(k==8||k==14){glanz_=.44;
            #ifdef FEIN
            c*=.93+.14*lage(vP,1300.,.00006);
            #endif
          }else if(k==9||k==11||k==10){glanz_=.31;c*=mix(.9,1.08,g);
            #ifdef FEIN
            float a=lage(vP,520.,k==10?.00055:.00016),b=lage(vP,1500.,.00005);c*=(k==10?.82:.92)+(k==10?.34:.15)*a;c*=.95+.1*b;
            #endif
          }else if(k==12){glanz_=.36;c*=mix(.93,1.05,g);
            #ifdef FEIN
            c*=.95+.1*lage(vP,800.,.00008);
            #endif
          }else if(k==13){glanz_=.52;
            #ifdef FEIN
            c*=.96+.08*lage(vP,1400.,.00008);c=mix(c,c*vec3(1.05,.93,.9),lage(vP,45.,0.)*.7);
            #endif
          }else if(k==16){glanz_=.07;}else if(k==1){glanz_=.3;}else if(k==15){glanz_=.05;}
          return c;}`)
        .replace('#include <color_fragment>',`#include <color_fragment>
        float geist=vI.w;if(geist>.6&&fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*mod(bild,64.),vec2(.06711056,.00583715))))>.17)discard;
        diffuseColor.rgb*=oberflaeche(vF.rgb);
        if(geist>.2&&geist<.6)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1)))*vec3(1.02,1.,.96),.45);
        diffuseColor.rgb=mix(diffuseColor.rgb,akzent*(.35+.9*dot(diffuseColor.rgb,vec3(.33))),vI.z*.78);`)
        .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(glanz_+(1.-vI.x)*.18,.05,1.);')
        .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        #ifdef FEIN
        {vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float de=dot(sx,r1);vec3 gr=sign(de)*(dH.x*r1+dH.y*r2);normal=normalize(abs(de)*normal+gr*fein);}
        #endif`)
        .replace('#include <aomap_fragment>',`{float ao=mix(.32,1.,vI.x);reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao*ao;reflectedLight.directDiffuse*=mix(.72,1.,vI.x);reflectedLight.directSpecular*=vI.x;}`)
        .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=akzent*vI.z*.10;');
      };
    m.customProgramCacheKey=()=>k;return this.alle[k]=m}
  // Schatten-Material, das ausgeblendete und durchscheinende Teile auslässt
  tiefe(){if(this.t)return this.t;const m=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});m.onBeforeCompile=s=>{s.uniforms.zustand=this.u.zustand;
      s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
      attribute vec4 teil;uniform sampler2D zustand;`).replace('#include <project_vertex>',`#include <project_vertex>
      {float n=teil.z+teil.w*256.;vec4 z=texelFetch(zustand,ivec2(int(n)&63,int(n)>>6),0);if(z.r>.5||z.b>.6)gl_Position=vec4(2.,2.,2.,1.);}`)};return this.t=m}
  // Nummernbild: welches Teil liegt an welchem Bildpunkt?
  nummer(){return this.n||(this.n=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{zustand:this.u.zustand},vertexShader:`attribute vec4 teil;uniform sampler2D zustand;varying vec2 c;void main(){c=teil.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);float n=teil.z+teil.w*256.;vec4 z=texelFetch(zustand,ivec2(int(n)&63,int(n)>>6),0);if(z.r>.5||z.b>.1)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:'varying vec2 c;void main(){gl_FragColor=vec4(floor(c+.5)/255.,0.,1.);}'}))}
  glas(){return this.g||(this.g=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{f:{value:new T.Color('#c9506f')},a:{value:.5}},vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform vec3 f;uniform float a;varying vec3 n,v;void main(){float k=pow(1.-abs(dot(normalize(n),normalize(v))),3.);gl_FragColor=vec4(f,k*a);}'}))}
}
