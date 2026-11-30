
const products = [
    {
        id: 1,
        name: "هدفون بی‌سیم پرو",
        category: "audio",
        categoryName: "هدفون و صدا",
        price: 850000,
        description: "هدفون باکیفیت با صدای شفاف و طراحی زیبا.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30a?w=600"
    },
    {
        id: 2,
        name: "ساعت هوشمند",
        category: "watch",
        categoryName: "ساعت",
        price: 1450000,
        description: "ساعت هوشمند با طراحی مدرن و امکانات کاربردی.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 3,
        name: "کیبورد مکانیکی",
        category: "computer",
        categoryName: "لوازم کامپیوتر",
        price: 1200000,
        description: "کیبورد مناسب تایپ و استفاده روزمره.",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600"
    },
    {
        id: 4,
        name: "دوربین دیجیتال",
        category: "accessory",
        categoryName: "لوازم جانبی",
        price: 3200000,
        description: "دوربین مناسب ثبت لحظات خاطره‌انگیز.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
    },
    {
        id: 5,
        name: "هدفون استودیویی",
        category: "audio",
        categoryName: "هدفون و صدا",
        price: 1750000,
        description: "صدای باکیفیت برای موسیقی و کار روزانه.",
        image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600"
    },
    {
        id: 6,
        name: "ساعت کلاسیک",
        category: "watch",
        categoryName: "ساعت",
        price: 980000,
        description: "طراحی ساده و شیک برای استفاده روزمره.",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600"
    },
    {
        id: 7,
        name: "ماوس بی‌سیم",
        category: "computer",
        categoryName: "لوازم کامپیوتر",
        price: 650000,
        description: "ماوس راحت و کاربردی برای میز کار.",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600"
    },
    {
        id: 8,
        name: "عینک آفتابی",
        category: "accessory",
        categoryName: "لوازم جانبی",
        price: 550000,
        description: "عینک با طراحی مدرن و ظاهری جذاب.",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    }
];

// دریافت عناصر صفحه
const grid = document.getElementById("products-grid");
const searchInput = document.getElementById("search-input");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const emptyCart = document.getElementById("empty-cart");
const emptyMessage = document.getElementById("empty-message");
const dialog = document.getElementById("product-dialog");
const dialogContent = document.getElementById("dialog-content");
const toast = document.getElementById("toast");

let selectedCategory = "all";
let searchText = "";
let toastTimer;

// بازیابی سبد خرید ذخیره شده
let cart = [];

try {
    const savedCart = JSON.parse(
        localStorage.getItem("nova-shop-cart") || "[]"
    );

    if (Array.isArray(savedCart)) {
        cart = savedCart.filter(item =>
            products.some(product =>
                product.id === Number(item.id)
            ) &&
            Number.isInteger(Number(item.quantity)) &&
            Number(item.quantity) > 0 &&
            Number(item.quantity) <= 99
        ).map(item => ({
            id: Number(item.id),
            quantity: Number(item.quantity)
        }));
    }
} catch (error) {
    cart = [];
}

// تبدیل قیمت به عدد فارسی
function formatPrice(price) {
    return Number(price).toLocaleString("fa-IR");
}

// نمایش پیام
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// ذخیره سبد خرید
function saveCart() {
    try {
        localStorage.setItem(
            "nova-shop-cart",
            JSON.stringify(cart)
        );
    } catch (error) {
        showToast("ذخیره سبد خرید امکان‌پذیر نیست.");
    }
}

// نمایش محصولات

