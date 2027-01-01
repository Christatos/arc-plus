/* ---------- Bildaufbau: Licht, Himmel, Nachbearbeitung ----------
   Das Bild entsteht mit hohem Helligkeitsumfang in einem eigenen Puffer. Daraus kommen Umgebungsschatten in Ecken und unter dem Fahrer,
   ueberstrahlender Schnee, Sonnenstrahlen, Dunst zur Sonne hin und am Ende eine Tonwertkurve wie bei einer Kamera.
   Stufen: 3 hoch, 2 mittel (ohne Umgebungsschatten), 1 einfach (direkt auf die Leinwand). Auto waehlt nach Geraet und nimmt bei Ruckeln zurueck */
const GRAFIK=(()=>{let w=speich.lies('grafik','auto');if(!['auto',1,2,3].includes(w))w='auto';/* am Handy dort weitermachen, wo es zuletzt fluessig lief */const M=grob&&w=='auto'?speich.lies('leist',null):null,ok=M&&Date.now()-M.t<2592e5&&M.g>=.8&&M.g<=2;return{wahl:w,merk:ok?M:null,/* die einfache Stufe gilt drei Tage ab dem Tag, an dem sie noetig war, dann versucht er es wieder mit der schoeneren */einf:ok&&M.st==1&&Date.now()-(M.s||0)<2592e5?M.s:0,stufe:w=='auto'?(grob?(ok&&M.st==1&&Date.now()-(M.s||0)<2592e5?1:2):3):w}})();
/* Tonwertkurve: Farben laufen in hellen Stellen weich nach Weiss, Schatten behalten Farbe. Gilt auch fuer die einfache Stufe */
THREE.ShaderChunk.tonemapping_pars_fragment=THREE.ShaderChunk.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\([^}]*\}/,`vec3 CustomToneMapping(vec3 color){color*=toneMappingExposure;
 const mat3 ein=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);
 const mat3 aus=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);
 color=ein*mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*color;color=clamp((log2(max(color,vec3(1e-10)))+12.47393)/16.5,0.,1.);
 vec3 x2=color*color,x4=x2*x2;color=15.5*x4*x2-40.14*x4*color+31.96*x4-6.868*x2*color+.4298*x2+.1191*color-.00232;
 /* Blick: mehr Tiefe und Farbe */float l=dot(color,vec3(.2126,.7152,.0722));color=pow(max(color,vec3(0.)),vec3(1.36));color+=.035*exp(-11.*color);/* Streulicht: am Schnee ist Schwarz nie ganz schwarz */l=dot(color,vec3(.2126,.7152,.0722));color=max(vec3(0.),l+mix(.80,1.34,smoothstep(.03,.36,l))*(color-l));/* dunkle Stellen nicht noch bunter machen */
 color=aus*color;color=pow(max(vec3(0.),color),vec3(2.2));color=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*color;return clamp(color,0.,1.);}`);
