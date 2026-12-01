// Нэвтрээгүй бол шууд login.html хуудас руу буцаах шалгалт
const initialAuth = JSON.parse(localStorage.getItem('gg_store_auth'));
if (!initialAuth || !initialAuth.isLoggedIn) {
  window.location.href = 'login.html';
}

const GAMES_DATA = {
  featured: [
    {
      id: 1,
      badge: "ОНЦЛОХ ТОГЛООМ",
      title: "CYBERPUNK 2077",
      description: "Неон гэрэлт Night City-д тавтай морил. Дүрмийг эвдэж, өөрийн түүхийг бич.",
      platform: "PC / Steam",
      price: 79900,
      banner: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=1400&q=80"
    },
    {
      id: 2,
      badge: "ОНЦЛОХ ТОГЛООМ",
      title: "ELDEN RING",
      description: "Харанхуй уран зөгнөлт ертөнцөөр аялж, Elden Lord болох замналаа эхлүүл.",
      platform: "PlayStation",
      price: 159900,
      banner: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1400&q=80"
    },
    {
      id: 6,
      badge: "ОНЦЛОХ ТОГЛООМ",
      title: "GOD OF WAR RAGNARÖK",
      description: "Кратос болон Атреус нарын Нордикийн есөн ертөнцөөр хийх баатарлаг аялал.",
      platform: "PlayStation",
      price: 169900,
      banner: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1400&q=80"
    }
  ],
  games: [
    {
      id: 1,
      title: "Cyberpunk 2077",
      genre: "ACTION RPG",
      platform: "PC / Steam",
      category: "PC",
      price: 79900,
      image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=600&q=80",
      description: "Ирээдүйн Night City хотод өрнөх нээлттэй ертөнцийн тулаант RPG тоглоом."
    },
    {
      id: 2,
      title: "Elden Ring",
      genre: "ACTION RPG",
      platform: "PlayStation",
      category: "PlayStation",
      price: 159900,
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80",
      description: "FromSoftware болон George R.R. Martin нарын хамтын бүтээл."
    },
    {
      id: 3,
      title: "Forza Horizon 5",
      genre: "УРАЛДААН",
      platform: "Xbox",
      category: "Xbox",
      price: 119900,
      image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=600&q=80",
      description: "Мексикийн үзэсгэлэнт байгальд дэлхийн шилдэг автомашинуудаар уралд."
    },
    {
      id: 4,
      title: "Red Dead Redemption 2",
      genre: "АДАЛ ЯВДАЛ",
      platform: "PC / Steam",
      category: "PC",
      price: 89900,
      image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80",
      description: "1899 оны Америкийн зэрлэг барууны амьдралыг харуулсан шилдэг бүтээл."
    },
    {
      id: 5,
      title: "Baldur's Gate 3",
      genre: "RPG",
      platform: "PC / Steam",
      category: "PC",
      price: 149900,
      image: "https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?auto=format&fit=crop&w=600&q=80",
      description: "Dungeons & Dragons ертөнцөд суурилсан оны шилдэг RPG тоглоом."
    },
    {
      id: 6,
      title: "God of War Ragnarök",
      genre: "АДАЛ ЯВДАЛ",
      platform: "PlayStation",
      category: "PlayStation",
      price: 169900,
      image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=600&q=80",
      description: "Нордикийн домогт ертөнц дэх эцэг хүү хоёрын тулаан ба адал явдал."
    },
    {
      id: 7,
      title: "Hogwarts Legacy",
      genre: "RPG",
      platform: "Xbox",
      category: "Xbox",
      price: 109900,
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
      description: "1800-аад оны Хогвартс шидтэний сургуульд өөрийн түүхийг бүтээ."
    },
    {
      id: 8,
      title: "Tekken 8",
      genre: "ТУЛААН",
      platform: "PlayStation",
      category: "PlayStation",
      price: 159900,
      image: "https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=600&q=80",
      description: "Шинэ үеийн графиктай тулааны спортын алдарт цувралын 8-р анги."
    }
  ]
};

let allGames = GAMES_DATA.games;
let featuredSlides = GAMES_DATA.featured;
let currentSlide = 0;
let activePlatform = 'ALL';
let searchQuery = '';
let sortBy = 'featured';
let cart = JSON.parse(localStorage.getItem('gg_store_cart')) || [];

