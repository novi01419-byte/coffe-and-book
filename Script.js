const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80";

const MENU_DATA = {
  coffee: [
    {
      id: "cf-1",
      name: "Espresso House Blend",
      desc: "Ekstraksi espresso pekat dengan aroma cokelat panggang untuk teman baca.",
      price: 18000,
      img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "cf-2",
      name: "Kopi Susu Gula Aren",
      desc: "Espresso lembut dipadu susu segar dan gula aren asli di meja kayu hangat.",
      price: 22000,
      img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "cf-3",
      name: "Caffè Latte",
      desc: "Perpaduan espresso seimbang dengan susu steamed halus bernuansa cozy.",
      price: 24000,
      img: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "cf-4",
      name: "Cappuccino Klasik",
      desc: "Busa susu tebal yang lembut di atas espresso hangat untuk sore santai.",
      price: 23000,
      img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80"
    }
  ],
  noncoffee: [
    {
      id: "nc-1",
      name: "Matcha Latte",
      desc: "Teh hijau matcha lembut berpadu susu segar, cocok buat yang tidak ngopi.",
      price: 25000,
      img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "nc-2",
      name: "Signature Dark Chocolate",
      desc: "Cokelat hangat pekat dengan rasa manis pas menemani membaca buku.",
      price: 24000,
      img: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "nc-3",
      name: "Red Velvet Latte",
      desc: "Minuman red velvet creamy dengan sentuhan lembut di setiap tegukan.",
      price: 24000,
      img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "nc-4",
      name: "Lemon Tea Segar",
      desc: "Teh seduhan segar dengan perasan lemon yang ringan dan menyegarkan.",
      price: 19000,
      img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80"
    }
  ],
  sweet: [
    {
      id: "sw-1",
      name: "Classic Tiramisu",
      desc: "Dessert manis berlapis krim lembut dan taburan cokelat klasik.",
      price: 28000,
      img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "sw-2",
      name: "Butter Croissant",
      desc: "Pastry manis bermentega dengan lapisan renyah di luar dan lembut di dalam.",
      price: 20000,
      img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "sw-3",
      name: "Choco Fudge Cake",
      desc: "Kue cokelat manis lembut yang pas dipadukan dengan kopi atau teh.",
      price: 27000,
      img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "sw-4",
      name: "Cinnamon Roll",
      desc: "Roti manis gulung kayu manis hangat dengan aroma rempah yang nyaman.",
      price: 23000,
      img: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=600&q=80"
    }
  ],
  savory: [
    {
      id: "sv-1",
      name: "Garlic Cheese Bread",
      desc: "Roti asin gurih panggang dengan lelehan keju dan aroma bawang putih.",
      price: 22000,
      img: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "sv-2",
      name: "Crispy French Fries",
      desc: "Kentang goreng asin gurih yang renyah untuk camilan santai.",
      price: 20000,
      img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "sv-3",
      name: "Savory Puff Pastry",
      desc: "Pastry asin gurih berlapis dengan isian hangat yang mengenyangkan.",
      price: 25000,
      img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "sv-4",
      name: "Cheesy Toast Bite",
      desc: "Roti panggang asin gurih dengan taburan keju hangat di atasnya.",
      price: 21000,
      img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80"
    }
  ]
};

const CART_KEY = "coffee_book_cart_v1";
const WHATSAPP_NUMBER = "6285281585181";

function formatRupiah(amount) {
  return "Rp" + Number(amount || 0).toLocaleString("id-ID");
}

function getAllMenuItems() {
  return [
    ...MENU_DATA.coffee,
    ...MENU_DATA.noncoffee,
    ...MENU_DATA.sweet,
    ...MENU_DATA.savory
  ];
}

function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (err) {
    // Abaikan jika penyimpanan browser dibatasi
  }
  updateCartBadge();
}

function updateCartBadge() {
  const cart = getCart();
  const totalQty = cart.reduce((total, item) => total + Number(item && item.qty ? item.qty : 0), 0);
  document.querySelectorAll(".cart-count").forEach((badge) => {
    badge.textContent = String(totalQty);
  });
}

function addToCart(productId) {
  const product = getAllMenuItems().find((item) => item.id === productId);
  if (!product) return;

  const cart = getCart();
  const found = cart.find((item) => item.id === product.id);
  if (found) {
    found.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      qty: 1
    });
  }

  saveCart(cart);
  alert(`${product.name} berhasil ditambahkan ke keranjang!`);
}