R3.toneMapping=THREE.CustomToneMapping;
/* Zwei Schattenkarten: scharf um den Fahrer, eine zweite weit herum, damit auch Baeume, Felsen und Haeuser in der Ferne Schatten werfen */
{const a='#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )',c=THREE.ShaderChunk.lights_fragment_begin,i=c.indexOf(a),j=c.indexOf('#if ( NUM_RECT_AREA_LIGHTS');
/* Der Sicherheitsabstand gegen Streifen schneidet am Schnee den Schatten von Ski und Schuhen weg: streift die Sonne flach ueber den Hang, fehlt der untere halbe Meter, und der Fahrer scheint zu fliegen.
   Der Schnee wirft selbst keinen Schatten auf sich (das schattenwerfende Gelaende liegt tiefer), er braucht den Abstand nicht */
THREE.ShaderChunk.shadowmap_vertex=THREE.ShaderChunk.shadowmap_vertex.replace('directionalLightShadows[ i ].shadowNormalBias','(directionalLightShadows[ i ].shadowNormalBias*SNB_(UNROLLED_LOOP_INDEX))').replace(/^/,'#ifdef SCHNEE_\n#define SNB_(k) float(k)\n#else\n#define SNB_(k) 1.\n#endif\n');
THREE.ShaderChunk.lights_fragment_begin=c.slice(0,i)+`#ifdef SCHNEE_
#define SB_ .12
#else
#define SB_ 1.
#endif
${a}
 DirectionalLight directionalLight=directionalLights[0];getDirectionalLightInfo(directionalLight,directLight);
 #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
 if(directLight.visible&&receiveShadow){vec2 q_=abs(vDirectionalShadowCoord[0].xy/vDirectionalShadowCoord[0].w-.5)*2.;float k_=max(q_.x,q_.y),s_=1.;
  #if NUM_DIR_LIGHT_SHADOWS>1
  if(k_>.86)s_=getShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,directionalLightShadows[1].shadowBias,directionalLightShadows[1].shadowRadius,vDirectionalShadowCoord[1]);{/* zur Grenze hin sanft auslaufen: Mitte und Halbmesser reisen in der Farbe des zweiten Lichts mit, es leuchtet selbst nie */vec3 m_=directionalLights[1].color;s_=mix(s_,1.,smoothstep(.62,1.,length(vDirectionalShadowCoord[1].xy-m_.xy)/max(m_.z,1e-4)));}
  #endif
  if(k_<1.)s_=mix(getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowBias*SB_,directionalLightShadows[0].shadowRadius,vDirectionalShadowCoord[0]),s_,smoothstep(.86,1.,k_));
  directLight.color*=s_;}
 #endif
 #if defined(USE_FOG)&&!defined(SCHNEE_)
 directLight.color*=vWol_;
 #endif
 RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
#endif
/* Stirnlampe: zum Umgebungslicht, denn das direkte Licht wird im Bergschatten ausgeblendet */if(lamP.w>0.){float l_k=lampe_(geometryPosition);if(l_k>.002)reflectedLight.indirectDiffuse+=lamF*l_k*(.30+.70*saturate(dot(geometryNormal,normalize(lamP.xyz-geometryPosition))))*BRDF_Lambert(material.diffuseColor);}
`+c.slice(j)}
const SO2=new THREE.DirectionalLight('#fff',1);SO2.visible=true;SO2.castShadow=true;{const r=grob?230:330,k=SO2.shadow.camera;k.left=k.bottom=-r;k.right=k.top=r;k.near=1;k.far=1500;SO2.shadow.mapSize.set(grob?2048:3072,grob?2048:3072);SO2.shadow.bias=-.00055;SO2.shadow.normalBias=.55;SO2.shadow.radius=1;SO2.shadow.autoUpdate=false;SO2.r=r}SZ.add(SO2,SO2.target);
/* ---------- Himmel: Verlauf nach Sonnenstand, Sonnenscheibe, Schleierwolken ---------- */
{const alt=HK.material.uniforms;alt.rn=RAUSCH;alt.zeit={value:0};alt.wo={value:.8};alt.boden={value:new THREE.Color(0,0,0)};alt.scheibe={value:1};/* fuer die Stimmungen: Haufenwolken (Schwelle, Zug, Weichheit, Staerke), Mond (Richtung, Groesse), Nebel vor dem Himmel (Farbe, Staerke), Hochnebel unter dem Horizont */alt.kum={value:new THREE.Vector4(.5,0,.1,0)};alt.kuf={value:new THREE.Color(1,1,1)};alt.mon={value:new THREE.Vector4(0,0,1,0)};alt.vorn={value:new THREE.Vector4(1,1,1,0)};alt.meer={value:0};/* Eiskristalle in der Luft: Ring um die Sonne, siehe stimmung.js */alt.hal={value:0};alt.stW={value:WETT.w};alt.stN={value:WETT.n};HK.material.dispose();
HK.material=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:alt,/* ganz hinten: so darf er nach dem Gelaende kommen, siehe renderOrder */vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}',
fragmentShader:WETT_GL+`varying vec3 d;uniform vec3 so,oben,unten,warm,boden;uniform float tief,zeit,wo,scheibe,meer,hal;uniform vec4 kum,mon,vorn;uniform vec3 kuf;uniform sampler2D rn;
float w_(vec2 p){return texture2D(rn,p).r*.5+texture2D(rn,p*2.13+.31).r*.27+texture2D(rn,p*4.7+.7).r*.15+texture2D(rn,p*10.3).r*.08;}
void main(){vec3 e=normalize(d);float h=clamp(e.z,0.,1.);float s=max(dot(e,so),0.),a=dot(normalize(e.xy+1e-5),normalize(so.xy+1e-5))*.5+.5;
 vec3 c=mix(unten,oben,1.-exp(-h*3.4));c=mix(c,unten*1.12,exp(-h*17.)*.65);c=mix(c,warm*.9,tief*exp(-h*6.)*(.2+.8*a*a));
 /* Streulicht um die Sonne */c+=warm*(pow(s,6.)*.10+pow(s,32.)*.20+pow(s,220.)*.9);
 /* Schleierwolken, vom Wind gezogen */vec2 q=e.xy/(h+.16);vec2 z=vec2(q.x*.8+q.y*.6,q.y*.8-q.x*.6);vec2 v=vec2(w_(z*.05+zeit*.0004),w_(z*.05+.5))-.5;float n=w_(vec2(z.x*.045,z.y*.13)+v*.30+zeit*.0009),m=w_(z*.021+.17+zeit*.0003);
 float k=smoothstep(.50,.82,n*.62+m*.52)*smoothstep(.02,.22,h)*wo;vec3 wf=mix(unten*1.5,warm*1.15,.45+.4*s)+warm*pow(s,14.)*1.4;c=mix(c,wf,k*.72);
 c+=warm*scheibe*(smoothstep(.99985,.99994,s)*60.+pow(s,3000.)*5.)*(1.-k*.75);
 if(hal>0.&&e.z>-.03){/* Halo: sechseckige Eisplaettchen lenken das Licht um mindestens 22 Grad ab. Innen scharf und roetlich, nach aussen weich und blaeulich weiss.
   Liegen sie waagrecht in der Luft, leuchten links und rechts auf Sonnenhoehe zwei Nebensonnen mit Schweif. w_1 und da in Grad */
  float w1=acos(clamp(dot(e,so),-1.,1.))*57.296,cE=max(length(so.xy),.2);if(w1<48.){float ze=(asin(clamp(e.z,-1.,1.))-asin(clamp(so.z,-1.,1.)))*57.296,da=acos(clamp(dot(normalize(e.xy+1e-6),normalize(so.xy+1e-6)),-1.,1.))*57.296*cE;const vec3 RG=vec3(21.55,21.95,22.45);
   vec3 x1=vec3(w1)-RG,ri=smoothstep(vec3(-.55),vec3(.35),x1)*exp(-max(x1,0.)*vec3(.62,.50,.42));
   vec3 x2=vec3(da)-RG,ns=smoothstep(vec3(-.45),vec3(.30),x2)*(exp(-max(x2,0.)*1.15)+.16*exp(-max(x2,0.)*.20))*exp(-ze*ze/1.3);
   /* Lichtsaeule ueber und unter tiefer Sonne, Beruehrungsbogen oben am Ring */float sa=exp(-da*da/.55)*exp(-abs(ze)/5.5)*(1.-smoothstep(.10,.28,so.z)),bo=exp(-pow(abs(da)/7.,2.))*exp(-pow((ze-22.2-da*da*.018)/.55,2.))*(1.-smoothstep(.25,.55,so.z));
   /* innerhalb des Rings ist der Himmel ein wenig dunkler */c*=1.-hal*.07*(1.-smoothstep(20.5,22.2,w1))*smoothstep(3.,9.,w1);
   c+=hal*mix(warm,vec3(1.,.98,.95)*dot(warm,vec3(.3,.6,.1)),.45)*(ri*.165*(.85+.3*w_(e.xy*1.7+zeit*.002))+ns*.95+sa*.20+vec3(bo)*.17)*(1.-k*.35)*smoothstep(-.03,.03,e.z);}}
 if(mon.w>0.){/* Vollmond mit dunklen Meeren und Hof */vec3 mx=normalize(cross(mon.xyz,vec3(0.,0.,1.))),my=cross(mx,mon.xyz);vec2 mq=vec2(dot(e,mx),dot(e,my))/(.0125*mon.w);float mr=length(mq),ms=max(dot(e,mon.xyz),0.),mf=w_(mq*.055+.62)*.6+w_(mq*.16+.2)*.4;c+=vec3(1.,.96,.88)*(smoothstep(1.,.93,mr)*step(0.,dot(e,mon.xyz))*(1.15-.80*smoothstep(.47,.60,mf))*(1.-.22*mr*mr)*(1.-k*.6)*1.05+vec3(.80,.90,1.10)*(pow(ms,2600.)*.10+pow(ms,180.)*.030+pow(ms,18.)*.014));}
 if(kum.w>0.){/* Haufenwolken: zur Sonne hin hell, unten blaugrau, duenne Raender leuchten im Gegenlicht */vec2 kq=e.xy/(h+.24)*.150+vec2(kum.y,kum.y*.4);
#define KW_(p) (texture2D(rn,p).r*.52+texture2D(rn,(p)*2.3+.31).r*.26+texture2D(rn,(p)*5.1+.7).r*.14+texture2D(rn,(p)*11.7).r*.08)
 float kn=KW_(kq),kd=smoothstep(kum.x,kum.x+kum.z,kn)*smoothstep(.015,.11,h)*kum.w;if(kd>.004){vec2 kv=so.xy*.026+vec2(0.,0.);float k2=KW_(kq+kv),kl=clamp(.70+(kn-k2)*6.-smoothstep(kum.x+kum.z*.7,kum.x+kum.z*2.4,kn)*.50,0.,1.);vec3 kc=mix(mix(unten,oben,.30)*.72+.05,kuf,kl)+warm*pow(s,12.)*1.1*(1.-kd*.7);c=mix(c,kc,kd*(1.-.35*exp(-h*9.)));}}
 if(meer>0.)/* Dunst ueber dem Nebelmeer: der Rand geht weich in den Himmel ueber, vor allem bei Nacht */c=mix(c,mix(unten*1.02,vorn.rgb,.45),meer*.78*exp(-max(e.z,0.)*24.));
 if(meer>0.&&e.z<.03){/* die Nebeldecke bis zum Horizont, dieselben Wogen wie ueber dem Gelaende */float mt=max(cameraPosition.z-stN.x,1.)/max(-e.z,.0008);vec2 mq=cameraPosition.xy+e.xy*mt;vec3 mc=vorn.rgb*mix(vec3(.66,.75,.90),vec3(1.10,1.09,1.06),smoothstep(.24,.62,meerw_(mq,mt)));mc=mix(mc,mix(unten*1.02,vorn.rgb,.45),1.-exp(-mt/26000.));c=mix(c,mc,meer*smoothstep(.006,-.004,e.z));}c=mix(c,vorn.rgb,vorn.w);
 if(e.z<0.)c=mix(c,boden,smoothstep(0.,-.05,e.z)*step(.0001,boden.r));gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`});
