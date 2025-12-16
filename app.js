const products = [
  {
    id: 1,
    title: "Arabika",
    subtitle:
      "Biji kopi Arabika populer karena rasa lembut, kaya nuansa, dan tingkat keasaman nyaman.",
    price: 27500,
    rating: 4.8,
    image:
      "https://media.istockphoto.com/id/1195093553/id/foto/biji-kopi-arabika-panggang-coklat-dan-hitam-biji-kopi-panggang-tumbuk-adalah-bahan-espresso.jpg?s=170667a&w=0&k=20&c=5GH5I41U0VLfqIZMCqflsqA3_KtQAaVOm29aguM_aU8=",
  },
  {
    id: 2,
    title: "Robusta",
    subtitle:
      "Profil rasa kuat, berani, serta kadar kafein lebih tinggi. Cocok untuk espresso.",
    price: 37500,
    rating: 4.9,
    image:
      "https://1.bp.blogspot.com/-fG9GhClhfw4/XqnS40ad3RI/AAAAAAAAGW4/KghoGqPAcswPRejRzbEeFzzf6I57LllkQCLcBGAsYHQ/s1600/89439593_110288100592772_7966673711375843328_o.jpg",
  },
  {
    id: 3,
    title: "Liberika",
    subtitle:
      "Aroma nangka khas dan rasa 'smoky'. Pilihan unik bagi petualang rasa.",
    price: 45000,
    rating: 4.5,
    image: "https://nakny.id/wp-content/uploads/2025/11/Liberica-Coffee.webp",
  },
  {
    id: 4,
    title: "Excelsa",
    subtitle:
      "Rasa asam buah segar dan kompleks. Memberikan dimensi baru pada blend kopi.",
    price: 52500,
    rating: 4.7,
    image: "https://nakny.id/wp-content/uploads/2025/11/Excelsa-Coffee.webp",
  },
  {
    id: 5,
    title: "Typica",
    subtitle:
      "Leluhur kopi Arabika dengan rasa bersih, manis, dan body yang sangat baik.",
    price: 65000,
    rating: 4.9,
    image:
      "https://tse3.mm.bing.net/th/id/OIP.cn5NQLNYnsbaLqKVR-gEQgHaFh?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 6,
    title: "Bourbon",
    subtitle:
      "Rasa manis seperti karamel dan buah-buahan. Salah satu varietas Arabika terbaik.",
    price: 72500,
    rating: 4.6,
    image:
      "https://akcdn.detik.net.id/community/media/visual/2023/12/08/menggiling-biji-kopi.jpeg?w=700&q=90",
  },
  {
    id: 7,
    title: "Gayo",
    subtitle:
      "Kopi Gayo varietas Arabika unggulan dari Aceh dengan profil seimbang antara manis dan asam.",
    price: 77500,
    rating: 4.5,
    image:
      "https://azakopigayo.co.id/wp-content/uploads/2019/01/IMG_6066-e1555311834182.jpg",
  },
  {
    id: 8,
    title: "Lintong",
    subtitle:
      "Kopi Lintong menawarkan karakteristik body tebal dan profil rasa kaya dengan sentuhan rempah.",
    price: 82500,
    rating: 4.8,
    image:
      "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//101/MTA-52364567/sutoyo-coffee_kopi-arabika-lintong-250-gram-biji-dan-bubuk_full02.jpg",
  },
  {
    id: 9,
    title: "Kintamani",
    subtitle:
      "Kopi Kintamani menawarkan profil rasa cerah dan ringan dengan keasaman segar buah sitrus.",
    price: 87500,
    rating: 5.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTgBzoufMPubhBrsVXmAIDsHBVAeMELUG4Kg&s",
  },
  {
    id: 10,
    title: "Toraja",
    subtitle:
      "Kopi Toraja dikenal dengan profil rasa kompleks, body penuh, dan sentuhan aroma rempah.",
    price: 95000,
    rating: 4.7,
    image: "https://kopikita.id/wp-content/uploads/2024/10/unnamed-72.jpg",
  },
  {
    id: 11,
    title: "Mandailing",
    subtitle:
      "Kopi Mandailing dikenal dengan karakteristik body tebal serta aroma rempah yang kuat.",
    price: 112500,
    rating: 4.9,
    image:
      "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/110/MTA-175586744/magys_kopi-arabica-mandailing-mandheling-100-gr-biji-bubuk_full03.jpg",
  },
  {
    id: 12,
    title: "Luwak",
    subtitle:
      "Kopi Luwak diproses fermentasi alami, menghasilkan rasa halus, rendah asam, dan nuansa cokelat.",
    price: 225000,
    rating: 4.7,
    image: "https://richcreme.com/wp-content/uploads/2025/05/Header.webp",
  },
];