const formatPrice = (num) => num.toLocaleString('en-US') + ' ₮';

// Нэвтрэлтийн мэдээллийг шинэчлэх
function updateAuthUI() {
  const auth = JSON.parse(localStorage.getItem('gg_store_auth'));
  if (!auth || !auth.isLoggedIn) return;

  document.getElementById('headerUserName').textContent = auth.username;
  const lastLoginTime = auth.loginHistory[0] || '';

  document.getElementById('welcomeUserText').textContent = `Сайн байна уу, ${auth.username}!`;
  document.getElementById('loginStatsText').innerHTML =
    `Та энэ вэб рүү нийт <strong>${auth.loginCount} удаа</strong> нэвтэрсэн байна • Сүүлд нэвтэрсэн цаг, минут: <strong>${lastLoginTime}</strong>`;
}

const historyModal = document.getElementById('historyModal');

function openHistoryModal() {
  const auth = JSON.parse(localStorage.getItem('gg_store_auth'));
  document.getElementById('historySummaryText').textContent =
    `${auth.username} хэрэглэгч нийт ${auth.loginCount} удаа нэвтэрсэн байна.`;

  document.getElementById('historyList').innerHTML = auth.loginHistory
    .map((time, idx) => `<li><span>#${auth.loginCount - idx} дахь нэвтрэлт</span><strong>${time}</strong></li>`)
    .join('');

  historyModal.classList.add('open');
}

document.getElementById('userBtn').addEventListener('click', openHistoryModal);
document.getElementById('viewHistoryBtn').addEventListener('click', openHistoryModal);
document.getElementById('closeHistoryBtn').onclick = () => historyModal.classList.remove('open');

// Гарах товч дарахад login.html хуудас руу буцах
document.getElementById('logoutBtn').addEventListener('click', () => {
  const auth = JSON.parse(localStorage.getItem('gg_store_auth'));
  localStorage.setItem('gg_store_auth', JSON.stringify({ ...auth, isLoggedIn: false }));
  window.location.href = 'login.html';
});

