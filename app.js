"use strict";
// ---------- Conteúdo (a instituição cadastra uma vez; no projeto real a IA traduz e simplifica) ----------
var EL=[{x:-0.66,c:"#c4623c",hz:440},{x:0,c:"#2f5f9e",hz:554},{x:0.66,c:"#e2b43a",hz:659}];
var TXT={pt:{
 title:"Curadoria Acessível – protótipo de RV",sub:"Audioguia com áudio espacial e visualização imersiva. Obra de exemplo: Composição em três tempos.",
 lang:"Idioma",speed:"Velocidade da fala",mode:"Modo de texto",orig:"Original",simp:"Simplificado",els:"Elementos da obra",
 phone:"Entrar em RV com o celular",xr:"Entrar em RV com headset",exit:"Sair da RV",
 hint:"Use fones de ouvido. Teclado: setas giram a vista, Enter seleciona o círculo no centro. Em RV, olhe para um círculo por 1,5 s para selecioná-lo.",
 nosensor:"Não recebi dados do giroscópio. Abra esta página em HTTPS, em um celular, e permita o acesso ao movimento.",
 names:["Forma terracota, à esquerda","Círculo azul, ao centro","Triângulo amarelo, à direita"],
 orig_t:["A forma terracota ancora a composição. Seus contornos arredondados evocam a cerâmica e a terra, e contrastam com a frieza do azul ao centro.","O círculo azul ocupa o centro e organiza o olhar. A pigmentação em camadas cria uma profundidade que lembra a água em repouso.","O triângulo amarelo, de arestas vivas, rompe a calma do conjunto e sugere movimento ascendente, como uma chama."],
 simp_t:["Uma forma cor de barro, à esquerda. Ela é redonda nos cantos e dá peso à obra.","Um círculo azul no meio. É a parte que o olhar encontra primeiro.","Um triângulo amarelo, à direita. Tem pontas e passa a ideia de movimento para cima."]},
en:{
 title:"Accessible Curation – VR prototype",sub:"Audio guide with spatial audio and immersive view. Sample work: Composition in Three Beats.",
 lang:"Language",speed:"Speech speed",mode:"Text mode",orig:"Original",simp:"Simplified",els:"Elements of the work",
 phone:"Enter VR with your phone",xr:"Enter VR with headset",exit:"Exit VR",
 hint:"Use headphones. Keyboard: arrows turn the view, Enter selects the circle at the centre. In VR, look at a circle for 1.5 s to select it.",
 nosensor:"No gyroscope data received. Open this page over HTTPS on a phone and allow motion access.",
 names:["Terracotta shape, on the left","Blue circle, in the centre","Yellow triangle, on the right"],
 orig_t:["The terracotta shape anchors the composition. Its rounded contours recall pottery and earth, and contrast with the cool blue at the centre.","The blue circle holds the centre and organises the gaze. Layered pigment builds a depth reminiscent of still water.","The yellow triangle, sharp-edged, breaks the calm of the whole and suggests upward movement, like a flame."],
 simp_t:["A clay-coloured shape on the left. Its corners are round and it gives the work weight.","A blue circle in the middle. Your eye finds it first.","A yellow triangle on the right. It has points and suggests moving upward."]}};
var S={lang:"pt",sp:1,md:"orig",sel:-1,mode:"page"};
var $=function(i){return document.getElementById(i)};
function T(){return TXT[S.lang]}

// ---------- Interface acessível ----------
function labels(){var t=T();
 $("t-title").textContent=t.title;$("t-sub").textContent=t.sub;$("t-lang").textContent=t.lang;$("t-speed").textContent=t.speed;
 $("t-mode").textContent=t.mode;$("b-orig").textContent=t.orig;$("b-simp").textContent=t.simp;$("t-els").textContent=t.els;
 $("vr-phone").textContent=t.phone;$("vr-xr").textContent=t.xr;$("exit").textContent=t.exit;$("t-hint").textContent=t.hint;
 document.documentElement.lang=S.lang==="pt"?"pt-BR":"en";
 var box=$("els");box.innerHTML="";
 EL.forEach(function(e,i){var b=document.createElement("button");b.textContent=(i+1)+". "+t.names[i];
  b.setAttribute("aria-pressed",S.sel===i);b.onclick=function(){select(i)};box.appendChild(b)});
 showInfo();}
function showInfo(){var t=T();if(S.sel<0){$("info").textContent="";return}
 var txt=(S.md==="orig"?t.orig_t:t.simp_t)[S.sel];
 $("info").innerHTML="";var b=document.createElement("b");b.textContent=t.names[S.sel];
 var p=document.createElement("span");p.textContent=txt;$("info").append(b,p);}
