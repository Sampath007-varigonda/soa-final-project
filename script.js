const restaurants = [
  {
    name: "Paradise Biryani",
    food: "Chicken Biryani",
    category: "Biryani",
    price: 250,
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96a?w=600",
  },
  {
    name: "Pizza Palace",
    food: "Cheese Pizza",
    category: "Pizza",
    price: 299,
    rating: "4.3",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
  },
  {
    name: "Burger House",
    food: "Classic Burger",
    category: "Burger",
    price: 149,
    rating: "4.2",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
  },
  {
    name: "Sweet Treats",
    food: "Chocolate Cake",
    category: "Dessert",
    price: 120,
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
  },
  {
    name: "Royal Biryani",
    food: "Mutton Biryani",
    category: "Biryani",
    price: 320,
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600",
  },
  {
    name: "Italian Pizza",
    food: "Margherita Pizza",
    category: "Pizza",
    price: 199,
    rating: "4.4",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600",
  },
];

let cart = [];
let orders = [];

function displayRestaurants(items) {
  const list = document.getElementById("restaurant-list");

  list.innerHTML = "";

  items.forEach((item, index) => {
    list.innerHTML += `
            <div class="food-card">
                <img src="${item.image}" alt="${item.food}">
                <div class="food-info">
                    <h3>${item.name}</h3>
                    <p>${item.food}</p>
                    <p>⭐ ${item.rating}</p>
                    <h3>₹${item.price}</h3>
                    <button onclick="addToCart(${restaurants.indexOf(item)})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
  });
}

function addToCart(index) {
  cart.push(restaurants[index]);
  updateCart();
  alert("Food added to cart!");
}

function updateCart() {
  document.getElementById("cart-count").innerText = cart.length;
}

function showCart() {
  const modal = document.getElementById("cart-modal");
  const items = document.getElementById("cart-items");

  modal.style.display = "flex";
  items.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    items.innerHTML += `
            <div class="cart-item">
                <span>${item.food} - ₹${item.price}</span>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
  });

  document.getElementById("total").innerText = total;
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
  showCart();
}

function closeCart() {
  document.getElementById("cart-modal").style.display = "none";
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const order = {
    id: Date.now(),
    items: [...cart],
    status: "Pending",
    total: cart.reduce((sum, item) => sum + item.price, 0),
  };

  orders.push(order);
  cart = [];

  updateCart();
  closeCart();
  displayOrders();

  alert("Order placed successfully!");
}

function displayOrders() {
  const orderList = document.getElementById("orders");

  orderList.innerHTML = "";

  orders.forEach((order) => {
    orderList.innerHTML += `
            <div class="order-item">
                <h4>Order #${order.id}</h4>
                <p>Total: ₹${order.total}</p>
                <p>Status: ${order.status}</p>

                <button onclick="updateOrder(${order.id}, 'Accepted')">
                    Accept
                </button>

                <button onclick="updateOrder(${order.id}, 'Rejected')">
                    Reject
                </button>
            </div>
        `;
  });
}

function updateOrder(id, status) {
  const order = orders.find((item) => item.id === id);

  if (order && order.status === "Pending") {
    order.status = status;
    displayOrders();
  }
}

function searchFood() {
  const value = document.getElementById("search").value.toLowerCase();

  const filtered = restaurants.filter(
    (item) =>
      item.name.toLowerCase().includes(value) ||
      item.food.toLowerCase().includes(value),
  );

  displayRestaurants(filtered);
}

function filterCategory(category) {
  if (category === "All") {
    displayRestaurants(restaurants);
    return;
  }

  const filtered = restaurants.filter((item) => item.category === category);

  displayRestaurants(filtered);
}

function addFood() {
  const name = document.getElementById("food-name").value.trim();
  const price = Number(document.getElementById("food-price").value);
  const category = document.getElementById("food-category").value;

  if (!name || !Number.isFinite(price) || price <= 0) {
    alert("Enter a valid food name and price");
    return;
  }

  restaurants.push({
    name: "Restaurant Special",
    food: name,
    category: category,
    price: price,
    rating: "New",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600",
  });

  displayRestaurants(restaurants);

  document.getElementById("food-name").value = "";
  document.getElementById("food-price").value = "";

  alert("Food added successfully!");
}

displayRestaurants(restaurants);
