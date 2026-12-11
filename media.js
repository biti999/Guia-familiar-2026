/* Guía Familia Pazos · descarga offline corregida, sin cambiar rutas ni claves de caché */
const mediaTitles={audio:[['Berlín antes de aterrizar','La ciudad que ha tenido muchas vidas'],['Antes del Muro: Prusia y el nacimiento de Berlín','Reyes, palacios y el nacimiento de una capital'],['Berlín bajo el nazismo','Poder, persecución y destrucción'],['El Muro de Berlín','Una ciudad partida en dos'],['Checkpoint Charlie','Espías, tanques y secretos'],['La caída del Muro','La noche de 1989'],['Del Muro al arte','East Side Gallery y cultura alternativa'],['Cinco lugares que explican Berlín','Audioguía por cinco paradas']],video:[['Berlín antes de llegar','La ciudad que ha tenido muchas vidas'],['De Prusia al Imperio','Cómo nació la gran Berlín'],['Berlín bajo el nazismo','Dictadura, guerra y memoria'],['El Muro de Berlín','Cómo se divide una ciudad'],['Checkpoint Charlie','Espías, tanques y fugas'],['La caída del Muro','9 de noviembre de 1989'],['Del Muro al arte','East Side Gallery y Berlín alternativo'],['15 lugares que debes reconocer','Qué ver en Berlín']]};
const mediaPath=(type,i)=>`media/${type}/${type}_${String(i+1).padStart(2,'0')}.${type==='audio'?'m4a':'mp4'}`;
const mediaCache='berlin-pazos-media-v1';
let mediaMeta=[];fetch('./media-metadata.json').then(r=>r.ok?r.json():[]).then(x=>{if(Array.isArray(x))mediaMeta=x}).catch(()=>{});
const mediaMB=(type,i)=>{let x=mediaMeta.find(x=>x.type===type&&x.id===i+1);return x?(x.size/1e6).toFixed(1)+' MB':''};
const mediaUrl=(type,i)=>new URL(mediaPath(type,i),location.href).href;
async function savedMedia(type,i){let c=await caches.open(mediaCache);let r=await c.match(mediaUrl(type,i));return !!(r&&r.ok&&r.status===200)}
function renderMedia(type){header(type==='audio'?'Podcast':'Videoguía',type==='audio'?'Historias para escuchar':'Vídeos horizontales para disfrutar en familia');view.innerHTML=`<div class="content"><div class="list">${mediaTitles[type].map((x,i)=>`<article class="place-card"><div class="place-body"><span class="chip gold">${type==='audio'?'🎧 Podcast':'🎬 Videoguía'} ${i+1}</span><h3>${x[0]}</h3><p>${x[1]}</p><button class="btn" onclick="nav('media/${type}/${i}')">${type==='audio'?'Escuchar':'Ver vídeo'} →</button></div></article>`).join('')}</div><p>Las fichas funcionan offline. Para reproducir sin conexión, guarda antes cada episodio.</p></div>`}
async function downloadMedia(url,isVideo,onProgress){
  // Evitar la respuesta parcial 206 generada por peticiones Range de reproducción.
  const response=await fetch(url,{method:'GET',cache:'reload',headers:{'Accept':'*/*'}});
  if(response.status===206)throw Error('El servidor devolvió solo una parte del archivo (HTTP 206).');
  if(!response.ok||response.type==='opaque')throw Error(`Error de descarga HTTP ${response.status}`);
  const declared=Number(response.headers.get('Content-Length'))||0;
  const expectedType=isVideo?'video/mp4':'audio/mp4';
  let blob;
  if(response.body&&typeof response.body.getReader==='function'){
    const reader=response.body.getReader(),chunks=[];let total=0;
    while(true){const {done,value}=await reader.read();if(done)break;chunks.push(value);total+=value.byteLength;onProgress(total,declared)}
    blob=new Blob(chunks,{type:expectedType});
  }else{blob=await response.blob();onProgress(blob.size,declared)}
  if(!blob.size)throw Error('Archivo vacío.');
  if(declared&&blob.size!==declared)throw Error(`Descarga incompleta: ${blob.size} de ${declared} bytes recibidos.`);
  // Los metadatos antiguos pueden describir otra versión del vídeo: no se usan como prueba de integridad.
  // Se verifica el tamaño declarado por la respuesta HTTP completa.
  return blob;
}
async function renderMediaPlayer(type,i){
 const item=mediaTitles[type]?.[i];if(!item)return nav('home');const isVideo=type==='video',url=mediaUrl(type,i),file=mediaPath(type,i);
 header(item[0],isVideo?'Videoguía':'Podcast');
 view.innerHTML=`<div class="content"><article class="detail"><h1>${item[0]}</h1><p>${item[1]}</p>${isVideo?'<p>📱 Para verlo mejor, gira el móvil en horizontal.</p>':''}<${isVideo?'video':'audio'} id="player" controls preload="metadata" playsinline style="width:100%;max-height:75vh;background:#071b34;border-radius:12px" src="${file}"></${isVideo?'video':'audio'}><div class="actions"><button class="btn" id="save-media">⬇️ Guardar offline</button><button class="btn outline" id="remove-media">🗑️ Eliminar descarga</button></div><progress id="media-progress" value="0" max="100" hidden style="width:100%" aria-label="Progreso de descarga"></progress><p id="media-status" role="status" aria-live="polite"></p><p>Descarga individual, preferiblemente con Wi-Fi. El navegador puede liberar almacenamiento automáticamente; comprueba la disponibilidad antes de viajar.</p></article></div>`;
 const status=document.querySelector('#media-status'),save=document.querySelector('#save-media'),remove=document.querySelector('#remove-media'),bar=document.querySelector('#media-progress');
 const update=async()=>{let ok=await savedMedia(type,i);status.textContent=ok?'✅ Disponible sin conexión':'🌐 No guardado para offline';remove.disabled=!ok};await update();
 save.onclick=async()=>{save.disabled=true;bar.hidden=false;bar.removeAttribute('value');status.textContent='Descargando…';try{
   if(!navigator.onLine)throw Error('Sin conexión.');
   const blob=await downloadMedia(url,isVideo,(received,total)=>{if(total){bar.value=Math.min(100,Math.round(received/total*100));status.textContent=`Descargando: ${bar.value}%`}else{bar.removeAttribute('value');status.textContent=`Descargados ${(received/1e6).toFixed(1)} MB`}});
   const cache=await caches.open(mediaCache);
   await cache.put(url,new Response(blob,{status:200,headers:{'Content-Type':isVideo?'video/mp4':'audio/mp4','Content-Length':String(blob.size),'Accept-Ranges':'bytes'}}));
   let stored=await cache.match(url);if(!stored||stored.status!==200)throw Error('No se ha podido verificar el archivo guardado.');
   const storedSize=(await stored.blob()).size;if(storedSize!==blob.size){await cache.delete(url);throw Error('La copia almacenada está incompleta.');}
   bar.value=100;await update();
 }catch(e){status.textContent='⚠️ '+(e?.message||'Error desconocido')+' Comprueba la conexión y el espacio libre.'}finally{save.disabled=false;setTimeout(()=>{bar.hidden=true},1200)}};
 remove.onclick=async()=>{let c=await caches.open(mediaCache);await c.delete(url);await update()};
}
let quizState=null;function qshuffle(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function renderQuiz(){header('Berlin Quiz','Juega y aprende sin conexión');let stats=JSON.parse(localStorage.getItem('berlinQuizStats')||'{}');view.innerHTML=`<div class="content"><div class="detail"><h1>🧠 Berlin Quiz</h1><p>60 preguntas, incluidas dos sorpresas familiares. Sin cronómetro y completamente offline.</p><div class="actions"><button class="btn" onclick="startBerlinQuiz(10)">⚡ 10 preguntas</button><button class="btn" onclick="startBerlinQuiz(25)">🧠 25 preguntas</button><button class="btn outline" onclick="startBerlinQuiz(10,'',3)">🔥 Experto</button></div><h2>🎯 Por tema</h2><div class="actions">${[...new Set(quizBank.map(q=>q[0]))].map(t=>`<button class="btn outline" onclick="startBerlinQuiz(10,'${t}')">${t}</button>`).join('')}</div><p>🏆 Mejor puntuación rápida: ${stats.best||0} · Partidas: ${stats.played||0}</p></div></div>`}
function startBerlinQuiz(n,category='',difficulty=0){let pool=quizBank.map((q,i)=>({q,i})).filter(x=>(!category||x.q[0]===category)&&(!difficulty||x.q[1]===difficulty));let recent=JSON.parse(localStorage.getItem('berlinQuizRecent')||'[]');let items=[...qshuffle(pool.filter(x=>!recent.includes(x.i))),...qshuffle(pool.filter(x=>recent.includes(x.i)))].slice(0,n).map(x=>({...x,answers:qshuffle(x.q.slice(3,7))}));quizState={items,index:0,score:0,right:0,streak:0,locked:false};nav('quizplay')}
function renderQuizQuestion(){if(!quizState)return nav('quiz');let q=quizState.items[quizState.index];if(!q)return nav('quizresult');view.innerHTML=`<div class="content"><article class="detail"><p>${quizState.index+1}/${quizState.items.length} · ${q.q[0]} · ${quizState.score} puntos</p><h1>${q.q[2]}</h1><div class="quiz-answers">${q.answers.map((a,i)=>`<button class="btn outline" id="answer-${i}" onclick="answerBerlinQuiz(${i})">${String.fromCharCode(65+i)}) ${a}</button>`).join('')}</div><div id="quiz-feedback" aria-live="polite"></div></article></div>`}
function answerBerlinQuiz(i){if(quizState.locked)return;quizState.locked=true;let x=quizState.items[quizState.index],correct=x.answers[i]===x.q[3];if(correct){quizState.right++;quizState.streak++;quizState.score+=100+(x.q[1]===3?50:0)+(quizState.streak%3===0?50:0)}else quizState.streak=0;x.answers.forEach((a,j)=>{let b=document.querySelector('#answer-'+j);b.disabled=true;if(a===x.q[3])b.classList.add('correct');else if(j===i)b.classList.add('wrong')});document.querySelector('#quiz-feedback').innerHTML=`<div class="callout"><b>${correct?'✅ ¡Correcto!':'❌ La respuesta era '+x.q[3]}</b><p>${x.q[7]}</p></div><button class="btn" onclick="nextBerlinQuiz()">${quizState.index+1===quizState.items.length?'Ver resultado':'Siguiente'} →</button>`}
function nextBerlinQuiz(){quizState.index++;quizState.locked=false;if(quizState.index>=quizState.items.length){let st=JSON.parse(localStorage.getItem('berlinQuizStats')||'{}');st.played=(st.played||0)+1;st.best=Math.max(st.best||0,quizState.score);localStorage.setItem('berlinQuizStats',JSON.stringify(st));localStorage.setItem('berlinQuizRecent',JSON.stringify(quizState.items.map(x=>x.i)));nav('quizresult')}else renderQuizQuestion()}
function renderQuizResult(){if(!quizState)return nav('quiz');header('Resultados','Berlin Quiz');view.innerHTML=`<div class="content"><div class="detail"><h1>🏆 ${quizState.score} puntos</h1><h2>${quizState.right}/${quizState.items.length} aciertos</h2><p>${quizState.right===quizState.items.length?'Maestro de Berlín':quizState.right/quizState.items.length>=.7?'Berlinés honorífico':'Explorador de Berlín'}</p><button class="btn" onclick="nav('quiz')">Volver a jugar</button></div></div>`}