function renderMenuGrid(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = items
    .map(
      (item) => `
      <article class="product-card">
        <img
          src="${item.img}"
          alt="${item.name}"
          loading="lazy"
          onerror="this.onerror=null;this.src='${FALLBACK_IMG}';"
        >
        <div class="product-info">
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
          <div class="price">${formatRupiah(item.price)}</div>
          <button type="button" class="btn add-cart" onclick="addToCart('${item.id}')">
            Tambah ke Keranjang
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

function initMenuTabs() {
  document.querySelectorAll(".main-tab").forEach((mainBtn) => {
    mainBtn.addEventListener("click", function () {
      const targetMainId = this.dataset.main;
      if (!targetMainId) return;

      document.querySelectorAll(".main-tab").forEach((btn) => btn.classList.remove("active"));
      document.querySelectorAll(".main-panel").forEach((panel) => panel.classList.remove("active"));

      this.classList.add("active");
      const targetPanel = document.getElementById(targetMainId);
      if (targetPanel) {
        targetPanel.classList.add("active");
      }
    });
  });

  document.querySelectorAll(".sub-menu-tabs").forEach((tabGroup) => {
    tabGroup.querySelectorAll(".sub-tab").forEach((subBtn) => {
      subBtn.addEventListener("click", function () {
        const targetSubId = this.dataset.target;
        if (!targetSubId) return;

        const mainPanel = tabGroup.closest(".main-panel");
        tabGroup.querySelectorAll(".sub-tab").forEach((btn) => btn.classList.remove("active"));
        if (mainPanel) {
          mainPanel.querySelectorAll(".sub-panel").forEach((panel) => panel.classList.remove("active"));
        }

        this.classList.add("active");
        const targetSubPanel = document.getElementById(targetSubId);
        if (targetSubPanel) {
          targetSubPanel.classList.add("active");
        }
      });
    });
  });
}

function changeQty(productId, delta) {
  const cart = getCart();
  const idx = cart.findIndex((item) => item.id === productId);
  if (idx === -1) return;

  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart(cart);
  renderCartPage();
}

function removeItem(productId) {
  const cart = getCart().filter((item) => item.id !== productId);
  saveCart(cart);
  renderCartPage();
}

function renderCartPage() {
  const cartContainer = document.getElementById("cart-items");
  const subtotalEl = document.getElementById("subtotal");
  if (!cartContainer || !subtotalEl) return;

  const cart = getCart();
  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="empty-cart">
        <h2>Keranjangmu masih kosong</h2>
        <p>Yuk pilih menu kopi, non-kopi, atau dessert favoritmu.</p>
        <a href="menu.html" class="btn">Lihat Menu</a>
      </div>
    `;
    subtotalEl.textContent = formatRupiah(0);
    return;
  }

  let subtotal = 0;
  cartContainer.innerHTML = cart
    .map((item) => {
      const totalItem = Number(item.price || 0) * Number(item.qty || 0);
      subtotal += totalItem;
      return `
        <div class="cart-item">
          <img
            src="${item.img}"
            alt="${item.name}"
            onerror="this.onerror=null;this.src='${FALLBACK_IMG}';"
          >
          <div style="flex:1;">
            <h3>${item.name}</h3>
            <p>${formatRupiah(item.price)} x ${item.qty} = <strong>${formatRupiah(totalItem)}</strong></p>
            <div>
              <button type="button" onclick="changeQty('${item.id}', -1)">-</button>
              <button type="button" onclick="changeQty('${item.id}', 1)">+</button>
              <button type="button" onclick="removeItem('${item.id}')">Hapus</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  subtotalEl.textContent = formatRupiah(subtotal);
}

function checkout() {
  const cart = getCart();
  if (cart.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  const orderType = document.getElementById("order-type")?.value || "-";
  const name = document.getElementById("customer-name")?.value.trim() || "-";
  const address = document.getElementById("customer-address")?.value.trim() || "-";

  let subtotal = 0;
  const itemLines = cart.map((item, i) => {
    const lineTotal = Number(item.price || 0) * Number(item.qty || 0);
    subtotal += lineTotal;
    return `${i + 1}. ${item.name} (${item.qty}x) - ${formatRupiah(lineTotal)}`;
  });

  const text = [
    "Halo *Coffee & Book*, saya mau pesan:",
    "",
    ...itemLines,
    "",
    `Subtotal: *${formatRupiah(subtotal)}*`,
    `Metode: ${orderType}`,
    `Nama: ${name}`,
    `Alamat/Catatan: ${address}`
  ].join("\n");

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  renderMenuGrid("coffee-menu", MENU_DATA.coffee);
  renderMenuGrid("noncoffee-menu", MENU_DATA.noncoffee);
  renderMenuGrid("sweet-menu", MENU_DATA.sweet);
  renderMenuGrid("savory-menu", MENU_DATA.savory);
  initMenuTabs();
  renderCartPage();
});