/* ============================================================
   EDIT BAGIAN INI SAJA untuk menyesuaikan website per klien.
   Tidak perlu menyentuh index.html atau style.css (kecuali warna).
   ============================================================ */
const CONFIG = {
  name: "Rapi Barbershop",
  eyebrow: "Potong Rambut Pria • Sidoarjo",
  headline: "Rambut rapi, percaya diri naik. Booking tanpa antre.",
  subheadline: "Barber berpengalaman, alat steril, dan hasil sesuai permintaan. Pilih jam lewat WhatsApp, datang, langsung dilayani.",
  whatsapp: "6281234567890",
  phoneDisplay: "0812-3456-7890",
  waMessage: "Halo, saya ingin booking potong rambut.",
  instagram: "rapibarbershop",
  address: "Jl. Contoh No. 8, Sidoarjo, Jawa Timur",
  hours: "Setiap hari, 10.00–21.00",
  mapQuery: "Sidoarjo",

  features: [
    { icon: "📅", title: "Booking via WA", text: "Pilih jam sendiri, tidak perlu menunggu lama." },
    { icon: "🧼", title: "Alat Steril", text: "Peralatan dibersihkan setiap selesai pelanggan." },
    { icon: "💈", title: "Barber Berpengalaman", text: "Paham model terbaru sampai potongan klasik." }
  ],

  services: [
    { title: "Haircut", price: "Rp 35.000", text: "Potong + cuci + styling dengan pomade." },
    { title: "Haircut + Beard", price: "Rp 50.000", text: "Potong rambut plus rapikan jenggot dan kumis." },
    { title: "Hair Coloring", price: "Mulai Rp 150.000", text: "Konsultasi warna dulu, hasil sesuai karakter." }
  ],

  testimonials: [
    { text: "Hasil potongnya rapi, barbernya ramah dan nanya model dulu. Mantap.", who: "Rizky" },
    { text: "Booking lewat WA gampang, datang langsung dilayani.", who: "Fajar" },
    { text: "Tempatnya nyaman dan bersih. Langganan sejak buka.", who: "Dimas" }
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
