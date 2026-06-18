const menuCategories = {
    dishes: [],
    beverages: [],
}

class menuItem {
    constructor (name, price, description) {
        this.name = name;
        this.price = price;
        this.description = description;
    }
}

function addMenuItemToArray(menuCategory, name, price, description, ) {
    const array = menuCategories[menuCategory];
    array.push(new menuItem(name, price, description));
}

addMenuItemToArray('dishes', 'Spaghetti alla Gricia', '$11', 'Spaghetti, Guanciale & Pecorino Romano');
addMenuItemToArray('dishes', 'Spaghetti all\'Amatriciana', '$12', 'Spaghetti, Guanciale, Tomatoes & Pecorino Romano');
addMenuItemToArray('dishes', 'Spaghetti carbonara', '$13', 'Spaghetti, Guanciale, Eggs & Pecorino Romano');

addMenuItemToArray('beverages', 'House Red', '$10', 'Shiraz');
addMenuItemToArray('beverages', 'Martini', '$10', 'Vodka, Dry Vermouth & Olives');
addMenuItemToArray('beverages', 'Margarita', '$10', 'Tequila, Triple Sec & Sour Mix');

const createContentMenu = () => {
    const content = document.querySelector("#content");

    for (const [key, value] of Object.entries(menuCategories)) {
        const categoryContainer = document.createElement('div');
        categoryContainer.classList.add('category-container');
        
        content.appendChild(categoryContainer);

        const categoryName = document.createElement('h3');
        categoryName.textContent = `${key.charAt(0).toUpperCase()}${key.slice(1)}`;

        categoryContainer.appendChild(categoryName);

        value.forEach((menuItem) => {
            const menuItemContainer = document.createElement('div');
            menuItemContainer.classList.add('menu-item-container');
            categoryContainer.appendChild(menuItemContainer);
            
            const menuItemName = document.createElement('h4');
            menuItemName.textContent = menuItem.name;
            menuItemName.classList.add('menu-item-name');
            menuItemContainer.appendChild(menuItemName);

            const menuItemPrice = document.createElement('span');
            menuItemPrice.textContent = menuItem.price;
            menuItemPrice.classList.add('menu-item-price');
            menuItemContainer.appendChild(menuItemPrice);

            const menuItemDescription = document.createElement('span');
            menuItemDescription.textContent = menuItem.description;
            menuItemDescription.classList.add('menu-item-description');
            menuItemContainer.appendChild(menuItemDescription);
        });
    }
}

export { createContentMenu };
