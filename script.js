let basketItemArea = document.getElementById("basketItemArea");
let itemWrapper = document.getElementsByClassName("itemWrapper");
let emptyBasket = document.getElementById("emptyBasket");
let basketWithItems = document.getElementById("basket-with-items");
let basketButton = document.getElementById("basketButton");
let basketIcon = document.getElementById("basketIcon");
let basketIconCounterItems = document.getElementById("basketIconCounterItems");
let yourBasket = document.getElementById("yourBasket");
let basketClosing = document.getElementById("basketClosing");
let bill = document.getElementById("bill");
let orderButton = document.getElementById("orderNow");
let dialogRef = document.getElementById("orderConfirmation");
let counterItemsFooter = document.getElementById("counterItemsFooter");
let basketImage = document.getElementById("basketImage");
let isDelivery = true;


function init() {
    renderMenu();
}

function renderMenu() {

    let code = "";

    for (let indexCategory = 0; indexCategory < foods.length; indexCategory++) {

        let currentCategory = foods[indexCategory];

        code += templateCategory(currentCategory, indexCategory);
        code += renderItems(currentCategory);
        code += templateEndofCategory();
    }

    document.getElementById("articles").innerHTML = code;
}

function renderItems(currentCategory) {
    let listofItems = "";

    for (let indexItems = 0; indexItems < currentCategory.items.length; indexItems++) {
        let currentItem = currentCategory.items[indexItems];

        listofItems += templateItem(currentItem);
    }

    return listofItems;
}

function basicIngredients() {
    for (let indexIngredients = 0; Ingredients < array.length; Ingredients++) {
        const element = array[Ingredients];
    }
}

function moveItemsToBasket(id) {
    let itemInJson = getItemInJson(id);
    isItemAlreadyInBasket(itemInJson);
    changeToAdded(id, itemInJson);
    renderBasket(basket);
    updateBasketIcon();
    updateBasketItemAmount();
}

function getItemInJson(id) {
    let idInteger = id.toString();
    let firstDigit = parseInt(idInteger[0]);
    let lastDigit = parseInt(idInteger[1]);
    return foods[firstDigit - 1].items[lastDigit - 1];
}

function isItemAlreadyInBasket(currentItem) {
    if (currentItem.inBasket == false) {
        currentItem.inBasket = true;
        currentItem.quantity++;
        basket.push(currentItem);
    } else {
        currentItem.quantity++;
    }
}

function changeToAdded(id, itemInJson) {
    let added = document.getElementById(id)
    added.classList.add("highlighted");
    added.innerHTML = "added " + itemInJson.quantity;
}

function clearBasket(basket) {
    for (let indexBasket = 0; indexBasket < basket.length; indexBasket++) {
        let currentId = basket[indexBasket].id;
        setBackItem(currentId);
    }
    basket.length = 0;
    changeBasket(basket);
    renderMenu();
}

function renderAdded(id, quantity) {
    let added = document.getElementById(id);
    if (quantity == 0) {
        added.innerHTML = "Add to basket";
        added.classList.remove("highlighted");
    } else {
        added.innerHTML = "added " + quantity;
    }
}

function setBackItem(id) {
    let itemInJson = getItemInJson(id);
    itemInJson.quantity = 0;
    itemInJson.inBasket = false;
    return itemInJson;
}

function changeBasket(basket) {
    if (basket.length == 0) {
        basketWithItems.classList.add("hidden");
        emptyBasket.classList.remove("hidden");
    } else {
        renderBasket(basket);
    }
}

function removeFromBasket(indexBasket, id) {
    let itemInJson = setBackItem(id);
    basket.splice(indexBasket, 1);
    changeBasket(basket);
    renderAdded(id, itemInJson.quantity);
    updateBasketIcon();
    updateBasketItemAmount();
}

function renderBasket(basket) {
    changeBasketSight();
    renderBasketItemArea(basket);
    getBill();
    renderOrderButton();
}

function changeBasketSight() {
    if (emptyBasket.className != "hidden") {
        emptyBasket.classList.add("hidden");
        basketWithItems.classList.remove("hidden");
    }
}

function renderBasketItemArea(basket) {
    basketItemArea.innerHTML = "";
    for (let indexBasket = 0; indexBasket < basket.length; indexBasket++) {
        let currentBasketItem = basket[indexBasket];
        let trashA = showTrashA(currentBasketItem, indexBasket);
        let trashB = showTrashB(currentBasketItem, indexBasket);
        basketItemArea.innerHTML += templateBasketItem(currentBasketItem, trashA, trashB, indexBasket);
    }
}

function showTrashA(currentBasketItem, indexBasket) {
    let output;
    if (currentBasketItem.quantity <= 1) {
        output = "";
    } else {
        output = `<button class="trash" onclick="removeFromBasket(${indexBasket}, ${currentBasketItem.id})"></button>`;
    }
    return output;
}

