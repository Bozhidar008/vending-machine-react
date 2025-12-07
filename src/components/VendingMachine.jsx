import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import ProductForm from "./ProductForm";
import ProductCard from "./ProductCard";
import ControlPanel from "./ControlPanel";
import TransactionHistory from "./TransactionHistory";
import SearchFilter from "./SearchFilter";
import { mockAPI } from "../utils/constants";
import { soundManager } from "../utils/sounds";

export default function VendingMachine() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [insertedAmount, setInsertedAmount] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [message, setMessage] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [priceFilter, setPriceFilter] = useState("all");

  // Load initial products from mock API
  useEffect(() => {
    mockAPI.getProducts().then((data) => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  // Insert coin
  const insertCoin = (amount) => {
    soundManager.playCoinSound();
    setInsertedAmount((prev) => Math.round((prev + amount) * 100) / 100);
    setMessage("");
  };

  // Reset transaction
  const reset = () => {
    if (insertedAmount > 0) {
      setMessage(`Returned $${insertedAmount.toFixed(2)}`);
    }
    setInsertedAmount(0);
    setSelectedProduct(null);
    setTimeout(() => setMessage(""), 3000);
  };

  // Buy product
  const buyProduct = (product) => {
    if (product.quantity === 0) {
      soundManager.playErrorSound();
      setMessage("Out of stock!");
      setTimeout(() => setMessage(""), 3000);
      return;
    }

    if (insertedAmount < product.price) {
      setSelectedProduct(product);
      setMessage(`Insert $${(product.price - insertedAmount).toFixed(2)} more`);
      return;
    }

    const change = Math.round((insertedAmount - product.price) * 100) / 100;

    // Update product quantity
    setProducts(
      products.map((p) =>
        p.id === product.id ? { ...p, quantity: p.quantity - 1 } : p
      )
    );

    // Add transaction to history (keep last 5)
    const newTransaction = {
      productName: product.name,
      price: product.price,
      change: change,
      timestamp: new Date().toISOString(),
    };
    setTransactions((prev) => [newTransaction, ...prev].slice(0, 5));

    soundManager.playPurchaseSound();
    setMessage(`Dispensing ${product.name}! Change: $${change.toFixed(2)}`);
    setInsertedAmount(0);
    setSelectedProduct(null);
    setTimeout(() => setMessage(""), 4000);
  };

  // CRUD Operations
  const addProduct = (newProduct) => {
    const id = Math.max(...products.map((p) => p.id), 0) + 1;
    setProducts([...products, { ...newProduct, id }]);
    setShowAddForm(false);
  };

  const updateProduct = (updatedProduct) => {
    setProducts(
      products.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
    setEditingProduct(null);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  // Filter products based on search and price filter
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    let matchesPrice = true;
    if (priceFilter === "under1") {
      matchesPrice = product.price < 1.0;
    } else if (priceFilter === "1to2") {
      matchesPrice = product.price >= 1.0 && product.price <= 2.0;
    } else if (priceFilter === "over2") {
      matchesPrice = product.price > 2.0;
    }

    return matchesSearch && matchesPrice;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 p-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white text-center mb-8 mt-4">
          Vending Machine
        </h1>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Products Display */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Products</h2>
              <button
                onClick={() => setShowAddForm(true)}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center gap-2"
              >
                <Plus size={20} /> Add Product
              </button>
            </div>

            <SearchFilter
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              priceFilter={priceFilter}
              onPriceFilterChange={setPriceFilter}
            />

            <div className="grid sm:grid-cols-2 gap-4">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    selectedProduct={selectedProduct}
                    onBuy={buyProduct}
                    onEdit={setEditingProduct}
                    onDelete={deleteProduct}
                  />
                ))
              ) : (
                <div className="col-span-2 text-center py-8 text-gray-500">
                  No products found
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Control Panel & Transaction History */}
          <div className="lg:col-span-2 space-y-6">
            <ControlPanel
              insertedAmount={insertedAmount}
              message={message}
              onInsertCoin={insertCoin}
              onReset={reset}
            />

            <TransactionHistory transactions={transactions} />
          </div>
        </div>
      </div>

      {/* Add Product Modal */}
      {showAddForm && (
        <ProductForm
          onSave={addProduct}
          onClose={() => setShowAddForm(false)}
          title="Add New Product"
        />
      )}

      {/* Edit Product Modal */}
      {editingProduct && (
        <ProductForm
          product={editingProduct}
          onSave={updateProduct}
          onClose={() => setEditingProduct(null)}
          title="Edit Product"
        />
      )}
    </div>
  );
}
