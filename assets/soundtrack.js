(()=>{
'use strict';
if(document.getElementById('pt-soundtrack'))return;
const base=new URL('.',document.currentScript.src),key='pixeltreff.soundtrack.v1';
let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
let volume=typeof saved.volume==='number'&&Number.isFinite(saved.volume)?Math.max(0,Math.min(1,saved.volume)):.3,muted=saved.muted===true;
const audio=new Audio(new URL('soundtrack.mp3',base));audio.loop=true;audio.preload='metadata';audio.volume=volume;audio.muted=muted;
const host=document.createElement('div');host.id='pt-soundtrack';document.body.append(host);const root=host.attachShadow({mode:'open'});
root.innerHTML='<style>:host{display:block;margin:16px auto;max-width:1180px;padding:0 6vw;box-sizing:border-box;font:14px/1.4 Segoe UI,sans-serif;color:#ebf9ff}.player{display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:#102131;border:1px solid #335466;border-radius:12px;padding:10px 14px}img{width:48px;height:48px;border-radius:6px;object-fit:cover}.name{flex:1;min-width:140px}small{display:block;color:#a6bbc9}button{background:#19364a;color:#65f4d4;border:1px solid #51808e;border-radius:8px;padding:8px;cursor:pointer;font:inherit}input{width:100px;accent-color:#65f4d4}</style><div class="player"><img alt="Songcover"><div class="name"><strong>PixelTreff – Wir drehen auf!</strong><small aria-live="polite"></small></div><button type="button"></button><input type="range" min="0" max="100" aria-label="Musiklautstärke"><output></output></div>';
root.querySelector('img').src=new URL('soundtrack.webp',base);const button=root.querySelector('button'),slider=root.querySelector('input'),output=root.querySelector('output'),status=root.querySelector('small');let blocked=false;
function render(){button.textContent=muted?'🔇':'🔊';button.setAttribute('aria-label',muted?'Musik einschalten':'Musik stummschalten');button.setAttribute('aria-pressed',String(muted));slider.value=Math.round(volume*100);output.textContent=Math.round(volume*100)+' %';status.textContent=muted?'Stumm':blocked?'Musik startet nach Interaktion':'Soundtrack'}
function save(){try{localStorage.setItem(key,JSON.stringify({volume,muted,position:audio.currentTime}))}catch{}}
async function start(){if(muted)return;try{await audio.play();blocked=false}catch{blocked=true}render()}
audio.addEventListener('loadedmetadata',()=>{if(Number.isFinite(saved.position)&&saved.position>=0&&saved.position<audio.duration)audio.currentTime=saved.position});
button.addEventListener('click',()=>{muted=!muted;audio.muted=muted;if(muted)audio.pause();else start();save();render()});
slider.addEventListener('input',()=>{volume=Number(slider.value)/100;audio.volume=volume;save();render();if(!muted)start()});
document.addEventListener('click',()=>{if(!muted&&audio.paused)start()},{capture:true});window.addEventListener('pagehide',save);render();start();
})();