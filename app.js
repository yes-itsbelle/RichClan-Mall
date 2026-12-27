{
const S = window.SETTINGS, P = window.PRODUCTS;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ghs = (cny) => Math.ceil(cny * S.rate * (1 + S.markupPercent / 100));
const money = (n) => "GH¢" + n.toLocaleString("en-GH");
const from = (p) => (p.from ? "From " : "");
const minQty = (p) => p.min || 1;
const units = (p) => `${minQty(p)} ${p.unit || "pieces"}`;
// Clothing and footwear need a size and colour with the order.
const wears = (p) => p.cat === "Clothing & Footwear";
// options: [{ name, values }]. prices: yuan for a choice ("Red|XL" or just "XL"). tiers: [[quantity, yuan]] for buying more.
const optsOf = (p) => p.options || [];
const priced = (p) => !!(p.prices && Object.keys(p.prices).length);
const unitCny = (p, sel, qty) => {
  const tier = [...(p.tiers || [])].reverse().find((t) => qty >= t[0]);
  if (tier) return tier[1];
  const by = p.prices || {}, one = (sel || []).find((v) => by[v] != null);
  return by[(sel || []).join("|")] ?? (one != null ? by[one] : p.cny);
};
const lowest = (p) => Math.min(p.cny, ...Object.values(p.prices || {}));
const picked = (p, l) => optsOf(p).map((o, n) => `${o.name}: ${l.sel[n]}`).join(" | ");
const tierText = (p) => {
  if (!p.tiers) return "";
  const all = [[minQty(p), p.cny], ...p.tiers];
  return all.map(([n, c], i) => `${all[i + 1] ? (all[i + 1][0] - 1 > n ? `${n} to ${all[i + 1][0] - 1}` : n) : `${n} or more`}: ${money(ghs(c))} each`).join(" \u00b7 ");
};
const textBoxes = (p) => (wears(p) ? [["size", "Size", "e.g. L or 42"], ["colour", "Colour", "e.g. red, or as in photo"]].filter(([, label]) => !optsOf(p).some((o) => o.name === label)) : []);
const opt = (i, l, key, label, hint) => `<label>${label}<input form="co" required data-opt="${i}:${key}" value="${esc(l[key] || "")}" placeholder="${hint}" maxlength="80"></label>`;
const IMG = "https://cbu01.alicdn.com/img/ibank/";
// A photo is a full address or a file name on the image server.
const src = (img) => (img.startsWith("http") ? img : `${IMG}${img}_460x460q100.jpg_.webp`);
const cardImg = (p) => p.photo || (p.img ? src(p.img) : "");
let cat = "All", q = "", cart = [];

try { cart = JSON.parse(localStorage.getItem("rc_cart") || "[]").filter((l) => P.some((p) => p.id === l.id)); } catch (e) { cart = []; }
const item = (id) => P.find((p) => p.id === id);
const sold = (p, sel) => !(p.off || []).includes((sel || []).join("|"));
cart = cart.filter((l) => optsOf(item(l.id)).every((o, n) => l.sel && o.values.includes(l.sel[n])) && sold(item(l.id), l.sel));
const count = (id) => cart.reduce((s, l) => s + (l.id === id ? l.qty : 0), 0);
cart.forEach((l) => { const short = minQty(item(l.id)) - count(l.id); if (short > 0) l.qty += short; });
const unit = (l) => ghs(unitCny(item(l.id), l.sel, count(l.id)));
// The price is only an estimate when the versions cost different amounts and we do not list them.
const vague = (p) => p.from && !priced(p);
const short = () => cart.find((l) => count(l.id) < minQty(item(l.id)));
const save = () => { try { localStorage.setItem("rc_cart", JSON.stringify(cart)); } catch (e) {} };

// ---- shop ----
const dept = (p) => S.departments[p.cat] || p.cat;
function renderChips() {
  const cats = ["All", ...new Set([...S.departmentOrder, ...P.map(dept)])];
  $("chips").innerHTML = cats.map((c) => `<button class="chip" aria-pressed="${c === cat}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
}
const toAdd = (p) => Math.max(1, minQty(p) - count(p.id));
const addLabel = (p) => (toAdd(p) > 1 ? `Add ${toAdd(p)} to cart` : "Add to cart");
const cardPrice = (p, sel) => {
  if (priced(p) && !(sel && sel.every(Boolean))) return `From ${money(ghs(lowest(p)))}`;
  return `${vague(p) ? "From " : ""}${money(ghs(unitCny(p, sel, minQty(p))))}`;
};
function renderGrid() {
  const rank = (p) => S.departmentOrder.indexOf(dept(p));
  const list = P.filter((p) => (cat === "All" || dept(p) === cat) && p.name.toLowerCase().includes(q)).sort((a, b) => rank(a) - rank(b));
  $("grid").innerHTML = list.map((p) => `
    <article class="card">
      <a href="#/p/${p.id}" aria-label="${esc(p.name)}" class="ph${p.tall ? " tall" : ""}${p.trim ? " trim" : ""}" data-name="${esc(p.name)}">${cardImg(p) ? `<img class="${corner(p).trim()}" loading="lazy" referrerpolicy="no-referrer" alt="${esc(p.name)}" src="${esc(cardImg(p))}">` : esc(p.name)}</a>
      <div class="cb"><span class="cat">${esc(p.cat)}</span><a class="nm" href="#/p/${p.id}">${esc(p.name)}</a>
        <span class="pr">${cardPrice(p)}</span>${p.tiers ? `<span class="sold">Price by quantity. ${tierText(p)}</span>` : ""}${p.min > 1 ? `<span class="sold">Supplier minimum: ${units(p)}</span>` : ""}${vague(p) ? `<span class="sold">Price depends on the version. We confirm it on WhatsApp.</span>` : ""}
        ${S.whatsappNumber ? `<a class="bulk" href="${esc(wa(`Hello RichClan Mall, I would like wholesale pricing for: ${p.name}`))}" target="_blank" rel="noopener">Buying in bulk? Ask for wholesale pricing</a>` : ""}
        ${optsOf(p).length ? `<a class="btn add" href="#/p/${p.id}">Choose ${esc(optsOf(p).map((o) => o.name.toLowerCase()).join(" and "))}</a>` : `<button class="btn add" data-add="${p.id}">${addLabel(p)}</button>`}</div>
    </article>`).join("");
  $("empty").hidden = list.length > 0;
  for (const img of $("grid").querySelectorAll("img")) img.addEventListener("error", () => { img.parentElement.textContent = img.parentElement.dataset.name; });
}
$("chips").addEventListener("click", (e) => { const b = e.target.closest("[data-c]"); if (b) { cat = b.dataset.c; renderChips(); renderGrid(); } });
$("search").addEventListener("input", (e) => { q = e.target.value.trim().toLowerCase(); renderGrid(); });
// Only items with nothing to choose are added straight from the grid.
$("grid").addEventListener("click", (e) => {
  const b = e.target.closest("[data-add]"); if (!b) return;
  const p = item(Number(b.dataset.add)), l = cart.find((x) => x.id === p.id), n = toAdd(p);
  if (l) l.qty += n; else cart.push({ id: p.id, qty: n, ship: "Air" });
  save(); renderCart(); b.textContent = "Added"; setTimeout(() => (b.textContent = addLabel(p)), 900);
});

// ---- product page ----
// The last option gets a quantity box for each value and the others are picked first.
// An item whose only option has photos is picked from the photos instead.
let page = null; // { p, sel: ["Red", "M"], rowsAt, qty: { "Red|M": 2 } }
let shopY = 0;
const picks = () => Object.entries(page.qty).filter(([, n]) => n > 0).map(([k, n]) => ({ sel: k ? k.split("|") : [], n }));
const chosenTotal = () => picks().reduce((s, x) => s + x.n, 0);
const picFor = (p, v) => (p.pics && p.pics[v] ? src(p.pics[v]) : "");

// Some supplier photos have a web address along the bottom, so it is cut off.
// "corner" hides only the bottom right corner, where some photos carry the address.
const cropped = (p, url) => p.crop === true || (Array.isArray(p.crop) && p.crop.some((f) => url.includes(f)));
const corner = (p) => ({ corner: " cnr", "corner-small": " cnr2" }[p.crop] || "");
const cutClass = (p) => corner(p) || (p.crop ? " cut" : "");
function showBig(url) {
  const img = $("big"), cut = cropped(page.p, url);
  img.style.cssText = cut ? "clip-path:inset(0 0 14% 0)" : "";
  img.className = corner(page.p).trim();
  img.onload = cut ? () => {
    const r = img.naturalWidth / (img.naturalHeight * 0.86);
    img.style.cssText = `display:block;margin:0 auto;width:min(100%, calc(min(72vh, 620px) * ${r}));height:auto;aspect-ratio:${r};object-fit:cover;object-position:top`;
  } : null;
  img.src = url;
}
function openProduct(p) {
  const opts = optsOf(p);
  const rowsAt = opts.length > 1 ? opts.length - 1 : opts.length === 1 && !p.pics ? 0 : -1;
  page = { p, rowsAt, sel: opts.map((o) => o.values[0]), qty: {} };
  const gallery = [...new Set(p.gallery || [])].map(src);
  const pickers = opts.map((o, n) => {
    if (n === rowsAt) return "";
    const photos = n === 0 && p.pics;
    return `<h3>${esc(o.name)}: <span data-label="${n}"></span></h3>
      <div class="${photos ? "swatches" : "choices"}">${o.values.map((v, i) => `<button class="sw" data-pick="${n}:${i}">${photos && picFor(p, v) ? `<img referrerpolicy="no-referrer" alt="" src="${esc(picFor(p, v))}">` : ""}<span>${esc(v)}</span><b hidden></b></button>`).join("")}</div>`;
  }).join("");
  $("product").innerHTML = `
    <a class="back" href="#shop">&larr; Back to shop</a>
    <div class="pd${cutClass(p)}">
      <div class="gal${gallery.length > 1 ? "" : " one"}">
        <div class="thumbs">${gallery.length > 1 ? gallery.map((g, n) => `<button data-photo="${esc(g)}" aria-label="Photo ${n + 1}"><img referrerpolicy="no-referrer" alt="" src="${esc(g)}"></button>`).join("") : ""}</div>
        <div class="big"><img id="big" referrerpolicy="no-referrer" alt="${esc(p.name)}"></div>
      </div>
      <div class="info">
        <span class="cat">${esc(p.cat)}</span><h2>${esc(p.name)}</h2>
        <div class="tiers" id="tiers"></div>
        ${vague(p) ? `<p class="hint">Price depends on the version. We confirm it on WhatsApp.</p>` : ""}
        ${p.min > 1 ? `<p class="hint">Supplier minimum: ${units(p)}.${opts.length ? " You can mix choices to reach it." : ""}</p>` : ""}
        ${pickers}
        <h3>${rowsAt >= 0 ? esc(opts[rowsAt].name) : "Quantity"}</h3>
        <div class="rows" id="rows"></div>
        <div class="summary" id="summary" aria-live="polite"></div>
        ${S.whatsappNumber ? `<a class="bulk" href="${esc(wa(`Hello RichClan Mall, I would like wholesale pricing for: ${p.name}`))}" target="_blank" rel="noopener">Buying in bulk? Ask for wholesale pricing</a>` : ""}
      </div>
    </div>`;
  for (const img of $("product").querySelectorAll(".thumbs img, .sw img")) img.addEventListener("error", () => (img.parentElement.classList.contains("sw") ? img : img.parentElement).remove());
  showBig(picFor(p, page.sel[0]) || cardImg(p)); renderRows(); update();
}
function renderRows() {
  const { p, sel, rowsAt } = page, opts = optsOf(p);
  $("rows").innerHTML = (rowsAt >= 0 ? opts[rowsAt].values : [null]).map((v) => {
    const full = v == null ? sel.slice() : sel.map((x, n) => (n === rowsAt ? v : x)), key = esc(full.join("|")), name = v ?? (full.join(", ") || "Quantity");
    if (!sold(p, full)) return `<div class="row off"><span>${esc(name)}</span><em>Not available</em></div>`;
    return `<div class="row"><span>${esc(name)}</span><em data-each="${key}"></em><span class="qty"><button data-step="${key}" data-d="-1" aria-label="Fewer ${esc(name)}">&minus;</button><input type="number" inputmode="numeric" min="0" data-key="${key}" value="${page.qty[full.join("|")] || 0}" aria-label="Quantity of ${esc(name)}"><button data-step="${key}" data-d="1" aria-label="More ${esc(name)}">+</button></span></div>`;
  }).join("");
}
// Refreshes prices, badges and the summary without redrawing the quantity boxes.
function update() {
  const { p, sel } = page, have = count(p.id), now = chosenTotal(), all = have + now;
  const steps = [[minQty(p), p.cny], ...(p.tiers || [])];
  const active = steps.reduce((best, s, n) => (all >= s[0] ? n : best), 0);
  $("tiers").innerHTML = priced(p) ? `<div class="on"><b>${cardPrice(p)}</b></div>` : steps.map(([n, c], i) => `<div class="${i === active && steps.length > 1 ? "on" : ""}"><b>${vague(p) ? "From " : ""}${money(ghs(c))}</b>${steps.length > 1 ? `<span>${steps[i + 1] ? `${n} to ${steps[i + 1][0] - 1}` : `${n} or more`} ${p.unit || "pieces"}</span>` : ""}</div>`).join("");
  for (const e of $("product").querySelectorAll("[data-label]")) e.textContent = sel[Number(e.dataset.label)];
  for (const b of $("product").querySelectorAll("[data-pick]")) {
    const [n, i] = b.dataset.pick.split(":").map(Number), v = optsOf(p)[n].values[i];
    b.setAttribute("aria-pressed", sel[n] === v);
    const total = picks().reduce((s, x) => s + (x.sel[n] === v ? x.n : 0), 0), badge = b.querySelector("b");
    badge.hidden = !total; badge.textContent = total;
  }
  for (const e of $("rows").querySelectorAll("[data-each]")) e.textContent = money(ghs(unitCny(p, e.dataset.each.split("|"), all || minQty(p))));
  const sum = picks().reduce((s, x) => s + ghs(unitCny(p, x.sel, all)) * x.n, 0), need = minQty(p) - all;
  $("summary").innerHTML = `${now && optsOf(p).length ? `<ul>${picks().map((x) => `<li>${esc(x.sel.join(", "))} <b>x${x.n}</b></li>`).join("")}</ul>` : ""}
    <div class="tot"><span>${now} selected</span><span>${now && vague(p) ? "From " : ""}${money(sum)}</span></div>
    ${now && need > 0 ? `<p class="hint">Add ${need} more to reach the supplier minimum of ${units(p)}.</p>` : ""}
    <button class="btn gold" id="addAll"${now && need <= 0 ? "" : " disabled"}>Add to cart</button>
    ${have ? `<p class="hint">${have} already in your cart. <button class="linkish" id="viewCart">View cart</button></p>` : ""}`;
}
function setQty(key, n) { page.qty[key] = Math.max(0, Math.min(99999, Math.floor(n) || 0)); }
$("product").addEventListener("click", (e) => {
  const t = e.target.closest("button"); if (!t || !page) return;
  if (t.dataset.photo) showBig(t.dataset.photo);
  else if (t.dataset.pick) {
    const [n, i] = t.dataset.pick.split(":").map(Number);
    page.sel[n] = optsOf(page.p)[n].values[i];
    if (n === 0 && page.p.pics) showBig(picFor(page.p, page.sel[0]) || cardImg(page.p));
    renderRows(); update();
  } else if (t.dataset.step != null) {
    const key = t.dataset.step; setQty(key, (page.qty[key] || 0) + Number(t.dataset.d));
    t.parentElement.querySelector("input").value = page.qty[key]; update();
  } else if (t.id === "addAll") {
    for (const x of picks()) {
      const l = cart.find((c) => c.id === page.p.id && (c.sel || []).join("|") === x.sel.join("|"));
      if (l) l.qty += x.n; else cart.push({ id: page.p.id, qty: x.n, ship: "Air", ...(x.sel.length ? { sel: x.sel } : {}) });
    }
    page.qty = {}; save(); renderCart(); renderRows(); update(); renderGrid(); open(true);
  } else if (t.id === "viewCart") open(true);
});
$("product").addEventListener("input", (e) => { if (e.target.dataset.key != null) { setQty(e.target.dataset.key, Number(e.target.value)); update(); } });

// #/p/ID shows one product, anything else shows the shop.
function route() {
  const m = location.hash.match(/^#\/p\/(\d+)$/), p = m && item(Number(m[1])), shown = !!p, left = !!page;
  if (shown && !left) shopY = window.scrollY;
  for (const s of document.querySelectorAll("main > section")) s.hidden = (s.id === "product") !== shown;
  open(false);
  if (shown) { openProduct(p); window.scrollTo(0, 0); return; }
  page = null;
  const target = location.hash.length > 1 && !m && $(location.hash.slice(1));
  if (left && location.hash === "#shop" && shopY) window.scrollTo(0, shopY);
  else if (target) target.scrollIntoView();
}
window.addEventListener("hashchange", route);

// ---- cart ----
const open = (v) => { $("drawer").hidden = !v; $("scrim").hidden = !v; if (v) renderCart(); };
$("openCart").onclick = () => open(true);
$("closeCart").onclick = () => open(false);
$("scrim").onclick = () => open(false);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") open(false); });
const total = () => cart.reduce((s, l) => s + unit(l) * l.qty, 0);
const unsure = () => cart.some((l) => vague(item(l.id)));
const wa = (text) => S.whatsappNumber ? `https://wa.me/${S.whatsappNumber}?text=${encodeURIComponent(text)}` : "";

function renderCart() {
  $("cartCount").textContent = cart.reduce((s, l) => s + l.qty, 0);
  if (!cart.length) { $("cartBody").innerHTML = `<p>Your cart is empty.</p><a class="btn" href="#shop" id="goShop">Browse items</a>`; return; }
  $("cartBody").innerHTML = cart.map((l, i) => { const p = item(l.id), boxes = textBoxes(p); return `
    <div class="line"><span class="nm">${cardImg(p) ? `<img class="mini${cutClass(p)}" referrerpolicy="no-referrer" alt="" src="${esc((p.pics && l.sel && p.pics[l.sel[0]]) ? src(p.pics[l.sel[0]]) : cardImg(p))}">` : ""}${esc(p.name)}</span><span class="pr">${vague(p) ? "From " : ""}${money(unit(l) * l.qty)}</span>${optsOf(p).length ? `<span class="hint">${esc(picked(p, l))}</span>` : ""}${p.tiers ? `<span class="hint">${money(unit(l))} each. ${tierText(p)}</span>` : ""}
      <div class="ctl">
        <span class="qty"><button data-q="${i}:-1" aria-label="Fewer"${l.qty <= 1 || count(l.id) <= minQty(p) ? " disabled" : ""}>&minus;</button><span>${l.qty}</span><button data-q="${i}:1" aria-label="More">+</button></span>
        <label>Ship by <select data-s="${i}"><option${l.ship === "Air" ? " selected" : ""}>Air</option><option${l.ship === "Sea" ? " selected" : ""}>Sea</option></select></label>
        <button class="rm" data-r="${i}">Remove</button></div>${boxes.length ? `<div class="opts">${boxes.map((x) => opt(i, l, ...x)).join("")}</div>${l.qty > 1 ? `<span class="hint">Mixing sizes or colours? List them all, e.g. 1 M, 1 L.</span>` : ""}` : ""}${minQty(p) > 1 ? `<span class="hint">Supplier minimum: ${units(p)}${count(l.id) < minQty(p) ? `. Add ${minQty(p) - count(l.id)} more to order.` : ""}</span>` : ""}</div>`; }).join("") + `
    <div class="tot"><span>Items total</span><span>${from({ from: unsure() })}${money(total())}</span></div>
    <p class="hint">Shipping and any customs duty are not included. We quote them once your items are on the way. Air is faster; Sea is cheaper for bulky items.</p>
    <form id="co" class="form"><label>Your name<input id="cn" required autocomplete="name"></label>
      <label>Your phone number<input id="cp" required type="tel" autocomplete="tel"></label>
      <label>How will you get your order?<select id="cg" required><option value="">Choose one</option>${S.locations.map((l) => `<option>Collect at ${esc(l.name)}</option>`).join("")}<option value="Delivery">Delivery (transport service fee applies)</option></select></label>
      <label id="townBox" hidden>Your town and area<input id="ct"></label>
      <button class="btn gold" type="submit">Place order</button></form><div id="result"></div>`;
}
$("cartBody").addEventListener("click", (e) => {
  const t = e.target;
  if (t.id === "goShop") return open(false);
  if (t.dataset.q) { const [i, d] = t.dataset.q.split(":").map(Number); cart[i].qty = Math.max(1, cart[i].qty + d); }
  else if (t.dataset.r) cart.splice(Number(t.dataset.r), 1);
  else return;
  save(); renderCart(); renderGrid(); if (page) update();
});
$("cartBody").addEventListener("change", (e) => {
  if (e.target.id === "cg") { const d = e.target.value === "Delivery"; $("townBox").hidden = !d; $("ct").required = d; return; }
  if (e.target.dataset.s) { cart[Number(e.target.dataset.s)].ship = e.target.value; save(); } });
// Saved as the customer types, so changing the quantity does not clear it.
$("cartBody").addEventListener("input", (e) => {
  if (!e.target.dataset.opt) return;
  const [i, key] = e.target.dataset.opt.split(":");
  cart[Number(i)][key] = e.target.value; save(); });
$("cartBody").addEventListener("submit", (e) => {
  e.preventDefault();
  const low = short();
  if (low) { const p = item(low.id); $("result").innerHTML = `<div class="done"><p>${esc(p.name)} has a supplier minimum of ${units(p)}. Please add ${minQty(p) - count(p.id)} more, or remove it.</p></div>`; return; }
  const d = new Date(), code = `RC-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${Math.floor(100 + Math.random() * 900)}`;
  const lines = cart.map((l) => { const p = item(l.id), words = textBoxes(p).map(([key, label]) => `${label}: ${(l[key] || "").trim()}`);
    if (optsOf(p).length) words.unshift(picked(p, l));
    return `- ${p.name} x${l.qty} (${l.ship}) ${vague(p) ? "From " : ""}${money(unit(l) * l.qty)}${words.length ? `\n  ${words.join(" | ")}` : ""}`; }).join("\n");
  const msg = `New order ${code}\nName: ${$("cn").value}\nPhone: ${$("cp").value}\n${$("cg").value === "Delivery" ? `Delivery to: ${$("ct").value}` : $("cg").value}\n${lines}\nItems total: ${from({ from: unsure() })}${money(total())}\n${unsure() ? "Please confirm the final price before I pay.\n" : ""}(Shipping fee is not included, it is quoted separately)`;
  const link = wa(msg), pay = unsure() ? `Some prices depend on the version. Please wait for us to confirm your total on WhatsApp <b>before you pay</b>. Your payment reference will be <code>${code}</code>.` : S.momoNumber ? `Send <b>${money(total())}</b> by Mobile Money to <b>${esc(S.momoNumber)}</b>${S.momoName ? ` (${esc(S.momoName)})` : ""}. Use <code>${code}</code> as the reference.` : `Payment details will be sent to you on WhatsApp. Quote <code>${code}</code>.`;
  $("result").innerHTML = `<div class="done"><p>Your order code is <code>${code}</code></p><p>${pay}</p>
    ${link ? `<a class="btn gold" href="${link}" target="_blank" rel="noopener">Send order on WhatsApp</a>` : `<p><b>WhatsApp number not set yet.</b> Copy this message and send it to us:</p><pre style="white-space:pre-wrap">${esc(msg)}</pre>`}
    <p class="hint">Your order is only confirmed once we reply on WhatsApp.</p></div>`;
});

// ---- custom request ----
$("reqForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = `Item request from ${$("reqName").value}:\n${$("reqText").value}${$("reqLink").value ? "\nLink: " + $("reqLink").value : ""}`;
  const link = wa(msg);
  if (link) window.open(link, "_blank", "noopener");
  else alert("WhatsApp number is not set yet. Please try again soon.");
});

// ---- bulk sourcing consultation ----
$("bulkBtn").href = wa("Hello RichClan Mall, I would like to book a bulk sourcing consultation.\n\n1. My niche or products: \n2. My estimated budget (GHS or USD): \n3. Air cargo (7 to 14 business days) or sea cargo (45 to 60 days): \n4. My location in Ghana: ") || "#sourcing";

// ---- footer and boot ----
$("hours").textContent = $("hours2").textContent = $("hours3").textContent = S.hours;
$("where").innerHTML = S.locations.map((l) => esc(l.name)).join("<br>");
$("places").innerHTML = S.locations.map((l) => `<li><b>${esc(l.name)}</b>${esc(l.detail)}</li>`).join("");
$("contact").innerHTML = S.whatsappNumber ? `<a href="https://wa.me/${esc(S.whatsappNumber)}">Chat on WhatsApp</a>` : "WhatsApp: coming soon";
renderChips(); renderGrid(); renderCart(); route();
}
