import React from "react";
import { Receipt } from "lucide-react";

export default function TransactionHistory({ transactions }) {
  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-2xl p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Receipt size={24} />
          Recent Purchases
        </h2>
        <p className="text-gray-500 text-center py-4">No transactions yet</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-2xl p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <Receipt size={24} />
        Recent Purchases
      </h2>
      <div className="space-y-3">
        {transactions.map((transaction, index) => (
          <div
            key={index}
            className="border-l-4 border-green-500 bg-gray-50 p-3 rounded"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-gray-800">
                  {transaction.productName}
                </p>
                <p className="text-sm text-gray-600">
                  {new Date(transaction.timestamp).toLocaleString()}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-600">
                  ${transaction.price.toFixed(2)}
                </p>
                {transaction.change > 0 && (
                  <p className="text-xs text-gray-500">
                    Change: ${transaction.change.toFixed(2)}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
