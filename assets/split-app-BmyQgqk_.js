import{t as e}from"./index-DuDO8aJX.js";import{a as t,i as n,n as r,r as i,t as a}from"./escape-kd6-OfUz.js";var o={food:[{key:`BILL_P_FOOD_1`,price:599},{key:`BILL_P_FOOD_2`,price:799},{key:`BILL_P_FOOD_3`,price:250},{key:`BILL_P_FOOD_4`,price:95}],drink:[{key:`BILL_P_DRINK_1`,price:49},{key:`BILL_P_DRINK_2`,price:30},{key:`BILL_P_DRINK_3`,price:45},{key:`BILL_P_DRINK_4`,price:60}],alcohol:[{key:`BILL_P_ALC_1`,price:140},{key:`BILL_P_ALC_2`,price:280},{key:`BILL_P_ALC_3`,price:190},{key:`BILL_P_ALC_4`,price:260}]},s=`kaiten-sushi-calc:split:v1`,c=()=>({shopName:``,note:``,people:[],items:[],settings:{taxRule:`sc_vat`,taxRates:{sc:10,vat:7},discountSatang:0,discountMode:`proportional`,taxSplit:`itemized`,roundUp:!1}}),l=[`none`,`sc`,`vat`,`sc_vat`],u=e=>typeof e==`object`&&!!e&&!Array.isArray(e),d=(e,t)=>typeof e==`number`&&Number.isFinite(e)?Math.min(100,Math.max(0,e)):t;function f(e){let t=c().settings,n=u(e.taxRates)?e.taxRates:{},r=e.discountSatang;return{taxRule:l.find(t=>t===e.taxRule)??t.taxRule,taxRates:{sc:d(n.sc,t.taxRates.sc),vat:d(n.vat,t.taxRates.vat)},discountSatang:typeof r==`number`&&Number.isInteger(r)&&r>=0?r:t.discountSatang,discountMode:e.discountMode===`equal`||e.discountMode===`proportional`?e.discountMode:t.discountMode,taxSplit:e.taxSplit===`equal`||e.taxSplit===`itemized`?e.taxSplit:t.taxSplit,roundUp:typeof e.roundUp==`boolean`?e.roundUp:t.roundUp}}function p(e){return e.flatMap(e=>u(e)&&typeof e.id==`string`&&typeof e.name==`string`&&e.name.trim()!==``?[{id:e.id,name:e.name,paid:e.paid===!0}]:[])}function m(e){return u(e)&&typeof e.id==`string`&&typeof e.name==`string`&&(e.category===`food`||e.category===`drink`||e.category===`alcohol`)&&Number.isInteger(e.unitSatang)&&e.unitSatang>=0&&Number.isInteger(e.qty)&&e.qty>=1&&e.qty<=99&&Array.isArray(e.payers)&&e.payers.every(e=>typeof e==`string`)}function h(){try{let e=localStorage.getItem(s);if(!e)return null;let t=JSON.parse(e);return!u(t)||!Array.isArray(t.people)||!Array.isArray(t.items)||!u(t.settings)||!t.items.every(m)?null:{shopName:typeof t.shopName==`string`?t.shopName:``,note:typeof t.note==`string`?t.note:``,people:p(t.people),items:t.items,settings:f(t.settings)}}catch(e){return console.warn(`Could not read saved split bill:`,e),null}}function g(e){try{localStorage.setItem(s,JSON.stringify(e))}catch(e){console.warn(`Could not save split bill:`,e)}}function ee(e,t){let n=Math.max(0,t.sc),r=Math.max(0,t.vat);switch(e){case`none`:return{sc:0,vat:0};case`sc`:return{sc:n,vat:0};case`vat`:return{sc:0,vat:r};case`sc_vat`:return{sc:n,vat:r};default:return{sc:0,vat:0}}}function te(e,n){let i=n.map(()=>0),a=n.map((e,t)=>t).filter(e=>(n[e]??0)>0);for(;;){let o=e-t(i);if(a.length===0||o<=0)break;let s=r(o,a.map(()=>1)),c=a.filter((e,t)=>(s[t]??0)>=(n[e]??0)-(i[e]??0));if(c.length===0){a.forEach((e,t)=>{i[e]=(i[e]??0)+(s[t]??0)});break}for(let e of c)i[e]=n[e]??0;a=a.filter(e=>!c.includes(e))}return i}function _(e,i,a){let o=new Map(i.map((e,t)=>[e,t])),s=i.map(()=>0),c={food:i.map(()=>0),drink:i.map(()=>0),alcohol:i.map(()=>0)},l=i.map(()=>[]),u=0,d=0;for(let t of e){let e=t.unitSatang*t.qty;u+=e;let n=t.payers.map(e=>o.get(e)).filter(e=>e!==void 0);n.length===0&&(n=i.map((e,t)=>t),d+=1);let a=r(e,n.map(()=>1));n.forEach((e,r)=>{let i=a[r]??0;s[e]=(s[e]??0)+i,c[t.category][e]=(c[t.category][e]??0)+i,l[e]?.push({itemId:t.id,name:t.name,category:t.category,shareSatang:i,splitCount:n.length})})}let f=Math.min(Math.max(0,a.discountSatang),u),p=a.discountMode===`equal`?te(f,s):r(f,s),m=ee(a.taxRule,a.taxRates),h=u-f,g=n(h,m.sc,100),_=n(h+g,m.vat,100),v=s.map((e,t)=>e-(p[t]??0)),y=a.taxSplit===`equal`?i.map(()=>1):null,b=r(g,y??v),x=r(_,y??v.map((e,t)=>e+(b[t]??0))),S=i.map((e,t)=>{let n=b[t]??0,r=x[t]??0,i=(v[t]??0)+n+r,o=a.roundUp?Math.ceil(i/100)*100:i;return{id:e,foodSatang:s[t]??0,drinkSatang:c.drink[t]??0,alcoholSatang:c.alcohol[t]??0,discountSatang:p[t]??0,scSatang:n,vatSatang:r,roundingSatang:o-i,totalSatang:o,lines:l[t]??[]}});return{persons:S,grossSatang:u,discountSatang:f,scSatang:g,vatSatang:_,totalSatang:a.roundUp&&S.length>0?t(S.map(e=>e.totalSatang)):h+g+_,unassigned:d}}var v=60;function y(e){let t=e.replace(/,/g,``).replace(/\s+/g,``).replace(/×/g,`*`).replace(/÷/g,`/`);if(t.length===0||t.length>v)return null;let n=[],r=0;for(;r<t.length;){let e=t.charAt(r);if(/[0-9.]/.test(e)){let e=/^\d*\.?\d+|^\d+\./.exec(t.slice(r));if(!e)return null;n.push({kind:`num`,value:Number(e[0])}),r+=e[0].length}else if(e===`+`||e===`-`||e===`*`||e===`/`)n.push({kind:`op`,value:e}),r+=1;else if(e===`(`||e===`)`)n.push({kind:`paren`,value:e}),r+=1;else return null}return n}function b(e){let t=y(e);if(!t||t.length===0)return null;let n=0,r=()=>t[n];function i(){let e=r();if(!e)return null;if(e.kind===`num`)return n+=1,e.value;if(e.kind===`op`&&e.value===`-`){n+=1;let e=i();return e===null?null:-e}if(e.kind===`paren`&&e.value===`(`){n+=1;let e=o(),t=r();return e===null||!t||t.kind!==`paren`||t.value!==`)`?null:(n+=1,e)}return null}function a(){let e=i();for(;e!==null;){let t=r();if(!t||t.kind!==`op`||t.value!==`*`&&t.value!==`/`)break;n+=1;let a=i();if(a===null||t.value===`/`&&a===0)return null;e=t.value===`*`?e*a:e/a}return e}function o(){let e=a();for(;e!==null;){let t=r();if(!t||t.kind!==`op`||t.value!==`+`&&t.value!==`-`)break;n+=1;let i=a();if(i===null)return null;e=t.value===`+`?e+i:e-i}return e}let s=o();return s===null||n!==t.length||!Number.isFinite(s)||s<0?null:Math.round(s*100)/100}function x(t,n,r,a){let o=[e.BILL_SUMMARY_HEADER(t||e.BILL_SHOP_DEFAULT),`------------------------`,`${e.BILL_SC_TOTAL}: ${i(a.scSatang)} ฿`,`${e.BILL_VAT_TOTAL}: ${i(a.vatSatang)} ฿`,e.BILL_SUMMARY_TOTAL(i(a.totalSatang)),`------------------------`];for(let t of a.persons){let n=r.find(e=>e.id===t.id);if(!n)continue;let a=n.paid?`✅`:`🔸`;o.push(`${a} ${e.BILL_SUMMARY_PERSON(n.name,i(t.totalSatang))}`),o.push(e.BILL_SUMMARY_TAX(`${i(t.scSatang)} ฿`,`${i(t.vatSatang)} ฿`)),t.roundingSatang>0&&o.push(e.BILL_SUMMARY_ROUNDING(`${i(t.roundingSatang)} ฿`))}return n.trim()&&(o.push(`------------------------`),o.push(e.BILL_SUMMARY_NOTE(n.trim()))),o.join(`
`)}var S=t=>String(e[t]),C=t=>e[t],w=e=>i(e),T={food:`BILL_CAT_FOOD`,drink:`BILL_CAT_DRINK`,alcohol:`BILL_CAT_ALCOHOL`},ne={none:`BILL_RULE_NONE`,sc:`BILL_RULE_SC`,vat:`BILL_RULE_VAT`,sc_vat:`BILL_RULE_SC_VAT`},re=e=>S(e===`none`?`BILL_RULE_NONE`:e===`sc`?`BILL_RULE_SC`:e===`vat`?`BILL_RULE_VAT`:`BILL_RULE_SC_VAT`),ie=e=>({sc:e===`sc`||e===`sc_vat`,vat:e===`vat`||e===`sc_vat`}),E=[`food`,`drink`,`alcohol`];function ae(){return`<header class="topbar split-topbar">
    <div class="brand-mark split-mark" aria-hidden="true">🧾</div>
    <div class="topbar-text">
      <h1>${a(S(`BILL_TITLE`))}</h1>
      <p class="muted small">${a(S(`BILL_SUB`))}</p>
    </div>
    <div class="topbar-actions">
      <button class="btn btn-soft" type="button" data-split-action="clear-open">${a(S(`BILL_CLEAR_ALL`))}</button>
    </div>
  </header>`}function oe(e){return e.clearConfirm?`<div class="banner banner-warn" role="alert">
    <span>${a(S(`BILL_CLEAR_CONFIRM`))}</span>
    <div class="row-gap">
      <button class="btn btn-soft small" type="button" data-split-action="clear-cancel">${a(S(`BTN_CANCEL`))}</button>
      <button class="btn btn-danger small" type="button" data-split-action="clear-yes">${a(S(`BILL_CLEAR_YES`))}</button>
    </div>
  </div>`:``}function se(t,n){let r=t.people.map(n=>`
    <div class="person-chip">
      <input class="input input-name" type="text" maxlength="24" value="${a(n.name)}"
        aria-label="${a(S(`BILL_PEOPLE`))}" data-split-change="rename" data-id="${a(n.id)}">
      <button type="button" class="icon-btn" data-split-action="remove-person" data-id="${a(n.id)}"
        aria-label="${a(S(`BILL_REMOVE_PERSON`))}"
        ${t.people.length===1?`disabled title="${a(e.ERR_LAST_PERSON)}"`:``}>✕</button>
    </div>`).join(``);return`<section class="card">
    <div class="row-between">
      <h2>${a(S(`BILL_PEOPLE`))} <span class="muted small">(${a(C(`BILL_PERSON_COUNT`)(t.people.length))})</span></h2>
    </div>
    <form class="row-gap" data-split-form="person">
      <input class="input" type="text" maxlength="24" value="${a(n.nameDraft)}" data-split-draft="name"
        placeholder="${a(S(`BILL_NAME_PLACEHOLDER`))}" aria-label="${a(S(`BILL_NAME_PLACEHOLDER`))}">
      <button class="btn btn-primary" type="submit">${a(S(`BILL_ADD_NAME`))}</button>
    </form>
    ${n.nameError?`<p class="level-over small">${a(n.nameError)}</p>`:``}
    <div class="people">${r}</div>
    <p class="muted small">${a(S(`BILL_RENAME_HINT`))}</p>
  </section>`}function ce(e){return`<div class="presets-row">
    <p class="label">${a(S(`BILL_PRESETS`))}</p>
    <div class="chips">${o[e.category].map((e,t)=>`
      <button type="button" class="chip" data-split-action="preset" data-index="${t}">+ ${a(S(e.key))} (${e.price})</button>`).join(``)}</div>
  </div>`}function le(e,t){let n=t.editing!==null;return`<section class="card">
    <div class="row-between">
      <h2>${a(S(n?`BILL_EDITING`:`BILL_ITEMS_TITLE`))}</h2>
      ${n?`<button class="btn btn-soft small" type="button" data-split-action="item-cancel">${a(S(`BILL_CANCEL_EDIT`))}</button>`:``}
    </div>
    <p class="label">${a(S(`BILL_CATEGORY`))}</p>
    <div class="segmented" role="group">
      ${E.map(e=>`<button type="button" class="${t.category===e?`is-active`:``}"
        data-split-action="cat" data-cat="${e}" aria-pressed="${t.category===e}">${a(S(T[e]))}</button>`).join(``)}
    </div>
    ${ce(t)}
    <form class="stack" data-split-form="item">
      <label class="lbl">${a(S(`BILL_NAME_LABEL`))}
        <input class="input" type="text" maxlength="60" value="${a(t.nameDraftItem)}" data-split-draft="item-name"></label>
      <div class="row two">
        <label class="lbl">${a(S(`BILL_PRICE_LABEL`))}
          <input class="input" type="text" inputmode="decimal" value="${a(t.priceDraft)}" data-split-draft="price" required></label>
        <label class="lbl">${a(S(`BILL_QTY_LABEL`))}
          <input class="input" type="number" min="1" max="99" value="${a(t.qtyDraft)}" data-split-draft="qty"></label>
      </div>
      ${t.itemError?`<p class="level-over small">${a(t.itemError)}</p>`:``}
      <button class="btn btn-primary full" type="submit">${a(S(n?`BILL_SAVE_ITEM`:`BILL_ADD_ITEM`))}</button>
    </form>
  </section>`}function ue(e,t){if(e.items.length===0)return`<section class="card"><h2>${a(S(`BILL_ITEMS_TITLE`))}</h2><p class="muted empty">${a(S(`BILL_LIST_EMPTY`))}</p></section>`;let n=E.map(n=>{let r=e.items.filter(e=>e.category===n);return r.length===0?``:`<div class="group"><p class="label">${a(S(T[n]))}</p>${r.map(n=>de(n,e,t)).join(``)}</div>`}).join(``);return`<section class="card"><h2>${a(S(`BILL_ITEMS_TITLE`))} <span class="muted small">(${e.items.length})</span></h2>${n}</section>`}function de(e,t,n){let r=e.unitSatang*e.qty,i=t.people.map(t=>`<button type="button" class="chip${e.payers.includes(t.id)?` is-active`:``}"
      data-split-action="item-payer" data-item="${a(e.id)}" data-id="${a(t.id)}" aria-pressed="${e.payers.includes(t.id)}">${a(t.name)}</button>`).join(``);return`<div class="item-row${n.editing===e.id?` is-editing`:``}">
    <div class="item-main">
      <strong>${a(e.name)}</strong>${e.qty>1?` <span class="pill">× ${e.qty}</span>`:``}
      <div class="muted small">${a(S(`BILL_EATERS`))}</div>
      <div class="chips">${i}</div>
      ${e.payers.length===0?`<div class="level-warn small">${a(S(`BILL_ITEM_NO_PAYER`))}</div>`:``}
    </div>
    <div class="item-side">
      <span class="tabular">${w(r)}</span>
      <button type="button" class="icon-btn" data-split-action="item-edit" data-id="${a(e.id)}" aria-label="${a(S(`BILL_EDIT_ITEM`))}">✎</button>
      <button type="button" class="icon-btn" data-split-action="item-delete" data-id="${a(e.id)}" aria-label="${a(S(`BILL_DELETE_ITEM`))}">🗑</button>
    </div>
  </div>`}function fe(e,t){let n=ie(e.taxRule),r=`
    <p class="label">${a(S(`BILL_TAX_RULE`))}</p>
    <div class="chips">${Object.keys(ne).map(t=>`
      <button type="button" class="chip${e.taxRule===t?` is-active`:``}" data-split-action="bill-rule" data-rule="${t}"
        aria-pressed="${e.taxRule===t}">${a(re(t))}</button>`).join(``)}</div>
    <div class="rate-row">
      ${n.sc?`<label class="rate">${a(S(`BILL_SC_PERCENT`))}
        <input class="input" type="number" min="0" max="100" step="0.5" value="${e.taxRates.sc}" data-split-change="rate-sc"></label>`:``}
      ${n.vat?`<label class="rate">${a(S(`BILL_VAT_PERCENT`))}
        <input class="input" type="number" min="0" max="100" step="0.5" value="${e.taxRates.vat}" data-split-change="rate-vat"></label>`:``}
    </div>`;return`<section class="card">
    <h2>${a(S(`BILL_SETTINGS_TITLE`))}</h2>
    ${r}
    <div class="row two">
      <label class="lbl">${a(S(`BILL_DISCOUNT`))}
        <input class="input" type="number" min="0" step="1" value="${a(t)}" data-split-change="discount"></label>
      <label class="lbl">&nbsp;
        <span class="segmented" role="group">
          <button type="button" class="${e.discountMode===`proportional`?`is-active`:``}" data-split-action="discount-mode" data-value="proportional">${a(S(`BILL_DISCOUNT_PROP`))}</button>
          <button type="button" class="${e.discountMode===`equal`?`is-active`:``}" data-split-action="discount-mode" data-value="equal">${a(S(`BILL_DISCOUNT_EQUAL`))}</button>
        </span></label>
    </div>
    <label class="toggle"><input type="checkbox" data-split-change="round" ${e.roundUp?`checked`:``}> ${a(S(`BILL_ROUND`))}</label>
    <p class="label">${a(S(`BILL_TAX_ITEMIZED`))} / ${a(S(`BILL_TAX_EQUAL`))}</p>
    <div class="segmented" role="group">
      <button type="button" class="${e.taxSplit===`itemized`?`is-active`:``}" data-split-action="tax-split" data-value="itemized">${a(S(`BILL_TAX_ITEMIZED`))}</button>
      <button type="button" class="${e.taxSplit===`equal`?`is-active`:``}" data-split-action="tax-split" data-value="equal">${a(S(`BILL_TAX_EQUAL`))}</button>
    </div>
  </section>`}function D(e,t,n){let r=t.people.find(t=>t.id===e.id),i=r?.name??``,o=r?.paid??!1,s=n.expanded.includes(e.id),c=e.foodSatang-e.drinkSatang-e.alcoholSatang,l=e.lines.map(e=>`<div class="kv small"><span>${a(e.name)}${e.splitCount>1?` <span class="muted">(÷${e.splitCount})</span>`:``}</span><span class="tabular">${w(e.shareSatang)}</span></div>`).join(``);return`<div class="person${o?` is-paid`:``}">
    <div class="row-between">
      <strong>${a(i)}</strong>
      <button type="button" class="chip${o?` is-active`:``}" data-split-action="paid" data-id="${a(e.id)}" aria-pressed="${o}">
        ${a(S(o?`BILL_PAID`:`BILL_UNPAID`))}</button>
    </div>
    <div class="amt tabular">฿${w(e.totalSatang)}</div>
    ${c>0||e.drinkSatang===0&&e.alcoholSatang===0?`<div class="kv small muted"><span>${a(S(`BILL_PART_FOOD`))}</span><span class="tabular">${w(c)}</span></div>`:``}
    ${e.drinkSatang>0?`<div class="kv small muted"><span>${a(S(`BILL_PART_DRINK`))}</span><span class="tabular">${w(e.drinkSatang)}</span></div>`:``}
    ${e.alcoholSatang>0?`<div class="kv small muted"><span>${a(S(`BILL_PART_ALCOHOL`))}</span><span class="tabular">${w(e.alcoholSatang)}</span></div>`:``}
    <div class="kv small muted"><span>${a(S(`BILL_PART_SC`))}</span><span class="tabular">${w(e.scSatang)}</span></div>
    <div class="kv small muted"><span>${a(S(`BILL_PART_VAT`))}</span><span class="tabular">${w(e.vatSatang)}</span></div>
    ${e.roundingSatang>0?`<div class="kv small muted"><span>${a(S(`BILL_PART_ROUNDING`))}</span><span class="tabular">${w(e.roundingSatang)}</span></div>`:``}
    ${e.discountSatang>0?`<div class="kv small ok"><span>${a(S(`BILL_PART_DISCOUNT`))}</span><span class="tabular">-${w(e.discountSatang)}</span></div>`:``}
    <button type="button" class="link-btn" data-split-action="expand" data-id="${a(e.id)}">${a(S(s?`BILL_HIDE_LINES`:`BILL_SHOW_LINES`))}</button>
    ${s?`<div class="lines">${l}</div>`:``}
  </div>`}function O(t,n,r){let i=t.people.length>0,o=r.persons.map(e=>D(e,t,n)).join(``),s=t.people.filter(e=>e.paid).length,c=r.persons.reduce((e,t)=>e+t.totalSatang,0)===r.totalSatang?S(`BILL_CHECK_OK`):S(`BILL_CHECK_BAD`),l=e=>t.items.filter(t=>t.category===e).reduce((e,t)=>e+t.unitSatang*t.qty,0);return`<section class="card summary-card">
    <p class="label">${a(S(`BILL_SUMMARY_TITLE`))}</p>
    <div class="row-between">
      <h2>${a(t.shopName.trim()||S(`BILL_SHOP_DEFAULT`))}</h2>
      <span class="small muted">${a(C(`BILL_PAID_COUNT`)(s,t.people.length))}</span>
    </div>
    <div class="total tabular">฿${w(r.totalSatang)}</div>
    <p class="muted small">${a(S(`BILL_GRAND`))}</p>
    <dl class="totals">
      <div><dt>${a(S(`BILL_FOOD`))}</dt><dd>${w(l(`food`))}</dd></div>
      <div><dt>${a(S(`BILL_DRINK`))}</dt><dd>${w(l(`drink`))}</dd></div>
      <div><dt>${a(S(`BILL_ALCOHOL`))}</dt><dd>${w(l(`alcohol`))}</dd></div>
      <div><dt>${a(S(`BILL_SC_TOTAL`))}</dt><dd>${w(r.scSatang)}</dd></div>
      <div><dt>${a(S(`BILL_VAT_TOTAL`))}</dt><dd>${w(r.vatSatang)}</dd></div>
      ${r.discountSatang>0?`<div class="good"><dt>${a(S(`BILL_DISCOUNT_TOTAL`))}</dt><dd>-${w(r.discountSatang)}</dd></div>`:``}
    </dl>
    ${i&&r.unassigned>0?`<p class="level-warn small">${a(C(`BILL_UNASSIGNED_NOTE`)(r.unassigned))}</p>`:``}
    ${i?`<p class="muted small">${a(c)}</p>`:`<p class="level-warn small">${a(e.ERR_LAST_PERSON)}</p>`}
    <p class="label">${a(S(`BILL_PER_PERSON`))}</p>
    <div class="persons">${o}</div>
    <button type="button" class="btn btn-primary full" data-split-action="copy" ${i?``:`disabled`}>${a(S(`BILL_COPY`))}</button>
  </section>`}function k(e,t,n){let r=e.settings.discountSatang>0?String(e.settings.discountSatang/100):``;return`${ae()}
  <main class="layout">
    <div class="col-main">
      <section class="card">
        <input class="input" type="text" maxlength="60" value="${a(e.shopName)}" data-split-change="shop"
          placeholder="${a(S(`BILL_SHOP_PLACEHOLDER`))}" aria-label="${a(S(`BILL_SHOP_PLACEHOLDER`))}">
        <input class="input" type="text" maxlength="120" value="${a(e.note)}" data-split-change="note"
          placeholder="${a(S(`BILL_NOTE_PLACEHOLDER`))}" aria-label="${a(S(`BILL_NOTE_PLACEHOLDER`))}">
      </section>
      ${oe(t)}
      ${se(e,t)}
      ${le(e,t)}
      ${ue(e,t)}
      ${fe(e.settings,r)}
    </div>
    <aside class="col-side">${O(e,t,n)}</aside>
  </main>`}var A=document.getElementById(`split-root`),j=document.getElementById(`toast`);if(!A||!j)throw Error(`Missing split-root or toast element`);var M=A,N=j,P=t=>String(e[t]),F=t=>e[t],I=e=>`${e}_${Math.random().toString(36).slice(2,10).padEnd(8,`0`)}`,L=h()??H(),R=U(L),z=null,B=!1,V;function H(){let e=c();return e.people=[{id:I(`sp`),name:F(`BILL_DEFAULT_NAME`)(1),paid:!1},{id:I(`sp`),name:F(`BILL_DEFAULT_NAME`)(2),paid:!1}],e}function U(e){return{category:`food`,editing:null,expanded:[],clearConfirm:!1,nameDraft:``,nameError:``,nameDraftItem:``,priceDraft:``,qtyDraft:`1`,itemError:``}}function W(){return _(L.items,L.people.map(e=>e.id),L.settings)}function G(){if(z!==null){B=!0;return}let e=document.activeElement,t=B&&e instanceof HTMLInputElement&&M.contains(e);B=!1,M.innerHTML=k(L,R,W()),t&&Array.from(M.querySelectorAll(`input`)).find(t=>t.dataset.splitChange===e.dataset.splitChange&&t.dataset.splitDraft===e.dataset.splitDraft&&t.dataset.id===e.dataset.id)?.focus({preventScroll:!0})}function K(){g(L),G()}var q;function J(e){N.textContent=e,N.classList.add(`is-visible`),clearTimeout(q),q=setTimeout(()=>N.classList.remove(`is-visible`),2200)}function Y(){R={...R,editing:null,nameDraftItem:``,priceDraft:``,qtyDraft:`1`,itemError:``}}function pe(){let e=b(R.priceDraft);if(e===null||e<=0){R={...R,itemError:P(`BILL_NEED_PRICE`)},G();return}let t=Math.min(99,Math.max(1,Number.parseInt(R.qtyDraft,10)||1)),n=R.nameDraftItem.trim()||P(`BILL_CAT_FOOD`),r={id:R.editing??I(`it`),category:R.category,name:n.slice(0,60),unitSatang:Math.round(e*100),qty:t,payers:R.editing?L.items.find(e=>e.id===R.editing)?.payers??[]:[]};R.editing?(L={...L,items:L.items.map(e=>e.id===r.id?r:e)},J(P(`BILL_SAVE_ITEM`))):(L={...L,items:[...L.items,r]},J(F(`BILL_ITEM_ADDED`)(r.name))),Y(),K()}function me(){let e=R.nameDraft.trim().slice(0,24);if(!e)return;if(L.people.some(t=>t.name.toLowerCase()===e.toLowerCase())){R={...R,nameError:P(`BILL_NAME_TAKEN`)},G();return}let t=I(`sp`);L={...L,people:[...L.people,{id:t,name:e,paid:!1}]},R={...R,nameDraft:``,nameError:``},K()}function he(e){L.people.length<=1||(L={...L,people:L.people.filter(t=>t.id!==e),items:L.items.map(t=>({...t,payers:t.payers.filter(t=>t!==e)}))},R={...R,expanded:R.expanded.filter(t=>t!==e)},K())}function X(e){L={...L,settings:{...L.settings,...e}},K()}function Z(e,t){X({taxRates:{...L.settings.taxRates,[e]:Math.min(100,Math.max(0,Number(t)||0))}})}var ge={"clear-open":()=>{R={...R,clearConfirm:!0},G()},"clear-cancel":()=>{R={...R,clearConfirm:!1},G()},"clear-yes":()=>{L=c(),L.people=H().people,R=U(L),g(L),J(P(`BILL_CLEAR_ALL`)),G()},cat(e){let t=e.dataset.cat;t&&(R={...R,category:t},G())},"bill-rule"(e){let t=e.dataset.rule;if(!t)return;let n={...L.settings.taxRates};(t===`sc`||t===`sc_vat`)&&n.sc===0&&(n.sc=10),(t===`vat`||t===`sc_vat`)&&n.vat===0&&(n.vat=7),X({taxRule:t,taxRates:n})},preset(e){let t=o[R.category][Number(e.dataset.index)];t&&(R={...R,nameDraftItem:P(t.key),priceDraft:String(t.price),itemError:``},G())},"item-payer"(e){let t=e.dataset.item??``,n=e.dataset.id??``;L={...L,items:L.items.map(e=>{if(e.id!==t)return e;let r=e.payers.includes(n)?e.payers.filter(e=>e!==n):[...e.payers,n];return{...e,payers:r}})},K()},"item-edit"(e){let t=L.items.find(t=>t.id===e.dataset.id);t&&(R={...R,editing:t.id,category:t.category,nameDraftItem:t.name,priceDraft:String(t.unitSatang/100),qtyDraft:String(t.qty),itemError:``},G())},"item-cancel"(){Y(),G()},"item-delete"(e){let t=e.dataset.id??``;L={...L,items:L.items.filter(e=>e.id!==t)},R.editing===t&&Y(),K()},"remove-person"(e){he(e.dataset.id??``)},paid(e){let t=e.dataset.id??``;L={...L,people:L.people.map(e=>e.id===t?{...e,paid:!e.paid}:e)},K()},expand(e){let t=e.dataset.id??``,n=R.expanded.includes(t)?R.expanded.filter(e=>e!==t):[...R.expanded,t];R={...R,expanded:n},G()},"discount-mode"(e){X({discountMode:e.dataset.value===`equal`?`equal`:`proportional`})},"tax-split"(e){X({taxSplit:e.dataset.value===`equal`?`equal`:`itemized`})},async copy(){if(L.people.length===0)return;let e=x(L.shopName,L.note,L.people,W());try{await navigator.clipboard.writeText(e),J(P(`BILL_COPIED`))}catch(e){console.warn(`Clipboard write failed:`,e),J(P(`TOAST_COPY_FAILED`))}}},_e={rename(e){let t=e.dataset.id??``,n=e.value.trim().slice(0,24);n?L.people.some(e=>e.id!==t&&e.name.toLowerCase()===n.toLowerCase())?(J(P(`BILL_NAME_TAKEN`)),G()):(L={...L,people:L.people.map(e=>e.id===t?{...e,name:n}:e)},K()):G()},shop(e){L={...L,shopName:e.value.slice(0,60)},g(L)},note(e){L={...L,note:e.value.slice(0,120)},g(L)},"rate-sc"(e){Z(`sc`,e.value)},"rate-vat"(e){Z(`vat`,e.value)},discount(e){let t=Math.max(0,Number(e.value)||0);X({discountSatang:Math.round(t*100)})},round(e){X({roundUp:e.checked})}};function Q(){clearTimeout(V),z=null}M.addEventListener(`pointerdown`,e=>{e.isPrimary&&e.button===0&&(clearTimeout(V),z=e.pointerId)});function $(e){e.pointerId===z&&(clearTimeout(V),V=setTimeout(()=>{z=null,B&&G()},50))}window.addEventListener(`pointerup`,$,!0),window.addEventListener(`pointercancel`,$,!0),M.addEventListener(`click`,e=>{Q();let t=e.target;if(t instanceof Element){let e=t.closest(`[data-split-action]`),n=e?ge[e.dataset.splitAction??``]:void 0;e&&n&&n(e)}B&&G()}),M.addEventListener(`change`,e=>{let t=e.target;if(!(t instanceof HTMLInputElement))return;let n=_e[t.dataset.splitChange??``];n&&n(t)}),M.addEventListener(`input`,e=>{let t=e.target;if(t instanceof HTMLInputElement)switch(t.dataset.splitDraft){case`name`:R={...R,nameDraft:t.value,nameError:``};break;case`item-name`:R={...R,nameDraftItem:t.value};break;case`price`:R={...R,priceDraft:t.value,itemError:``};break;case`qty`:R={...R,qtyDraft:t.value}}}),M.addEventListener(`submit`,e=>{let t=e.target;t instanceof HTMLFormElement&&(e.preventDefault(),Q(),t.dataset.splitForm===`person`&&me(),t.dataset.splitForm===`item`&&pe())}),G();