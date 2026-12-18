/* ============================================================
   EDIT BAGIAN INI SAJA untuk menyesuaikan website per klien.
   Tidak perlu menyentuh index.html atau style.css (kecuali warna).
   ============================================================ */
const CONFIG = {
  name: "Warung Contoh",
  eyebrow: "Masakan Rumahan • Sidoarjo",
  headline: "Masakan rumahan segar, diantar sampai depan pintu",
  subheadline: "Dimasak setiap pagi dengan bahan pilihan. Pesan untuk makan siang, arisan, atau acara keluarga.",
  whatsapp: "6281234567890",           // format internasional, tanpa + dan tanpa 0 di depan
  phoneDisplay: "0812-3456-7890",
  waMessage: "Halo, saya ingin memesan.", // teks otomatis saat chat dibuka
  instagram: "namausaha",              // tanpa @
  address: "Jl. Contoh No. 12, Sidoarjo, Jawa Timur",
  hours: "Setiap hari, 08.00–20.00",
  mapQuery: "Sidoarjo",                // alamat/nama tempat untuk Google Maps

  features: [
    { icon: "🥬", title: "Bahan Segar", text: "Dibeli setiap pagi, tanpa pengawet." },
    { icon: "🚚", title: "Antar Cepat", text: "Gratis ongkir area sekitar, pesanan sampai tepat waktu." },
    { icon: "💰", title: "Harga Bersahabat", text: "Porsi pas, harga jujur, cocok untuk semua kalangan." }
  ],

  services: [
    { title: "Nasi Box", price: "Rp 25.000", text: "Nasi, lauk, sayur, dan kerupuk. Minimal 10 box." },
    { title: "Paket Arisan", price: "Rp 350.000", text: "Untuk 15 orang, dengan 4 menu pilihan." },
    { title: "Katering Acara", price: "Hubungi kami", text: "Menu menyesuaikan jumlah tamu dan anggaran." }
  ],

  testimonials: [
    { text: "Rasanya enak, pengantaran tepat waktu. Sudah langganan untuk arisan.", who: "Bu Sari" },
    { text: "Porsinya pas dan harganya masuk akal. Recommended!", who: "Pak Andi" },
    { text: "Pelayanan ramah, pesan mendadak pun dilayani.", who: "Mbak Rina" }
  ]
};

/* ===================== Kode di bawah ini tidak perlu diubah ===================== */
const waLink = (msg = CONFIG.waMessage) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Teks
document.querySelectorAll("[data-bind]").forEach(el => {
  const key = el.dataset.bind;
  if (key === "instagram") el.textContent = "@" + CONFIG.instagram;
  else if (CONFIG[key]) el.textContent = CONFIG[key];
});
document.title = `${CONFIG.name} — ${CONFIG.headline}`;

// Link WhatsApp & Instagram
document.querySelectorAll("[data-wa]").forEach(a => { a.href = waLink(); a.target = "_blank"; a.rel = "noopener"; });
document.querySelectorAll("[data-ig]").forEach(a => { a.href = `https://instagram.com/${CONFIG.instagram}`; a.target = "_blank"; a.rel = "noopener"; });

// Kartu
document.getElementById("features").innerHTML = CONFIG.features.map(f =>
  `<div class="card"><div class="icon">${esc(f.icon)}</div><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div>`).join("");

document.getElementById("services").innerHTML = CONFIG.services.map(s =>
  `<div class="card"><h3>${esc(s.title)}</h3><div class="price">${esc(s.price)}</div><p>${esc(s.text)}</p>
   <a class="btn" target="_blank" rel="noopener" href="${waLink(`Halo, saya ingin pesan ${s.title}.`)}">Pesan</a></div>`).join("");

document.getElementById("testimonials").innerHTML = CONFIG.testimonials.map(t =>
  `<div class="card"><p class="quote">“${esc(t.text)}”</p><p class="who">— ${esc(t.who)}</p></div>`).join("");

// Peta
document.getElementById("map").src =
  `https://www.google.com/maps?q=${encodeURIComponent(CONFIG.mapQuery)}&output=embed`;

// Footer & menu mobile
document.getElementById("year").textContent = new Date().getFullYear();
const burger = document.querySelector(".burger"), menu = document.getElementById("menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
