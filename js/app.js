// Bài thi CSE122: viết JavaScript tại đây.

const tours = [
    {
        id: 1,
        name: "Tour Hạ Long 2N1Đ",
        description: "Du thuyền, tham quan vịnh và hang động.",
        price: 2990000,
        image: "assets/images/item-01.jpg"
    },
    {
        id: 2,
        name: "Tour Hội An 3N2Đ",
        description: "Phố cổ, làng nghề và ẩm thực đặc sắc.",
        price: 4290000,
        image: "assets/images/item-02.jpg"
    },
    {
        id: 3,
        name: "Tour Sa Pa 3N2Đ",
        description: "Ruộng bậc thang, Fansipan và bản làng.",
        price: 4990000,
        image: "assets/images/item-03.jpg"
    }
];

function renderTours() {
    tourList.innerHTML = ""; 
    tours.forEach(tour => {
        const col = document.createElement("div");
        col.className = "col";

        const card = document.createElement("article");
        card.className = "card h-100 shadow-sm border overflow-hidden";

        const img = document.createElement("img");
        img.src = tour.image;
        img.alt = tour.name;
        img.className = "card-img-top";
        card.appendChild(img);

        const body = document.createElement("div");
        body.className = "card-body d-flex flex-column p-4";

        const nameEl = document.createElement("h5");
        nameEl.className = "card-title fw-bold text-dark";
        nameEl.textContent = tour.name;
        body.appendChild(nameEl);

        const descEl = document.createElement("p");
        descEl.className = "card-text text-muted small";
        descEl.textContent = tour.description;
        body.appendChild(descEl);

        const priceEl = document.createElement("p");
        priceEl.className = "fw-bold fs-5 mt-auto mb-3";
        priceEl.style.color = "#000000";
        priceEl.textContent = formatMoney(tour.price);
        body.appendChild(priceEl);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-warning w-100 py-2 fw-semibold btn-add-cart";
        btn.dataset.id = tour.id;
        btn.textContent = "+ Thêm vào giỏ";
        body.appendChild(btn);

        card.appendChild(body);
        col.appendChild(card);
        tourList.appendChild(col);
    });
}

let cart = [];

const tourList = document.getElementById("tour-list");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const clearCartBtn = document.getElementById("clear-cart");
const checkoutForm = document.getElementById("checkout-form");
const formMessage = document.getElementById("form-message");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

function formatMoney(amount) {
    return amount.toLocaleString("vi-VN") + " đ";
}
function renderCart() {
    cartItems.innerHTML = ""; 

    if (cart.length === 0) {
        const emptyRow = document.createElement("tr");
        const emptyCell = document.createElement("td");
        emptyCell.colSpan = 5;
        emptyCell.className = "text-center text-muted py-3";
        emptyCell.textContent = "Giỏ hàng đang trống.";

        emptyRow.appendChild(emptyCell);
        cartItems.appendChild(emptyRow);

        cartTotal.textContent = "0 đ";
        cartCount.textContent = "0";
        return;
    }

    let totalMoney = 0;
    let totalQty = 0;

    cart.forEach(item => {
        const tr = document.createElement("tr");

        const tdName = document.createElement("td");
        tdName.className = "fw-medium";
        tdName.textContent = item.name;
        tr.appendChild(tdName);

        const tdPrice = document.createElement("td");
        tdPrice.textContent = formatMoney(item.price);
        tr.appendChild(tdPrice);

        const tdQty = document.createElement("td");
        tdQty.className = "text-center";

        const qtyGroup = document.createElement("div");
        qtyGroup.className = "d-inline-flex align-items-center gap-2";

        const btnMinus = document.createElement("button");
        btnMinus.type = "button";
        btnMinus.className = "btn btn-outline-secondary btn-decrease";
        btnMinus.dataset.id = item.id;
        btnMinus.textContent = "-";

        const qtySpan = document.createElement("span");
        qtySpan.className = "fw-semibold";
        qtySpan.textContent = item.qty;

        const btnPlus = document.createElement("button");
        btnPlus.type = "button";
        btnPlus.className = "btn btn-outline-secondary btn-increase";
        btnPlus.dataset.id = item.id;
        btnPlus.textContent = "+";

        qtyGroup.appendChild(btnMinus);
        qtyGroup.appendChild(qtySpan);
        qtyGroup.appendChild(btnPlus);
        tdQty.appendChild(qtyGroup);
        tr.appendChild(tdQty);

        const subtotal = item.price * item.qty;
        const tdSubtotal = document.createElement("td");
        tdSubtotal.className = "fw-semibold";
        tdSubtotal.style.color = "#000000";
        tdSubtotal.textContent = formatMoney(subtotal);
        tr.appendChild(tdSubtotal);

        const tdAction = document.createElement("td");
        tdAction.className = "text-end";

        const btnRemove = document.createElement("button");
        btnRemove.type = "button";
        btnRemove.className = "btn btn-link text-danger text-decoration-none btn-sm btn-remove";
        btnRemove.dataset.id = item.id;
        btnRemove.textContent = "Xóa";

        tdAction.appendChild(btnRemove);
        tr.appendChild(tdAction);

        cartItems.appendChild(tr);

        totalMoney += subtotal;
        totalQty += item.qty;
    });

    cartTotal.textContent = formatMoney(totalMoney);
    cartCount.textContent = totalQty;
}
tourList.addEventListener("click", function (e) {
    if (!e.target.classList.contains("btn-add-cart")) {
        return;
    }

    var id = Number(e.target.dataset.id);

    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === id) {
            cart[i].qty = cart[i].qty + 1;
            renderCart();
            return;
        }
    }

    for (var j = 0; j < tours.length; j++) {
        if (tours[j].id === id) {
            cart.push({
                id: tours[j].id,
                name: tours[j].name,
                price: tours[j].price,
                qty: 1
            });
            break;
        }
    }

    renderCart();
});

cartItems.addEventListener("click", function (e) {
    var id = Number(e.target.dataset.id);
    if (!id) {
        return;
    }
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === id) {
            if (e.target.classList.contains("btn-increase")) {
                cart[i].qty = cart[i].qty + 1;
            } else if (e.target.classList.contains("btn-decrease")) {
                if (cart[i].qty > 1) {
                    cart[i].qty = cart[i].qty - 1;
                }
            } else if (e.target.classList.contains("btn-remove")) {
                cart.splice(i, 1); 
            }
            break;
        }
    }

    renderCart();
});


clearCartBtn.addEventListener("click", function () {
    cart = [];
    renderCart();
});

checkoutForm.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = document.getElementById("customer-name").value.trim();
    var email = document.getElementById("customer-email").value.trim();
    var phone = document.getElementById("customer-phone").value.trim();

    if (cart.length === 0) {
        alert("Giỏ hàng đang trống!");
        return;
    }
    if (name === "") {
        alert("Vui lòng nhập họ và tên!");
        return;
    }
    if (email.indexOf("@") === -1) {
        alert("Email không hợp lệ!");
        return;
    }
    if (phone.length !== 10 || isNaN(phone)) {
        alert("Số điện thoại phải là 10 chữ số!");
        return;
    }

    alert("Đặt tour thành công! Cảm ơn " + name);
    cart = [];
    renderCart();
    checkoutForm.reset();
});

for (var j = 0; j < navLinks.length; j++) {
    navLinks[j].addEventListener("click", function () {
        for (var k = 0; k < navLinks.length; k++) {
            navLinks[k].classList.remove("active");
        }
        this.classList.add("active");
    });
}
renderTours();
renderCart();