let cart = [];
let paymentStatus = "unpaid";

// Fungsi menampilkan Toast Notifikasi
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.innerText = message;
  toast.className = "show";
  setTimeout(function () {
    toast.className = toast.className.replace("show", "");
  }, 3000);
}

// Tambah ke Keranjang
window.addToCart = function (productId) {
  const id = parseInt(productId);
  const product = products.find((p) => p.id === id);

  if (product) {
    if (paymentStatus === "paid") {
      paymentStatus = "unpaid";
    }

    cart.push(product);
    updateCartBadge();

    showToast(`${product.title} berhasil ditambahkan!`);
  } else {
    console.error("Produk tidak ditemukan dengan ID:", productId);
  }
};

// Hapus dari Keranjang
window.removeFromCart = function (index) {
  cart.splice(index, 1);
  updateCartBadge();
  router(); 
  showToast("Item dihapus dari keranjang.");
};

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (badge) {
    badge.innerText = cart.length;
  }
}

function home() {
  let html = `<section class = "home-section">
        <div class = "home-detail">
            <h1>Kopikhe memenuhi segala kebutuhan keseharian anda</h1>
            <p>Di Kopikhe, kami percaya bahwa kopi yang sempurna dimulai dari biji yang tepat. Sebagai destinasi utama bagi para pecinta kopi, kami berkomitmen menyediakan berbagai jenis biji kopi pilihan, segar, 
                dan berkualitas tinggi yang dikurasi langsung dari sumber terbaik.
                Kami memahami bahwa kualitas tidak harus mahal. Oleh karena itu, Kopikhe hadir dengan harga yang paling bersaing, memastikan setiap orang dapat menikmati kemewahan kopi ala kafe di rumah sendiri.</p>
                <div class = "btn-con">
                    <a href="#/product" class = "btn">Lihat Product</a>
                </div>
        </div>
        <div class ="home-img">
            <img src ="kopi.png" alt ="kopi">
        </div>
    </section>
    <section class="keunggulan-section">
                <h2>Mengapa Memilih Kami?</h2>
                <div class="keunggulan-container">
                    <div class="keunggulan-card">
                        <i class="fas fa-leaf"></i> <h3>Kesegaran Terjamin</h3>
                        <p>Biji kopi kami dipanggang dalam batch kecil untuk menjamin kesegaran maksimal.</p>
                    </div>
                    <div class="keunggulan-card">
                        <i class="fas fa-tags"></i> <h3>Harga Jujur</h3>
                        <p>Kualitas premium tidak harus mahal. Kami memangkas rantai distribusi.</p>
                    </div>
                    <div class="keunggulan-card">
                        <i class="fas fa-truck-fast"></i> <h3>Pengiriman Cepat</h3>
                        <p>Pesan hari ini, kami proses hari ini. Biji Kopi Anda tiba dengan aman.</p>
                    </div>
                </div>
            </section>`;

  return html;
}
function about() {
  let html = `
            <section class="about-section">
                <div class="about-content">
                    
                    <h1>Tentang <span>Kopikhe</span></h1>
                    <p class="intro-text">
                        Kopikhe lahir dari kecintaan kami yang mendalam terhadap kopi berkualitas. 
                        Sejak didirikan pada tahun 2020, kami berkomitmen untuk menjadi destinasi utama 
                        bagi para pecinta kopi rumahan, menyediakan biji kopi pilihan yang segar dan 
                        terjangkau.
                    </p>
                    
                    <div class="mission-vision">
                        <div class="card">
                            <h2><i class="fas fa-eye" style="color:#C67C4E"></i> Visi Kami</h2>
                            <p>Menjadi penyedia kopi rumahan terkemuka di Indonesia yang dikenal karena kualitas, 
                            kesegaran, dan dedikasinya pada harga yang jujur.</p>
                        </div>

                        <div class="card">
                            <h2><i class="fas fa-bullseye" style="color:#C67C4E"></i> Misi Kami</h2>
                            <ul>
                                <li>Menyediakan biji kopi premium standar tertinggi.</li>
                                <li>Memastikan harga yang bersaing.</li>
                                <li>Menciptakan pengalaman belanja yang menyenangkan.</li>
                                <li>Mendukung petani kopi lokal.</li>
                            </ul>
                        </div>
                    </div>

                    <div class="commitment">
                        <h2>Komitmen Kami pada Kualitas</h2>
                        <div class="commitment-details">
                            <p>Setiap biji kopi yang kami tawarkan telah melalui proses seleksi ketat. 
                            Kami percaya bahwa kopi yang sempurna dimulai dari sumber yang tepat dan proses sangrai yang presisi.</p>
                        </div>
                    </div>

                    <a href="#/product" class="cta-button">Lihat Koleksi Biji Kopi</a>

                </div>
                
                <div class="about-image-side">
                    <!-- Updated Image Here -->
                    <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop" alt="Tentang Kopikhe" class="about-img">
                </div>

            </section>`;
  return html;
}