function renderProducts() {
    const filtered = products.filter(product => {
        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.description.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    grid.innerHTML = filtered.map(product => `
        <article class="product-card">
            <img
                class="product-image"
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
                onerror="this.onerror=null;this.src='https://placehold.co/600x400/eaf0ff/263c70?text=Product';"
            >

            <div class="product-info">
                <span class="product-category">
                    ${product.categoryName}
                </span>

                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>

                <div class="product-price">
                    ${formatPrice(product.price)} تومان
                </div>

                <div class="product-actions">
                    <button class="add-button"
                        data-action="add" data-id="${product.id}">
                        افزودن به سبد
                    </button>

                    <button class="detail-button"
                        data-action="detail" data-id="${product.id}">
                        جزئیات
                    </button>
                </div>
            </div>
        </article>
    `).join("");

    emptyMessage.hidden = filtered.length !== 0;
}
                        افزودن به سبد
                    </button>

                    <button class="detail-button"
                        data-action="detail"
                        data-id="${product.id}">
                        جزئیات
                    </button>
                </div>
            </div>
        </article>
    `).join("");

    emptyMessage.hidden = filtered.length !== 0;
}

// افزودن محصول به سبد
function addToCart(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        if (existing.quantity >= 99) {
            showToast("حداکثر تعداد مجاز ۹۹ عدد است.");
            return;
        }

        existing.quantity++;
    } else {
        cart.push({
            id: id,
            quantity: 1
        });
    }

    saveCart();
    renderCart();
    showToast("محصول به سبد خرید اضافه شد 🛒");
}

// نمایش سبد خرید
function renderCart() {
    let total = 0;
    let count = 0;

    const validCart = cart.filter(item =>
        products.some(product => product.id === item.id)
    );

    cart = validCart;

    cartItems.innerHTML = cart.map(item => {
        const product = products.find(
            product => product.id === item.id
        );

        const subtotal = product.price * item.quantity;

        total += subtotal;
        count += item.quantity;

        return `
            <div class="cart-item">
                <div class="cart-item-info">
                    <strong>${product.name}</strong>
                    <small>
                        ${formatPrice(product.price)} تومان
                    </small>
                </div>

                <div class="quantity-control">
                    <button data-action="increase"
                        data-id="${item.id}">+</button>

                    <span>${formatPrice(item.quantity)}</span>

                    <button data-action="decrease"
                        data-id="${item.id}">−</button>
                </div>

                <strong>
                    ${formatPrice(subtotal)} تومان
                </strong>

                <button class="remove-button"
                    data-action="remove"
                    data-id="${item.id}">
                    حذف
                </button>
            </div>
        `;
    }).join("");

    cartCount.textContent = formatPrice(count);
    cartTotal.textContent = formatPrice(total) + " تومان";

    emptyCart.hidden = cart.length !== 0;

    document.getElementById("checkout-button").disabled =
        cart.length === 0;

    saveCart();
}

// تغییر تعداد یا حذف محصول
function changeCart(action, id) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    if (action === "increase") {
        if (item.quantity < 99) {
            item.quantity++;
        } else {
            showToast("حداکثر تعداد مجاز ۹۹ عدد است.");
        }
    }

    if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== id);
        }
    }

    if (action === "remove") {
        cart = cart.filter(item => item.id !== id);
        showToast("محصول حذف شد.");
    }

    saveCart();
    renderCart();
}

// نمایش جزئیات محصول
function showProductDetail(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    dialogContent.innerHTML = `
        <img src="${product.image}" alt="${product.name}">

        <span class="product-category">
            ${product.categoryName}
        </span>

        <h2>${product.name}</h2>

        <p>${product.description}</p>

        <h3 class="product-price">
            ${formatPrice(product.price)} تومان
        </h3>

        <button class="checkout-button"
            data-action="dialog-add"
            data-id="${product.id}">
            افزودن به سبد خرید
        </button>
    `;

    dialog.showModal();
}

// جست‌وجوی محصولات
searchInput.addEventListener("input", function() {
    searchText = this.value.trim().toLowerCase();
    renderProducts();
});

// فیلتر دسته‌بندی
document.getElementById("categories")
    .addEventListener("click", function(event) {

        const button = event.target.closest("[data-category]");

        if (!button) return;

        selectedCategory = button.dataset.category;

        document.querySelectorAll(".category").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        renderProducts();
    });

// کلیک روی کارت محصولات
grid.addEventListener("click", function(event) {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);

    if (button.dataset.action === "add") {
        addToCart(id);
    }

    if (button.dataset.action === "detail") {
        showProductDetail(id);
    }
});

// کنترل سبد خرید
cartItems.addEventListener("click", function(event) {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    changeCart(
        button.dataset.action,
        Number(button.dataset.id)
    );
});

// افزودن از پنجره جزئیات
dialogContent.addEventListener("click", function(event) {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    if (button.dataset.action === "dialog-add") {
        addToCart(Number(button.dataset.id));
        dialog.close();
    }
});

// بستن پنجره جزئیات
document.getElementById("close-dialog")
    .addEventListener("click", () => dialog.close());

// بستن با لمس فضای بیرون پنجره
dialog.addEventListener("click", function(event) {
    if (event.target === dialog) {
        dialog.close();
    }
});

// رفتن به سبد خرید
document.getElementById("cart-toggle")
    .addEventListener("click", function() {
        document.getElementById("cart").scrollIntoView({
            behavior: "smooth"
        });
    });

// خالی کردن سبد
document.getElementById("clear-cart")
    .addEventListener("click", function() {

        if (cart.length === 0) return;

        cart = [];
        saveCart();
        renderCart();

        showToast("سبد خرید خالی شد.");
    });

// ثبت سفارش آزمایشی
document.getElementById("checkout-button")
    .addEventListener("click", function() {

        if (cart.length === 0) return;

        const total = cart.reduce((sum, item) => {
            const product = products.find(
                product => product.id === item.id
            );

            return sum + product.price * item.quantity;
        }, 0);

        alert(
            "سفارش آزمایشی شما آماده است!\n" +
            "مبلغ سفارش: " + formatPrice(total) +
            " تومان\n\n" +
            "این نسخه پرداخت واقعی ندارد."
        );
    });

// اجرای اولیه فروشگاه
renderProducts();
renderCart();
          
