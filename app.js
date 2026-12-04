"use strict";

// 1. Dữ liệu danh sách sản phẩm (8 sản phẩm thuộc 6 danh mục)
const PRODUCTS = [
  {
    id: "sp-01",
    name: "iPhone 17 Pro 256GB | Chính hãng",
    category: "Điện thoại",
    price: 31990000,
    oldPrice: 34990000,
    rating: 5,
    image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:300:300/q:100/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-17-pro-256-gb.png",
    description: "Màn hình 6.3 inches, bộ nhớ 256 GB, hỗ trợ trả góp 0%.",
    specs: [
      "Màn hình Super Retina XDR 6.3 inches sắc nét",
      "Dung lượng lưu trữ 256 GB thoải mái chụp ảnh và quay video",
      "Hỗ trợ kết nối 5G tốc độ cao",
      "Bảo hành chính hãng 12 tháng"
    ]
  },
  {
    id: "sp-02",
    name: "Samsung Galaxy Z Fold8 5G 12GB 256GB",
    category: "Điện thoại",
    price: 40490000,
    oldPrice: 46990000,
    rating: null,
    image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:300:300/q:100/plain/https://cellphones.com.vn/media/catalog/product/s/a/samsung-galaxy-z-fold-8-lavender-01.jpg",
    description: "Màn hình gập chính 7.6 inches, phụ 5.5 inches, 12GB RAM, 256GB.",
    specs: [
      "Màn hình gập chính 7.6 inches & màn hình phụ 5.5 inches",
      "RAM 12 GB đa nhiệm mượt mà nhiều cửa sổ cùng lúc",
      "Bộ nhớ trong 256 GB, kết nối 5G",
      "Thiết kế gập mỏng nhẹ, bản lề bền bỉ"
    ]
  },
  {
    id: "sp-03",
    name: "MacBook Air M5 13 inch 2026 10CPU 8GPU 16GB 512GB",
    category: "Laptop",
    price: 34890000,
    oldPrice: 35990000,
    rating: 5,
    image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:300:300/q:100/plain/https://cellphones.com.vn/media/catalog/product/m/a/macbook_13_17.png",
    description: "Chip Apple M5 (10CPU, 8GPU), 16GB RAM, 512GB SSD, màn hình 13.6\" 2.5K.",
    specs: [
      "Chip Apple M5 với 10 nhân CPU và 8 nhân GPU hiệu năng cao",
      "RAM 16 GB, ổ cứng SSD 512 GB truy xuất siêu nhanh",
      "Màn hình Liquid Retina 13.6 inch độ phân giải 2.5K",
      "Thiết kế nhôm nguyên khối siêu mỏng nhẹ, pin dùng cả ngày"
    ]
  },
  {
    id: "sp-04",
    name: "Laptop Acer Gaming Aspire 7 A715-59G-59RD",
    category: "Laptop",
    price: 23990000,
    oldPrice: 35990000,
    rating: 5,
    image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:300:300/q:100/plain/https://cellphones.com.vn/media/catalog/product/g/r/group_1042.png",
    description: "Core 5-210H, RTX 3050, 16GB RAM, 512GB SSD, màn hình 15.6\" Full HD.",
    specs: [
      "CPU Intel Core 5-210H mạnh mẽ cho công việc & giải trí",
      "Card đồ họa rời NVIDIA GeForce RTX 3050",
      "RAM 16 GB, ổ cứng SSD 512 GB dễ dàng nâng cấp",
      "Màn hình 15.6 inch Full HD tần số quét mượt mà"
    ]
  },
  {
    id: "sp-05",
    name: "iPad A16 Wifi 128GB 2025 | Chính hãng",
    category: "Máy tính bảng",
    price: 11990000,
    oldPrice: 12790000,
    rating: 4.9,
    image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:300:300/q:100/plain/https://cellphones.com.vn/media/catalog/product/i/p/ipad-a16-11-inch_10_.jpg",
    description: "Màn hình 11 inches sắc nét, chip A16, bộ nhớ 128 GB bản Wifi.",
    specs: [
      "Màn hình Liquid Retina 11 inches sống động",
      "Vi xử lý Apple A16 đáp ứng tốt học tập và giải trí",
      "Dung lượng lưu trữ 128 GB, kết nối Wifi ổn định",
      "Tương thích phụ kiện bút cảm ứng và bàn phím rời"
    ]
  },
  {
    id: "sp-06",
    name: "Tai nghe Bluetooth Apple AirPods 4 | Chính hãng",
    category: "Âm thanh",
    price: 2990000,
    oldPrice: 3790000,
    rating: 5,
    image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:300:300/q:100/plain/https://cellphones.com.vn/media/catalog/product/a/p/apple-airpods-4-thumb.png",
    description: "Chip H2, Bluetooth 5.3, nghe nhạc 5 giờ / tổng 30 giờ cùng hộp sạc.",
    specs: [
      "Chip âm thanh H2 cải thiện chất âm và độ rõ khi đàm thoại",
      "Kết nối Bluetooth 5.3 nhanh chóng, độ trễ thấp",
      "Thời lượng pin tai nghe 5 giờ, lên đến 30 giờ kèm hộp sạc",
      "Thiết kế công thái học đeo thoải mái suốt cả ngày"
    ]
  },
  {
    id: "sp-07",
    name: "Đồng hồ thông minh Amazfit Active 3 Premium",
    category: "Đồng hồ thông minh",
    price: 3990000,
    oldPrice: 5990000,
    rating: 5,
    image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:300:300/q:100/plain/https://cellphones.com.vn/media/catalog/product/a/m/amazfit_2_21.png",
    description: "Pin lên đến 12 ngày, đo nhịp tim, hỗ trợ nghe gọi trực tiếp.",
    specs: [
      "Thời lượng pin ấn tượng lên đến 12 ngày sử dụng tiêu chuẩn",
      "Theo dõi sức khỏe: đo nhịp tim, giấc ngủ và luyện tập thể thao",
      "Hỗ trợ nghe gọi Bluetooth trực tiếp trên cổ tay",
      "Thiết kế cao cấp, màn hình hiển thị rõ ngoài trời"
    ]
  },
  {
    id: "sp-08",
    name: "Chuột Gaming không dây Logitech G304 Lightspeed",
    category: "Phụ kiện",
    price: 725000,
    oldPrice: 949000,
    rating: 5,
    image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:300:300/q:100/plain/https://cellphones.com.vn/media/catalog/product/c/h/chuot-gaming-khong-day-logitech-g304-lightspeed_1_1.png",
    description: "Cảm biến HERO 12000 DPI, không dây Lightspeed, pin đến 250 giờ.",
    specs: [
      "Cảm biến quang học HERO độ nhạy lên tới 12.000 DPI",
      "Công nghệ không dây Lightspeed phản hồi 1ms siêu nhanh",
      "Thời lượng sử dụng lên đến 250 giờ chỉ với 1 viên pin AA",
      "6 nút bấm có thể lập trình, trọng lượng nhẹ 99g"
    ]
  }
];