/* Der Himmel kommt nach allem Undurchsichtigen. Vorher wurde er zuerst ueber das ganze Bild gerechnet und dann zu zwei Dritteln vom Gelaende zugedeckt */HK.renderOrder=60}
/* ---------- Spiegelung der Umgebung auf Helm, Brille, Ski und Stoff ---------- */
const UMGEB=(()=>{const P=new THREE.PMREMGenerator(R3),S=new THREE.Scene(),m=HK.material.clone();m.uniforms={...HK.material.uniforms,boden:{value:new THREE.Color()},scheibe:{value:0}};const k=new THREE.Mesh(new THREE.SphereGeometry(20,24,16),m);S.add(k);let rt=null,w=0;
 return{/* dasselbe fuer eine andere Szene, siehe stilstudio.js */bild:Z=>P.fromScene(Z,.02,.1,100),/* Shader dafuer als erstes: kaemen sie erst hinter denen des Bergs dran, stuende das Bild so lange */vor(){if(rt||w)return;w=1;P.fromScene(S,.02,.1,100).dispose()},neu(){const L=SP.licht;if(!L)return;/* Schnee unter und neben ihm wirft das meiste Licht zurueck */const b=m.uniforms.boden.value;b.copy(SO.color).multiplyScalar(SO.intensity/Math.PI*.8*Math.max(.12,L.z)).add(new THREE.Color().copy(HIM.color).multiplyScalar(HIM.intensity*.22));const n=P.fromScene(S,.02,.1,100);SZ.environment=n.texture;rt?.dispose();rt=n},bald(){clearTimeout(w);w=setTimeout(()=>this.neu(),SZ.environment?160:0)}}})();
