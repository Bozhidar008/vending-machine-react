import React from "react";
import { Edit2, Trash2, AlertTriangle } from "lucide-react";

export default function ProductCard({
  product,
  selectedProduct,
  onBuy,
  onEdit,
  onDelete,
}) {
  const isLowStock = product.quantity > 0 && product.quantity < 3;

  return (
    <div
      className={`border-2 rounded-lg overflow-hidden cursor-pointer transition ${
        selectedProduct?.id === product.id
          ? "border-blue-500 bg-blue-50"
          : isLowStock
          ? "border-orange-400 bg-orange-50"
          : "border-gray-200 hover:border-blue-300"
      } ${product.quantity === 0 ? "opacity-50" : ""}`}
      onClick={() => onBuy(product)}
    >
      {product.image && (
        <div className="relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-32 object-cover"
          />
          {isLowStock && (
            <div className="absolute top-2 right-2 bg-orange-500 text-white px-2 py-1 rounded-full flex items-center gap-1 text-xs font-bold">
              <AlertTriangle size={12} />
              Low Stock
            </div>
          )}
        </div>
      )}

      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-800">{product.name}</h3>
        <p className="text-green-600 font-semibold">
          ${product.price.toFixed(2)}
        </p>
        <p className={`text-sm ${isLowStock ? "text-orange-600 font-semibold" : "text-gray-600"}`}>
          Stock: {product.quantity}
        </p>

        <div className="flex gap-2 mt-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(product);
            }}
            className="flex-1 bg-blue-500 text-white px-2 py-1 rounded text-sm hover:bg-blue-600 flex items-center justify-center gap-1"
          >
            <Edit2 size={14} /> Edit
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(product.id);
            }}
            className="flex-1 bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600 flex items-center justify-center gap-1"
          >
            <Trash2 size={14} /> Delete
          </button>
        </div>
      </div>
    </div>
  );
}