// Hằng số cấu hình
const MAX_QUERY_LENGTH = 100;
const DEBOUNCE_DELAY_MS = 180;

// Ảnh SVG dự phòng nội bộ nếu mất mạng hoặc ảnh ngoài không tải được
const FALLBACK_IMAGE_URI =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#f3f4f6"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#9ca3af" font-family="sans-serif" font-size="16">Không tải được ảnh</text></svg>'
  );

// Bộ định dạng tiền tệ VND
const currencyFormatter = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND"
});

/**
 * Xác thực URL an toàn: chỉ cho phép giao thức https: để chống javascript: URL injection.
 */
function getSafeHttpsUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === "https:" ? parsed.href : null;
  } catch {
    return null;
  }
}

/**
 * Chuẩn hóa chuỗi đầu vào của người dùng để tìm kiếm an toàn.
 */
function sanitizeQuery(rawInput) {
  if (typeof rawInput !== "string") return "";

  return rawInput
    .slice(0, MAX_QUERY_LENGTH)
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Chuẩn hóa chữ thường theo locale tiếng Việt (Unicode NFC).
 */
function toNormalizedLower(text) {
  return text.normalize("NFC").toLocaleLowerCase("vi");
}

/**
 * Bỏ dấu tiếng Việt để hỗ trợ người dùng gõ không dấu (VD: "dong ho" -> "đồng hồ").
 */
function stripVietnameseDiacritics(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D");
}

/**
 * Tiền xử lý (Pre-indexing) dữ liệu sản phẩm MỘT LẦN DUY NHẤT khi khởi chạy.
 */
const INDEXED_PRODUCTS = PRODUCTS.map((product) => {
  const normalizedName = product.name.normalize("NFC");
  const lowerName = toNormalizedLower(normalizedName);
  const savings =
    product.oldPrice && product.oldPrice > product.price
      ? product.oldPrice - product.price
      : 0;
  const discountPercent =
    savings > 0 ? Math.round((savings / product.oldPrice) * 100) : 0;

  return {
    ...product,
    name: normalizedName,
    savings,
    discountPercent,
    safeImage: getSafeHttpsUrl(product.image) || FALLBACK_IMAGE_URI,
    _lowerName: lowerName,
    _asciiName: stripVietnameseDiacritics(lowerName)
  };
});

/**
 * Hàm debounce có hỗ trợ .cancel() giúp trì hoãn việc lọc & render khi gõ liên tục.
 */
function debounce(fn, delayMs) {
  let timerId = null;
  const debounced = (...args) => {
    window.clearTimeout(timerId);
    timerId = window.setTimeout(() => {
      timerId = null;
      fn(...args);
    }, delayMs);
  };
  debounced.cancel = () => {
    if (timerId !== null) {
      window.clearTimeout(timerId);
      timerId = null;
    }
  };
  return debounced;
}

/**
 * Highlight từ khóa khớp an toàn 100% bằng DOM Nodes (createTextNode + <mark>).
 */
function populateHighlightedName(headingEl, originalName, lowerName, asciiName, queryLower, queryAscii, hasDiacritics) {
  headingEl.replaceChildren();

  if (!queryLower) {
    headingEl.textContent = originalName;
    return;
  }

  const targetStr = hasDiacritics ? lowerName : asciiName;
  const needle = hasDiacritics ? queryLower : queryAscii;
  const matchIndex = targetStr.indexOf(needle);

  if (matchIndex === -1 || targetStr.length !== originalName.length) {
    headingEl.textContent = originalName;
    return;
  }

  const matchEnd = matchIndex + needle.length;
  const before = originalName.slice(0, matchIndex);
  const matched = originalName.slice(matchIndex, matchEnd);
  const after = originalName.slice(matchEnd);

  if (before) headingEl.append(document.createTextNode(before));

  const markEl = document.createElement("mark");
  markEl.textContent = matched;
  headingEl.append(markEl);

  if (after) headingEl.append(document.createTextNode(after));
}

// Tham chiếu các phần tử DOM
const searchInput = document.getElementById("search-input");
const clearBtn = document.getElementById("clear-btn");
const resetSearchBtn = document.getElementById("reset-search-btn");
const productGrid = document.getElementById("product-grid");
const emptyState = document.getElementById("empty-state");
const emptyQueryEl = document.getElementById("empty-query");
const searchStatusEl = document.getElementById("search-status");
const cardTemplate = document.getElementById("product-card-template");

// Tham chiếu Modal xem chi tiết sản phẩm
const productModal = document.getElementById("product-modal");
const modalCloseIcon = document.getElementById("modal-close-icon");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalCategoryEl = document.getElementById("modal-category");
const modalDiscountEl = document.getElementById("modal-discount");
const modalImageEl = document.getElementById("modal-image");
const modalTitleEl = document.getElementById("modal-title");
const modalRatingEl = document.getElementById("modal-rating");
const modalSavingsEl = document.getElementById("modal-savings");
const modalPriceEl = document.getElementById("modal-price");
const modalOldPriceEl = document.getElementById("modal-old-price");
const modalSpecsEl = document.getElementById("modal-specs");

let lastRenderedQuery = null;

/**
 * Mở hộp thoại xem chi tiết sản phẩm trực tiếp trên trang (không chuyển sang web ngoài).
 */
function openProductModal(product) {
  modalCategoryEl.textContent = product.category;

  if (product.discountPercent > 0) {
    modalDiscountEl.textContent = `-${product.discountPercent}%`;
    modalDiscountEl.hidden = false;
  } else {
    modalDiscountEl.hidden = true;
  }

  modalImageEl.src = product.safeImage;
  modalImageEl.alt = product.name;
  modalImageEl.onerror = () => {
    modalImageEl.onerror = null;
    modalImageEl.src = FALLBACK_IMAGE_URI;
  };

  modalTitleEl.textContent = product.name;

  modalRatingEl.classList.remove("product-rating--new");
  if (typeof product.rating === "number") {
    modalRatingEl.textContent = `★ ${product.rating.toFixed(1)} / 5.0`;
  } else {
    modalRatingEl.textContent = "Mới ra mắt";
    modalRatingEl.classList.add("product-rating--new");
  }

  if (product.savings > 0) {
    modalSavingsEl.textContent = `Tiết kiệm ${currencyFormatter.format(product.savings)}`;
    modalSavingsEl.hidden = false;
  } else {
    modalSavingsEl.hidden = true;
  }

  modalPriceEl.textContent = currencyFormatter.format(product.price);

  if (product.oldPrice && product.oldPrice > product.price) {
    modalOldPriceEl.textContent = currencyFormatter.format(product.oldPrice);
    modalOldPriceEl.hidden = false;
  } else {
    modalOldPriceEl.hidden = true;
  }

  const specsFragment = document.createDocumentFragment();
  for (const spec of product.specs) {
    const li = document.createElement("li");
    li.textContent = spec;
    specsFragment.append(li);
  }
  modalSpecsEl.replaceChildren(specsFragment);

  productModal.showModal();
}

function closeProductModal() {
  if (productModal.open) {
    productModal.close();
  }
}

modalCloseIcon.addEventListener("click", closeProductModal);
modalCloseBtn.addEventListener("click", closeProductModal);

// Bấm ra vùng nền tối (backdrop) để đóng modal
productModal.addEventListener("click", (event) => {
  if (event.target === productModal) {
    closeProductModal();
  }
});

/**
 * Lọc sản phẩm theo tên (không phân biệt hoa thường; hỗ trợ cả gõ có dấu & không dấu).
 */
function filterProducts(cleanQuery) {
  if (!cleanQuery) {
    return {
      items: INDEXED_PRODUCTS,
      queryLower: "",
      queryAscii: "",
      hasDiacritics: false
    };
  }

  const queryLower = toNormalizedLower(cleanQuery);
  const queryAscii = stripVietnameseDiacritics(queryLower);
  const hasDiacritics = queryLower !== queryAscii;

  const items = INDEXED_PRODUCTS.filter((product) =>
    hasDiacritics
      ? product._lowerName.includes(queryLower)
      : product._asciiName.includes(queryAscii)
  );

  return { items, queryLower, queryAscii, hasDiacritics };
}

/**
 * Render danh sách sản phẩm bằng DocumentFragment (1 lần cập nhật DOM duy nhất).
 */
function renderProducts(rawQuery = "") {
  const cleanQuery = sanitizeQuery(rawQuery);

  clearBtn.hidden = rawQuery.length === 0;

  if (cleanQuery === lastRenderedQuery) return;
  lastRenderedQuery = cleanQuery;

  const { items, queryLower, queryAscii, hasDiacritics } = filterProducts(cleanQuery);

  if (items.length === 0) {
    productGrid.replaceChildren();
    productGrid.hidden = true;
    emptyQueryEl.textContent = `"${cleanQuery}"`;
    emptyState.hidden = false;
    searchStatusEl.textContent = `Không tìm thấy sản phẩm nào cho từ khóa "${cleanQuery}".`;
    return;
  }

  emptyState.hidden = true;
  productGrid.hidden = false;

  const fragment = document.createDocumentFragment();

  for (const product of items) {
    const cardClone = cardTemplate.content.cloneNode(true);

    const triggerBtn = cardClone.querySelector(".product-card-trigger");
    const categoryEl = cardClone.querySelector(".product-category");
    const discountEl = cardClone.querySelector(".product-discount");
    const imageEl = cardClone.querySelector(".product-image");
    const nameEl = cardClone.querySelector(".product-name");
    const descEl = cardClone.querySelector(".product-desc");
    const priceEl = cardClone.querySelector(".product-price");
    const oldPriceEl = cardClone.querySelector(".product-old-price");
    const ratingEl = cardClone.querySelector(".product-rating");

    triggerBtn.addEventListener("click", () => openProductModal(product));
    triggerBtn.setAttribute("aria-label", `Xem chi tiết sản phẩm ${product.name}`);

    categoryEl.textContent = product.category;

    if (product.discountPercent > 0) {
      discountEl.textContent = `-${product.discountPercent}%`;
      discountEl.hidden = false;
    }

    imageEl.src = product.safeImage;
    imageEl.alt = product.name;
    imageEl.addEventListener(
      "error",
      () => {
        imageEl.src = FALLBACK_IMAGE_URI;
      },
      { once: true }
    );

    populateHighlightedName(
      nameEl,
      product.name,
      product._lowerName,
      product._asciiName,
      queryLower,
      queryAscii,
      hasDiacritics
    );
    nameEl.title = product.name;

    descEl.textContent = product.description;
    priceEl.textContent = currencyFormatter.format(product.price);

    if (product.oldPrice && product.oldPrice > product.price) {
      oldPriceEl.textContent = currencyFormatter.format(product.oldPrice);
      oldPriceEl.hidden = false;
    }

    if (typeof product.rating === "number") {
      ratingEl.textContent = `★ ${product.rating.toFixed(1)}`;
    } else {
      ratingEl.textContent = "Mới ra mắt";
      ratingEl.classList.add("product-rating--new");
    }

    fragment.append(cardClone);
  }

  productGrid.replaceChildren(fragment);

  searchStatusEl.textContent = cleanQuery
    ? `Hiển thị ${items.length}/${INDEXED_PRODUCTS.length} sản phẩm cho từ khóa "${cleanQuery}".`
    : `Đang hiển thị tất cả ${INDEXED_PRODUCTS.length} sản phẩm.`;
}

// Debounce tìm kiếm khi nhập liệu
const debouncedSearch = debounce((value) => {
  renderProducts(value);
}, DEBOUNCE_DELAY_MS);

searchInput.addEventListener("input", (event) => {
  const value = event.target.value;
  clearBtn.hidden = value.length === 0;

  if (value.trim() === "") {
    debouncedSearch.cancel();
    renderProducts("");
    return;
  }
  debouncedSearch(value);
});

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    debouncedSearch.cancel();
    renderProducts(searchInput.value);
  } else if (event.key === "Escape") {
    debouncedSearch.cancel();
    searchInput.value = "";
    renderProducts("");
  }
});

function clearSearch() {
  debouncedSearch.cancel();
  searchInput.value = "";
  renderProducts("");
  searchInput.focus();
}

clearBtn.addEventListener("click", clearSearch);
resetSearchBtn.addEventListener("click", clearSearch);

// Khởi chạy lần đầu
renderProducts("");
