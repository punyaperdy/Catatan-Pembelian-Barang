# Shopping List Application

## Overview
The Shopping List Application is a simple web-based tool that allows users to manage their daily shopping lists. Users can add items, mark them as purchased, edit existing items, and delete items from their list. The application also stores the shopping list in the browser's LocalStorage, ensuring that the list persists even after the page is refreshed.

## Features
- Add new items to the shopping list
- Edit existing items
- Mark items as purchased
- Delete items from the list
- Persistent storage using LocalStorage
- User-friendly interface

## Project Structure
```
shopping-list-app
├── src
│   ├── index.html        # Main HTML document
│   ├── css
│   │   └── styles.css    # Styles for the application
│   ├── js
│   │   ├── app.js        # Main application logic
│   │   └── utils.js      # Utility functions
│   └── assets
│       └── data.json     # Initial data for the shopping list
├── tests
│   └── app.test.js       # Unit tests for the application
└── README.md             # Project documentation
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd shopping-list-app
   ```
3. Open `src/index.html` in your web browser to view the application.

## Usage
- To add an item, type the item name in the input field and click the "Add" button.
- To edit an item, click on the item text, make your changes, and press "Enter".
- To mark an item as purchased, click the checkbox next to the item.
- To delete an item, click the "Delete" button next to the item.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.