function product() {
  let gridContent = "";
  products.forEach((item) => {
    gridContent += `
                <div class="card">
                    <div class="image-wrapper">
                        <img src="${item.image}" alt="${
      item.title
    }" class="product-img">
                        <div class="rating-badge">
                            <span class="star-icon">★</span> 
                            <span>${item.rating}</span>
                        </div>
                    </div>
                    <div class="card-body">
                        <h2 class="product-title">${item.title}</h2>
                        <p class="product-subtitle">${item.subtitle}</p>
                    </div>
                    <div class="card-footer">
                        <div class="price-label">
                            <span class="currency">Rp. ${item.price.toLocaleString(
                              "id-ID"
                            )}/g</span>
                        </div>
                        <button class="add-btn" onclick="addToCart(${item.id})">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>`;
  });

  return `
            <div class="product-header">
                <h2>Pilihan Produk Terbaik</h2>
                <p>Kualitas terbaik untuk menemani hari anda</p>
            </div>
            <div class="grid-container">
                ${gridContent}
            </div>`;
}

function contact() {
  let html = `
    <section class="contact-section">
        <div class="contact-header">
            <h2>Kontak Kami</h2>
            <p>Silahkan hubungi kami melalui saluran di bawah ini</p>
        </div>
        
        <div class="contact-container">
            <a href="https://wa.me/6289767676969" target="_blank" class="contact-box">
                    <div class="icon-circle">
                        <i class="fab fa-whatsapp"></i>
                    </div>
                    <h3>WhatsApp</h3>
                    <p>0897-6767-6969</p>
                </a>

                <a href="https://instagram.com/kopikhe" target="_blank" class="contact-box">
                    <div class="icon-circle">
                        <i class="fab fa-instagram"></i>
                    </div>
                    <h3>Instagram</h3>
                    <p>@kopikhe</p>
                </a>

                <a href="mailto:kopikhe@gmail.com" class="contact-box">
                    <div class="icon-circle">
                        <i class="fas fa-envelope"></i>
                    </div>
                    <h3>Email</h3>
                    <p>kopikhe@gmail.com</p>
                </a>

                <a href="https://www.google.com/maps/search/?api=1&query=Jl.+Ahmad+Yani+No.+47+Denpasar+Utara" target="_blank" class="contact-box">
                    <div class="icon-circle">
                        <i class="fas fa-map-marker-alt"></i>
                    </div>
                    <h3>Alamat</h3>
                    <p>Jl. Ahmad Yani No. 47 <br>
                    Kec. Denpasar Utara <br>
                    Bali, Indonesia</p>
                </a>
        </div>
    </section>`;

  return html;
}

