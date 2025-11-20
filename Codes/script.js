/* ==========================================================
   GLOBAL CART ARRAY
   Saved in localStorage so it persists across pages
   ========================================================== */
let cart = JSON.parse(localStorage.getItem("cart")) || [];


/* ==========================================================
   IA#2 DOM MANIPULATION — UPDATE CART COUNT BADGE
   ========================================================== */
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById("cart-count");
    if (badge) badge.textContent = count;
}
updateCartCount(); // update count on page load


/* ==========================================================
   IA#2 ADD TO CART — EVENT HANDLING + LOGIC
   ========================================================== */
function addToCart(title, price, img) 
{
    // Check if product already exists
    let item = cart.find(p => p.title === title);

    if (item) 
        {
            item.qty += 1;
        } 
    else 
        {
        cart.push({
            title: title,
            price: price,
            img: img,
            qty: 1
        });
    }

    // Save cart
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Item added to cart!");
}


/* ==========================================================
   ADD EVENT LISTENERS TO PRODUCT BUTTONS
   (Runs only on pages with .add buttons)
   ========================================================== */
document.querySelectorAll(".card").forEach(card => {
    const btn = card.querySelector(".add");
    if (!btn) return;

    btn.addEventListener("click", () => {
        const title = card.querySelector(".title").textContent;
        const price = parseFloat(
            card.querySelector(".price").textContent.replace("$", "")
        );
        const img = card.querySelector("img").getAttribute("src");

        addToCart(title, price, img);
    });
});


/* ==========================================================
   CART PAGE — DISPLAY CART ITEMS
   ========================================================== */
function loadCartPage() {
    const cartTable = document.getElementById("cartItems");
    if (!cartTable) return;

    cartTable.innerHTML = "";

    cart.forEach((item, index) => {
        let subtotal = item.qty * item.price;

        cartTable.innerHTML += `
            <tr>
                <td>${item.title}</td>
                <td>$${item.price.toFixed(2)}</td>
                <td>${item.qty}</td>
                <td>$${subtotal.toFixed(2)}</td>
            </tr>
        `;
    });

    calculateTotals();
}
loadCartPage();


/* ==========================================================
   IA#2 CART MATH — TAX, DISCOUNT, TOTAL
   ========================================================== */
function calculateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    const discount = subtotal > 50 ? subtotal * 0.10 : 0; // 10% discount
    const tax = subtotal * 0.15; // 15% tax
    const total = subtotal - discount + tax;

    // Update totals on page
    const grandTotal = document.getElementById("grandTotal");
    if (grandTotal) grandTotal.textContent = "$" + total.toFixed(2);
}


/* ==========================================================
   CLEAR CART
   ========================================================== */
const clearBtn = document.querySelector(".btn.secondary");
if (clearBtn && window.location.pathname.includes("cart.html")) {
    clearBtn.addEventListener("click", () => {
        if (confirm("Clear all items?")) {
            cart = [];
            localStorage.setItem("cart", JSON.stringify(cart));
            loadCartPage();
            updateCartCount();
        }
    });
}


/* ==========================================================
   SIMPLE LOGIN VALIDATION — IA#2 Requirement
   ========================================================== */
const loginForm = document.getElementById("loginForm");
if (loginForm) {

    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let user = document.getElementById("username").value.trim();
        let pass = document.getElementById("password").value.trim();

        if (user === "" || pass === "") {
            alert("All fields are required.");
            return;
        }

        alert("Login Successful!");
        window.location.href = "index.html";
    });
}


/* ==========================================================
   REGISTRATION VALIDATION — IA#2 Requirement
   ========================================================== */
const regForm = document.getElementById("registerForm");
if (regForm) {

    regForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let name = document.getElementById("fullname").value.trim();
        let email = document.getElementById("email").value.trim();
        let user = document.getElementById("regUser").value.trim();
        let pass = document.getElementById("regPass").value.trim();

        if (name === "" || email === "" || user === "" || pass === "") {
            alert("Please fill out all fields.");
            return;
        }

        if (!email.includes("@")) {
            alert("Invalid email format!");
            return;
        }

        alert("Registration Successful!");
        window.location.href = "login.html";
    });
}


/* ==========================================================
   CHECKOUT PAGE — SIMPLE CONFIRM ACTION
   ========================================================== */
if (window.location.pathname.includes("checkout.html")) {
    const confirmBtn = document.querySelector(".btn");
    
    if (confirmBtn) {
        confirmBtn.addEventListener("click", function (e) {
            e.preventDefault();
            alert("Order Confirmed! Thank you for shopping.");
            localStorage.clear();
            window.location.href = "index.html";
        });
    }
}