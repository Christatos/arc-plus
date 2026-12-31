/* ---------- Stirnlampe ----------
   Bei Nacht leuchtet sie von selbst, ausschalten geht unter Wetter. Der Kegel folgt dem Kopf, auch in Drehungen und beim Sturz.
   Gerechnet wird er in den Lichtern aller Stoffe (Baustein LAMPE_ in wolken.js, eingehaengt in licht.js), ohne zusaetzliches Licht in der Szene: ein SpotLight wuerde alle Shader neu bauen und eine eigene Schattenkarte brauchen.
   Schnee, Staubwolke und Eiskristalle im Kegel leuchten mit. Schatten wirft sie keine */
const STIRNLAMPE=(()=>{let an=speich.lies('lampe',1)?1:0,st=0,t0=0;const V=new THREE.Vector3(),D=new THREE.Vector3(),W=new THREE.Vector3(),M=new THREE.Matrix4(),dir=new THREE.Vector3(0,1,0);
const fleck=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.07,'rgba(255,252,240,.95)');r.addColorStop(.16,'rgba(225,235,255,.28)');r.addColorStop(.38,'rgba(210,225,255,.07)');r.addColorStop(1,'rgba(200,220,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));s.visible=false;s.renderOrder=7;SZ.add(s);return s})();
/* wie finster es ist: nach der eingestellten Uhrzeit oder in einer Mission in der Nacht */
const nacht=()=>SP.stim!=null?sm(.55,.85,SP.stim):STIMM.nun?sm(.3,.75,STIMM.dunkel):0;
const vor=C=>{const f=SP.fig,F=SP.F,n=performance.now(),dt=Math.min(.1,Math.max(0,(n-t0)/1000));t0=n;const z=an&&F&&f?.kopf?.[0]&&f.g.visible!==false&&!window.BEGEH?.innen&&!AUS.offen?nacht():0;st+=(z-st)*Math.min(1,dt*2.5);if(z==0&&st<.01)st=0;LAMPE.p.w=0;fleck.visible=false;if(!st||!f?.kopf?.[0])return;
 /* Kopf: x rechts, y vorne, z hinauf */const e=M.multiplyMatrices(f.g.matrix,f.kopf[0].matrix).elements;D.set(e[4]-.25*e[8],e[5]-.25*e[9],e[6]-.25*e[10]).normalize();dir.lerp(D,1-Math.exp(-dt*(F.air||F.sturz?22:11))).normalize();const p=f.kopfp||add(F.p,[0,0,1.6]);W.set(p[0]+e[4]*.15+e[8]*.07,p[1]+e[5]*.15+e[9]*.07,p[2]+e[6]*.15+e[10]*.07);
 C.updateMatrixWorld();V.copy(W).applyMatrix4(C.matrixWorldInverse);D.copy(dir).transformDirection(C.matrixWorldInverse);Object.assign(LAMPE.p,{x:V.x,y:V.y,z:V.z,w:st});Object.assign(LAMPE.r,{x:D.x,y:D.y,z:D.z});
 /* wer hineinschaut, sieht den Leuchtfleck */const b=Math.max(0,V.clone().normalize().multiplyScalar(-1).dot(D)),d=V.length();fleck.position.copy(W);fleck.scale.setScalar((.10+.55*b**3)*(1+d*.045));fleck.material.opacity=st*(.05+.95*sm(.05,.8,b));fleck.material.color.setRGB(2.2,2.3,2.5);fleck.visible=b>.03};
{const z=BILD.zeig;BILD.zeig=function(Z,C){if(Z===SZ&&C===KA)vor(C);else LAMPE.p.w=0;return z.call(this,Z,C)}}
const zeile=document.createElement('div');zeile.className='reihe';zeile.id='lampW';const s=document.createElement('span'),k=document.createElement('button');s.textContent='Stirnlampe';zeile.append(s,k);$('stimT').after(zeile);
const zeig=()=>{k.setAttribute('aria-pressed',!!an);k.textContent=an?'Bei Nacht an':'Aus'};k.onclick=()=>{an=an?0:1;speich.setz('lampe',an);zeig()};zeig();
return{get st(){return st},setz(x){an=x?1:0;speich.setz('lampe',an);zeig()},sofort(){st=an?nacht():0}}})();
window.STIRNLAMPE=STIRNLAMPE;
