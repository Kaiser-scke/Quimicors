/* ============================================
   QUIMICORS - Carrito + WhatsApp + Formulario
   ============================================ */

const WHATSAPP_NUMBER = "525516177050";

/* ---------- CARRITO DE COMPRAS ---------- */
let cart = [];

function formatMoney(n) {
  return "$" + n.toFixed(2);
}

function renderCart() {
  const list = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  const countEl = document.getElementById("cart-count");
  list.innerHTML = "";

  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    list.innerHTML = '<li class="cart-empty">Tu carrito está vacío</li>';
  }

  cart.forEach((item, i) => {
    total += item.price * item.qty;
    count += item.qty;
    const li = document.createElement("li");
    li.className = "cart-item";
    li.innerHTML = `
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <span>${formatMoney(item.price)} x ${item.qty}</span>
      </div>
      <div class="cart-item-actions">
        <button onclick="changeQty(${i}, -1)">−</button>
        <span>${item.qty}</span>
        <button onclick="changeQty(${i}, 1)">+</button>
        <button class="cart-remove" onclick="removeItem(${i})">✕</button>
      </div>
    `;
    list.appendChild(li);
  });

  totalEl.textContent = formatMoney(total);
  countEl.textContent = count;
  // El badge solo se ve si hay productos (no abre el panel)
  countEl.style.display = count > 0 ? "inline-flex" : "none";
}

function addToCart(name, price) {
  const existing = cart.find((p) => p.name === name);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  renderCart();
  // ❌ NO abrimos el carrito automáticamente.
  // Solo se almacena y actualiza el total. El usuario decide cuándo verlo.

  // Pequeña animación de feedback en el botón del carrito
  const btn = document.getElementById("cart-toggle");
  if (btn) {
    btn.classList.remove("bump");
    void btn.offsetWidth; // reinicia animación
    btn.classList.add("bump");
  }
}

function changeQty(i, delta) {
  cart[i].qty += delta;
  if (cart[i].qty <= 0) cart.splice(i, 1);
  renderCart();
}

function removeItem(i) {
  cart.splice(i, 1);
  renderCart();
}

/* ---------- ABRIR / CERRAR CARRITO ---------- */
function openCart() {
  document.getElementById("cart-panel").classList.add("open");
  document.getElementById("cart-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  document.getElementById("cart-panel").classList.remove("open");
  document.getElementById("cart-overlay").classList.remove("open");
  document.body.style.overflow = "";
}

// ✅ FUNCIÓN QUE FALTABA (la X y el botón 🛒 la llaman)
function toggleCart() {
  const panel = document.getElementById("cart-panel");
  if (panel.classList.contains("open")) {
    closeCart();
  } else {
    openCart();
  }
}

/* ---------- CHECKOUT POR WHATSAPP ---------- */
function checkoutWhatsApp() {
  if (cart.length === 0) {
    alert("Tu carrito está vacío");
    return;
  }
  let msg = "¡Hola Quimicors! Quiero realizar el siguiente pedido:%0A%0A";
  let total = 0;
  cart.forEach((item) => {
    msg += `• ${item.name} x${item.qty} - ${formatMoney(item.price * item.qty)}%0A`;
    total += item.price * item.qty;
  });
  msg += `%0A*Total: ${formatMoney(total)}*`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
}

/* ---------- FORMULARIO DE CONTACTO -> WHATSAPP ---------- */
function sendContactForm(e) {
  e.preventDefault();
  const status = document.getElementById("form-status");
  const nombre = document.getElementById("form-nombre").value.trim();
  const institucion = document.getElementById("form-institucion").value.trim();
  const correo = document.getElementById("form-correo").value.trim();
  const mensaje = document.getElementById("form-mensaje").value.trim();

  if (!nombre || !institucion || !correo || !mensaje) {
    status.className = "form-status err";
    status.textContent = "❌ Por favor completa todos los campos.";
    return false;
  }

  const texto =
    `*Nuevo contacto desde la web*%0A%0A` +
    `*Nombre:* ${nombre}%0A` +
    `*Institución:* ${institucion}%0A` +
    `*Correo:* ${correo}%0A%0A` +
    `*Mensaje:*%0A${mensaje}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURI(texto)}`, "_blank");

  status.className = "form-status ok";
  status.textContent = "✅ Abriendo WhatsApp para enviar tu mensaje a un especialista...";
  e.target.reset();
  return false;
}

/* ---------- INICIO ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderCart();

  // Cerrar carrito con tecla ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCart();
  });

  // Sombra al hacer scroll en navbar
  window.addEventListener("scroll", () => {
    const nav = document.querySelector(".navbar");
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 30);
  });
});