function group(sel,attr,val){document.querySelectorAll(sel).forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute(attr)==String(val))})}
document.querySelectorAll("[data-lang]").forEach(function(b){b.onclick=function(){S.lang=b.dataset.lang;group("[data-lang]","data-lang",S.lang);labels();if(S.sel>=0)speak()}});
document.querySelectorAll("[data-sp]").forEach(function(b){b.onclick=function(){S.sp=+b.dataset.sp;group("[data-sp]","data-sp",S.sp);if(S.sel>=0)speak()}});
document.querySelectorAll("[data-md]").forEach(function(b){b.onclick=function(){S.md=b.dataset.md;group("[data-md]","data-md",S.md);showInfo();if(S.sel>=0)speak()}});

// ---------- Áudio espacial: PannerNode HRTF, posição = posição do elemento na cena ----------
var AC=null;
function audio(){if(!AC){var C=window.AudioContext||window.webkitAudioContext;AC=new C()}if(AC.state==="suspended")AC.resume();return AC}
function beep(i){var ac=audio(),p=ac.createPanner();p.panningModel="HRTF";p.distanceModel="inverse";p.refDistance=1;
 var d=EL[i];if(p.positionX){p.positionX.value=d.x;p.positionY.value=1.5;p.positionZ.value=-2}else p.setPosition(d.x,1.5,-2);
 var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=d.hz;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.35,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+.7);
 o.connect(g).connect(p).connect(ac.destination);o.start(t);o.stop(t+.75);}
function listener(q){if(!AC)return;var L=AC.listener,f=new THREE.Vector3(0,0,-1).applyQuaternion(q),u=new THREE.Vector3(0,1,0).applyQuaternion(q);
 if(L.forwardX){L.forwardX.value=f.x;L.forwardY.value=f.y;L.forwardZ.value=f.z;L.upX.value=u.x;L.upY.value=u.y;L.upZ.value=u.z;L.positionY.value=1.5}
 else{L.setOrientation(f.x,f.y,f.z,u.x,u.y,u.z)}}
function speak(){if(!window.speechSynthesis||S.sel<0)return;speechSynthesis.cancel();
 var t=T(),u=new SpeechSynthesisUtterance((S.md==="orig"?t.orig_t:t.simp_t)[S.sel]);
 u.lang=S.lang==="pt"?"pt-BR":"en-US";u.rate=S.sp;speechSynthesis.speak(u);}
function select(i){S.sel=i;beep(i);$("msg").textContent=T().names[i];labels();setTimeout(speak,800);}

// ---------- Cena 3D (three.js r128): parede com a obra a 2 m, visitante a 1,5 m de altura ----------
var stage=$("stage"),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(70,16/10,.05,50);
var renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));stage.insertBefore(renderer.domElement,$("exit"));
scene.background=new THREE.Color(0x0e1116);cam.position.set(0,1.5,0);
var cv=document.createElement("canvas");cv.width=1024;cv.height=720;var g=cv.getContext("2d");
g.fillStyle="#efe8d8";g.fillRect(0,0,1024,720);
g.fillStyle=EL[0].c;g.beginPath();g.roundRect?g.roundRect(92,200,160,320,60):g.rect(92,200,160,320);g.fill();
g.fillStyle=EL[1].c;g.beginPath();g.arc(512,360,130,0,7);g.fill();
g.fillStyle=EL[2].c;g.beginPath();g.moveTo(852,210);g.lineTo(952,510);g.lineTo(752,510);g.closePath();g.fill();
var wall=new THREE.Mesh(new THREE.PlaneGeometry(2,1.406),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv)}));
wall.position.set(0,1.5,-2);scene.add(wall);
var grid=new THREE.GridHelper(8,16,0x445066,0x2a3140);scene.add(grid);
var hits=[],rings=[];
EL.forEach(function(e,i){var h=new THREE.Mesh(new THREE.CircleGeometry(.26,32),new THREE.MeshBasicMaterial({visible:false}));h.position.set(e.x,1.5,-1.99);h.userData.i=i;scene.add(h);hits.push(h);
 var r=new THREE.Mesh(new THREE.RingGeometry(.24,.27,48),new THREE.MeshBasicMaterial({color:0x111111,side:2}));r.position.set(e.x,1.5,-1.98);scene.add(r);rings.push(r)});
var yaw=0,pitch=0,q=new THREE.Quaternion(),ray=new THREE.Raycaster(),ctr=new THREE.Vector2(0,0),gaze=-1,gazeT=0,last=0;

function resize(){var w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);cam.aspect=S.mode==="phone"?(w/2)/h:w/h;cam.updateProjectionMatrix()}
addEventListener("resize",resize);

