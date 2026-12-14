function templateCategory(currentCategory, indexCategory){
    return `<section id="cat${indexCategory}">
                <div class="catHeaderBG">
                    <div class="content1440 catHeader">
                        <img src="${currentCategory.categoryImage}" height="91px" class="catIconSize">
                        <h2 id="cat0">${currentCategory.categoryName}<span style="font-weight: normal;">${currentCategory.categoryInfo}</h2>
                    </div>
                </div>
                <div class="catItemsArea">
                    <div class="items content1440 flex col gap15">`
}

function templateEndofCategory(){
    return `        </div>
                </div>
            </section>`
}

function templateItem(currentItem){
    return `<div class="itemWrapper width-closed-basket">
            <img src="${currentItem.picture}" class="itemPic">
            <div class="title-and-ingredients flex col">
                <div class="itemTitle">${currentItem.name}</div>
                <div class="itemIngredients">${currentItem.basic_ingredients.map(ingredient => ingredient.name).join(", ")}</div>
            </div>
            <div class="price-and-basketButton flex col">
                <div class="itemPrice">${currentItem.price.toLocaleString("de-DE", { minimumFractionDigits: 2 })} €</div>
                <button id="${currentItem.id}" class="basket" onClick="moveItemsToBasket(${currentItem.id})">Add to basket</button>
            </div>
        </div>`
}

function templateBasketItem(currentBasketItem, trashA, trashB, indexBasket){
    return `<div id="basketItem${currentBasketItem.id}" class="basketItem">
                <div id="basketItemNameAndTrashArea">
                    <div id="basketItemName${currentBasketItem.id}" class="basketItemName">${currentBasketItem.name}</div>
                    ${trashA}
                </div>
                <div id="basket_quantity-and-price${currentBasketItem.id}" class="basket_quantity-and-price">
                    <div id="basketItemQuantity${currentBasketItem.id}" class="basketItemQuantity">
                        ${trashB}
                        <span>${currentBasketItem.quantity}</span>
                        <span id="increaseByOneButton${currentBasketItem.id}" onclick="increaseItemByOne(${indexBasket})">+</span>
                        </div>
                    <div id="basketItemPrice" class="basketItemPrice">${(currentBasketItem.price*currentBasketItem.quantity).toLocaleString("de-DE", { minimumFractionDigits: 2 })} €</div>
                </div>
            </div>`
}

function templateBill (totalPrice, subTotalPrice, deliveryFee) {
    return `<table>
                <tr>
                    <td>Subtotal</td>
                    <td id="$subtotal" align="right">${subTotalPrice.toLocaleString("de-DE", { minimumFractionDigits: 2 })} €</td>
                </tr>
                <tr>
                    <td>Delivery Fee*</td>
                    <td id="deliveryFee" align="right">${deliveryFee.toLocaleString("de-DE", { minimumFractionDigits: 2 })} €</td>
                </tr>
                <tr>
                    <td colspan=2 class="line"><hr></td>
                <tr class="total">
                    <td>Total</td>
                    <td id="totalAmount" align="right">${totalPrice.toLocaleString("de-DE", { minimumFractionDigits: 2 })} €</td>
                </tr>
            </table>`
}