/* ---------- Wetter in der Luft: Bausteine fuer alle Stoffe ----------
   Wolkenschatten, die ueber die Haenge wandern, und ein Nebelmeer mit fester Oberkante. Beides rechnet die Grafikkarte beim Zeichnen mit,
   ohne Bilder und ohne zusaetzliche Durchgaenge. Solange das Wetter klar ist, ueberspringt sie es.
   Die Werte setzt stimmung.js. Es sind gewoehnliche Objekte: three.js reicht sie an alle Stoffe weiter, statt sie zu kopieren */
const WETT={/* Schatten: Versatz x y, Schwelle, Staerke (0 aus) */w:{x:0,y:0,z:.5,w:0},/* Nebelmeer: Hoehe der Oberkante, 1 durch Weichheit, Dichte je Meter, an */n:{x:0,y:.03,z:.012,w:0},/* Triebschnee: Staerke, Weg laengs, Richtung x y */t:{x:0,y:0,z:1,w:0}};
/* Stirnlampe, siehe stirnlampe.js: Ort und Richtung im Kamerasystem, p.w ist die Staerke (0 aus). Dieselbe Weitergabe wie beim Wetter */
const LAMPE={p:{x:0,y:0,z:0,w:0},r:{x:0,y:0,z:-1,w:0},f:{x:13.6,y:12.6,z:10.9}},LAMPE_=()=>({lamP:{value:LAMPE.p},lamR:{value:LAMPE.r},lamF:{value:LAMPE.f}}),LAMPE_GL=`uniform vec4 lamP,lamR;uniform vec3 lamF;
/* p im Kamerasystem: heller Kern von 10 Grad, weicher Hof bis 40 Grad */float lampe_(vec3 p){vec3 L=p-lamP.xyz;float d2=dot(L,L),d=sqrt(d2),c=dot(L,lamR.xyz)/max(d,.02);return lamP.w*(.72*smoothstep(.90,.988,c)+.28*smoothstep(.70,.95,c))*smoothstep(70.,14.,d)*smoothstep(.25,1.3,d)*.48/(1.+d2*.0034);}
`;
/* Boeenfeld fuer den Triebschnee, ueberall dasselbe: breite Fronten, die mit dem Wind ueber die Haenge laufen, dazwischen ist Ruhe.
   p Ort in Windrichtung und quer dazu, w Weg des Windes, k Staerke 0 bis 1 */const BOE_GL=`float boef_(sampler2D r_,vec2 p,float w,float k){float a=textureLod(r_,vec2(p.x-w*2.1,p.y*.55)/260.,3.).r*.60+textureLod(r_,vec2(p.x-w*2.5+70.,p.y*.85)/88.,2.5).r*.40;/* leichter Wind: ein Zehntel der Haenge, Sturmboee: gut die Haelfte */float t=.535-.122*k;return smoothstep(t,t+.12,a)*smoothstep(0.,.25,k);}
`;
const WETT_GL=`uniform vec4 stW,stN;
float stH_(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float stR_(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(stH_(i),stH_(i+vec2(1.,0.)),f.x),mix(stH_(i+vec2(0.,1.)),stH_(i+vec2(1.,1.)),f.x),f.y);}
float wolke_(vec2 p){vec2 q=p/640.+stW.xy;float n=stR_(q)*.60+stR_(q*2.3+7.1)*.28+stR_(q*5.3+3.)*.12;return 1.-stW.w*smoothstep(stW.z-.05,stW.z+.09,n);}
/* wie viel Nebel zwischen Auge und Punkt liegt: die Dichte ist unter der Oberkante gleich und laeuft darueber weich aus, darum geht es ohne Schritte */
float stL_(float z){return log(1.+exp(min((stN.x-z)*stN.y,80.)))/stN.y;}
float meerw_(vec2 q,float e){return stR_(q/1450.+stW.xy)*.34+stR_(q/430.+stW.xy*2.)*.36+stR_(q/140.-stW.xy*3.)*.20*(1.-smoothstep(1800.,5200.,e))+.10*stR_(q/42.)*(1.-smoothstep(350.,1500.,e));}
vec3 nebelmeer_(vec3 c,vec3 p,vec3 a,vec3 f){float d=distance(p,a),wo=(stR_(p.xy/340.+stW.xy*1.7)-.5)*64.+(stR_(p.xy/95.-stW.xy*2.3)-.5)*26.,zp=p.z-wo,dz=a.z-zp,m=abs(dz)<1.?1./(1.+exp(clamp((a.z-stN.x)*stN.y,-60.,60.))):(stL_(zp)-stL_(a.z))/dz,k=1.-exp(-stN.z*d*m);if(k<.004)return c;
 /* von oben gesehen zeigt die Decke Wogen: dort, wo der Blick eintaucht */float ob=smoothstep(stN.x-10.,stN.x+60.,a.z),t=clamp((a.z-stN.x)/max(dz,1.),0.,1.);vec2 q=mix(a.xy,p.xy,t);float e=d*t,w=meerw_(q,e);
 return mix(c,f*mix(vec3(1.),mix(vec3(.66,.75,.90),vec3(1.10,1.09,1.06),smoothstep(.24,.62,w)),ob*stN.w*(1.-.45*smoothstep(3500.,12000.,e))),k);}
`;
{const C=THREE.ShaderChunk;
C.fog_pars_vertex=`#ifdef USE_FOG
varying float vFogDepth;
varying vec3 vWelt_;
#ifndef SCHNEE_
varying float vWol_;
#endif
${WETT_GL}
#endif`;
C.fog_vertex=`#ifdef USE_FOG
vFogDepth=-mvPosition.z;vWelt_=cameraPosition+mvPosition.xyz*mat3(viewMatrix);
#ifndef SCHNEE_
vWol_=stW.w>0.?wolke_(vWelt_.xy):1.;
#endif
#endif`;
C.fog_pars_fragment=C.fog_pars_fragment.replace('varying float vFogDepth;',`varying float vFogDepth;
varying vec3 vWelt_;
#ifndef SCHNEE_
varying float vWol_;
#endif
${WETT_GL}`);
C.fog_fragment=C.fog_fragment.replace(/#endif\s*$/,'if(stN.w>.5)gl_FragColor.rgb=nebelmeer_(gl_FragColor.rgb,vWelt_,cameraPosition,fogColor);\n#endif');
for(const k in THREE.ShaderLib){const u=THREE.ShaderLib[k].uniforms;if(u?.fogColor){u.stW={value:WETT.w};u.stN={value:WETT.n}}if(u?.directionalLights)Object.assign(u,LAMPE_())}
C.lights_pars_begin=LAMPE_GL+C.lights_pars_begin}
