import React from "react";
import { Search, Filter } from "lucide-react";

export default function SearchFilter({
  searchTerm,
  onSearchChange,
  priceFilter,
  onPriceFilterChange,
}) {
  return (
    <div className="mb-4 space-y-3">
      <div className="relative">
        <Search
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          size={20}
        />
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex items-center gap-2">
        <Filter size={20} className="text-gray-600" />
        <select
          value={priceFilter}
          onChange={(e) => onPriceFilterChange(e.target.value)}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Prices</option>
          <option value="under1">Under $1.00</option>
          <option value="1to2">$1.00 - $2.00</option>
          <option value="over2">Over $2.00</option>
        </select>
      </div>
    </div>
  );
}
