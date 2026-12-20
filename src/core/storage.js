/* src/core/storage.js
   IndexedDB storage for the player's own adhan recording.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- IndexedDB for custom adhan ---------- */
const IDB={open(){return new Promise((res,rej)=>{try{const r=indexedDB.open('hamza-game',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}})},
 async put(k,v){const db=await this.open();return new Promise((res,rej)=>{const t=db.transaction('f','readwrite');t.objectStore('f').put(v,k);t.oncomplete=()=>res();t.onerror=()=>rej(t.error)})},
 async get(k){const db=await this.open();return new Promise((res,rej)=>{const r=db.transaction('f').objectStore('f').get(k);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})},
 async del(k){const db=await this.open();return new Promise((res,rej)=>{const t=db.transaction('f','readwrite');t.objectStore('f').delete(k);t.oncomplete=()=>res();t.onerror=()=>rej(t.error)})}};
let adhanBlob=null;
IDB.get('adhan').then(b=>{if(b)adhanBlob=b}).catch(()=>{});
async function decodeAdhan(){if(!adhanBlob||!AC)return null;if(adhanBuf)return adhanBuf;try{adhanBuf=await AC.decodeAudioData(await adhanBlob.arrayBuffer())}catch(e){adhanBuf=null}return adhanBuf}
