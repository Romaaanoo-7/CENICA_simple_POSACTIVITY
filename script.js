var menuData = {
    "item1": { name: "Burger", price: 55.00 },
    "item2": { name: "Fries", price: 35.00 },
    "item3": { name: "Soda", price: 25.00 },
    "item4": { name: "Ice Cream", price: 20.00 }
};

var currentTotal = 0;
var orderItems = [];

window.onload = function () {
    renderMenu();
};

function renderMenu() {
    var menuContainer = document.getElementById("menu-items");

    for (var key in menuData) {
        if (menuData.hasOwnProperty(key)) {
            var item = menuData[key];

            var btn = document.createElement("button");
            btn.className = "item-btn";
            btn.innerHTML = item.name + " - ₱" + item.price.toFixed(2);

            // Pre-ES6 lacks block-scoped 'let'. We use an IIFE (closure) 
            // here to lock in the current value of 'key' for the onclick event. 
            // Without this, hoisting causes all buttons to add the last item in the loop.
            btn.onclick = (function (itemKey) {
                return function () {
                    addToOrder(itemKey);
                };
            })(key);

            menuContainer.appendChild(btn);
        }
    }
}

function addToOrder(key) {
    var selectedItem = menuData[key];

    currentTotal += selectedItem.price;

    var orderList = document.getElementById("order-list");
    var listItem = document.createElement("li");

    listItem.innerHTML = "<span>" + selectedItem.name + "</span><span>₱" + selectedItem.price.toFixed(2) + "</span>";
    orderList.appendChild(listItem);

    document.getElementById("total-price").innerHTML = currentTotal.toFixed(2);
}