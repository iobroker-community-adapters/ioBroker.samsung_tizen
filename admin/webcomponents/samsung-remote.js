function e(e){return!!e.form}var t=[`header`,`staticText`,`divider`];function n(e,t){return e==null?``:typeof e==`object`?e[t]||e.en||Object.values(e).find(e=>!!e)||``:String(e)}function r(e){let n={};for(let[r,i]of Object.entries(e.items||{}))i&&!t.includes(i.type)&&(n[r]=i.type);return n}function i(e){return typeof e==`string`?e:typeof e==`number`||typeof e==`boolean`?e.toString():JSON.stringify(e)}function a(e,t){if(t!=null)switch(e){case`number`:case`slider`:{if(typeof t==`number`)return Number.isFinite(t)?t:void 0;let e=i(t).trim().replace(`,`,`.`);if(!e)return;let n=Number(e);return Number.isFinite(n)?n:void 0}case`checkbox`:return t===!0||t===`true`||t===1||t===`1`;default:return i(t)}}function o(e,t){let n={};for(let[r,i]of Object.entries(e)){let e=a(i,t[r]);e!==void 0&&(n[r]=e)}return n}var s=`"Roboto", "Helvetica", "Arial", sans-serif`,c=Object.freeze({type:`light`,primary:`#3399CC`,primaryContrast:`#FFFFFF`,secondary:`#164477`,secondaryContrast:`#FFFFFF`,background:`#FFFFFF`,paper:`#FFFFFF`,text:`rgba(0, 0, 0, 0.87)`,textSecondary:`rgba(0, 0, 0, 0.6)`,divider:`rgba(0, 0, 0, 0.12)`,error:`#D32F2F`,warning:`#ED6C02`,info:`#0288D1`,success:`#2E7D32`,fontFamily:s,fontSize:14,borderRadius:4}),l=Object.freeze({type:`dark`,primary:`#4DABF5`,primaryContrast:`rgba(0, 0, 0, 0.87)`,secondary:`#436A93`,secondaryContrast:`#FFFFFF`,background:`#121212`,paper:`#121212`,text:`#FFFFFF`,textSecondary:`rgba(255, 255, 255, 0.7)`,divider:`rgba(255, 255, 255, 0.12)`,error:`#F44336`,warning:`#FFA726`,info:`#29B6F6`,success:`#66BB6A`,fontFamily:s,fontSize:14,borderRadius:4}),u=[`primary`,`primaryContrast`,`secondary`,`secondaryContrast`,`background`,`paper`,`text`,`textSecondary`,`divider`,`error`,`warning`,`info`,`success`,`fontFamily`],d=[`fontSize`,`borderRadius`];function f(e){return{...e===`dark`?l:c}}function p(e){if(!e||typeof e!=`object`)return f(typeof e==`string`?e:`light`);let t=e,n=f(typeof t.type==`string`?t.type:`light`);for(let e of u){let r=t[e];typeof r==`string`&&r.trim()&&(n[e]=r.trim())}for(let e of d){let r=t[e],i=typeof r==`string`?parseFloat(r):r;typeof i==`number`&&Number.isFinite(i)&&i>=0&&(n[e]=i)}return n}function m(e,t){return e.type===t.type&&u.every(n=>e[n]===t[n])&&d.every(n=>e[n]===t[n])}function h(e){return`--iob-${e.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}`}function g(e){let t={};for(let n of u)t[h(n)]=e[n];for(let n of d)t[h(n)]=`${e[n]}px`;return t[`color-scheme`]=e.type,t}var _={ok:{en:`OK`,"zh-cn":`确定`},cancel:{en:`Cancel`,de:`Abbrechen`,ru:`Отмена`,pt:`Cancelar`,nl:`Annuleren`,fr:`Annuler`,it:`Annulla`,es:`Cancelar`,pl:`Anuluj`,uk:`Скасувати`,"zh-cn":`取消`},close:{en:`Close`,de:`Schließen`,ru:`Закрыть`,pt:`Fechar`,nl:`Sluiten`,fr:`Fermer`,it:`Chiudi`,es:`Cerrar`,pl:`Zamknij`,uk:`Закрити`,"zh-cn":`关闭`}},v=`
dialog {
    box-sizing: border-box;
    width: 480px;
    max-width: calc(100vw - 32px);
    max-height: calc(100vh - 32px);
    padding: 0;
    border: 0;
    border-radius: calc(var(--iob-border-radius) * 2);
    background: var(--iob-paper);
    color: var(--iob-text);
    font-family: var(--iob-font-family);
    font-size: var(--iob-font-size);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
}
/* as the dialogs of MUI: a dark paper gets lighter the higher it lies */
dialog.dark { background-image: linear-gradient(rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0.16)); }
dialog::backdrop { background: rgba(0, 0, 0, 0.5); }
dialog:focus { outline: none; }
form { display: flex; flex-direction: column; height: 100%; max-height: inherit; margin: 0; }
header { display: flex; align-items: center; gap: 8px; padding: 12px 8px 12px 16px; font-size: 1.15em; font-weight: 500; }
header span { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.body { flex: 1; min-height: 0; padding: 0 16px 16px; overflow: auto; display: flex; flex-direction: column; gap: 12px; }
footer { display: flex; justify-content: flex-end; gap: 8px; padding: 0 16px 16px; }
button { font: inherit; padding: 6px 16px; border-radius: var(--iob-border-radius); border: 1px solid var(--iob-primary); background: transparent; color: var(--iob-primary); cursor: pointer; }
button.primary { background: var(--iob-primary); color: var(--iob-primary-contrast); }
button.close { border: 0; padding: 2px 8px; font-size: 1.4em; line-height: 1; color: var(--iob-text-secondary); }
label { display: flex; flex-direction: column; gap: 4px; }
label.check { flex-direction: row; align-items: center; gap: 8px; }
input, select, textarea { font: inherit; accent-color: var(--iob-primary); }
.help { color: var(--iob-text-secondary); font-size: 0.85em; }
h3 { margin: 4px 0 0; font-size: 1em; }
p { margin: 0; }
hr { width: 100%; border: 0; border-top: 1px solid var(--iob-divider); margin: 0; }
[hidden] { display: none !important; }
`;function y(e){if(!e)return null;try{let t=Function(`data`,`return (${e});`);return e=>{try{return!!t(e)}catch{return!1}}}catch{return null}}function b(e){return typeof e==`string`?e:typeof e==`number`||typeof e==`boolean`?String(e):``}function x(e){let{input:t,setting:n}=e;if(t)return t instanceof HTMLInputElement&&t.type===`checkbox`?t.checked:t instanceof HTMLSelectElement?n.options?.[t.selectedIndex]?.value:t.value}function S(e,t,r,i,a){let o={name:t,setting:r,box:e.createElement(`div`),hidden:y(r.hidden),disabled:y(r.disabled)},s=n(r.label,a);switch(r.type){case`header`:return o.box=e.createElement(`h3`),o.box.textContent=n(r.text,a)||s,o;case`staticText`:return o.box=e.createElement(`p`),o.box.textContent=n(r.text,a)||s,o;case`divider`:return o.box=e.createElement(`hr`),o}let c=e.createElement(`label`);o.box=c;let l=e.createElement(`span`);if(l.textContent=s||t,r.type===`checkbox`){let t=e.createElement(`input`);t.type=`checkbox`,t.checked=i===!0||i===`true`,c.className=`check`,c.append(t,l),o.input=t}else if(r.type===`select`){let t=e.createElement(`select`);for(let i of r.options||[]){let r=e.createElement(`option`);r.textContent=n(i.label,a),t.append(r)}let s=(r.options||[]).findIndex(e=>String(e.value)===b(i));t.selectedIndex=s===-1?0:s,c.append(l,t),o.input=t}else if(r.type===`text`&&(r.minRows||1)>1){let t=e.createElement(`textarea`);t.rows=r.minRows||2,t.value=b(i),c.append(l,t),o.input=t}else{let t=e.createElement(`input`),n=b(i);switch(r.type){case`number`:case`slider`:t.type=r.type===`slider`?`range`:`number`,r.min!==void 0&&(t.min=String(r.min)),r.max!==void 0&&(t.max=String(r.max)),t.step=r.step===void 0?`any`:String(r.step);break;case`password`:t.type=`password`;break;case`color`:t.type=!n||/^#[0-9a-f]{6}$/i.test(n)?`color`:`text`;break;default:t.type=`text`}if(t.value=n,t.type===`range`){let n=e.createElement(`output`);n.textContent=t.value,t.addEventListener(`input`,()=>n.textContent=t.value),l.append(`: `,n)}c.append(l,t),o.input=t}if(r.help){let t=e.createElement(`span`);t.className=`help`,t.textContent=n(r.help,a),c.append(t)}return o}function C(t,i={}){let a=i.lang||`en`,s=document,c=e=>_[e][a]||_[e].en||e,l=s.createElement(`div`);l.setAttribute(`data-iob-dialog`,``);let u=l.attachShadow({mode:`open`}),d=s.createElement(`style`);d.textContent=v;let f=s.createElement(`dialog`),m=p(i.theme);f.className=m.type===`dark`?`dark`:``;for(let[e,t]of Object.entries(g(m)))f.style.setProperty(e,t);t.width&&(f.style.width=`${t.width}px`),t.height&&(f.style.height=`${t.height}px`);let h=s.createElement(`form`),y=s.createElement(`header`),b=s.createElement(`span`);b.textContent=n(t.title,a);let C=s.createElement(`button`);C.type=`button`,C.className=`close`,C.title=c(`close`),C.setAttribute(`aria-label`,c(`close`)),C.textContent=`×`,y.append(b,C);let w=s.createElement(`div`);return w.className=`body`,h.append(y,w),f.append(h),u.append(d,f),new Promise(i=>{let d=!1,p=e=>{d||(d=!0,f.open&&f.close(),l.remove(),i(e))};if(C.addEventListener(`click`,()=>p(null)),f.addEventListener(`close`,()=>p(null)),h.addEventListener(`submit`,e=>e.preventDefault()),e(t)){let e={},i=[];for(let[e,n]of Object.entries(t.form.items||{})){let r=t.data?.[e]??n.default,o=S(s,e,n,r,a);i.push(o),w.append(o.box)}let l=()=>{for(let t of i)t.input&&(e[t.name]=x(t));return e},u=()=>{let e=l();for(let t of i)t.box.hidden=t.hidden?t.hidden(e):!1,t.input&&(t.input.disabled=t.disabled?t.disabled(e):!1)};h.addEventListener(`input`,u),h.addEventListener(`change`,u),u();let d=i.find(e=>e.input&&!e.box.hidden&&!e.input.disabled);d?.input&&(d.input.autofocus=!0);let f=s.createElement(`footer`),m=s.createElement(`button`);m.type=`button`,m.textContent=n(t.cancel,a)||c(`cancel`),m.addEventListener(`click`,()=>p(null));let g=s.createElement(`button`);g.type=`submit`,g.className=`primary`,g.textContent=n(t.ok,a)||c(`ok`),f.append(m,g),h.append(f),h.addEventListener(`submit`,()=>p(o(r(t.form),l())))}else w.append(t.element),f.addEventListener(`iob-dialog-close`,e=>p(e.detail??null));s.body.append(l),f.showModal(),u.activeElement&&u.activeElement!==C||(f.tabIndex=-1,f.focus())})}function w(e){return[...new Set(e.filter(e=>typeof e==`string`&&!!e))]}var T=[`socket`,`dialogs`,`theme`,`editMode`,`settings`,`value`],E=class extends HTMLElement{states={};objects={};#e=null;#t={};#n=p(`light`);#r=!1;#i=null;#a=void 0;#o=null;#s=!1;#c=(e,t)=>{this.#o?.states.includes(e)&&(this.states[e]=t||null,this.#_())};#l=(e,t)=>{this.#o?.objects.includes(e)&&(this.objects[e]=t||null,this.#d())};get socket(){return this.#e}set socket(e){this.#e=e||null,this.#d()}get settings(){return this.#t}set settings(e){this.#t=e||{},this.#d()}get theme(){return this.#n}set theme(e){let t=p(e);m(t,this.#n)||(this.#n=t,this.#u(),this.#_())}get editMode(){return this.#r}set editMode(e){let t=!!e;t!==this.#r&&(this.#r=t,this.#_())}get dialogs(){return this.#i}set dialogs(e){this.#i=e||null}get value(){return this.#a}set value(e){e!==this.#a&&(this.#a=e,this.#_())}connectedCallback(){for(let e of T)if(Object.prototype.hasOwnProperty.call(this,e)){let t=this[e];delete this[e],this[e]=t}this.#u(),this.#d()}disconnectedCallback(){this.#g()}getStateIds(e){return[]}getObjectIds(e){return[]}get systemLang(){return this.#e?.systemLang||`en`}text(e){return n(e,this.systemLang)}setState(e,t){return this.#e&&!this.#r?this.#e.setState(e,t):Promise.resolve()}changeValue(e){return this.#r||this.emit(`iob-change`,e)?!1:(this.value=e,!0)}emit(e,t){return this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0,cancelable:!0}))}async openDialog(t){if(this.#r)return null;let n=this.#i?await this.#i.open(t):await C(t,{lang:this.systemLang,theme:this.#n});return e(t)?n&&typeof n==`object`?o(r(t.form),n):null:n??null}#u(){for(let[e,t]of Object.entries(g(this.#n)))this.style.setProperty(e,t)}#d(){if(!this.isConnected)return;let e=this.#e,t=e?w(this.getStateIds(this.#t)):[],n=e?w(this.getObjectIds(this.#t)):[];this.#o&&this.#o.socket!==e&&this.#g();let r=this.#o?.states||[],i=this.#o?.objects||[],a=r.filter(e=>!t.includes(e)),o=i.filter(e=>!n.includes(e)),s=t.filter(e=>!r.includes(e)),c=n.filter(e=>!i.includes(e));e&&a.length&&e.unsubscribeState(a,this.#c),e&&o.length&&this.#h(e,o);for(let e of a)delete this.states[e];for(let e of[...a,...o])!t.includes(e)&&!n.includes(e)&&delete this.objects[e];this.#o=e&&(t.length||n.length)?{socket:e,states:t,objects:n}:null,e&&s.length&&this.#p(e,s),e&&c.length&&this.#m(e,c),this.#_()}#f(e,t,n){return this.#o?.socket===e&&this.#o[t].includes(n)}#p(e,t){e.subscribeState(t,this.#c).catch(e=>console.warn(`<${this.localName}>: cannot subscribe ${t.join(`, `)}: ${e}`));for(let n of t)e.getState(n).then(t=>{this.#f(e,`states`,n)&&this.states[n]===void 0&&(this.states[n]=t||null,this.#_())}).catch(()=>{}),e.getObject(n).then(t=>{this.#f(e,`states`,n)&&!this.#f(e,`objects`,n)&&(this.objects[n]=t||null,this.#_())}).catch(()=>{})}#m(e,t){e.subscribeObject(t,this.#l).catch(e=>console.warn(`<${this.localName}>: cannot subscribe the objects ${t.join(`, `)}: ${e}`));for(let n of t)e.getObject(n).then(t=>{this.#f(e,`objects`,n)&&(this.objects[n]=t||null,this.#d())}).catch(()=>{})}#h(e,t){e.unsubscribeObject(t,this.#l).catch(()=>{})}#g(){if(this.#o){let{socket:e,states:t,objects:n}=this.#o;t.length&&e.unsubscribeState(t,this.#c),n.length&&this.#h(e,n),this.#o=null}this.states={},this.objects={}}#_(){this.#s||(this.#s=!0,queueMicrotask(()=>{this.#s=!1,this.isConnected&&this.render()}))}};function D(e,t){let n=typeof e==`string`?e:e.tag;customElements.get(n)||customElements.define(n,t)}var O={add:`M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z`,back:`M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z`,forward:`m4 18 8.5-6L4 6zm9-12v12l8.5-6z`,rewind:`M11 18V6l-8.5 6zm.5-6 8.5 6V6z`,home:`M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z`,info:`M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m1 15h-2v-6h2zm0-8h-2V7h2z`,source:`M21 3.01H3c-1.1 0-2 .9-2 2V9h2V4.99h18v14.03H3V15H1v4.01c0 1.1.9 1.98 2 1.98h18c1.1 0 2-.88 2-1.98v-14c0-1.11-.9-2-2-2M11 16l4-4-4-4v3H1v2h10z`,down:`M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z`,left:`M15.41 16.59 10.83 12l4.58-4.59L14 6l-6 6 6 6z`,right:`M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z`,up:`M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z`,menu:`M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z`,pause:`M6 19h4V5H6zm8-14v14h4V5z`,play:`M8 5v14l11-7z`,power:`M13 3h-2v10h2zm4.83 2.17-1.42 1.42C17.99 7.86 19 9.81 19 12c0 3.87-3.13 7-7 7s-7-3.13-7-7c0-2.19 1.01-4.14 2.58-5.42L6.17 5.17C4.23 6.82 3 9.26 3 12c0 4.97 4.03 9 9 9s9-4.03 9-9c0-2.74-1.23-5.18-3.17-6.83`,remove:`M19 13H5v-2h14z`,wake:`M7 24h2v-2H7zm4 0h2v-2h-2zm2-22h-2v10h2zm3.56 2.44-1.45 1.45C16.84 6.94 18 8.83 18 11c0 3.31-2.69 6-6 6s-6-2.69-6-6c0-2.17 1.16-4.06 2.88-5.12L7.44 4.44C5.36 5.88 4 8.28 4 11c0 4.42 3.58 8 8 8s8-3.58 8-8c0-2.72-1.36-5.12-3.44-6.56M15 24h2v-2h-2z`,stop:`M6 6h12v12H6z`,mute:`M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63m2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71M4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9zM12 4 9.91 6.09 12 8.18z`},k=`samsung_tizen`,A=8e3,j=6e3,M={ArrowUp:`KEY_UP`,ArrowDown:`KEY_DOWN`,ArrowLeft:`KEY_LEFT`,ArrowRight:`KEY_RIGHT`,Enter:`KEY_ENTER`,Backspace:`KEY_RETURN`,Escape:`KEY_RETURN`,Home:`KEY_HOME`,"+":`KEY_VOLUP`,"-":`KEY_VOLDOWN`,m:`KEY_MUTE`," ":`KEY_PLAY`},N={YOUTUBE:`#ff0000`,YOUTUBE_MUSIC:`#ff0000`,NETFLIX:`#e50914`,DISNEY_PLUS:`#113ccf`,PRIME_VIDEO:`#00a8e1`,APPLE_TV:`#000000`,MAX:`#002be7`,PARAMOUNT_PLUS:`#0064ff`,DAZN:`#0c161c`,JOYN:`#e6007e`,RTL_PLUS:`#000000`,MAGENTA_TV:`#e20074`,ARD_MEDIATHEK:`#003480`,ZDF_MEDIATHEK:`#fa7d19`,SPOTIFY:`#1db954`,AMAZON_MUSIC:`#1d9bb3`,TWITCH:`#9146ff`,PLEX:`#e5a00d`,BROWSER:`#5f6368`},P=580,F=14,I=34,L=8,R=`
:host {
    display: block;
    width: 100%;
    height: 100%;
}
.frame {
    position: relative;
    width: 100%;
    height: 100%;
    container-type: size;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
}
.remote {
    --u: min(calc(100cqw / 260), calc(100cqh / var(--height)));
    --body: linear-gradient(180deg, #2b2f36 0%, #1c1f24 100%);
    --key: #3a3f47;
    --key-hover: #4a505a;
    --key-active: #5b626e;
    --text: #e8eaed;
    --dim: #9aa0a6;
    --power: #c62828;
    --power-hover: #e53935;
    --power-text: #ffffff;
    --ring: #30343b;
    --ok: #454b54;
    --ok-text: #e8eaed;
    --border: transparent;
    --on: #34a853;
    --off: #ea4335;
    box-sizing: border-box;
    width: calc(var(--u) * 260);
    height: calc(var(--u) * var(--height));
    padding: calc(var(--u) * 20) calc(var(--u) * 22);
    border-radius: calc(var(--u) * 44);
    border: 1px solid var(--border);
    background: var(--body);
    box-shadow: 0 calc(var(--u) * 10) calc(var(--u) * 30) rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.06);
    color: var(--text);
    font-size: calc(var(--u) * 12);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: calc(var(--u) * ${F});
    outline: none;
    user-select: none;
    -webkit-user-select: none;
}
.remote:focus-visible {
    box-shadow: 0 0 0 2px var(--iob-primary, #1976d2);
}
.remote.theme {
    --body: var(--iob-paper);
    --key: color-mix(in srgb, var(--iob-text) 12%, var(--iob-paper));
    --key-hover: color-mix(in srgb, var(--iob-text) 18%, var(--iob-paper));
    --key-active: color-mix(in srgb, var(--iob-text) 26%, var(--iob-paper));
    --text: var(--iob-text);
    --dim: var(--iob-text-secondary);
    --power: var(--iob-error);
    --power-hover: color-mix(in srgb, var(--iob-error) 85%, #ffffff);
    --ring: color-mix(in srgb, var(--iob-text) 6%, var(--iob-paper));
    --ok: var(--iob-primary);
    --ok-text: var(--iob-primary-contrast);
    --border: var(--iob-divider);
    --on: var(--iob-success);
    --off: var(--iob-error);
    box-shadow: none;
}
.row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
}
button {
    position: relative;
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    border: none;
    font: inherit;
    color: inherit;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
}
button:disabled {
    opacity: 0.45;
    cursor: default;
}
.edit button {
    pointer-events: none;
}
.key {
    flex: none;
    width: calc(var(--u) * 52);
    height: calc(var(--u) * 52);
    border-radius: 50%;
    background: var(--key);
    color: var(--text);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 calc(var(--u) * 2) calc(var(--u) * 4) rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.08);
    transition: background-color 120ms, transform 80ms;
}
.key:not(:disabled):hover {
    background: var(--key-hover);
}
.key:not(:disabled):active {
    background: var(--key-active);
    transform: scale(0.95);
}
.key svg {
    width: calc(var(--u) * 24);
    height: calc(var(--u) * 24);
    fill: currentColor;
}
.key.power {
    background: var(--power);
    color: var(--power-text);
}
.key.power:not(:disabled):hover {
    background: var(--power-hover);
}
.key.small {
    width: calc(var(--u) * 40);
    height: calc(var(--u) * 40);
}
.key.small svg {
    width: calc(var(--u) * 20);
    height: calc(var(--u) * 20);
}
.status {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: calc(var(--u) * 8);
    height: calc(var(--u) * 16);
    max-width: 100%;
    color: var(--dim);
    white-space: nowrap;
    overflow: hidden;
}
.status span:last-child {
    overflow: hidden;
    text-overflow: ellipsis;
}
.led {
    flex: none;
    width: calc(var(--u) * 8);
    height: calc(var(--u) * 8);
    border-radius: 50%;
    background: #5f6368;
}
.led.on {
    background: var(--on);
    box-shadow: 0 0 calc(var(--u) * 6) var(--on);
}
.led.off {
    background: var(--off);
}
.dpad {
    position: relative;
    flex: none;
    width: calc(var(--u) * 180);
    height: calc(var(--u) * 180);
    border-radius: 50%;
    background: var(--ring);
    box-shadow: inset 0 calc(var(--u) * 2) calc(var(--u) * 6) rgba(0, 0, 0, 0.45), 0 1px 0 rgba(255, 255, 255, 0.05);
}
.dpad .key {
    position: absolute;
    background: transparent;
    box-shadow: none;
}
.dpad .key svg {
    width: calc(var(--u) * 35);
    height: calc(var(--u) * 35);
}
.dpad .up { top: calc(var(--u) * 4); left: calc(var(--u) * 64); }
.dpad .down { bottom: calc(var(--u) * 4); left: calc(var(--u) * 64); }
.dpad .left { left: calc(var(--u) * 4); top: calc(var(--u) * 64); }
.dpad .right { right: calc(var(--u) * 4); top: calc(var(--u) * 64); }
.dpad .ok {
    top: calc(var(--u) * 52);
    left: calc(var(--u) * 52);
    width: calc(var(--u) * 76);
    height: calc(var(--u) * 76);
    background: var(--ok);
    color: var(--ok-text);
    font-weight: bold;
    font-size: calc(var(--u) * 16);
    box-shadow: 0 calc(var(--u) * 2) calc(var(--u) * 4) rgba(0, 0, 0, 0.35);
}
.rockers {
    padding: 0 calc(var(--u) * 20);
    box-sizing: border-box;
}
.rocker {
    display: flex;
    flex-direction: column;
    align-items: center;
    border-radius: calc(var(--u) * 26);
    background: var(--key);
    box-shadow: 0 calc(var(--u) * 2) calc(var(--u) * 4) rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
.rocker .key {
    background: transparent;
    box-shadow: none;
}
.rocker .label {
    height: calc(var(--u) * 14);
    line-height: calc(var(--u) * 14);
    font-size: calc(var(--u) * 11);
    font-weight: bold;
    letter-spacing: calc(var(--u) * 1);
    color: var(--dim);
}
.apps {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: calc(var(--u) * ${L});
    width: 100%;
}
.scenes {
    display: flex;
    flex-direction: column;
    gap: calc(var(--u) * ${L});
    width: 100%;
}
.pill {
    height: calc(var(--u) * ${I});
    min-width: 0;
    padding: 0 calc(var(--u) * 8);
    border-radius: calc(var(--u) * 17);
    font-size: calc(var(--u) * 12);
    font-weight: bold;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: filter 120ms, transform 80ms, background-color 120ms;
}
.pill:not(:disabled):active {
    transform: scale(0.96);
}
.app {
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.12);
    box-shadow: 0 calc(var(--u) * 2) calc(var(--u) * 4) rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.12);
}
.app:not(:disabled):hover {
    filter: brightness(1.15);
}
.scene, .reload {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: calc(var(--u) * 4);
    background: transparent;
    border: 1px solid var(--dim);
    color: var(--text);
}
.reload {
    grid-column: 1 / span 2;
    border-style: dashed;
    color: var(--dim);
    font-weight: normal;
}
.scene:not(:disabled):hover, .reload:not(:disabled):hover {
    background: var(--key-hover);
}
.scene svg {
    flex: none;
    width: calc(var(--u) * 16);
    height: calc(var(--u) * 16);
    fill: currentColor;
}
.loading {
    grid-column: 1 / span 2;
    height: calc(var(--u) * ${I});
    display: flex;
    align-items: center;
    justify-content: center;
}
.busy svg, .busy .text {
    visibility: hidden;
}
.busy::after, .loading::after {
    content: '';
    position: absolute;
    inset: 0;
    margin: auto;
    width: calc(var(--u) * 18);
    height: calc(var(--u) * 18);
    box-sizing: border-box;
    border: calc(var(--u) * 2) solid currentColor;
    border-right-color: transparent;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
}
.loading {
    position: relative;
    color: var(--dim);
}
@keyframes spin {
    to { transform: rotate(360deg); }
}
.error {
    position: absolute;
    left: 8px;
    right: 8px;
    bottom: 8px;
    padding: 6px 10px;
    border-radius: 6px;
    background: var(--iob-error, #d32f2f);
    color: #ffffff;
    font-size: 13px;
    text-align: center;
    pointer-events: none;
}
.error:empty {
    display: none;
}
`;function z(e){let t=typeof e==`string`?e.trim():typeof e==`number`?String(e):``;return t?/^\d+$/.test(t)?`${k}.${t}`:t.replace(/^system\.adapter\./,``):`${k}.0`}function B(e){return e.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`)}function V(e){return`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${O[e]}"/></svg>`}D(`iob-samsung-tizen-remote`,class extends E{#e;#t=``;#n=null;#r=``;#i;#a=null;#o=[];#s=``;#c=``;constructor(){super(),this.#e=this.attachShadow({mode:`open`}),this.#e.addEventListener(`click`,this.#v),this.#e.addEventListener(`keydown`,this.#y)}get#l(){return z(this.settings.instance)}get#u(){return this.states[`system.adapter.${this.#l}.alive`]?.val!==!1}getStateIds(e){let t=z(e.instance);return[`${t}.powerOn`,`system.adapter.${t}.alive`]}#d(e){return{en:{custom_samsung_up:`Up`,custom_samsung_down:`Down`,custom_samsung_left:`Left`,custom_samsung_right:`Right`,custom_samsung_power:`Power`,custom_samsung_wake:`Switch on with Wake-on-LAN`,custom_samsung_source:`Source`,custom_samsung_menu:`Menu`,custom_samsung_info:`Info`,custom_samsung_back:`Back`,custom_samsung_home:`Home`,custom_samsung_mute:`Mute`,custom_samsung_volume_up:`Volume up`,custom_samsung_volume_down:`Volume down`,custom_samsung_channel_up:`Channel up`,custom_samsung_channel_down:`Channel down`,custom_samsung_rewind:`Rewind`,custom_samsung_play:`Play`,custom_samsung_pause:`Pause`,custom_samsung_stop:`Stop`,custom_samsung_forward:`Fast forward`,custom_samsung_state_on:`TV is on`,custom_samsung_state_off:`TV is off`,custom_samsung_state_unknown:`Power state unknown (polling is off)`,custom_samsung_not_alive:`The instance is not running - start it to use the remote`,custom_samsung_no_answer:`The instance does not answer`,custom_samsung_apps_reload:`Find apps on the TV`},de:{custom_samsung_up:`Hoch`,custom_samsung_down:`Runter`,custom_samsung_left:`Links`,custom_samsung_right:`Rechts`,custom_samsung_power:`Ein/Aus`,custom_samsung_wake:`Mit Wake-on-LAN einschalten`,custom_samsung_source:`Quelle`,custom_samsung_menu:`Menü`,custom_samsung_info:`Info`,custom_samsung_back:`Zurück`,custom_samsung_home:`Home`,custom_samsung_mute:`Stumm`,custom_samsung_volume_up:`Lauter`,custom_samsung_volume_down:`Leiser`,custom_samsung_channel_up:`Kanal hoch`,custom_samsung_channel_down:`Kanal runter`,custom_samsung_rewind:`Zurückspulen`,custom_samsung_play:`Abspielen`,custom_samsung_pause:`Pause`,custom_samsung_stop:`Stopp`,custom_samsung_forward:`Vorspulen`,custom_samsung_state_on:`Fernseher ist an`,custom_samsung_state_off:`Fernseher ist aus`,custom_samsung_state_unknown:`Einschaltzustand unbekannt (Abfrage ist aus)`,custom_samsung_not_alive:`Die Instanz läuft nicht - zum Bedienen bitte starten`,custom_samsung_no_answer:`Die Instanz antwortet nicht`,custom_samsung_apps_reload:`Apps am Fernseher suchen`},ru:{custom_samsung_up:`Вверх`,custom_samsung_down:`Вниз`,custom_samsung_left:`Влево`,custom_samsung_right:`Вправо`,custom_samsung_power:`Питание`,custom_samsung_wake:`Включить через Wake-on-LAN`,custom_samsung_source:`Источник`,custom_samsung_menu:`Меню`,custom_samsung_info:`Информация`,custom_samsung_back:`Назад`,custom_samsung_home:`Домой`,custom_samsung_mute:`Без звука`,custom_samsung_volume_up:`Громче`,custom_samsung_volume_down:`Тише`,custom_samsung_channel_up:`Канал вверх`,custom_samsung_channel_down:`Канал вниз`,custom_samsung_rewind:`Перемотка назад`,custom_samsung_play:`Воспроизвести`,custom_samsung_pause:`Пауза`,custom_samsung_stop:`Стоп`,custom_samsung_forward:`Перемотка вперёд`,custom_samsung_state_on:`Телевизор включён`,custom_samsung_state_off:`Телевизор выключен`,custom_samsung_state_unknown:`Состояние питания неизвестно (опрос выключен)`,custom_samsung_not_alive:`Экземпляр не запущен - запустите его, чтобы пользоваться пультом`,custom_samsung_no_answer:`Экземпляр не отвечает`,custom_samsung_apps_reload:`Найти приложения на телевизоре`},pt:{custom_samsung_up:`Para cima`,custom_samsung_down:`Para baixo`,custom_samsung_left:`Esquerda`,custom_samsung_right:`Direita`,custom_samsung_power:`Ligar/desligar`,custom_samsung_wake:`Ligar com Wake-on-LAN`,custom_samsung_source:`Fonte`,custom_samsung_menu:`Menu`,custom_samsung_info:`Informação`,custom_samsung_back:`Voltar`,custom_samsung_home:`Início`,custom_samsung_mute:`Mudo`,custom_samsung_volume_up:`Aumentar volume`,custom_samsung_volume_down:`Diminuir volume`,custom_samsung_channel_up:`Canal acima`,custom_samsung_channel_down:`Canal abaixo`,custom_samsung_rewind:`Retroceder`,custom_samsung_play:`Reproduzir`,custom_samsung_pause:`Pausar`,custom_samsung_stop:`Parar`,custom_samsung_forward:`Avançar`,custom_samsung_state_on:`A TV está ligada`,custom_samsung_state_off:`A TV está desligada`,custom_samsung_state_unknown:`Estado de energia desconhecido (consulta desativada)`,custom_samsung_not_alive:`A instância não está em execução - inicie-a para usar o controle`,custom_samsung_no_answer:`A instância não responde`,custom_samsung_apps_reload:`Procurar apps na TV`},nl:{custom_samsung_up:`Omhoog`,custom_samsung_down:`Omlaag`,custom_samsung_left:`Links`,custom_samsung_right:`Rechts`,custom_samsung_power:`Aan/uit`,custom_samsung_wake:`Inschakelen met Wake-on-LAN`,custom_samsung_source:`Bron`,custom_samsung_menu:`Menu`,custom_samsung_info:`Info`,custom_samsung_back:`Terug`,custom_samsung_home:`Home`,custom_samsung_mute:`Dempen`,custom_samsung_volume_up:`Harder`,custom_samsung_volume_down:`Zachter`,custom_samsung_channel_up:`Kanaal omhoog`,custom_samsung_channel_down:`Kanaal omlaag`,custom_samsung_rewind:`Terugspoelen`,custom_samsung_play:`Afspelen`,custom_samsung_pause:`Pauze`,custom_samsung_stop:`Stop`,custom_samsung_forward:`Vooruitspoelen`,custom_samsung_state_on:`Tv staat aan`,custom_samsung_state_off:`Tv staat uit`,custom_samsung_state_unknown:`Aan/uit-status onbekend (polling staat uit)`,custom_samsung_not_alive:`De instantie draait niet - start haar om de afstandsbediening te gebruiken`,custom_samsung_no_answer:`De instantie antwoordt niet`,custom_samsung_apps_reload:`Apps op de tv zoeken`},fr:{custom_samsung_up:`Haut`,custom_samsung_down:`Bas`,custom_samsung_left:`Gauche`,custom_samsung_right:`Droite`,custom_samsung_power:`Marche/arrêt`,custom_samsung_wake:`Allumer avec Wake-on-LAN`,custom_samsung_source:`Source`,custom_samsung_menu:`Menu`,custom_samsung_info:`Info`,custom_samsung_back:`Retour`,custom_samsung_home:`Accueil`,custom_samsung_mute:`Muet`,custom_samsung_volume_up:`Volume +`,custom_samsung_volume_down:`Volume -`,custom_samsung_channel_up:`Chaîne suivante`,custom_samsung_channel_down:`Chaîne précédente`,custom_samsung_rewind:`Retour rapide`,custom_samsung_play:`Lecture`,custom_samsung_pause:`Pause`,custom_samsung_stop:`Arrêt`,custom_samsung_forward:`Avance rapide`,custom_samsung_state_on:`Le téléviseur est allumé`,custom_samsung_state_off:`Le téléviseur est éteint`,custom_samsung_state_unknown:`État d'alimentation inconnu (interrogation désactivée)`,custom_samsung_not_alive:`L'instance n'est pas démarrée - démarrez-la pour utiliser la télécommande`,custom_samsung_no_answer:`L'instance ne répond pas`,custom_samsung_apps_reload:`Rechercher les applications du téléviseur`},it:{custom_samsung_up:`Su`,custom_samsung_down:`Giù`,custom_samsung_left:`Sinistra`,custom_samsung_right:`Destra`,custom_samsung_power:`Accensione`,custom_samsung_wake:`Accendi con Wake-on-LAN`,custom_samsung_source:`Sorgente`,custom_samsung_menu:`Menu`,custom_samsung_info:`Info`,custom_samsung_back:`Indietro`,custom_samsung_home:`Home`,custom_samsung_mute:`Muto`,custom_samsung_volume_up:`Volume su`,custom_samsung_volume_down:`Volume giù`,custom_samsung_channel_up:`Canale su`,custom_samsung_channel_down:`Canale giù`,custom_samsung_rewind:`Riavvolgi`,custom_samsung_play:`Riproduci`,custom_samsung_pause:`Pausa`,custom_samsung_stop:`Stop`,custom_samsung_forward:`Avanti veloce`,custom_samsung_state_on:`Il televisore è acceso`,custom_samsung_state_off:`Il televisore è spento`,custom_samsung_state_unknown:`Stato di accensione sconosciuto (interrogazione disattivata)`,custom_samsung_not_alive:`L'istanza non è in esecuzione - avviala per usare il telecomando`,custom_samsung_no_answer:`L'istanza non risponde`,custom_samsung_apps_reload:`Cerca app sul televisore`},es:{custom_samsung_up:`Arriba`,custom_samsung_down:`Abajo`,custom_samsung_left:`Izquierda`,custom_samsung_right:`Derecha`,custom_samsung_power:`Encendido`,custom_samsung_wake:`Encender con Wake-on-LAN`,custom_samsung_source:`Fuente`,custom_samsung_menu:`Menú`,custom_samsung_info:`Información`,custom_samsung_back:`Atrás`,custom_samsung_home:`Inicio`,custom_samsung_mute:`Silencio`,custom_samsung_volume_up:`Subir volumen`,custom_samsung_volume_down:`Bajar volumen`,custom_samsung_channel_up:`Canal arriba`,custom_samsung_channel_down:`Canal abajo`,custom_samsung_rewind:`Rebobinar`,custom_samsung_play:`Reproducir`,custom_samsung_pause:`Pausa`,custom_samsung_stop:`Detener`,custom_samsung_forward:`Avance rápido`,custom_samsung_state_on:`El televisor está encendido`,custom_samsung_state_off:`El televisor está apagado`,custom_samsung_state_unknown:`Estado de encendido desconocido (consulta desactivada)`,custom_samsung_not_alive:`La instancia no está en ejecución - iníciela para usar el mando`,custom_samsung_no_answer:`La instancia no responde`,custom_samsung_apps_reload:`Buscar apps en el televisor`},pl:{custom_samsung_up:`W górę`,custom_samsung_down:`W dół`,custom_samsung_left:`W lewo`,custom_samsung_right:`W prawo`,custom_samsung_power:`Zasilanie`,custom_samsung_wake:`Włącz przez Wake-on-LAN`,custom_samsung_source:`Źródło`,custom_samsung_menu:`Menu`,custom_samsung_info:`Informacje`,custom_samsung_back:`Wstecz`,custom_samsung_home:`Ekran główny`,custom_samsung_mute:`Wycisz`,custom_samsung_volume_up:`Głośniej`,custom_samsung_volume_down:`Ciszej`,custom_samsung_channel_up:`Kanał w górę`,custom_samsung_channel_down:`Kanał w dół`,custom_samsung_rewind:`Przewiń do tyłu`,custom_samsung_play:`Odtwórz`,custom_samsung_pause:`Pauza`,custom_samsung_stop:`Stop`,custom_samsung_forward:`Przewiń do przodu`,custom_samsung_state_on:`Telewizor jest włączony`,custom_samsung_state_off:`Telewizor jest wyłączony`,custom_samsung_state_unknown:`Stan zasilania nieznany (odpytywanie wyłączone)`,custom_samsung_not_alive:`Instancja nie działa - uruchom ją, aby korzystać z pilota`,custom_samsung_no_answer:`Instancja nie odpowiada`,custom_samsung_apps_reload:`Znajdź aplikacje na telewizorze`},uk:{custom_samsung_up:`Вгору`,custom_samsung_down:`Вниз`,custom_samsung_left:`Ліворуч`,custom_samsung_right:`Праворуч`,custom_samsung_power:`Живлення`,custom_samsung_wake:`Увімкнути через Wake-on-LAN`,custom_samsung_source:`Джерело`,custom_samsung_menu:`Меню`,custom_samsung_info:`Інформація`,custom_samsung_back:`Назад`,custom_samsung_home:`Додому`,custom_samsung_mute:`Без звуку`,custom_samsung_volume_up:`Голосніше`,custom_samsung_volume_down:`Тихіше`,custom_samsung_channel_up:`Канал вгору`,custom_samsung_channel_down:`Канал вниз`,custom_samsung_rewind:`Перемотати назад`,custom_samsung_play:`Відтворити`,custom_samsung_pause:`Пауза`,custom_samsung_stop:`Стоп`,custom_samsung_forward:`Перемотати вперед`,custom_samsung_state_on:`Телевізор увімкнений`,custom_samsung_state_off:`Телевізор вимкнений`,custom_samsung_state_unknown:`Стан живлення невідомий (опитування вимкнено)`,custom_samsung_not_alive:`Екземпляр не запущено - запустіть його, щоб користуватися пультом`,custom_samsung_no_answer:`Екземпляр не відповідає`,custom_samsung_apps_reload:`Знайти застосунки на телевізорі`},"zh-cn":{custom_samsung_up:`上`,custom_samsung_down:`下`,custom_samsung_left:`左`,custom_samsung_right:`右`,custom_samsung_power:`电源`,custom_samsung_wake:`通过网络唤醒开启`,custom_samsung_source:`信号源`,custom_samsung_menu:`菜单`,custom_samsung_info:`信息`,custom_samsung_back:`返回`,custom_samsung_home:`主页`,custom_samsung_mute:`静音`,custom_samsung_volume_up:`音量增大`,custom_samsung_volume_down:`音量减小`,custom_samsung_channel_up:`频道加`,custom_samsung_channel_down:`频道减`,custom_samsung_rewind:`快退`,custom_samsung_play:`播放`,custom_samsung_pause:`暂停`,custom_samsung_stop:`停止`,custom_samsung_forward:`快进`,custom_samsung_state_on:`电视已开启`,custom_samsung_state_off:`电视已关闭`,custom_samsung_state_unknown:`电源状态未知（轮询已关闭）`,custom_samsung_not_alive:`实例未运行 - 请启动后再使用遥控器`,custom_samsung_no_answer:`实例无响应`,custom_samsung_apps_reload:`查找电视上的应用`}}[this.systemLang]?.[e]||{en:{custom_samsung_up:`Up`,custom_samsung_down:`Down`,custom_samsung_left:`Left`,custom_samsung_right:`Right`,custom_samsung_power:`Power`,custom_samsung_wake:`Switch on with Wake-on-LAN`,custom_samsung_source:`Source`,custom_samsung_menu:`Menu`,custom_samsung_info:`Info`,custom_samsung_back:`Back`,custom_samsung_home:`Home`,custom_samsung_mute:`Mute`,custom_samsung_volume_up:`Volume up`,custom_samsung_volume_down:`Volume down`,custom_samsung_channel_up:`Channel up`,custom_samsung_channel_down:`Channel down`,custom_samsung_rewind:`Rewind`,custom_samsung_play:`Play`,custom_samsung_pause:`Pause`,custom_samsung_stop:`Stop`,custom_samsung_forward:`Fast forward`,custom_samsung_state_on:`TV is on`,custom_samsung_state_off:`TV is off`,custom_samsung_state_unknown:`Power state unknown (polling is off)`,custom_samsung_not_alive:`The instance is not running - start it to use the remote`,custom_samsung_no_answer:`The instance does not answer`,custom_samsung_apps_reload:`Find apps on the TV`},de:{custom_samsung_up:`Hoch`,custom_samsung_down:`Runter`,custom_samsung_left:`Links`,custom_samsung_right:`Rechts`,custom_samsung_power:`Ein/Aus`,custom_samsung_wake:`Mit Wake-on-LAN einschalten`,custom_samsung_source:`Quelle`,custom_samsung_menu:`Menü`,custom_samsung_info:`Info`,custom_samsung_back:`Zurück`,custom_samsung_home:`Home`,custom_samsung_mute:`Stumm`,custom_samsung_volume_up:`Lauter`,custom_samsung_volume_down:`Leiser`,custom_samsung_channel_up:`Kanal hoch`,custom_samsung_channel_down:`Kanal runter`,custom_samsung_rewind:`Zurückspulen`,custom_samsung_play:`Abspielen`,custom_samsung_pause:`Pause`,custom_samsung_stop:`Stopp`,custom_samsung_forward:`Vorspulen`,custom_samsung_state_on:`Fernseher ist an`,custom_samsung_state_off:`Fernseher ist aus`,custom_samsung_state_unknown:`Einschaltzustand unbekannt (Abfrage ist aus)`,custom_samsung_not_alive:`Die Instanz läuft nicht - zum Bedienen bitte starten`,custom_samsung_no_answer:`Die Instanz antwortet nicht`,custom_samsung_apps_reload:`Apps am Fernseher suchen`},ru:{custom_samsung_up:`Вверх`,custom_samsung_down:`Вниз`,custom_samsung_left:`Влево`,custom_samsung_right:`Вправо`,custom_samsung_power:`Питание`,custom_samsung_wake:`Включить через Wake-on-LAN`,custom_samsung_source:`Источник`,custom_samsung_menu:`Меню`,custom_samsung_info:`Информация`,custom_samsung_back:`Назад`,custom_samsung_home:`Домой`,custom_samsung_mute:`Без звука`,custom_samsung_volume_up:`Громче`,custom_samsung_volume_down:`Тише`,custom_samsung_channel_up:`Канал вверх`,custom_samsung_channel_down:`Канал вниз`,custom_samsung_rewind:`Перемотка назад`,custom_samsung_play:`Воспроизвести`,custom_samsung_pause:`Пауза`,custom_samsung_stop:`Стоп`,custom_samsung_forward:`Перемотка вперёд`,custom_samsung_state_on:`Телевизор включён`,custom_samsung_state_off:`Телевизор выключен`,custom_samsung_state_unknown:`Состояние питания неизвестно (опрос выключен)`,custom_samsung_not_alive:`Экземпляр не запущен - запустите его, чтобы пользоваться пультом`,custom_samsung_no_answer:`Экземпляр не отвечает`,custom_samsung_apps_reload:`Найти приложения на телевизоре`},pt:{custom_samsung_up:`Para cima`,custom_samsung_down:`Para baixo`,custom_samsung_left:`Esquerda`,custom_samsung_right:`Direita`,custom_samsung_power:`Ligar/desligar`,custom_samsung_wake:`Ligar com Wake-on-LAN`,custom_samsung_source:`Fonte`,custom_samsung_menu:`Menu`,custom_samsung_info:`Informação`,custom_samsung_back:`Voltar`,custom_samsung_home:`Início`,custom_samsung_mute:`Mudo`,custom_samsung_volume_up:`Aumentar volume`,custom_samsung_volume_down:`Diminuir volume`,custom_samsung_channel_up:`Canal acima`,custom_samsung_channel_down:`Canal abaixo`,custom_samsung_rewind:`Retroceder`,custom_samsung_play:`Reproduzir`,custom_samsung_pause:`Pausar`,custom_samsung_stop:`Parar`,custom_samsung_forward:`Avançar`,custom_samsung_state_on:`A TV está ligada`,custom_samsung_state_off:`A TV está desligada`,custom_samsung_state_unknown:`Estado de energia desconhecido (consulta desativada)`,custom_samsung_not_alive:`A instância não está em execução - inicie-a para usar o controle`,custom_samsung_no_answer:`A instância não responde`,custom_samsung_apps_reload:`Procurar apps na TV`},nl:{custom_samsung_up:`Omhoog`,custom_samsung_down:`Omlaag`,custom_samsung_left:`Links`,custom_samsung_right:`Rechts`,custom_samsung_power:`Aan/uit`,custom_samsung_wake:`Inschakelen met Wake-on-LAN`,custom_samsung_source:`Bron`,custom_samsung_menu:`Menu`,custom_samsung_info:`Info`,custom_samsung_back:`Terug`,custom_samsung_home:`Home`,custom_samsung_mute:`Dempen`,custom_samsung_volume_up:`Harder`,custom_samsung_volume_down:`Zachter`,custom_samsung_channel_up:`Kanaal omhoog`,custom_samsung_channel_down:`Kanaal omlaag`,custom_samsung_rewind:`Terugspoelen`,custom_samsung_play:`Afspelen`,custom_samsung_pause:`Pauze`,custom_samsung_stop:`Stop`,custom_samsung_forward:`Vooruitspoelen`,custom_samsung_state_on:`Tv staat aan`,custom_samsung_state_off:`Tv staat uit`,custom_samsung_state_unknown:`Aan/uit-status onbekend (polling staat uit)`,custom_samsung_not_alive:`De instantie draait niet - start haar om de afstandsbediening te gebruiken`,custom_samsung_no_answer:`De instantie antwoordt niet`,custom_samsung_apps_reload:`Apps op de tv zoeken`},fr:{custom_samsung_up:`Haut`,custom_samsung_down:`Bas`,custom_samsung_left:`Gauche`,custom_samsung_right:`Droite`,custom_samsung_power:`Marche/arrêt`,custom_samsung_wake:`Allumer avec Wake-on-LAN`,custom_samsung_source:`Source`,custom_samsung_menu:`Menu`,custom_samsung_info:`Info`,custom_samsung_back:`Retour`,custom_samsung_home:`Accueil`,custom_samsung_mute:`Muet`,custom_samsung_volume_up:`Volume +`,custom_samsung_volume_down:`Volume -`,custom_samsung_channel_up:`Chaîne suivante`,custom_samsung_channel_down:`Chaîne précédente`,custom_samsung_rewind:`Retour rapide`,custom_samsung_play:`Lecture`,custom_samsung_pause:`Pause`,custom_samsung_stop:`Arrêt`,custom_samsung_forward:`Avance rapide`,custom_samsung_state_on:`Le téléviseur est allumé`,custom_samsung_state_off:`Le téléviseur est éteint`,custom_samsung_state_unknown:`État d'alimentation inconnu (interrogation désactivée)`,custom_samsung_not_alive:`L'instance n'est pas démarrée - démarrez-la pour utiliser la télécommande`,custom_samsung_no_answer:`L'instance ne répond pas`,custom_samsung_apps_reload:`Rechercher les applications du téléviseur`},it:{custom_samsung_up:`Su`,custom_samsung_down:`Giù`,custom_samsung_left:`Sinistra`,custom_samsung_right:`Destra`,custom_samsung_power:`Accensione`,custom_samsung_wake:`Accendi con Wake-on-LAN`,custom_samsung_source:`Sorgente`,custom_samsung_menu:`Menu`,custom_samsung_info:`Info`,custom_samsung_back:`Indietro`,custom_samsung_home:`Home`,custom_samsung_mute:`Muto`,custom_samsung_volume_up:`Volume su`,custom_samsung_volume_down:`Volume giù`,custom_samsung_channel_up:`Canale su`,custom_samsung_channel_down:`Canale giù`,custom_samsung_rewind:`Riavvolgi`,custom_samsung_play:`Riproduci`,custom_samsung_pause:`Pausa`,custom_samsung_stop:`Stop`,custom_samsung_forward:`Avanti veloce`,custom_samsung_state_on:`Il televisore è acceso`,custom_samsung_state_off:`Il televisore è spento`,custom_samsung_state_unknown:`Stato di accensione sconosciuto (interrogazione disattivata)`,custom_samsung_not_alive:`L'istanza non è in esecuzione - avviala per usare il telecomando`,custom_samsung_no_answer:`L'istanza non risponde`,custom_samsung_apps_reload:`Cerca app sul televisore`},es:{custom_samsung_up:`Arriba`,custom_samsung_down:`Abajo`,custom_samsung_left:`Izquierda`,custom_samsung_right:`Derecha`,custom_samsung_power:`Encendido`,custom_samsung_wake:`Encender con Wake-on-LAN`,custom_samsung_source:`Fuente`,custom_samsung_menu:`Menú`,custom_samsung_info:`Información`,custom_samsung_back:`Atrás`,custom_samsung_home:`Inicio`,custom_samsung_mute:`Silencio`,custom_samsung_volume_up:`Subir volumen`,custom_samsung_volume_down:`Bajar volumen`,custom_samsung_channel_up:`Canal arriba`,custom_samsung_channel_down:`Canal abajo`,custom_samsung_rewind:`Rebobinar`,custom_samsung_play:`Reproducir`,custom_samsung_pause:`Pausa`,custom_samsung_stop:`Detener`,custom_samsung_forward:`Avance rápido`,custom_samsung_state_on:`El televisor está encendido`,custom_samsung_state_off:`El televisor está apagado`,custom_samsung_state_unknown:`Estado de encendido desconocido (consulta desactivada)`,custom_samsung_not_alive:`La instancia no está en ejecución - iníciela para usar el mando`,custom_samsung_no_answer:`La instancia no responde`,custom_samsung_apps_reload:`Buscar apps en el televisor`},pl:{custom_samsung_up:`W górę`,custom_samsung_down:`W dół`,custom_samsung_left:`W lewo`,custom_samsung_right:`W prawo`,custom_samsung_power:`Zasilanie`,custom_samsung_wake:`Włącz przez Wake-on-LAN`,custom_samsung_source:`Źródło`,custom_samsung_menu:`Menu`,custom_samsung_info:`Informacje`,custom_samsung_back:`Wstecz`,custom_samsung_home:`Ekran główny`,custom_samsung_mute:`Wycisz`,custom_samsung_volume_up:`Głośniej`,custom_samsung_volume_down:`Ciszej`,custom_samsung_channel_up:`Kanał w górę`,custom_samsung_channel_down:`Kanał w dół`,custom_samsung_rewind:`Przewiń do tyłu`,custom_samsung_play:`Odtwórz`,custom_samsung_pause:`Pauza`,custom_samsung_stop:`Stop`,custom_samsung_forward:`Przewiń do przodu`,custom_samsung_state_on:`Telewizor jest włączony`,custom_samsung_state_off:`Telewizor jest wyłączony`,custom_samsung_state_unknown:`Stan zasilania nieznany (odpytywanie wyłączone)`,custom_samsung_not_alive:`Instancja nie działa - uruchom ją, aby korzystać z pilota`,custom_samsung_no_answer:`Instancja nie odpowiada`,custom_samsung_apps_reload:`Znajdź aplikacje na telewizorze`},uk:{custom_samsung_up:`Вгору`,custom_samsung_down:`Вниз`,custom_samsung_left:`Ліворуч`,custom_samsung_right:`Праворуч`,custom_samsung_power:`Живлення`,custom_samsung_wake:`Увімкнути через Wake-on-LAN`,custom_samsung_source:`Джерело`,custom_samsung_menu:`Меню`,custom_samsung_info:`Інформація`,custom_samsung_back:`Назад`,custom_samsung_home:`Додому`,custom_samsung_mute:`Без звуку`,custom_samsung_volume_up:`Голосніше`,custom_samsung_volume_down:`Тихіше`,custom_samsung_channel_up:`Канал вгору`,custom_samsung_channel_down:`Канал вниз`,custom_samsung_rewind:`Перемотати назад`,custom_samsung_play:`Відтворити`,custom_samsung_pause:`Пауза`,custom_samsung_stop:`Стоп`,custom_samsung_forward:`Перемотати вперед`,custom_samsung_state_on:`Телевізор увімкнений`,custom_samsung_state_off:`Телевізор вимкнений`,custom_samsung_state_unknown:`Стан живлення невідомий (опитування вимкнено)`,custom_samsung_not_alive:`Екземпляр не запущено - запустіть його, щоб користуватися пультом`,custom_samsung_no_answer:`Екземпляр не відповідає`,custom_samsung_apps_reload:`Знайти застосунки на телевізорі`},"zh-cn":{custom_samsung_up:`上`,custom_samsung_down:`下`,custom_samsung_left:`左`,custom_samsung_right:`右`,custom_samsung_power:`电源`,custom_samsung_wake:`通过网络唤醒开启`,custom_samsung_source:`信号源`,custom_samsung_menu:`菜单`,custom_samsung_info:`信息`,custom_samsung_back:`返回`,custom_samsung_home:`主页`,custom_samsung_mute:`静音`,custom_samsung_volume_up:`音量增大`,custom_samsung_volume_down:`音量减小`,custom_samsung_channel_up:`频道加`,custom_samsung_channel_down:`频道减`,custom_samsung_rewind:`快退`,custom_samsung_play:`播放`,custom_samsung_pause:`暂停`,custom_samsung_stop:`停止`,custom_samsung_forward:`快进`,custom_samsung_state_on:`电视已开启`,custom_samsung_state_off:`电视已关闭`,custom_samsung_state_unknown:`电源状态未知（轮询已关闭）`,custom_samsung_not_alive:`实例未运行 - 请启动后再使用遥控器`,custom_samsung_no_answer:`实例无响应`,custom_samsung_apps_reload:`查找电视上的应用`}}.en[e]||e}render(){let e=this.settings,t=JSON.stringify([e.look===`theme`,e.media!==!1,e.apps!==!1,e.scenes!==!1,this.systemLang]);t!==this.#t&&(this.#t=t,this.#c=``,this.#p()),this.#u?this.socket&&this.#s!==this.#l&&this.#h(!1):this.#s=``;let n=this.#e.querySelector(`.remote`);if(!n)return;n.classList.toggle(`edit`,this.editMode),this.#m(),n.style.setProperty(`--height`,String(this.#f()));let r=this.#u,i=!this.socket||!r;for(let e of this.#e.querySelectorAll(`button[data-name]`)){let t=this.#n===e.dataset.name;e.classList.toggle(`busy`,t),e.disabled=i||!!this.#n&&!t}let a=this.states[`${this.#l}.powerOn`]?.val,o=this.#e.querySelector(`.led`);o?.classList.toggle(`on`,r&&a===!0),o?.classList.toggle(`off`,r&&a===!1);let s=this.#e.querySelector(`.status-text`);s&&(s.textContent=r?a===!0?this.#d(`custom_samsung_state_on`):a===!1?this.#d(`custom_samsung_state_off`):this.#d(`custom_samsung_state_unknown`):this.#d(`custom_samsung_not_alive`),s.setAttribute(`title`,s.textContent));let c=this.#e.querySelector(`.error`);c&&(c.textContent=this.#r)}#f(){let e=P;if(this.settings.media!==!1&&(e+=54),this.settings.apps!==!1){let t=this.#a?.length?Math.ceil(this.#a.length/2):1;e+=F+t*I+(t-1)*L}return this.settings.scenes!==!1&&this.#o.length&&(e+=F+this.#o.length*I+(this.#o.length-1)*L),e}#p(){let e=(e,t,n,r=``)=>{let i=B(this.#d(n));return`<button class="key ${r}" data-name="${e}" data-key="${e}" title="${i}" aria-label="${i}">${V(t)}</button>`},t=(t,n,r,i,a)=>`<div class="rocker">${e(t,t===`KEY_VOLUP`?`add`:`up`,i)}<span class="label">${r}</span>${e(n,n===`KEY_VOLDOWN`?`remove`:`down`,a)}</div>`,n=B(this.#d(`custom_samsung_wake`)),r=this.settings;this.#e.innerHTML=`<style>${R}</style>
<div class="frame">
    <div class="remote ${r.look===`theme`?`theme`:`dark`}" tabindex="0">
        <div class="row">
            ${e(`KEY_POWER`,`power`,`custom_samsung_power`,`power`)}
            <button class="key" data-name="wake" data-wake="1" title="${n}" aria-label="${n}">${V(`wake`)}</button>
            ${e(`KEY_SOURCE`,`source`,`custom_samsung_source`)}
        </div>
        <div class="status" role="status"><span class="led"></span><span class="status-text"></span></div>
        <div class="row">
            ${e(`KEY_MENU`,`menu`,`custom_samsung_menu`)}
            ${e(`KEY_INFO`,`info`,`custom_samsung_info`)}
        </div>
        <div class="dpad">
            ${e(`KEY_UP`,`up`,`custom_samsung_up`,`up`)}
            ${e(`KEY_DOWN`,`down`,`custom_samsung_down`,`down`)}
            ${e(`KEY_LEFT`,`left`,`custom_samsung_left`,`left`)}
            ${e(`KEY_RIGHT`,`right`,`custom_samsung_right`,`right`)}
            <button class="key ok" data-name="KEY_ENTER" data-key="KEY_ENTER" title="OK" aria-label="OK"><span class="text">OK</span></button>
        </div>
        <div class="row">
            ${e(`KEY_RETURN`,`back`,`custom_samsung_back`)}
            ${e(`KEY_HOME`,`home`,`custom_samsung_home`)}
            ${e(`KEY_MUTE`,`mute`,`custom_samsung_mute`)}
        </div>
        <div class="row rockers">
            ${t(`KEY_VOLUP`,`KEY_VOLDOWN`,`VOL`,`custom_samsung_volume_up`,`custom_samsung_volume_down`)}
            ${t(`KEY_CHUP`,`KEY_CHDOWN`,`CH`,`custom_samsung_channel_up`,`custom_samsung_channel_down`)}
        </div>
        ${r.media===!1?``:`<div class="row">
            ${e(`KEY_REWIND`,`rewind`,`custom_samsung_rewind`,`small`)}
            ${e(`KEY_PLAY`,`play`,`custom_samsung_play`,`small`)}
            ${e(`KEY_PAUSE`,`pause`,`custom_samsung_pause`,`small`)}
            ${e(`KEY_STOP`,`stop`,`custom_samsung_stop`,`small`)}
            ${e(`KEY_FF`,`forward`,`custom_samsung_forward`,`small`)}
        </div>`}
        ${r.apps===!1?``:`<div class="apps"></div>`}
        ${r.scenes===!1?``:`<div class="scenes"></div>`}
    </div>
    <div class="error" role="alert"></div>
</div>`}#m(){let e=JSON.stringify([this.#a,this.#o]);if(e===this.#c)return;this.#c=e;let t=this.#e.querySelector(`.apps`);t&&(t.innerHTML=this.#a===null?`<div class="loading"></div>`:this.#a.length?this.#a.map(e=>{let t=B(e.name);return`<button class="pill app" style="background:${N[e.key]??`var(--key)`}" data-name="app:${B(e.key)}" data-app="${B(e.key)}" title="${t}" aria-label="${t}"><span class="text">${t}</span></button>`}).join(``):`<button class="pill reload" data-name="reload" data-reload="1"><span class="text">${B(this.#d(`custom_samsung_apps_reload`))}</span></button>`);let n=this.#e.querySelector(`.scenes`);n&&(n.style.display=this.#o.length?``:`none`,n.innerHTML=this.#o.map(e=>{let t=B(e.name);return`<button class="pill scene" data-name="scene:${B(e.id)}" data-scene="${B(e.id)}" title="${t}" aria-label="${t}">${V(`play`)}<span class="text">${t}</span></button>`}).join(``))}async#h(e){let t=this.socket,n=this.#l;if(!t)return;this.#s=n,this.#a=null,this.render();let r=async(e,r,i)=>{try{let a=(await this.#g(t.sendTo(n,e,r)))?.[i];return Array.isArray(a)?a:[]}catch{return[]}},[i,a]=await Promise.all([r(`apps`,{refresh:e},`apps`),r(`scenes`,{},`scenes`)]);n===this.#l&&(this.#a=i,this.#o=a,this.render())}async#g(e){let t;try{return await Promise.race([e,new Promise(e=>{t=setTimeout(()=>e({error:`custom_samsung_no_answer`}),A)})])}finally{clearTimeout(t)}}async#_(e){let t=this.socket;if(!t||this.editMode||this.#n||!this.#u)return;this.#n=e.name,this.#r=``,clearTimeout(this.#i),this.render();let n=``;try{let r=await this.#g(t.sendTo(this.#l,e.command,e.data));n=r?.error?this.#d(r.error):``}catch(e){n=e instanceof Error?e.message:String(e)}this.#n=null,this.#r=n,n&&(this.#i=setTimeout(()=>{this.#r=``,this.render()},j)),this.render()}#v=e=>{if(this.editMode)return;let t=e.target?.closest(`button[data-name]`);if(!t||t.disabled)return;let{name:n=``,key:r,wake:i,app:a,scene:o,reload:s}=t.dataset;s?this.#h(!0):r?this.#_({name:n,command:`remote`,data:{key:r}}):i?this.#_({name:n,command:`wake`,data:{}}):a?this.#_({name:n,command:`launchApp`,data:{app:a}}):o&&this.#_({name:n,command:`runScene`,data:{scene:o}})};#y=e=>{let t=M[e.key];!t||this.editMode||e.altKey||e.ctrlKey||e.metaKey||(e.key===`Enter`||e.key===` `)&&e.composedPath()[0]instanceof HTMLButtonElement||(e.preventDefault(),this.#_({name:t,command:`remote`,data:{key:t}}))}});