/* ---------- Nachbearbeitung ---------- */
const BILD=(()=>{const ok=R3.extensions.has('EXT_color_buffer_float')||R3.extensions.has('EXT_color_buffer_half_float');if(!ok&&GRAFIK.stufe>1)GRAFIK.stufe=1;
 const V='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',K=new THREE.OrthographicCamera(-1,1,1,-1,0,1),Q=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),S=new THREE.Scene();Q.frustumCulled=false;S.add(Q);
 const M=(f,u)=>new THREE.ShaderMaterial({vertexShader:V,fragmentShader:'varying vec2 u;\n'+f,uniforms:u,depthTest:false,depthWrite:false,toneMapped:false}),v=x=>({value:x}),ziel=(o={})=>new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,...o});
 let A=null,W=0,H=0,ste=0;const B=[],AO=[ziel({type:THREE.UnsignedByteType}),ziel({type:THREE.UnsignedByteType})],ST=ziel();
 const proj=v(new THREE.Matrix4()),pinv=v(new THREE.Matrix4()),td=v(null),px=v(new THREE.Vector2());
 const HEIL_='vec3 heil_(vec3 c){return vec3(c.r>0.?min(c.r,9000.):0.,c.g>0.?min(c.g,9000.):0.,c.b>0.?min(c.b,9000.):0.);}\n',LAGE_=`uniform sampler2D td;uniform mat4 pinv;float ti_(vec2 p){return texture2D(td,p).x;}vec3 ort_(vec2 p,float z){vec4 q=pinv*vec4(vec3(p,z)*2.-1.,1.);return q.xyz/q.w;}\n`;
 /* Umgebungsschatten: wie viel Himmel sieht jede Stelle, aus der Tiefe geschaetzt */
 const mAO=M(LAGE_+`uniform mat4 proj;uniform vec2 px;void main(){float z=ti_(u);if(z>=1.){gl_FragColor=vec4(1.);return;}vec3 p=ort_(u,z);float d=-p.z;if(d>140.){gl_FragColor=vec4(1.);return;}
  vec3 a=ort_(u+vec2(px.x,0.),ti_(u+vec2(px.x,0.)))-p,b=p-ort_(u-vec2(px.x,0.),ti_(u-vec2(px.x,0.))),c=ort_(u+vec2(0.,px.y),ti_(u+vec2(0.,px.y)))-p,e=p-ort_(u-vec2(0.,px.y),ti_(u-vec2(0.,px.y)));
  vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));float R=mix(.42,2.6,smoothstep(5.,45.,d)),r=min(R*proj[1][1]/d*.5,.12),w=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,o=0.;
  for(int i=0;i<12;i++){float t=(float(i)+.5)/12.,g=w+float(i)*2.39996;vec2 q=u+vec2(cos(g)*proj[0][0]/proj[1][1],sin(g))*r*sqrt(t)*1.;vec3 s=ort_(q,ti_(q))-p;float l=dot(s,s),k=dot(s,n)-.015-.0016*d;o+=max(0.,k)/sqrt(l+1e-4)*smoothstep(1.,.35,l/(R*R));}
  o=.16+.84*clamp(1.-o/12.*2.6,0.,1.);gl_FragColor=vec4(mix(o,1.,smoothstep(80.,140.,d)));}`,{td,pinv,proj,px}),
 mWe=M(LAGE_+`uniform sampler2D t;uniform vec2 ri;void main(){float z=ort_(u,ti_(u)).z,s=0.,g=0.;for(int i=-3;i<=3;i++){vec2 q=u+ri*float(i);float y=ort_(q,ti_(q)).z,k=exp(-abs(y-z)/(.05+.012*abs(z))*2.)*(1.-abs(float(i))*.17);s+=texture2D(t,q).r*k;g+=k;}gl_FragColor=vec4(s/g);}`,{td,pinv,t:v(null),ri:v(new THREE.Vector2())}),
 /* Ein einziger ungueltiger Bildpunkt wuerde sonst ueber den Lichtsaum zu einem grossen Blitz */mAb=M(HEIL_+'uniform sampler2D t;uniform vec2 px;uniform float erst,ex;void main(){vec3 s=vec3(0.);float g=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec3 c=min(heil_(texture2D(t,u+px*vec2(i,j)*1.2).rgb),vec3(40.));float k=(i==0?2.:1.)*(j==0?2.:1.);if(erst>.5){float l=max(c.r,max(c.g,c.b))*ex;c*=smoothstep(1.7,4.2,l);k/=1.+l*.25;}s+=c*k;g+=k;}gl_FragColor=vec4(s/g,1.);}',{t:v(null),px:v(new THREE.Vector2()),erst:v(0),ex:v(1)}),
 mAuf=M('uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 s=texture2D(t,u).rgb*4.;s+=(texture2D(t,u+px*vec2(1.,0.)).rgb+texture2D(t,u-px*vec2(1.,0.)).rgb+texture2D(t,u+px*vec2(0.,1.)).rgb+texture2D(t,u-px*vec2(0.,1.)).rgb)*2.;s+=texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb;gl_FragColor=vec4(s/16.*k,1.);}',{t:v(null),px:v(new THREE.Vector2()),k:v(1)}),
 /* Strahlen: der helle Himmel um die Sonne, von allem davor unterbrochen */
 mSt=M(HEIL_+'uniform sampler2D t,td;uniform vec2 so;void main(){vec2 d=(so-u)/20.;vec2 p=u+d*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));vec3 s=vec3(0.);float w=1.;for(int i=0;i<20;i++){if(texture2D(td,p).x>=1.){vec2 e=(p-so)*vec2(1.6,1.);s+=max(min(heil_(texture2D(t,p).rgb),vec3(3.))-.35,0.)*w*exp(-dot(e,e)*9.);}w*=.965;p+=d;}gl_FragColor=vec4(s/20.,1.);}',{t:v(null),td,so:v(new THREE.Vector2())}),
 mEnd=M(LAGE_+HEIL_+THREE.ShaderChunk.tonemapping_pars_fragment.replace('uniform float toneMappingExposure;','uniform float ex;\n#define toneMappingExposure ex')+`
  uniform sampler2D t,gl,ao,st;uniform vec2 px;uniform float glk,aok,stk,korn;uniform vec3 sv,sf;
  /* Nebel ueber unentdecktem Gelaende, siehe nebel.js: liegt wie eine Decke im Gelaende, Gipfel in der Ferne schauen heraus. nebT: r offen, g Hoehe in 8 m ab 1000 */
  uniform sampler2D nebT,nebR;uniform vec4 nebQ;uniform vec3 nebF;uniform vec2 nebN;uniform float nebA,nebZ,gra;uniform vec3 fl;uniform mat4 nebM;
  vec2 nebL(vec2 p){vec2 q=vec2(p.x+nebQ.x,nebQ.y-p.y)*nebQ.z;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return vec2(0.,.4);return texture2D(nebT,q).rg;}
  vec3 nebel(vec3 c,vec3 p,bool himmel){vec3 ro=nebM[3].xyz,w=(nebM*vec4(p,0.)).xyz;float d=length(w),L=himmel?5200.:d;vec3 r=w/d;float k=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),T=1.,v=nebN.x;
   float E=min(L,5200.);if(E>v)for(int i=0;i<9;i++){float a=(float(i)+k)/9.,s=v+(E-v)*a*a,ds=(E-v)*2.*a/9.;vec3 q=ro+r*s;vec2 m=nebL(q.xy);float wo=texture2D(nebR,q.xy/900.+nebZ*.0011).r*90.+texture2D(nebR,q.xy/260.-nebZ*.002).r*34.,h=1000.+m.y*2040.;T*=exp(-(1.-smoothstep(.15,.85,m.x))*(1.-smoothstep(h+20.+wo,h+75.+wo,q.z))*ds*.0085);}
   float f=1.-T;if(!himmel){vec2 m=nebL((ro+w).xy);f=max(f,(1.-smoothstep(.15,.85,m.x))*smoothstep(nebN.x,nebN.y,d));}
   float wl=texture2D(nebR,(ro+r*min(L,nebN.x<1.?99999.:900.)).xy/(nebN.x<1.?2600.:420.)+r.z*1.7+nebZ*.0016).r;return mix(c,nebF*(.86+.3*wl),f);}
  void main(){vec3 c=heil_(texture2D(t,u).rgb);float z=ti_(u);
   /* leicht schaerfen, in hellen Flaechen nicht */vec3 n=min(heil_(texture2D(t,u+vec2(px.x,0.)).rgb),8.)+min(heil_(texture2D(t,u-vec2(px.x,0.)).rgb),8.)+min(heil_(texture2D(t,u+vec2(0.,px.y)).rgb),8.)+min(heil_(texture2D(t,u-vec2(0.,px.y)).rgb),8.);vec3 m=min(c,8.);c=max(c+clamp((m-n*.25)*.38,-.10*m,.12*m),0.);
   if(z<1.){vec3 p=ort_(u,z);float l=dot(c,vec3(.3,.6,.1)),d=length(p);float a=mix(1.,texture2D(ao,u).r,aok);/* in der Sonne wirkt der Umgebungsschatten schwaecher *//* blaeulich nur auf hellem Schnee, dunkle Stoffe wuerden sonst knallblau */c*=mix(vec3(1.),mix(vec3(a),vec3(a*.86+.14,a*.93+.07,1.),.35*smoothstep(.10,.45,l*ex)),mix(1.,.45,smoothstep(.25,1.1,l*ex)));
    /* Luft zur Sonne hin leuchtet */float s=max(dot(p/d,sv),0.);c+=sf*(pow(s,5.)*.13+pow(s,40.)*.10)*(1.-exp(-d/3200.));}
   if(nebA>.5)c=nebel(c,ort_(u,min(z,.99999)),z>=1.);
   c+=(texture2D(gl,u).rgb)*glk+texture2D(st,u).rgb*stk;
   /* Linsenflecken gegenueber der Sonne, nur wenn sie frei steht */if(gra*fl.z>.01){vec2 q0=fl.xy,m0=vec2(.5)-q0,as=vec2(px.y/px.x,1.);float vi=0.;for(int i=0;i<6;i++){float a=float(i)*1.047;vi+=step(.99999,ti_(q0+vec2(cos(a)/as.x,sin(a))*.012));}vi*=gra*fl.z/6.;
    c+=sf*vi*.030*(vec3(1.,.55,.25)*smoothstep(.075,.0,length((u-q0-m0*.62)*as))+vec3(.35,.75,1.)*smoothstep(.030,.026,length((u-q0-m0*1.28)*as))*.7+vec3(1.,.35,.5)*smoothstep(.055,.0,length((u-q0-m0*1.62)*as)));
    float ri=length((u-q0-m0*1.95)*as);c+=sf*vi*.018*smoothstep(.035,.0,abs(ri-.13))*(.5+.5*cos(vec3(0.,2.1,4.2)+(ri-.13)*95.));}
   vec2 q=(u-.5)*vec2(1.,.9);c*=1.-dot(q,q)*.36;c=CustomToneMapping(c);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
   /* Abendstimmung: tiefe Schatten braun, Lichter bernsteinfarben, Rand dunkler */if(gra>.0){float l=dot(c,vec3(.3,.59,.11));vec3 w=pow(vec3(max(l,1e-4)),vec3(.80,1.12,1.62))*vec3(1.03,.93,.82);c=mix(c,w,.24*gra);c=mix(c,c*c*(3.-2.*c),.62*gra);c*=1.-gra*.55*dot(q,q);}
   c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy+korn*5.588,vec2(.06711056,.00583715))))-.5)*(1.6/255.);gl_FragColor=vec4(c,1.);}`,{td,pinv,t:v(null),gl:v(null),ao:v(null),st:v(null),px,ex:v(1),glk:v(.05),aok:v(1),stk:v(0),korn:v(0),sv:v(new THREE.Vector3()),sf:v(new THREE.Color()),nebT:v(null),nebR:RAUSCH,nebQ:v(new THREE.Vector4()),nebF:v(new THREE.Color()),nebN:v(new THREE.Vector2(70,300)),nebA:v(0),gra:v(0),fl:v(new THREE.Vector3()),nebZ:v(0),nebM:v(new THREE.Matrix4())});
 const weiss1=weiss(255),schwarz=(()=>{const t=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1);t.needsUpdate=true;return t})(),L=new THREE.Vector3(),lauf=(m,z)=>{Q.material=m;R3.setRenderTarget(z);R3.render(S,K)},gr=new THREE.Vector2();
 let kg=4,kgA=0;const mass=()=>{R3.getDrawingBufferSize(gr);if(A&&gr.x==W&&gr.y==H&&ste==GRAFIK.stufe&&kg==kgA)return;W=gr.x;H=gr.y;ste=GRAFIK.stufe;kgA=kg;A?.depthTexture?.dispose();A?.dispose();A=new THREE.WebGLRenderTarget(W,H,{type:THREE.HalfFloatType,samples:W*H>4.5e6?2:kg,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false});A.depthTexture=new THREE.DepthTexture(W,H,THREE.UnsignedIntType);
  const h=[W>>1,H>>1];AO.forEach(a=>a.setSize(...h));ST.setSize(Math.max(2,W>>2),Math.max(2,H>>2));for(const b of B)b.dispose();B.length=0;for(let i=0,x=W,y=H;i<(ste>2?6:5);i++){x=Math.max(2,x>>1);y=Math.max(2,y>>1);const b=ziel();b.setSize(x,y);B.push(b)}};
 /* weite Schatten: das Feld liegt voraus in Fahrtrichtung und wird erneuert, wenn er ein Stueck gefahren ist. Die weiche Grenze wandert dazwischen stufenlos mit, damit nirgends eine Kante springt */
 let sx=1e9,sy=1e9,sl=new THREE.Vector3(),sn=0,zeit_=0,neu_=false;const vo=[0,0],hx=[0,0,0],HM=new THREE.Vector3(),ST_=grob?20:26,weit=()=>{SO2.visible=SO.castShadow;if(!SO2.visible)return;const p=AUS.offen?null:SP.F?.p,l=SP.licht;if(!p||!l)return;const r=SO2.r,n_=performance.now(),dt=Math.min(.1,(n_-zeit_)/1e3);zeit_=n_;
  /* wohin geschaut wird, geglaettet */{const e=KA.matrixWorld.elements,a=-e[8],b=-e[9],h=Math.hypot(a,b)||1,k=sx>1e8?1:1-Math.exp(-dt/.9);vo[0]+=(a/h-vo[0])*k;vo[1]+=(b/h-vo[1])*k}
  const cx=p[0]+vo[0]*r*.52,cy=p[1]+vo[1]*r*.52,L_=[l.x,l.y,l.z],a=nrm(crs([0,0,1],L_)),c=crs(L_,a);let d=Math.hypot(cx-sx,cy-sy);sn++;
  if(d>ST_&&(sn>5||d>ST_*2)||sl.distanceTo(l)>1e-3||sn>(neu_?18:240)||sx>1e8){sn=0;neu_=false;sx=cx;sy=cy;d=0;sl.copy(l);/* auf ganze Punkte der Karte einrasten, sonst flimmern die Raender bei jedem Erneuern */const S=2*r/SO2.shadow.mapSize.x,q0=[cx,cy,p[2]],x=dot(q0,a),y=dot(q0,c),q=add(q0,add(mul(a,Math.round(x/S)*S-x),mul(c,Math.round(y/S)*S-y)));
   SO2.up.set(0,0,1);SO2.shadow.camera.up.set(0,0,1);SO2.target.position.set(...q);SO2.position.set(q[0]+l.x*750,q[1]+l.y*750,q[2]+l.z*750);SO2.target.updateMatrixWorld();SO2.updateMatrixWorld();SO2.shadow.updateMatrices(SO2);hx[2]=p[2];SO2.shadow.needsUpdate=true}
  const g=d>ST_*1.6?ST_*1.6/d:1;HM.set(sx+(cx-sx)*g,sy+(cy-sy)*g,hx[2]).applyMatrix4(SO2.shadow.matrix);SO2.color.r=HM.x;SO2.color.g=HM.y;SO2.color.b=(r-ST_*1.6)/(2*r)};
 let bl=1;
 /* Das Auge gewoehnt sich an den Bergschatten: wo der Fahrer im Schatten steht, wird das Bild in gut einer Sekunde heller. Gelesen wird dieselbe Schattenkarte wie im Schnee, an fuenf Stellen um ihn */
 const auge=()=>{const t=performance.now(),dt=Math.min(.2,Math.max(0,t-AUGE.t)/1e3),neu=t-AUGE.t>1500;AUGE.t=t;let z=0;const p=SP.F?.p,I=SHA.value?.image,b=SHB.value;if(AUGE.k>0&&p&&I?.data&&I.width>4){let s=0;for(const[dx,dy]of[[0,0],[30,0],[-30,0],[0,30],[0,-30]]){const i=Math.floor((p[0]+dx-b.x)/b.z*I.width),j=Math.floor((p[1]+dy-b.y)/b.w*I.height);s+=i<0||j<0||i>=I.width||j>=I.height?1:I.data[(j*I.width+i)*4]/255}z=1-s/5}
  AUGE.v+=(z-AUGE.v)*(neu?1:1-Math.exp(-dt/.7));return 1+AUGE.k*AUGE.v};
 /* Alle Shaderfassungen der Szene gleich nach dem Laden anstossen, je Material und Art der Netze einmal. Der Browser baut sie nebenher,
    sonst bleibt das Bild kurz stehen, sobald etwas Neues ins Blickfeld kommt */
 const waermen=(Z,C,mehr=[])=>{const L=[],da=new Set(),rt=R3.getRenderTarget(),nimm=o=>{for(const m of o.material?[].concat(o.material):[]){const g=o.geometry.attributes,k=[m.id,o.isInstancedMesh?o.instanceColor?2:1:0,o.isSkinnedMesh?1:0,g.color?.itemSize||0,g.uv?1:0].join();if(!da.has(k)){da.add(k);L.push(o)}}};
  Z.traverse(nimm);mehr.forEach(nimm);if(GRAFIK.stufe>1){mass();R3.setRenderTarget(A)}else R3.setRenderTarget(null);R3.compile({traverse:f=>L.forEach(f),traverseVisible(){}},C,Z);R3.setRenderTarget(rt)};
 /* dasselbe in Schritten, fuer das Laden *//* Z: was, W: Szene mit den Lichtern, nur: welche Stoffe */const waermen_=function*(Z,C,mehr=[],W=Z,nur){const L=[],da=new Set();const nimm=o=>{for(const m of o.material?[].concat(o.material):[]){const g=o.geometry.attributes,k=[m.id,o.isInstancedMesh?o.instanceColor?2:1:0,o.isSkinnedMesh?1:0,g.color?.itemSize||0,g.uv?1:0].join();if(nur&&!nur(m))continue;if(!da.has(k)){da.add(k);L.push(o)}}};Z.traverse(nimm);mehr.forEach(nimm);
  let n_=R3.info.programs.length;for(const o of L){yield;/* nie mehr als eine Handvoll auf einmal, sonst stockt auch das Bild im Menue */if(R3.info.programs.length>n_+5){for(let i=0;i<40&&R3.info.programs.some(p=>p.isReady&&!p.isReady());i++)yield new Promise(j=>setTimeout(j,12));n_=R3.info.programs.length}const rt=R3.getRenderTarget();if(GRAFIK.stufe>1){mass();R3.setRenderTarget(A)}else R3.setRenderTarget(null);R3.compile({traverse:f=>f(o),traverseVisible(){}},C,W);R3.setRenderTarget(rt)}};
 return{ok,waermen,waermen_,nebel:mEnd.uniforms,/* Kantenglaettung: ohne Angabe eine Stufe zurueck */glatt(n){if(n){kg=n;return true}if(kg<3||GRAFIK.stufe<2)return false;kg=2;return true},get kg(){return kg},neuSchatten(){sx=1e9},/* ein neues Stueck Wald oder Fels ist da: liegt es im Feld, gleich mit aufnehmen */schattenBei(x,y){if(Math.hypot(x-sx,y-sy)<SO2.r*1.5+170)neu_=true},
  /* eine Stufe zuruecknehmen, liefert false, wenn es nicht weiter geht. Stufe 1 zeichnet ohne Zwischenbild und braucht dafuer eigene Shader:
     die werden zuerst nebenher gebaut, umgeschaltet wird erst, wenn sie fertig sind. Sonst steht das Bild mitten in der Fahrt */
  runter(){if(GRAFIK.wahl!='auto'||GRAFIK.stufe<2)return false;if(GRAFIK.stufe==2){if(!this.vorb){this.vorb=performance.now();const w=SO2.visible;GRAFIK.stufe=1;try{waermen(SZ,KA)}catch(e){console.warn(e)}finally{GRAFIK.stufe=2;SO2.visible=w;/* Lichtzahl wieder herstellen, sonst baut der naechste Schattendurchgang eigene Shader */R3.compile({traverse(){},traverseVisible(){}},KA,SZ)}return true}
   if(performance.now()-this.vorb<12e3&&R3.info.programs.some(p=>p.isReady&&!p.isReady()))return true;this.vorb=0}GRAFIK.stufe--;return true},
  zeig(Z,C){const ex0=R3.toneMappingExposure;if(Z===SZ)R3.toneMappingExposure*=auge();try{this.zeig_(Z,C)}finally{R3.toneMappingExposure=ex0}},
  zeig_(Z,C){PXW.value=2*Math.tan(C.fov*Math.PI/360)/R3.domElement.height;weit();HK.material.uniforms.zeit.value=performance.now()/1000%3000;if(GRAFIK.stufe<2){R3.render(Z,C);return}mass();const au=R3.autoClear,sa=R3.shadowMap.autoUpdate;R3.setRenderTarget(A);R3.render(Z,C);R3.shadowMap.autoUpdate=false;
   td.value=A.depthTexture;proj.value.copy(C.projectionMatrix);pinv.value.copy(C.projectionMatrixInverse);px.value.set(1/W,1/H);const e=mEnd.uniforms,ex=R3.toneMappingExposure;
   if(ste>2){lauf(mAO,AO[0]);const w=mWe.uniforms;w.t.value=AO[0].texture;w.ri.value.set(2/W,0);lauf(mWe,AO[1]);w.t.value=AO[1].texture;w.ri.value.set(0,2/H);lauf(mWe,AO[0]);e.ao.value=AO[0].texture}else e.ao.value=weiss1;
   {const a=mAb.uniforms,o=mAuf.uniforms;let q=A.texture,x=W,y=H;B.forEach((b,i)=>{a.t.value=q;a.px.value.set(1/x,1/y);a.erst.value=i?0:1;a.ex.value=ex;lauf(mAb,b);q=b.texture;x=b.width;y=b.height});R3.autoClear=false;mAuf.blending=THREE.AdditiveBlending;mAuf.transparent=true;for(let i=B.length-1;i>0;i--){o.t.value=B[i].texture;o.px.value.set(1/B[i].width,1/B[i].height);o.k.value=.9;lauf(mAuf,B[i-1])}R3.autoClear=au;e.gl.value=B[0].texture;e.glk.value=.030}
   L.copy(SP.licht||SONNE.value).transformDirection(C.matrixWorldInverse);e.sv.value.copy(L);e.sf.value.copy(SO.color);const vor=L.z<-.02,s=mSt.uniforms.so.value;if(vor){const p=L.clone().applyMatrix4(C.projectionMatrix);s.set(p.x*.5+.5,p.y*.5+.5)}const rand=vor?cl(1-Math.max(Math.abs(s.x-.5),Math.abs(s.y-.5))/.95+.35,0,1):0;if(rand>0&&!window.EINK?.offen&&!window.LADEN?.offen){mSt.uniforms.t.value=A.texture;lauf(mSt,ST);e.st.value=ST.texture;e.stk.value=.20*rand*(typeof STIMM!='undefined'?STIMM.strahl:1)}else{e.st.value=schwarz;e.stk.value=0}e.fl.value.set(s.x,s.y,vor&&!AUS.offen&&!window.LINSE?/* die Flecken macht linse.js, auf allen Stufen */cl(rand*1.4,0,1):0);
   e.t.value=A.texture;e.ex.value=ex;e.korn.value=(e.korn.value+1)%64;window.NEBEL?.vorBild(C);lauf(mEnd,null);R3.shadowMap.autoUpdate=sa}}})();
