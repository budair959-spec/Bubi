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
  constructor(){this.u={zustand:{value:null},fein:{value:1},bild:{value:0},natur:{value:1},akzent:{value:new T.Color('#ff4f7d')},schnitt:{value:0}};this.alle={}}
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
      s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_begin>',T.ShaderChunk.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap[^;]*;/,m=>m+' if ( UNROLLED_LOOP_INDEX == 0 ) schatten_ = directLight.color.g / max( directionalLight.color.g, 1e-4 );')).replace('#include <common>',`#include <common>
        float schatten_=1.;
        varying vec4 vF;varying vec3 vP;varying vec4 vI;uniform float fein,bild,natur;uniform vec3 akzent;
        #ifdef FASER
        varying vec3 vS;
        #endif
        ${RAUSCHEN}
        float glanz_=.5,nass_=0.,tief_=0.;vec3 rot_=vec3(1.,.28,.16);vec2 dH=vec2(0.);
        // eine Rauschlage: Koordinate q, Frequenz f (1/m), Höhe h (m); blendet aus, bevor sie flimmert
        float lage(vec3 q,float f,float h){vec3 dx=dFdx(q)*f,dy=dFdy(q)*f;float a=1.-smoothstep(.25,.8,max(length(dx),length(dy)));if(a<=0.)return .5;vec4 n=rauschen(q*f);dH+=a*h*vec2(dot(n.xyz,dx),dot(n.xyz,dy));return mix(.5,n.w,a);}
        // feine Äderchen: Grat eines verzerrten Rauschens, verzweigt sich von selbst. Nur Oberflächenmuster, keine benannten Gefäße
        float adern(vec3 q,float f){float s=max(length(dFdx(q)),length(dFdy(q)))*f;if(s>.5)return 0.;vec3 v=q+(rauschen(q*f*.6).xyz)*.16/f;float a=abs(rauschen(v*f).w-.5),b=abs(rauschen(v*f*2.3+7.).w-.5);float m=rauschen(q*f*.35+3.).w;
          return (1.-smoothstep(.0,.022+s*.35,a))*smoothstep(.35,.6,m)*.8+(1.-smoothstep(.0,.035+s*.5,b))*.35*smoothstep(.62,.4,m);}
        vec3 oberflaeche(vec3 c){int k=int(vI.y+.5);float w=vF.a;
          float g=rauschen(vP*38.).w,g2=rauschen(vP*140.+11.).w,fl=rauschen(vP*13.+5.).w;
          if(k==0||k==17){ // Knochen, Zahn
            glanz_=k==17?.16:.62;nass_=k==17?.5:.05;tief_=.25;rot_=vec3(1.,.72,.45);
            if(k==0){c=mix(c,vec3(dot(c,vec3(.33))),.18)*mix(.86,1.06,g*.6+g2*.4);c=mix(c,c*vec3(.90,.76,.58),smoothstep(.5,.8,fl)*.45*(1.-w));}
            #ifdef FEIN
            if(k==0){float p=lage(vP,1300.,.00009*(1.-w)),q=lage(vP,300.,.00014*(1.-w));c*=mix(1.,.82+.32*p,1.-w);c=mix(c,c*vec3(.86,.72,.56),(1.-w)*smoothstep(.45,1.,q)*.4);
              float l=lage(vP,900.,0.);c*=1.-.3*(1.-w)*smoothstep(.84,.93,l)*smoothstep(.45,.7,g);}
            #endif
            glanz_=mix(glanz_,.2,w);nass_=mix(nass_,.6,w);
            c=mix(c*vec3(.80,.62,.44),c,smoothstep(.05,.8,vI.x));
          }else if(k==2){ // Muskel, w = Sehnenanteil
            glanz_=mix(.5,.34,w);nass_=mix(.55,.45,w);tief_=.8;
            c=mix(vec3(dot(c,vec3(.33))),c,.84)*vec3(.88,.80,.80)*mix(.86,1.10,fl);
            #ifdef FASER
            float b1=rauschen(vS*180.).w;c*=mix(.78,1.16,b1);
            #ifdef FEIN
            float a=lage(vS,1700.,.00018),b=lage(vS,620.,.00045),d=lage(vS,3600.,.00005);
            vec3 hell=mix(c,vec3(.80,.60,.52),.55);
            c=mix(c*mix(.66,1.22,a)*mix(.86,1.12,d),hell,smoothstep(.62,.84,b)*.40*(1.-w));c*=mix(.84,1.12,b);
            // Reste der Muskelhülle: dünner, heller Schleier
            float hu=smoothstep(.55,.9,lage(vS,260.,.0002)*.75+a*.25)*smoothstep(.3,.7,fl);c=mix(c,vec3(.70,.50,.44),hu*.34*(1.-w));glanz_-=hu*.12;
            c=mix(c,mix(vF.rgb,vec3(.80,.76,.66),.35)*mix(.74,1.10,a)*mix(.92,1.05,d),w);
            #endif
            #endif
          }else if(k==3||k==4||k==5){glanz_=.38;nass_=.5;tief_=.4;rot_=vec3(1.,.6,.4);c*=mix(.86,1.06,g);
            #ifdef FEIN
            c*=.88+.2*lage(vP,900.,.00014);
            #endif
          }else if(k==6||k==7){glanz_=.34;nass_=.7;tief_=.7;
            vec3 echt=k==6?mix(vec3(.52,.20,.15),vec3(.66,.38,.29),g2):mix(vec3(.10,.065,.12),vec3(.20,.11,.16),g2);c=mix(c*.9,echt,natur);c*=mix(.85,1.1,g);
            #ifdef FEIN
            c*=.92+.16*lage(vP,700.,.00006);
            #endif
          }else if(k==8||k==14){glanz_=.42;nass_=.5;tief_=.5;rot_=vec3(1.,.6,.35);if(k==8)c=mix(c,vec3(.72,.62,.42),natur);c*=mix(.86,1.06,g2);
            #ifdef FEIN
            c*=.88+.2*lage(vP,1300.,.00008);
            #endif
          }else if(k==9||k==11||k==10){glanz_=.34;nass_=1.;tief_=.75;c*=mix(.76,1.14,g*.65+fl*.35);
            c=mix(c,c*vec3(1.12,.82,.78),smoothstep(.45,.8,g2)*.5);
            #ifdef FEIN
            float a=lage(vP,520.,k==10?.0006:.00018),b=lage(vP,1500.,.00006);c*=(k==10?.76:.88)+(k==10?.42:.22)*a;c*=.92+.14*b;
            float hell=smoothstep(.10,.32,dot(c,vec3(.33)));float ad=adern(vP,95.)*(k==10?.3:1.)*(1.-w);c=mix(c,mix(c*.45,vec3(.42,.06,.055),.55),ad*mix(.22,.55,hell));
            #endif
            if(w>.01){ // Fett in den Furchen des Herzens
              float kl=rauschen(vP*230.).w,ra=smoothstep(.42,.98,w+(g2-.5)*.16+(kl-.5)*.14)*.88;vec3 fe=mix(vec3(.72,.50,.25),vec3(.82,.66,.42),kl)*mix(.86,1.05,g);
              #ifdef FEIN
              fe*=.86+.24*lage(vP,330.,.0011*ra);fe=mix(fe,vec3(.55,.10,.07),adern(vP+.3,160.)*.35);
              #endif
              c=mix(c,fe,ra);rot_=mix(rot_,vec3(1.,.7,.35),ra);glanz_=mix(glanz_,.3,ra);}
          }else if(k==12){glanz_=.36;nass_=1.;tief_=.6;c*=mix(.84,1.08,g);c=mix(c,vec3(.66,.50,.43)*(.35+1.1*dot(c,vec3(.33))),.62);
            #ifdef FEIN
            c*=.92+.16*lage(vP,800.,.0001);c=mix(c,vec3(.36,.05,.06),adern(vP,75.)*.75);c*=mix(vec3(.80,.52,.50),vec3(1.),smoothstep(.1,.75,vI.x));
            #endif
          }else if(k==13){glanz_=.47;nass_=.10;tief_=1.;
            c=mix(vec3(dot(c,vec3(.33))),c,.86)*mix(.90,1.05,g);c=mix(c,c*vec3(1.04,.80,.74),smoothstep(.42,.75,fl)*.5);c=mix(c,c*vec3(.93,.97,.95),smoothstep(.5,.8,rauschen(vP*27.+9.).w)*.35);
            #ifdef FEIN
            float po=lage(vP,2600.,.00007),fa=lage(vP,900.,.00010),fk=lage(vP,330.,0.),fm=lage(vP,120.,0.);c*=.93+.10*po;c*=.95+.09*fa;c=mix(c,c*vec3(1.03,.86,.80),smoothstep(.45,.8,fm)*.45);c=mix(c,c*vec3(.72,.56,.46),smoothstep(.84,.93,fk)*.45);glanz_+=(po-.5)*.12;
            #endif
          }else if(k==16){glanz_=.06;nass_=1.;}else if(k==1){glanz_=.26;nass_=.7;tief_=.4;rot_=vec3(.9,.8,.7);c=mix(c,vec3(.66,.66,.60),.6)*mix(.9,1.04,g);}else if(k==15){glanz_=.05;nass_=.6;}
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
        .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
        #if NUM_DIR_LIGHTS>0
        {// Licht dringt ein und färbt den Schattenrand; darüber ein dünner Feuchtigkeitsfilm
          vec3 L=directionalLights[0].direction,Li=directionalLights[0].color;float nl=dot(normal,L),um=max(0.,(nl+.42)/1.42);
          reflectedLight.directDiffuse+=Li*RECIPROCAL_PI*diffuseColor.rgb*rot_*tief_*(um*um-max(nl,0.)*max(nl,0.))*.75*vI.x;
          if(nass_>0.){vec3 V=normalize(vViewPosition);float nv=max(dot(normal,V),0.),fr=.04+.96*pow(1.-nv,5.),br=mix(.13,.24,rauschen(vP*210.).w);
            #ifdef ENVMAP_TYPE_CUBE_UV
            reflectedLight.indirectSpecular+=nass_*fr*getIBLRadiance(V,normal,br)*1.3;
            #endif
            vec3 H=normalize(L+V);float nh=max(dot(normal,H),0.),a2=br*br*br*br,d=nh*nh*(a2-1.)+1.;reflectedLight.directSpecular+=min(nass_*.04*a2/(12.57*d*d*max(.12,mix(max(nl,nv),1.,.2))),2.5)*Li*max(nl,0.)*schatten_;}
        }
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
