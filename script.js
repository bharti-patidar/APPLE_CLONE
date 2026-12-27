
document.addEventListener("DOMContentLoaded", () => {

    let bag = JSON.parse(localStorage.getItem("appleBag")) || [];

    // Add buttons to product cards
    document.querySelectorAll(".product-card").forEach(card => {

        let name = card.querySelector("h3")?.innerText || "Apple Product";
        let priceText = card.querySelector("h4")?.innerText || "";
        let price = Number(priceText.replace(/[^\d]/g, ""));
        let image = card.querySelector("img")?.getAttribute("src") || "";

        if (!price) return;

        let btn = document.createElement("button");
        btn.className = "add-bag-btn";
        btn.innerText = "Add to Bag";

        btn.addEventListener("click", () => {
            let item = bag.find(p => p.name === name);

            if (item) {
                item.quantity++;
            } else {
                bag.push({
                    name: name,
                    price: price,
                    image: image,
                    quantity: 1
                });
            }

            saveBag();
            openBag();
        });

        card.appendChild(btn);
    });

    // Create shopping bag drawer
    let drawer = document.createElement("div");
    drawer.className = "bag-drawer";

    drawer.innerHTML = `
        <div class="bag-header">
            <h2>Your Bag</h2>
            <button class="close-bag">×</button>
        </div>
        <div class="bag-items"></div>
        <div class="bag-footer">
            <h3 class="bag-total"></h3>
            <p>Thank you for shopping with us.</p>
        </div>
    `;

    document.body.appendChild(drawer);

    // Overlay
    let overlay = document.createElement("div");
    overlay.className = "bag-overlay";
    document.body.appendChild(overlay);

    // Navbar bag icon
    let bagIcon = document.querySelector(".nav-icons a:last-child");

    if (bagIcon) {
        bagIcon.href = "#";
        bagIcon.addEventListener("click", e => {
            e.preventDefault();
            openBag();
        });
    }

    function saveBag() {
        localStorage.setItem("appleBag", JSON.stringify(bag));
        renderBag();
    }

    function openBag() {
        drawer.classList.add("active");
        overlay.classList.add("active");
        renderBag();
    }

    function closeBag() {
        drawer.classList.remove("active");
        overlay.classList.remove("active");
    }

    drawer.querySelector(".close-bag").addEventListener("click", closeBag);
    overlay.addEventListener("click", closeBag);

    function renderBag() {
        let items = drawer.querySelector(".bag-items");
        let total = 0;
        let count = 0;

        items.innerHTML = "";

        if (bag.length === 0) {
            items.innerHTML = "<p class='empty-bag'>Your bag is empty.</p>";
        }

        bag.forEach((item, index) => {
            total += item.price * item.quantity;
            count += item.quantity;

            items.innerHTML += `
                <div class="bag-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="bag-info">
                        <h3>${item.name}</h3>
                        <p>₹${item.price.toLocaleString("en-IN")}</p>

                        <div class="quantity">
                            <button data-action="minus" data-index="${index}">−</button>
                            <span>${item.quantity}</span>
                            <button data-action="plus" data-index="${index}">+</button>
                        </div>

                        <button class="remove-item"
                            data-action="remove" data-index="${index}">
                            Remove
                        </button>
                    </div>
                </div>
            `;
        });

        drawer.querySelector(".bag-total").innerText =
            "Total: ₹" + total.toLocaleString("en-IN");

        let payBtn = drawer.querySelector(".pay-btn");

if (!payBtn) {
  payBtn = document.createElement("button");
  payBtn.className = "pay-btn";
  payBtn.type = "button";
  drawer.querySelector(".bag-total").after(payBtn);
}

payBtn.textContent = "Payment Options";
payBtn.hidden = count === 0;

payBtn.onclick = () => {
  const choice = prompt(
    "Select payment method:\n1. UPI\n2. Card\n3. Cash on Delivery"
  );

  const methods = {
    "1": "UPI",
    "2": "Card",
    "3": "Cash on Delivery"
  };

  if (methods[choice]) {
    alert("Demo checkout: " + methods[choice] +
      "\nNo payment was made.");
  }
};
        
        if (bagIcon) {
            bagIcon.setAttribute("aria-label", `Shopping bag, ${count} items`);
            bagIcon.setAttribute("title", `Bag (${count})`);
        }
    }

    // Quantity and remove buttons
    drawer.addEventListener("click", e => {
        let btn = e.target.closest("[data-action]");
        if (!btn) return;

        let index = Number(btn.dataset.index);
        let action = btn.dataset.action;

        if (action === "plus") {
            bag[index].quantity++;
        }

        if (action === "minus") {
            bag[index].quantity--;

            if (bag[index].quantity <= 0) {
                bag.splice(index, 1);
            }
        }

        if (action === "remove") {
            bag.splice(index, 1);
        }

        saveBag();
    });

    renderBag();
});
