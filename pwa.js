(()=>{const status=document.getElementById('pwaStatus'),install=document.getElementById('installApp'),update=document.getElementById('updateApp');let promptEvent,reg,reloading=false;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;install.hidden=false;});install.onclick=async()=>{if(!promptEvent)return;await promptEvent.prompt();await promptEvent.userChoice;promptEvent=null;install.hidden=true;};window.addEventListener('appinstalled',()=>{install.hidden=true;status.textContent='QuickOrder 已安裝';});
if(!('serviceWorker'in navigator)||!isSecureContext||location.protocol==='file:'){status.textContent='請透過 HTTPS 網站使用安裝及離線功能。';return;}
function showUpdate(){update.hidden=false;status.textContent='有新版本可更新。請先儲存訂單。';}
function watch(w){if(!w)return;w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)showUpdate();});}
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(reloading)location.reload();});
update.onclick=()=>{if(cart.length||$('orderNote').value.trim()||$('editDialog').open||$('editLineDialog').open||$('productDialog').open){messageBox('請先儲存或結束目前訂單');return;}if(reg?.waiting){reloading=true;reg.waiting.postMessage('SKIP_WAITING');}};
async function checkOffline(){try{const c=await caches.open('quickorder-v0.8.4');const x=await c.match('https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js');if(!reg?.waiting)status.textContent=x?'離線資源已快取，可測試離線開單及 Excel。':'開單資源已快取；Excel 尚需連網載入。';}catch{status.textContent='無法確認離線資源。';}}
navigator.serviceWorker.register('./sw.js').then(async r=>{reg=r;if(r.waiting)showUpdate();watch(r.installing);r.addEventListener('updatefound',()=>watch(r.installing));await navigator.serviceWorker.ready;await checkOffline();r.update().catch(()=>{});}).catch(()=>{status.textContent='離線功能啟用失敗，請重新連線後再試。';});
})();