// Нүүр (Home) цэс
function goHome() {
  activePlatform = 'ALL';
  searchQuery = '';
  document.getElementById('searchInput').value = '';

  document.querySelectorAll('.nav-link').forEach((el) => el.classList.remove('active'));
  document.getElementById('homeNavBtn').classList.add('active');

  document.querySelectorAll('.pill').forEach((el) => {
    el.classList.toggle('active', el.dataset.platform === 'ALL');
  });

  renderGames();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Hero слайдер
function renderHero() {
  const slide = featuredSlides[currentSlide];
  const heroCard = document.getElementById('heroCard');

  heroCard.style.backgroundImage = `url('${slide.banner}')`;
  document.getElementById('heroBadge').textContent = `✨ ${slide.badge}`;
  document.getElementById('heroTitle').textContent = slide.title;
  document.getElementById('heroDesc').textContent = slide.description;
  document.getElementById('heroPlatform').textContent = `🎮 ${slide.platform}`;
  document.getElementById('heroCounter').textContent = `0${currentSlide + 1} — 0${featuredSlides.length}`;

  document.getElementById('heroDetailBtn').onclick = () => openGameModal(slide.id);

  const dotsContainer = document.getElementById('heroDots');
  dotsContainer.innerHTML = featuredSlides
    .map((_, idx) => `<div class="hero-dot ${idx === currentSlide ? 'active' : ''}" onclick="goToSlide(${idx})"></div>`)
    .join('');
}

function goToSlide(index) {
  currentSlide = index;
  renderHero();
}

document.getElementById('prevSlide').addEventListener('click', () => {
  currentSlide = (currentSlide - 1 + featuredSlides.length) % featuredSlides.length;
  renderHero();
});

document.getElementById('nextSlide').addEventListener('click', () => {
  currentSlide = (currentSlide + 1) % featuredSlides.length;
  renderHero();
});

// Каталог шүүх ба харуулах
function renderGames() {
  let filtered = allGames.filter((game) => {
    const matchPlatform = activePlatform === 'ALL' || game.category === activePlatform;
    const matchSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchPlatform && matchSearch;
  });

  if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  if (sortBy === 'name-asc') filtered.sort((a, b) => a.title.localeCompare(b.title));

  const grid = document.getElementById('gamesGrid');
  grid.innerHTML = filtered
    .map(
      (game) => `
      <article class="game-card">
        <div class="card-img-wrap" onclick="openGameModal(${game.id})">
          <img src="${game.image}" alt="${game.title}" />
          <span class="platform-tag">${game.platform}</span>
        </div>
        <div class="card-body">
          <span class="card-genre">${game.genre}</span>
          <h3 class="card-title" onclick="openGameModal(${game.id})">${game.title}</h3>
          <div class="card-footer">
            <div>
              <span class="price-label">ЖИШЭЭ ҮНЭ</span>
              <span class="price-value">${formatPrice(game.price)}</span>
            </div>
            <button class="add-cart-arrow" onclick="addToCart(${game.id})" title="Сагсанд нэмэх">→</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

function filterByPlatform(platform) {
  activePlatform = platform;
  document.getElementById('homeNavBtn').classList.remove('active');
  document.querySelectorAll('.nav-link[data-platform], .pill').forEach((el) => {
    el.classList.toggle('active', el.dataset.platform === platform);
  });
  renderGames();
}

document.querySelectorAll('.nav-link[data-platform], .pill').forEach((btn) => {
  btn.addEventListener('click', () => filterByPlatform(btn.dataset.platform));
});

document.getElementById('searchInput').addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderGames();
});

document.getElementById('sortSelect').addEventListener('change', (e) => {
  sortBy = e.target.value;
  renderGames();
});
function addToCart(gameId) {
  const game = allGames.find((g) => g.id === gameId);
  if (!game) return;

  const existing = cart.find((item) => item.id === gameId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...game, qty: 1 });
  }

  saveAndRefreshCart();
  showToast(`"${game.title}" сагсанд нэмэгдлээ`);
}

function changeQty(gameId, delta) {
  const item = cart.find((i) => i.id === gameId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== gameId);
  }
  saveAndRefreshCart();
}

function saveAndRefreshCart() {
  localStorage.setItem('gg_store_cart', JSON.stringify(cart));
  updateCartUI();
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.getElementById('cartCount').textContent = totalQty;
  document.getElementById('drawerCartCount').textContent = totalQty;
  document.getElementById('cartTotalPrice').textContent = formatPrice(totalPrice);

  const container = document.getElementById('cartItemsContainer');
  if (!cart.length) {
    container.innerHTML = `<p style="color:#9895a6; text-align:center; margin-top:40px;">Таны сагс хоосон байна.</p>`;
    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.title}" />
        <div class="cart-item-info">
          <h5>${item.title}</h5>
          <span>${formatPrice(item.price * item.qty)}</span>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          </div>
        </div>
      </div>
    `
    )
    .join('');
}

const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');

document.getElementById('openCartBtn').onclick = () => {
  cartDrawer.classList.add('open');
  cartBackdrop.classList.add('open');
};

const closeCart = () => {
  cartDrawer.classList.remove('open');
  cartBackdrop.classList.remove('open');
};

document.getElementById('closeCartBtn').onclick = closeCart;
cartBackdrop.onclick = closeCart;

document.getElementById('checkoutBtn').onclick = () => {
  if (!cart.length) return alert('Таны сагс хоосон байна!');
  alert('Захиалга амжилттай баталгаажлаа! Төлбөрийн мэдээлэл илгээгдлээ.');
  cart = [];
  saveAndRefreshCart();
  closeCart();
};
const gameModal = document.getElementById('gameModal');

function openGameModal(gameId) {
  const game = allGames.find((g) => g.id === gameId);
  if (!game) return;

  document.getElementById('modalImg').src = game.image;
  document.getElementById('modalPlatform').textContent = `${game.platform} • ${game.genre}`;
  document.getElementById('modalTitle').textContent = game.title;
  document.getElementById('modalDesc').textContent = game.description;
  document.getElementById('modalPrice').textContent = formatPrice(game.price);
  document.getElementById('modalAddBtn').onclick = () => {
    addToCart(game.id);
    gameModal.classList.remove('open');
  };

  gameModal.classList.add('open');
}

document.getElementById('closeModalBtn').onclick = () => gameModal.classList.remove('open');

window.onclick = (e) => {
  if (e.target === gameModal) gameModal.classList.remove('open');
  if (e.target === historyModal) historyModal.classList.remove('open');
};

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}
renderHero();
renderGames();
updateCartUI();
updateAuthUI();