function checkout() {
  // 1. TAMPILAN SUKSES BAYAR
  if (paymentStatus === "paid") {
    return `
                <section class="checkout-section">
                    <div class="checkout-container" style="display: flex; justify-content: center; align-items: center; min-height: 50vh;">
                        <div style="background: white; padding: 50px; border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); text-align: center; max-width: 500px; width: 100%;">
                            <div style="width: 80px; height: 80px; background: #E8F5E9; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;">
                                <i class="fas fa-check" style="font-size: 40px; color: #4CAF50;"></i>
                            </div>
                            <h2 style="color: #2F2D2C; margin-bottom: 10px; font-size: 1.8rem;">Pembayaran Berhasil!</h2>
                            <p style="color: #666; margin-bottom: 30px;">Terima kasih, pesanan Anda sudah terbayar lunas.</p>
                            <button class="btn-checkout-confirm" onclick="finishShopping()" style="margin-top: 0;">Kembali Belanja</button>
                        </div>
                    </div>
                </section>`;
  }

  // 2. KERANJANG KOSONG
  if (cart.length === 0) {
    return `
                <section class="checkout-section">
                    <div class="checkout-header"><h2>Keranjang Belanja</h2></div>
                    <div class="checkout-container">
                        <div class="empty-cart">
                            <i class="fas fa-shopping-basket"></i>
                            <p>Keranjang Anda masih kosong.</p>
                            <a href="#/product" class="cta-button">Mulai Belanja</a>
                        </div>
                    </div>
                </section>`;
  }

  // 3. DAFTAR ITEM 
  let cartItemsHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    cartItemsHTML += `
                <div class="cart-item">
                    <div class="item-info">
                        <img src="${item.image}" alt="${
      item.title
    }" class="item-thumb">
                        <div class="item-text">
                            <h4>${item.title}</h4>
                            <p>${item.subtitle.substring(0, 30)}...</p>
                        </div>
                    </div>
                    <div class="item-actions">
                        <div class="item-price">Rp ${item.price.toLocaleString(
                          "id-ID"
                        )}</div>
                        <button class="btn-remove" onclick="removeFromCart(${index})" title="Hapus item">
                            <i class="fas fa-trash"></i> Hapus
                        </button>
                    </div>
                </div>`;
  });

  return `
            <section class="checkout-section">
                <div class="checkout-header">
                    <h2>Keranjang Belanja</h2>
                    <p>Periksa kembali pesanan Anda sebelum melakukan pembayaran.</p>
                </div>
                <div class="checkout-container">
                    <div class="cart-items-container">
                        <h3 class="summary-title">Item (${cart.length})</h3>
                        ${cartItemsHTML}
                    </div>
                    <div class="cart-summary">
                        <h3 class="summary-title">Ringkasan Pembayaran</h3>
                        <div class="summary-row"><span>Subtotal</span><span>Rp ${total.toLocaleString(
                          "id-ID"
                        )}</span></div>
                        <div class="summary-row"><span>Pajak (10%)</span><span>Rp ${(
                          total * 0.1
                        ).toLocaleString("id-ID")}</span></div>
                        <div class="summary-row total"><span>Total Akhir</span><span>Rp ${(
                          total * 1.1
                        ).toLocaleString("id-ID")}</span></div>
                        
                        <button class="btn-checkout-confirm" onclick="processPayment()">Bayar Sekarang</button>
                        
                        <!-- TOMBOL TAMBAH BARANG LAGI -->
                        <a href="#/product" class="btn-continue-shopping">
                            <i class="fas fa-plus"></i> Tambah Barang Lagi
                        </a>
                    </div>
                </div>
            </section>`;
}

// --- ROUTER SYSTEM ---
const routes = {
  "/home": home,
  "/about": about,
  "/contact": contact,
  "/product": product,
  "/checkout": checkout,
};

function router() {
  const hash = window.location.hash || "#/home";
  const path = hash.replace("#", "");

  // Render content
  const renderFn = routes[path] || routes["/home"];
  document.getElementById("app").innerHTML = renderFn();

  // Update Active State
  document.querySelectorAll(".navbar a").forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + path) {
      link.classList.add("active");
    }
  });

  // Update Cart Icon Active State
  const cartIcon = document.querySelector(".cart-icon");
  if (path === "/checkout") {
    cartIcon.style.color = "#C67C4E";
  } else {
    cartIcon.style.color = "#2F2D2C";
  }

  window.scrollTo(0, 0);
}

// --- PAYMENT ACTIONS ---
window.processPayment = function () {
  const btn = document.querySelector(".btn-checkout-confirm");
  if (btn) {
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memproses...';
    btn.disabled = true;
  }

  setTimeout(() => {
    paymentStatus = "paid";
    cart = [];
    updateCartBadge();
    router();
  }, 1000);
};

window.finishShopping = function () {
  paymentStatus = "unpaid";
  window.location.hash = "#/product";
};

window.addEventListener("load", router);
window.addEventListener("hashchange", router);