/* ---------- Rechenzeit sparen, am Bild aendert sich nichts ----------
   three.js rechnet in jedem Bild auch alles Unsichtbare mit: am Arlberg 5800 von 7100 Objekten (Huetten, Leute, Lifte weit weg).
   Beim Zeichnen bleibt das aus und wird beim Einblenden nachgeholt. Wer updateMatrixWorld selbst aufruft, bekommt weiter alles */
{const O=THREE.Object3D.prototype;let spar=false;
 O.updateMatrixWorld=function(f){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||f){if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=false;f=true}
  const K=this.children;for(let i=0,n=K.length;i<n;i++){const c=K[i];if(spar&&!c.visible){if(f)c.matrixWorldNeedsUpdate=true;continue}if(c.matrixWorldAutoUpdate===true||f===true)c.updateMatrixWorld(f)}};
 THREE.Scene.prototype.updateMatrixWorld=function(f){const a=spar;spar=true;try{O.updateMatrixWorld.call(this,f)}finally{spar=a}};
 /* Gleiches Material: erst die einzelnen Netze, dann die vielfachen, sonst wechselt die Shaderfassung staendig hin und her */
 const art=o=>o.isInstancedMesh?o.instanceColor?2:1:0;
 R3.setOpaqueSort((a,b)=>a.groupOrder-b.groupOrder||a.renderOrder-b.renderOrder||a.material.id-b.material.id||art(a.object)-art(b.object)||a.z-b.z||a.id-b.id);
 /* Aufrufe, bei denen nichts herauskommt, gar nicht erst absetzen: Netze ohne Stueck (leere Baumarten in der Naehe) und Stoffe ohne Farbe und Tiefe. Die gibt es nur fuer den Schatten, oder es ist der Kopf in der Helmkamera.
   Ausnahme ist, wer trotzdem zaehlt: die Sonnenprobe in linse.js */{const z=R3.renderBufferDirect;R3.renderBufferDirect=function(C,S,g,m,o,G){if(o.isInstancedMesh&&!o.count||m.colorWrite===false&&m.depthWrite===false&&!o.userData.zaehlt)return;return z.call(this,C,S,g,m,o,G)}}
 /* Shaderprotokolle holt nur der Test ab */R3.debug.checkShaderErrors=new URLSearchParams(location.search).has('test')}
