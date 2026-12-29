/* ---------- MP4 schreiben: eine H.264-Spur, Bilder kommen fertig verdichtet vom Browser (WebCodecs) ---------- */
const MP4=(()=>{const te=new TextEncoder(),u32=n=>[n>>>24&255,n>>>16&255,n>>>8&255,n&255],u16=n=>[n>>8&255,n&255],
 kiste=(typ,...teile)=>{const T=teile.map(t=>t instanceof Uint8Array?t:Uint8Array.from(t));let n=8;for(const t of T)n+=t.length;const a=new Uint8Array(n);a.set(u32(n));a.set(te.encode(typ),4);let o=8;for(const t of T){a.set(t,o);o+=t.length}return a},
 M=[...u32(65536),...u32(0),...u32(0),...u32(0),...u32(65536),...u32(0),...u32(0),...u32(0),...u32(1073741824)],nul=n=>new Array(n).fill(0);
 /* B: [{d Uint8Array, key}], avcC vom Encoder, w x h, fps */
 return{baue(B,avcC,w,h,fps){const ts=fps*512,dt=512,n=B.length,dauer=n*dt,ms=Math.round(n/fps*1000),
  stco=o=>{const L=[];for(const b of B){L.push(...u32(o));o+=b.d.length}return L},
  moov=o=>kiste('moov',kiste('mvhd',[0,0,0,0],u32(0),u32(0),u32(1000),u32(ms),u32(65536),[1,0,0,0],nul(8),M,nul(24),u32(2)),
   kiste('trak',kiste('tkhd',[0,0,0,3],u32(0),u32(0),u32(1),u32(0),u32(ms),nul(8),nul(8),M,u32(w*65536),u32(h*65536)),
    kiste('mdia',kiste('mdhd',[0,0,0,0],u32(0),u32(0),u32(ts),u32(dauer),[0x55,0xc4,0,0]),kiste('hdlr',nul(8),te.encode('vide'),nul(12),te.encode('AlpX Freeride'),[0]),
     kiste('minf',kiste('vmhd',[0,0,0,1],nul(8)),kiste('dinf',kiste('dref',nul(4),u32(1),kiste('url ',[0,0,0,1]))),
      kiste('stbl',kiste('stsd',nul(4),u32(1),kiste('avc1',nul(6),u16(1),nul(16),u16(w),u16(h),u32(0x480000),u32(0x480000),nul(4),u16(1),nul(32),u16(24),[255,255],kiste('avcC',avcC))),
       kiste('stts',nul(4),u32(1),u32(n),u32(dt)),kiste('stss',nul(4),u32(B.filter(b=>b.key).length),B.flatMap((b,i)=>b.key?u32(i+1):[])),kiste('stsc',nul(4),u32(1),u32(1),u32(1),u32(1)),kiste('stsz',nul(4),u32(0),u32(n),B.flatMap(b=>u32(b.d.length))),kiste('stco',nul(4),u32(n),stco(o)))))));
  const ftyp=kiste('ftyp',te.encode('isom'),u32(512),te.encode('isomiso2avc1mp41')),l=moov(0).length;let g=8;for(const b of B)g+=b.d.length;const kopf=new Uint8Array(8);kopf.set(u32(g));kopf.set(te.encode('mdat'),4);
  return new Blob([ftyp,moov(ftyp.length+l+8),kopf,...B.map(b=>b.d)],{type:'video/mp4'})},
 /* passende Einstellung suchen, sonst null */async wahl(w,h,fps,rate){if(typeof VideoEncoder=='undefined')return null;for(const c of['avc1.640028','avc1.4d0028','avc1.42e028','avc1.42001f','avc1.42e01e'])for(const hw of['no-preference','prefer-software']){const k={codec:c,width:w,height:h,framerate:fps,bitrate:rate,hardwareAcceleration:hw,avc:{format:'avc'}};try{if((await VideoEncoder.isConfigSupported(k)).supported)return k}catch(e){}}return null}}})();