// Mouse/toque: arrastar gira a vista; clique seleciona
var drag=null;
renderer.domElement.addEventListener("pointerdown",function(e){drag={x:e.clientX,y:e.clientY,m:0}});
addEventListener("pointermove",function(e){if(!drag||S.mode!=="page")return;yaw+=(e.clientX-drag.x)*.005;pitch=Math.max(-1,Math.min(1,pitch+(e.clientY-drag.y)*.005));drag.m+=Math.abs(e.clientX-drag.x)+Math.abs(e.clientY-drag.y);drag.x=e.clientX;drag.y=e.clientY});
addEventListener("pointerup",function(e){if(drag&&drag.m<6&&S.mode==="page"){var r=renderer.domElement.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),cam);var h=ray.intersectObjects(hits)[0];if(h)select(h.object.userData.i)}drag=null});
addEventListener("keydown",function(e){if(e.target.tagName==="BUTTON"&&e.key==="Enter")return;
 if(e.key==="ArrowLeft")yaw+=.08;if(e.key==="ArrowRight")yaw-=.08;if(e.key==="ArrowUp")pitch=Math.min(1,pitch+.06);if(e.key==="ArrowDown")pitch=Math.max(-1,pitch-.06);
 if(e.key==="Enter"){ray.setFromCamera(ctr,cam);var h=ray.intersectObjects(hits)[0];if(h)select(h.object.userData.i)}});

// Giroscópio: alpha/beta/gamma -> quaternion; a direção inicial vira a "frente" (a obra)
var gyro=null,a0=null,zee=new THREE.Vector3(0,0,1),qa=new THREE.Quaternion(-Math.sqrt(.5),0,0,Math.sqrt(.5)),qb=new THREE.Quaternion(),eu=new THREE.Euler(),D=Math.PI/180;
function onOri(e){if(e.alpha==null)return;if(a0===null)a0=e.alpha;gyro=1;
 var o=((screen.orientation&&screen.orientation.angle)||0)*D;eu.set(e.beta*D,(e.alpha-a0)*D,-e.gamma*D,"YXZ");
 q.setFromEuler(eu);q.multiply(qa);q.multiply(qb.setFromAxisAngle(zee,-o));}

function frame(t){var dt=Math.min((t-last)/1000,.1);last=t;
 if(S.mode==="page"){eu.set(pitch,yaw,0,"YXZ");q.setFromEuler(eu)}
 if(S.mode!=="xr")cam.quaternion.copy(q);
 // seleção por olhar fixo (para visor de papelão e headset, sem botões)
 if(S.mode!=="page"){ray.setFromCamera(ctr,cam);var h=ray.intersectObjects(hits)[0],id=h?h.object.userData.i:-1;
  if(id!==gaze){gaze=id;gazeT=0}else if(id>=0){gazeT+=dt;if(gazeT>1.5&&S.sel!==id){select(id)}}}
 rings.forEach(function(r,i){r.material.color.set(i===S.sel?0xffffff:i===gaze?0xffcc33:0x111111)});
 listener(S.mode==="xr"?renderer.xr.getCamera(cam).quaternion:cam.quaternion);
 if(S.mode==="phone"){var w=stage.clientWidth,hh=stage.clientHeight;renderer.setScissorTest(true);
  [-1,1].forEach(function(s,i){var off=new THREE.Vector3(s*.032,0,0).applyQuaternion(cam.quaternion);cam.position.set(off.x,1.5,off.z);
   renderer.setViewport(i*w/2,0,w/2,hh);renderer.setScissor(i*w/2,0,w/2,hh);renderer.render(scene,cam)});
  cam.position.set(0,1.5,0);renderer.setScissorTest(false)}
 else{renderer.setViewport(0,0,stage.clientWidth,stage.clientHeight);renderer.render(scene,cam)}}
renderer.setAnimationLoop(frame);resize();

// ---------- Modo celular (BYOD): duas vistas + giroscópio ----------
function enterPhone(){audio();
 var go=function(){a0=null;gyro=null;addEventListener("deviceorientation",onOri);S.mode="phone";stage.classList.add("full");resize();
  if(stage.requestFullscreen)stage.requestFullscreen().catch(function(){});
  if(screen.orientation&&screen.orientation.lock)screen.orientation.lock("landscape").catch(function(){});
  setTimeout(function(){if(!gyro){leave();$("msg").textContent=T().nosensor}},1500)};
 if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission){DeviceOrientationEvent.requestPermission().then(function(r){if(r==="granted")go();else $("msg").textContent=T().nosensor}).catch(function(){$("msg").textContent=T().nosensor})}else go();}
function leave(){removeEventListener("deviceorientation",onOri);S.mode="page";stage.classList.remove("full");
 if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen();resize();q.identity()}
$("vr-phone").onclick=enterPhone;$("exit").onclick=function(){if(xrs)xrs.end();else leave()};

// ---------- Modo headset: WebXR ----------
var xrs=null;
if(navigator.xr&&navigator.xr.isSessionSupported){navigator.xr.isSessionSupported("immersive-vr").then(function(ok){if(ok)$("vr-xr").hidden=false}).catch(function(){})}
renderer.xr.enabled=true;
$("vr-xr").onclick=function(){audio();navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]}).then(function(s){
 xrs=s;S.mode="xr";renderer.xr.setReferenceSpaceType("local");renderer.xr.setSession(s);
 s.addEventListener("end",function(){xrs=null;S.mode="page";resize()});
 s.addEventListener("select",function(){ray.setFromCamera(ctr,renderer.xr.getCamera(cam));var h=ray.intersectObjects(hits)[0];if(h)select(h.object.userData.i)})}).catch(function(){})};
labels();