/* Leistung am Handy merken und beim Start wieder nehmen */
window.SCHATTEN_NEU=(x,y)=>BILD.schattenBei(x,y);
window.GRAFIKMERK=()=>{if(GRAFIK.wahl=='auto')speich.setz('leist',{g:+guete.toFixed(3),kg:BILD.kg,h:LEIST.halb?1:0,f:LEIST.fest,st:GRAFIK.stufe,s:GRAFIK.stufe==1?GRAFIK.einf||=Date.now():0,t:Date.now()})};
{const M=GRAFIK.merk;if(M){BILD.glatt(M.kg==2?2:4);LEIST.halb=!!M.h;LEIST.fest=M.f?1:0;guete=Math.min(LEIST.oben,Math.max(LEIST.unten,M.g));mass()}}
/* Anzeige der Leistung, ein- und ausschalten in der Pause unter Grafik */
{const b=document.createElement('button'),z=document.createElement('div');b.id='messKnopf';b.textContent='Leistung anzeigen';z.id='messer';z.hidden=true;z.style.cssText='position:fixed;left:calc(env(safe-area-inset-left,0px) + 16px);'+(grob?'top:calc(env(safe-area-inset-top,0px) + 262px)':'bottom:16px')+';z-index:60;padding:4px 9px;border-radius:9px;background:rgba(8,14,22,.72);color:#fff;font:600 11px/1.35 system-ui,sans-serif;font-variant-numeric:tabular-nums;white-space:pre;pointer-events:none';document.body.append(z);{const r=document.createElement('div');r.className='reihe';r.style.marginTop='8px';r.append(b);$('graf').after(r)}
 let n=0,sum=0,sp=0,mx=0,re=0;const an=x=>{z.hidden=!x;b.setAttribute('aria-pressed',!!x);speich.setz('messen',x?1:0);n=sum=sp=mx=re=0;window.MESSER=x?(roh,rech)=>{if(SP.z!='faehrt'){n=sum=sp=mx=re=0;return}n++;sum+=roh;re+=rech;if(roh>(LEIST.halb||LEIST.fest?50:25))sp++;mx=Math.max(mx,roh);if(sum<1000)return;z.textContent=`${Math.round(n/sum*1000)} Bilder/s, ${Math.round(sp/n*100)} % spät, längstes ${Math.round(mx)} ms\nRechnen ${(re/n).toFixed(1).replace('.',',')} ms, Schärfe ${guete.toFixed(2).replace('.',',')}, Stufe ${GRAFIK.stufe}${LEIST.halb?', Takt 30':''}`;n=sum=sp=mx=re=0}:null};
 b.onclick=e=>{e.stopPropagation();an(z.hidden)};an(!!speich.lies('messen',0))}
/* Wahl im Menue unter Wetter und in der Pause */
{const e=$('graf'),t=()=>{for(const b of e.children)if(b.dataset.g)b.setAttribute('aria-pressed',b.dataset.g==GRAFIK.wahl)};t();e.onclick=x=>{const b=x.target.closest('button');if(!b?.dataset.g)return;const g=b.dataset.g;GRAFIK.wahl=g=='auto'?g:+g;GRAFIK.stufe=BILD.ok?(g=='auto'?(grob?2:3):+g):1;speich.setz('grafik',GRAFIK.wahl);guete=LEIST.oben=Math.min(devicePixelRatio||1,grob?1.6:2);LEIST.L=[];LEIST.lang=LEIST.gut=LEIST.stufen=LEIST.fest=0;LEIST.halb=false;BILD.glatt(4);speich.setz('leist',null);if(!R3.shadowMap.enabled){R3.shadowMap.enabled=SO.castShadow=true;SZ.traverse(o=>{for(const m of o.material?[].concat(o.material):[])m.needsUpdate=true})}mass();BILD.neuSchatten();t()}}
if(new URLSearchParams(location.search).has('test'))window.bildJetzt=()=>BILD.zeig(SZ,KA);
