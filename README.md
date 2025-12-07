# Vending Machine Application

A responsive React.js vending machine application with full CRUD operations for product management.

## Features

### Core Features
- **Product Management**: Create, Read, Update, and Delete products
- **Inventory Control**: Maximum 15 units per product type
- **Transaction System**: Insert coins, purchase products, and receive change
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Mock API**: Initial product data loaded from simulated external resource

### New Features
- **Transaction History**: View the last 5 purchases with product name, price, change, and timestamp
- **Low Stock Warnings**: Products with quantity < 3 are highlighted with orange borders and badges
- **Sound Effects**: Audio feedback for coin insertion, successful purchases, and errors (Web Audio API)
- **Search & Filter**: Search products by name and filter by price ranges
- **Product Images**: Display product images from URLs

## Currency & Accepted Denominations

**Currency**: USD (United States Dollar)

**Accepted Coin Denominations**:

- $0.25 (Quarter)
- $0.50 (Half Dollar)
- $1.00 (Dollar)
- $2.00 (Two Dollars)

**Note**: The vending machine only accepts the denominations listed above. Other amounts will not be processed.

## Technology Stack

- **Framework**: React.js 19.2.0 (with Hooks)
- **Build Tool**: Vite 7.2.6
- **Styling**: Tailwind CSS 3.4.18 (utility classes)
- **Icons**: Lucide React
- **State Management**: React useState and useEffect hooks
- **Audio**: Web Audio API for sound effects

## How to Build and Start the Project

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone or download the project**:

   ```bash
   cd vending-machine
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Start the development server**:

   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to the URL shown in terminal (typically):
   ```
   http://localhost:5173
   ```

### Building for Production

To create a production-ready build:

```bash
npm run build
```

The optimized files will be in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## How to Use the Vending Machine

### Buying Products

1. **Insert coins** by clicking the coin buttons ($0.25, $0.50, $1.00, $2.00)
2. **View balance** on the digital display
3. **Click on a product** to purchase it
4. If you have sufficient funds, the product will be dispensed and change returned
5. If insufficient, a message will prompt you to insert more coins

### Returning Coins

- Click the **"Return Coins"** button to cancel your transaction and get your money back

### Managing Products (Admin Functions)

#### Add New Product

1. Click the **"Add Product"** button
2. Enter product name, price, quantity (max 15), and optional image URL
3. Click **"Save"**

#### Edit Existing Product

1. Click the **"Edit"** button on any product card
2. Modify the product details (name, price, quantity, image URL)
3. Click **"Save"**

#### Delete Product

1. Click the **"Delete"** button on any product card
2. Product will be removed immediately

### Using Search & Filter

#### Search Products

1. Type in the search box to filter products by name
2. Search is case-insensitive and updates in real-time

#### Filter by Price

Use the dropdown to filter products by price range:
- **All Prices**: Show all products
- **Under $1.00**: Show products cheaper than $1.00
- **$1.00 - $2.00**: Show products in this price range
- **Over $2.00**: Show products more expensive than $2.00

### Viewing Transaction History

- The **Recent Purchases** section shows the last 5 transactions
- Each transaction displays:
  - Product name
  - Purchase price
  - Change given
  - Date and time of purchase

### Low Stock Alerts

Products with quantity less than 3 are automatically highlighted:
- Orange border and background
- "Low Stock" badge on product image
- Orange-colored stock counter

## Application Architecture

### Components

- **VendingMachine** (Main Component): Handles all business logic and state management
- **ProductCard**: Individual product display with image, price, stock, and action buttons
- **ProductForm**: Reusable modal component for adding and editing products
- **ControlPanel**: Coin insertion buttons and balance display
- **TransactionHistory**: Shows recent purchase history
- **SearchFilter**: Search and price filtering controls

### State Management

All product data is managed in the application state using React hooks. Changes are not persisted to the mock API but remain in memory during the session.

### Mock API

The `mockAPI` object simulates an external data source:

- Provides initial product data with a 500ms delay to simulate network latency
- Returns 6 default products with varying prices, quantities, and images
- Images are sourced from Unsplash for demonstration purposes

### Key Functions

- `insertCoin(amount)`: Adds coin value to inserted amount
- `buyProduct(product)`: Processes purchase if sufficient funds available
- `reset()`: Returns all inserted coins and cancels transaction
- `addProduct()`, `updateProduct()`, `deleteProduct()`: CRUD operations

## Features Detail

### Change Calculation

The machine automatically calculates and displays change when a purchase is made with excess funds.

### Stock Management

- Products display current quantity
- Out-of-stock products show reduced opacity and cannot be purchased
- Low stock products (quantity < 3) are highlighted with orange styling
- Stock decreases by 1 with each purchase

### Transaction Messages

Clear feedback is provided for all actions:

- Insufficient funds messages
- Purchase confirmation with change amount
- Return coins confirmation
- Out of stock alerts

### Sound Effects

The application uses Web Audio API to provide audio feedback:
- **Coin Insertion**: Dual-tone chime (800Hz → 1000Hz)
- **Successful Purchase**: Three-note melody (C-E-G notes)
- **Error/Out of Stock**: Low-frequency alert (200Hz)

All sounds are generated in-browser without external audio files.

### Search & Filter System

- **Real-time search**: Filters products as you type
- **Case-insensitive**: Matches products regardless of case
- **Price filtering**: Four price range options
- **Combined filtering**: Search and price filters work together
- **Empty state**: Shows "No products found" when no matches

## Responsive Design

The application uses Tailwind CSS grid system to adapt to different screen sizes:

- **Mobile**: Single column layout with stacked sections
- **Tablet**: Two-column product grid
- **Desktop**: Four-column layout with two-column product grid, control panel, and transaction history side by side

## Project Structure

```
vending-machine/
├── src/
│   ├── components/
│   │   ├── VendingMachine.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductForm.jsx
│   │   ├── ControlPanel.jsx
│   │   ├── TransactionHistory.jsx
│   │   └── SearchFilter.jsx
│   ├── utils/
│   │   ├── constants.js
│   │   └── sounds.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Future Enhancements

Potential improvements for future versions:

- Persist data to a real backend API or localStorage
- Add user authentication for admin functions
- Implement more payment methods (credit card, digital wallets)
- Advanced analytics dashboard with charts
- Export transaction history to CSV/PDF
- Multi-language support
- Dark mode toggle
- Product categories and sorting options

## License

MIT License - Feel free to use and modify as needed.

## Support

For issues or questions, please refer to the React.js documentation at https://react.dev/
