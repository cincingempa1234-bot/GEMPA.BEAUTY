function buatIlustrasiSunscreen(merek, spf, warnaLatar, warnaTube, warnaAksen) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
      <rect width="600" height="450" fill="${warnaLatar}"/>
      <ellipse cx="300" cy="235" rx="150" ry="130" fill="#ffffff" opacity="0.65"/>
      <rect x="255" y="68" width="90" height="42" rx="10" fill="${warnaAksen}"/>
      <path d="M235 110 H365 L350 355 Q348 372 330 372 H270 Q252 372 250 355 Z" fill="${warnaTube}" stroke="#2C3E35" stroke-width="4"/>
      <rect x="254" y="172" width="92" height="128" rx="14" fill="#ffffff" opacity="0.94"/>
      <text x="300" y="212" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#2C3E35" text-anchor="middle">${merek}</text>
      <text x="300" y="240" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="${warnaAksen}" text-anchor="middle">SUNSCREEN</text>
      <text x="300" y="266" font-family="Arial, sans-serif" font-size="12" fill="#2C3E35" text-anchor="middle">${spf}</text>
    </svg>
  `.trim();
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const PRODUK_SUNSCREEN_10_MERK = [
  {
    id: 101,
    merek: "Wardah",
    nama: "Wardah UV Shield Essential Sunscreen Gel",
    spf: "SPF 35 PA+++",
    harga: 33800,
    foto: buatIlustrasiSunscreen("WARDAH", "SPF 35 PA+++", "#FFF7ED", "#FDBA74", "#EA580C")
  },
  {
    id: 102,
    merek: "Azarine",
    nama: "Azarine Hydrasoothe Sunscreen Gel",
    spf: "SPF 45 PA++++",
    harga: 38900,
    foto: buatIlustrasiSunscreen("AZARINE", "SPF 45 PA++++", "#ECFDF5", "#6EE7B7", "#059669")
  },
  {
    id: 103,
    merek: "Biore",
    nama: "Biore UV Aqua Rich Watery Essence",
    spf: "SPF 50+ PA++++",
    harga: 45000,
    foto: buatIlustrasiSunscreen("BIORE", "SPF 50+ PA++++", "#EFF6FF", "#93C5FD", "#2563EB")
  },
  {
    id: 104,
    merek: "Skin Aqua",
    nama: "Skin Aqua UV Moisture Gel",
    spf: "SPF 30 PA++",
    harga: 58500,
    foto: buatIlustrasiSunscreen("SKIN AQUA", "SPF 30 PA++", "#F0FDF4", "#86EFAC", "#16A34A")
  },
  {
    id: 105,
    merek: "Carasun",
    nama: "Carasun Solar Smart UV Protector",
    spf: "SPF 45 PA++++",
    harga: 45000,
    foto: buatIlustrasiSunscreen("CARASUN", "SPF 45 PA++++", "#FEFCE8", "#FDE047", "#CA8A04")
  },
  {
    id: 106,
    merek: "Facetology",
    nama: "Facetology Triple Care Sunscreen",
    spf: "SPF 40 PA+++",
    harga: 38000,
    foto: buatIlustrasiSunscreen("FACETOLOGY", "SPF 40 PA+++", "#FDF2F8", "#F9A8D4", "#DB2777")
  },
  {
    id: 107,
    merek: "Amaterasun",
    nama: "Amaterasun UV Sunscreen Serum",
    spf: "SPF 50+ PA++++",
    harga: 39000,
    foto: buatIlustrasiSunscreen("AMATERASUN", "SPF 50+ PA++++", "#FFFBEB", "#FCD34D", "#D97706")
  },
  {
    id: 108,
    merek: "Anua",
    nama: "Anua Heartleaf Silky Moisture Sunscreen",
    spf: "SPF 50+ PA++++",
    harga: 160000,
    foto: buatIlustrasiSunscreen("ANUA", "SPF 50+ PA++++", "#F0FDFA", "#5EEAD4", "#0D9488")
  },
  {
    id: 109,
    merek: "Round Lab",
    nama: "Round Lab Birch Juice Moisturizing Sunscreen",
    spf: "SPF 50+",
    harga: 175000,
    foto: buatIlustrasiSunscreen("ROUND LAB", "SPF 50+", "#F0F9FF", "#7DD3FC", "#0284C7")
  },
  {
    id: 110,
    merek: "L'Oreal Paris",
    nama: "L'Oreal Paris UV Defender Matte & Fresh",
    spf: "SPF 50+ PA++++",
    harga: 65000,
    foto: buatIlustrasiSunscreen("L'OREAL", "SPF 50+ PA++++", "#FEF2F2", "#FCA5A5", "#DC2626")
  }
];

function formatHargaIDR(nominal) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(nominal);
}

function renderSunscreenCatalog(containerId = "sunscreenGrid") {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = PRODUK_SUNSCREEN_10_MERK.map((item) => `
    <div class="bg-white rounded-2xl border border-sage overflow-hidden shadow-xs flex flex-col justify-between">
      <div>
        <div class="h-52 bg-sage/20 overflow-hidden">
          <img src="${item.foto}" alt="${item.merek} - ${item.nama}" class="w-full h-full object-cover">
        </div>
        <div class="p-4">
          <p class="text-xs font-bold uppercase tracking-wider text-emerald-800">${item.merek}</p>
          <h3 class="font-heading text-base font-bold text-charcoal mt-1">${item.nama}</h3>
          <p class="text-xs text-charcoal/60 mt-1">${item.spf}</p>
        </div>
      </div>
      <div class="px-4 pb-4 pt-2 border-t border-sage/50 flex items-center justify-between gap-2">
        <div>
          <span class="text-[11px] text-charcoal/60 block">Harga</span>
          <strong class="text-sm font-bold text-charcoal">${formatHargaIDR(item.harga)}</strong>
        </div>
        <a
          href="https://wa.me/6287783909504?text=${encodeURIComponent(`Halo Svastha Glow, saya mau pesan ${item.merek} - ${item.nama} (${formatHargaIDR(item.harga)})`)}"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-amber-400 hover:bg-amber-500 text-charcoal font-bold px-3 py-2 rounded-xl text-xs transition"
        >
          Pesan WA
        </a>
      </div>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderSunscreenCatalog();
});