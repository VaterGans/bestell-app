# 🍔 Burger House – Ordering App

An ordering website for the fictional restaurant **Burger House**. Browse the menu of burgers, pizzas and salads, add dishes to your basket and complete a (simulated) order.

The project is built with **plain HTML, CSS and JavaScript**, with no frameworks, libraries or backend.

## Features

- **Menu in three categories:** burgers, pizzas and salads, each with a photo, ingredients and price
- **Dynamic rendering:** all dishes come from a single data source (`js/db.js`) and are rendered into the page by template functions
- **Basket**
  - Add dishes, change the quantity with `+` / `−` or remove them completely
  - A counter on the basket icon shows the number of items
  - Animated opening and closing
- **Price calculation:** subtotal, delivery fee and total are calculated live
- **Delivery or pickup:** a toggle in the basket; the €4.99 delivery fee is waived for pickup or for orders of €25 or more
- **Order confirmation:** after checkout, a confirmation dialog appears and the basket is cleared
- **Responsive design:** adapted layouts for desktop and mobile, including a bottom navigation bar on smartphones

## Technologies

| Area | Implementation |
|---|---|
| Structure | HTML5 (including the `<dialog>` element) |
| Styling | CSS3 with custom properties, Flexbox, animations and media queries |
| Logic | Vanilla JavaScript (ES6, template literals) |
| Fonts | [Arima](https://fonts.google.com/specimen/Arima) and [Palanquin](https://fonts.google.com/specimen/Palanquin), hosted locally |

## Getting started

No installation required.

1. Clone the repository:
   ```bash
   git clone https://github.com/VaterGans/bestell-app.git
   ```
2. Open `index.html` in your browser

Alternatively, you can run the project in VS Code with the **Live Server** extension.

## Project structure

```
bestell-app/
├── index.html          # Page skeleton
├── style.css           # Main stylesheet
├── styles/
│   ├── root.css        # Color variables
│   └── fonts.css       # Font definitions
├── script.js           # Logic: basket, price calculation, dialog
├── js/
│   ├── db.js           # Menu data (categories, dishes, prices, ingredients)
│   └── templates.js    # HTML templates for dishes, basket and bill
└── assets/
    ├── fonts/          # Arima, Palanquin, Palanquin Dark
    └── img/
        ├── photo/      # Dish photos and header image
        └── pic/        # Logos, icons, favicon
```

## Customizing the menu

All dishes are defined in `js/db.js`. An entry looks like this:

```js
{
    "id": 12,
    "name": "All meat burger",
    "picture": "assets/img/photo/B_all-meat.jpg",
    "price": 15.90,
    "basic_ingredients": [
        { "name": "Beef", "choosen": true },
        { "name": "Bacon", "choosen": true }
    ],
    "inBasket": false,
    "quantity": 0
}
```

The `id` has two digits: the first stands for the category (1 = burgers, 2 = pizzas, 3 = salads), the second for the dish's position within that category. New dishes must follow this scheme so the basket can find them.

## Possible extensions

- Choosing extra ingredients (the `additional_ingredients` data structure is already in place)
- Saving the basket in `localStorage` so it survives a page reload
- Real order processing with a backend

## Notes

This is a learning project. The restaurant "Burger House", its ratings and the orders are fictional; no real orders are placed.

The Arima and Palanquin fonts are licensed under the [SIL Open Font License](https://openfontlicense.org/).
