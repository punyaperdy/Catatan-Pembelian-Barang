// JavaScript code for the shopping list application

document.addEventListener('DOMContentLoaded', () => {
    const shoppingList = document.getElementById('shopping-list');
    const itemInput = document.getElementById('item-input');
    const addButton = document.getElementById('add-button');
    const clearButton = document.getElementById('clear-button');

    // Load items from LocalStorage
    loadItems();

    // Add item event
    addButton.addEventListener('click', () => {
        const itemValue = itemInput.value.trim();
        if (itemValue) {
            addItem(itemValue);
            itemInput.value = '';
        }
    });

    // Clear all items event
    clearButton.addEventListener('click', clearItems);

    function loadItems() {
        const items = JSON.parse(localStorage.getItem('shoppingList')) || [];
        items.forEach(item => {
            displayItem(item);
        });
    }

    function addItem(item) {
        const items = JSON.parse(localStorage.getItem('shoppingList')) || [];
        items.push({ name: item, purchased: false });
        localStorage.setItem('shoppingList', JSON.stringify(items));
        displayItem({ name: item, purchased: false });
    }

    function displayItem(item) {
        const listItem = document.createElement('li');
        listItem.textContent = item.name;
        listItem.className = item.purchased ? 'purchased' : '';

        listItem.addEventListener('click', () => {
            item.purchased = !item.purchased;
            listItem.classList.toggle('purchased');
            updateLocalStorage();
        });

        shoppingList.appendChild(listItem);
    }

    function clearItems() {
        localStorage.removeItem('shoppingList');
        shoppingList.innerHTML = '';
    }

    function updateLocalStorage() {
        const items = Array.from(shoppingList.children).map(li => ({
            name: li.textContent,
            purchased: li.classList.contains('purchased')
        }));
        localStorage.setItem('shoppingList', JSON.stringify(items));
    }
});