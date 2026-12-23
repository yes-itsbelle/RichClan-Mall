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
const opt = (i, l, key, label, hint) => `<label>${label}<input form="co" required data-opt="${i}:${key}" value="${esc(l[key] || "")}" placeholder="${hint}" maxlength="80"></label>`;
const IMG = "https://cbu01.alicdn.com/img/ibank/";
let cat = "All", q = "", cart = [];

try { cart = JSON.parse(localStorage.getItem("rc_cart") || "[]").filter((l) => P.some((p) => p.id === l.id)); } catch (e) { cart = []; }
cart.forEach((l) => { l.qty = Math.max(l.qty, minQty(P.find((p) => p.id === l.id))); });
const save = () => { try { localStorage.setItem("rc_cart", JSON.stringify(cart)); } catch (e) {} };

// ---- shop ----
const dept = (p) => S.departments[p.cat] || p.cat;
function renderChips() {
  const cats = ["All", ...new Set([...S.departmentOrder, ...P.map(dept)])];
  $("chips").innerHTML = cats.map((c) => `<button class="chip" aria-pressed="${c === cat}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
}
const addLabel = (p) => (minQty(p) > 1 ? `Add ${minQty(p)} to cart` : "Add to cart");
function renderGrid() {
  const rank = (p) => S.departmentOrder.indexOf(dept(p));
  const list = P.filter((p) => (cat === "All" || dept(p) === cat) && p.name.toLowerCase().includes(q)).sort((a, b) => rank(a) - rank(b));
  $("grid").innerHTML = list.map((p) => `
    <article class="card">
      <div class="ph${p.tall ? " tall" : ""}${p.trim ? " trim" : ""}" data-name="${esc(p.name)}">${p.img || p.photo ? `<img loading="lazy" referrerpolicy="no-referrer" alt="${esc(p.name)}" src="${p.photo ? esc(p.photo) : `${IMG}${esc(p.img)}_460x460q100.jpg_.webp`}">` : esc(p.name)}</div>
      <div class="cb"><span class="cat">${esc(p.cat)}</span><span class="nm">${esc(p.name)}</span>
        <span class="pr">${from(p)}${money(ghs(p.cny))}</span>${p.min > 1 ? `<span class="sold">Supplier minimum: ${units(p)}</span>` : ""}${p.from ? `<span class="sold">Price depends on the version. We confirm it on WhatsApp.</span>` : ""}
        ${S.whatsappNumber ? `<a class="bulk" href="${esc(wa(`Hello RichClan Mall, I would like wholesale pricing for: ${p.name}`))}" target="_blank" rel="noopener">Buying in bulk? Ask for wholesale pricing</a>` : ""}
        <button class="btn add" data-add="${p.id}">${addLabel(p)}</button></div>
    </article>`).join("");
  $("empty").hidden = list.length > 0;
  for (const img of $("grid").querySelectorAll("img")) img.addEventListener("error", () => { img.parentElement.textContent = img.parentElement.dataset.name; });
}
$("chips").addEventListener("click", (e) => { const b = e.target.closest("[data-c]"); if (b) { cat = b.dataset.c; renderChips(); renderGrid(); } });
$("search").addEventListener("input", (e) => { q = e.target.value.trim().toLowerCase(); renderGrid(); });
$("grid").addEventListener("click", (e) => {
  const b = e.target.closest("[data-add]"); if (!b) return;
  const id = Number(b.dataset.add), l = cart.find((x) => x.id === id);
  const p = P.find((x) => x.id === id);
  if (l) l.qty++; else cart.push({ id, qty: minQty(p), ship: "Air" });
  save(); renderCart(); b.textContent = "Added"; setTimeout(() => (b.textContent = addLabel(p)), 900);
});

// ---- cart ----
const open = (v) => { $("drawer").hidden = !v; $("scrim").hidden = !v; if (v) renderCart(); };
$("openCart").onclick = () => open(true);
$("closeCart").onclick = () => open(false);
$("scrim").onclick = () => open(false);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") open(false); });
const total = () => cart.reduce((s, l) => s + ghs(P.find((p) => p.id === l.id).cny) * l.qty, 0);
const unsure = () => cart.some((l) => P.find((p) => p.id === l.id).from);
const wa = (text) => S.whatsappNumber ? `https://wa.me/${S.whatsappNumber}?text=${encodeURIComponent(text)}` : "";

function renderCart() {
  $("cartCount").textContent = cart.reduce((s, l) => s + l.qty, 0);
  if (!cart.length) { $("cartBody").innerHTML = `<p>Your cart is empty.</p><a class="btn" href="#shop" id="goShop">Browse items</a>`; return; }
  $("cartBody").innerHTML = cart.map((l, i) => { const p = P.find((x) => x.id === l.id); return `
    <div class="line"><span class="nm">${esc(p.name)}</span><span class="pr">${from(p)}${money(ghs(p.cny) * l.qty)}</span>
      <div class="ctl">
        <span class="qty"><button data-q="${i}:-1" aria-label="Fewer"${l.qty <= minQty(p) ? " disabled" : ""}>&minus;</button><span>${l.qty}</span><button data-q="${i}:1" aria-label="More">+</button></span>
        <label>Ship by <select data-s="${i}"><option${l.ship === "Air" ? " selected" : ""}>Air</option><option${l.ship === "Sea" ? " selected" : ""}>Sea</option></select></label>
        <button class="rm" data-r="${i}">Remove</button></div>${wears(p) ? `<div class="opts">${opt(i, l, "size", "Size", "e.g. L or 42")}${opt(i, l, "colour", "Colour", "e.g. red, or as in photo")}</div>${l.qty > 1 ? `<span class="hint">Mixing sizes or colours? List them all, e.g. 1 M, 1 L.</span>` : ""}` : ""}${minQty(p) > 1 ? `<span class="hint">Supplier minimum: ${units(p)}</span>` : ""}</div>`; }).join("") + `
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
  if (t.dataset.q) { const [i, d] = t.dataset.q.split(":").map(Number); cart[i].qty = Math.max(minQty(P.find((p) => p.id === cart[i].id)), cart[i].qty + d); }
  else if (t.dataset.r) cart.splice(Number(t.dataset.r), 1);
  else return;
  save(); renderCart();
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
  const d = new Date(), code = `RC-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${Math.floor(100 + Math.random() * 900)}`;
  const lines = cart.map((l) => { const p = P.find((x) => x.id === l.id); return `- ${p.name} x${l.qty} (${l.ship}) ${from(p)}${money(ghs(p.cny) * l.qty)}${wears(p) ? `\n  Size: ${(l.size || "").trim()} | Colour: ${(l.colour || "").trim()}` : ""}`; }).join("\n");
  const msg = `New order ${code}\nName: ${$("cn").value}\nPhone: ${$("cp").value}\n${$("cg").value === "Delivery" ? `Delivery to: ${$("ct").value}` : $("cg").value}\n${lines}\nItems total: ${from({ from: unsure() })}${money(total())}\n${unsure() ? "Please confirm the final price before I pay.\n" : ""}(Shipping quoted separately)`;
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
renderChips(); renderGrid(); renderCart();
}
