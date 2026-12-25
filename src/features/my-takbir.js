/* src/features/my-takbir.js
   Your own voice for the two opening takbirs of the in-game adhan (Bilal on the minaret).
   Record it in Settings with the microphone (up to 20 seconds) or choose a sound file; it stays in
   this browser (IndexedDB 'takbir'). When it exists the game plays it whole instead of the start of
   the full adhan recording, the Arabic voice or the melody.
   (All files share one scope and load in the order of src/manifest.json.) */
let takbirBlob=null,takbirBuf=null;
IDB.get('takbir').then(b=>{if(b)takbirBlob=b}).catch(()=>{});
async function decodeTakbir(){if(!takbirBlob||!AC)return null;if(takbirBuf)return takbirBuf;try{takbirBuf=await AC.decodeAudioData(await takbirBlob.arrayBuffer())}catch(e){takbirBuf=null}return takbirBuf}
async function playMyTakbir(){audioInit();const buf=await decodeTakbir();if(!buf||!AC)return 0;const src=AC.createBufferSource();src.buffer=buf;src.connect(AC.destination);try{src.start()}catch(e){return 0}return Math.min(buf.duration,25)*1000}
{const _pt=playTakbirs;playTakbirs=async function(){if(S.sound&&takbirBlob){const ms=await playMyTakbir();if(ms)return ms}return _pt()}}
async function saveTakbir(blob,el){takbirBlob=blob;takbirBuf=null;try{await IDB.put('takbir',blob);el.textContent=tr('Your takbirs are saved.')}catch(e){el.textContent=tr('Loaded for this session (could not save).')}}
let takRec=null;
async function takbirRecord(btn,el){
 if(takRec){try{takRec.stop()}catch(e){}return}
 try{const stream=await navigator.mediaDevices.getUserMedia({audio:true}),chunks=[];takRec=new MediaRecorder(stream);
  takRec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  takRec.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());takRec=null;btn.textContent=tr('● Record');
   if(chunks.length)await saveTakbir(new Blob(chunks,{type:chunks[0].type||'audio/webm'}),el)};
  takRec.start();btn.textContent=tr('■ Stop');el.textContent=tr('Recording... say "Allahu akbar, Allahu akbar" (20 seconds at most).');
  setTimeout(()=>{if(takRec&&takRec.state==='recording')takRec.stop()},20000)}
 catch(e){takRec=null;el.textContent=tr('The microphone is not available. You can choose a sound file instead.')}}