function showTrashB(currentBasketItem, indexBasket) {
    let output;
    if (currentBasketItem.quantity > 1) {
        output = `<span id="decreaseByOneButton${currentBasketItem.id}" onclick="decreaseItemByOne(${indexBasket})">-</span>`;
    } else {
        output = `<button class="trash" onclick="removeFromBasket(${indexBasket}, ${currentBasketItem.id})"></button>`;
    }
    return output;
}

function increaseItemByOne(index) {
    basket[index].quantity++;
    renderBasket(basket);
    let id = basket[index].id;
    let quantity = basket[index].quantity;
    renderAdded(id, quantity);
    updateBasketIcon();
    updateBasketItemAmount();
}

function decreaseItemByOne(index) {
    basket[index].quantity--;
    renderBasket(basket);
    let id = basket[index].id;
    let quantity = basket[index].quantity;
    renderAdded(id, quantity);
    updateBasketIcon();
    updateBasketItemAmount();
}

function getBill() {
    let totalPrice = 0;
    let subTotalPrice = 0;
    let deliveryFee = 4.99;
    for (let indexBasket = 0; indexBasket < basket.length; indexBasket++) {
        subTotalPrice += basket[indexBasket].price * basket[indexBasket].quantity;
    }
    deliveryFee = getDeliveryFee(subTotalPrice, deliveryFee);
    totalPrice = subTotalPrice + deliveryFee;
    bill.innerHTML = templateBill(totalPrice, subTotalPrice, deliveryFee);
    return totalPrice;
}

function getDeliveryFee(subTotalPrice, deliveryFee) {
    if (subTotalPrice >= 25.00) {
        deliveryFee = 0;
    }

    if (!isDelivery) {
        deliveryFee = 0;
    }

    return deliveryFee;

}

function changeDeliveryCollecting() {
    let delivery = document.getElementById("delivery");
    let collectingText = document.getElementById("collectingText");
    if (delivery.checked) {
        collectingText.innerHTML = "Delivering";
    } else {
        collectingText.innerHTML = "Collecting in person";
    }
    isDelivery = delivery.checked;
    getBill();
    renderOrderButton()
}

function renderOrderButton() {
    let price = getBill();
    orderNow.innerHTML = "Buy now (" + price.toLocaleString("de-DE", { minimumFractionDigits: 2 }) + "€)";
}

function finishOrder(event) {
    openDialog(event)
    closeBasket();
    clearBasket(basket);
    updateBasketIcon();
    updateBasketItemAmount();
}

function openDialog(event) {
    event.stopPropagation();
    dialogRef.showModal();
    dialogRef.classList.add("opened");
}

function closeDialog() {
    dialogRef.close();
    dialogRef.classList.remove("opened");
}

function stayOpen(event) {
    event.stopPropagation();
}

function openBasket() {
    basketButton.classList.add("basket-animation-open");
    basketIcon.classList.add("icon-animation-open");
    for (let item of itemWrapper) {
        item.classList.remove("width-closed-basket");
        item.classList.add("width-open-basket");
    }
    setTimeout(() => {
        basketButton.classList.add("hidden");
        basketIcon.classList.add("hidden");
        yourBasket.classList.remove("hidden");
        basketClosing.classList.remove("hidden");
        basketButton.classList.remove("basket-animation-open");
        basketIcon.classList.remove("icon-animation-open");
    }, 1200);
}

function closeBasket() {
    yourBasket.classList.add("hidden");
    basketButton.classList.remove("hidden");
    basketButton.classList.add("basket-animation-close");
    basketIcon.classList.remove("hidden");
    basketIcon.classList.add("icon-animation-close");
    basketClosing.classList.add("hidden");
    for (let item of itemWrapper) {
        item.classList.add("width-closed-basket");
        item.classList.remove("width-open-basket");
    }
    setTimeout(function () {
        basketButton.classList.remove("basket-animation-close");
        basketIcon.classList.remove("icon-animation-close");
    }, 1200);
}

function getCurrentBasketTotalItems() {
    let totalAmount = 0;
    for (let indexItems = 0; indexItems < basket.length; indexItems++) {
        totalAmount += basket[indexItems].quantity;
    }
    return totalAmount;
}

function updateBasketIcon() {
    if (getCurrentBasketTotalItems() == 0) {
        basketImage.style.backgroundImage = "url(assets/img/pic/basket-dark.png)";
        basketIcon.style.backgroundImage = "url(assets/img/pic/basket.png)";
    } else {
        basketImage.style.backgroundImage = "url(assets/img/pic/basket-filled.svg)";
        basketIcon.style.backgroundImage = "url(assets/img/pic/basket-filled.svg)";
    }
}

function updateBasketItemAmount() {
    counterItemsFooter.innerHTML = getCurrentBasketTotalItems();
    basketIconCounterItems.innerHTML = getCurrentBasketTotalItems();
    if (getCurrentBasketTotalItems() == 0) {
        counterItemsFooter.style.visibility = "hidden";
        basketIconCounterItems.style.visibility = "hidden";
    } else {
        counterItemsFooter.style.visibility = "visible";
        basketIconCounterItems.style.visibility = "visible";
    }
}