import React from "react";
import { DollarSign, RotateCcw } from "lucide-react";
import { COINS } from "../utils/constants";

export default function ControlPanel({
  insertedAmount,
  message,
  onInsertCoin,
  onReset,
}) {
  return (
    <div className="bg-white rounded-lg shadow-2xl p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Control Panel</h2>

      <div className="mb-6">
        <div className="bg-black text-green-400 p-4 rounded font-mono text-2xl text-center mb-4">
          ${insertedAmount.toFixed(2)}
        </div>

        {message && (
          <div className="bg-blue-100 border-l-4 border-blue-500 text-blue-700 p-3 mb-4">
            {message}
          </div>
        )}
      </div>

      <div className="mb-6">
        <h3 className="font-semibold text-gray-700 mb-2">Insert Coins</h3>
        <div className="grid grid-cols-2 gap-2">
          {COINS.map((coin) => (
            <button
              key={coin}
              onClick={() => onInsertCoin(coin)}
              className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 rounded flex items-center justify-center gap-2"
            >
              <DollarSign size={18} />${coin.toFixed(2)}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={onReset}
        className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded flex items-center justify-center gap-2"
      >
        <RotateCcw size={20} />
        Return Coins
      </button>
    </div>
  );
}
