const KEY='quickorder-v02';
function load(){const d=JSON.parse(localStorage.getItem(KEY)||'{"customers":[],"categories":[],"units":[],"products":[]}');d.favorites??=[];d.orders??=[];return d;}
function save(data){localStorage.setItem(KEY,JSON.stringify(data));}
const $=id=>document.getElementById(id);
const el=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e;};
function option(select,value,text){const e=el('option',text);e.value=value;select.append(e);}
function path(data,id){const c=data.categories.find(x=>x.code===id);return c?(c.parent?path(data,c.parent)+' / ':'')+c.name:'';}
function depth(data,id){return id?1+depth(data,data.categories.find(x=>x.code===id)?.parent):0;}
function leaf(data,id){return !!id&&data.categories.some(c=>c.code===id)&&!data.categories.some(c=>c.parent===id);}
// Searchable native select: keep actual value and native validation intact.
function searchable(s){if(s.dataset.searchable)return;s.dataset.searchable='1';const wrap=el('div');wrap.className='select-wrap';s.before(wrap);const q=el('input');q.type='search';q.placeholder='搜尋名稱或編碼';q.setAttribute('aria-label','搜尋'+(s.getAttribute('aria-label')||s.id||'選項'));wrap.append(q,s);let all=[];function sync(){all=[...s.options].map(o=>({value:o.value,text:o.textContent}));q.value='';q.disabled=s.disabled;}function filter(){const old=s.value,k=q.value.trim().toLowerCase();s.replaceChildren();for(const o of all)if(!o.value||o.value===old||(`${o.value} ${o.text}`).toLowerCase().includes(k))option(s,o.value,o.text);s.value=old;}q.oninput=filter;s.addEventListener('change',()=>{const old=s.value;q.value='';s.replaceChildren();for(const o of all)option(s,o.value,o.text);s.value=old;});s.refreshSearch=sync;sync();}
function refreshSearch(s){if(s.refreshSearch)s.refreshSearch();else searchable(s);}
