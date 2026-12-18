/* ============================================================
   EDIT BAGIAN INI SAJA untuk menyesuaikan website per klien.
   Tidak perlu menyentuh index.html atau style.css (kecuali warna).
   ============================================================ */
const CONFIG = {
  name: "Kilat Laundry",
  eyebrow: "Laundry Kiloan & Satuan • Sidoarjo",
  headline: "Cucian bersih, wangi, dan siap diambil dalam 24 jam",
  subheadline: "Antar-jemput gratis untuk area sekitar. Tidak perlu repot menjemur, tinggal chat dan cucian dijemput.",
  whatsapp: "6281234567890",
  phoneDisplay: "0812-3456-7890",
  waMessage: "Halo, saya ingin laundry. Bisa dijemput?",
  instagram: "kilatlaundry",
  address: "Jl. Contoh No. 5, Sidoarjo, Jawa Timur",
  hours: "Senin–Sabtu, 07.00–20.00",
  mapQuery: "Sidoarjo",

  features: [
    { icon: "⚡", title: "Selesai 24 Jam", text: "Layanan express tersedia, cocok saat butuh cepat." },
    { icon: "🚚", title: "Antar-Jemput Gratis", text: "Minimal 5 kg untuk area sekitar outlet." },
    { icon: "🌸", title: "Wangi Tahan Lama", text: "Deterjen dan pelembut berkualitas, aman untuk kulit." }
  ],

  services: [
    { title: "Cuci Setrika Kiloan", price: "Rp 7.000/kg", text: "Estimasi 2 hari, rapi dan dilipat." },
    { title: "Express 24 Jam", price: "Rp 10.000/kg", text: "Selesai hari berikutnya, prioritas antrean." },
    { title: "Bed Cover & Selimut", price: "Rp 25.000/pcs", text: "Cuci bersih, kering sempurna, tanpa bau apek." }
  ],

  testimonials: [
    { text: "Cucian wangi dan rapi, jemputnya tepat waktu. Sangat membantu karena saya kerja seharian.", who: "Mbak Dita" },
    { text: "Harga jelas, tidak ada biaya tambahan. Sudah langganan 1 tahun.", who: "Pak Hendra" },
    { text: "Bed cover jadi bersih lagi, terima kasih!", who: "Bu Yuni" }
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
