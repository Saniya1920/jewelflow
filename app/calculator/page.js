'use client';

import { useState } from 'react';

export default function Calculator() {
  // State to store input values
  const [materialCost, setMaterialCost] = useState('');
  const [packagingCost, setPackagingCost] = useState('');
  const [timeSpent, setTimeSpent] = useState('');
  const [profitMargin, setProfitMargin] = useState('');
  const [finalPrice, setFinalPrice] = useState(null);

  // Function to calculate the price
  const calculatePrice = () => {
    // Convert strings to numbers
    const material = parseFloat(materialCost) || 0;
    const packaging = parseFloat(packagingCost) || 0;
    const time = parseFloat(timeSpent) || 0;
    const margin = parseFloat(profitMargin) || 0;

    // Calculate total cost
    const hourlyRate = 15; // Assume $15/hour for labor
    const laborCost = time * hourlyRate;
    const totalCost = material + packaging + laborCost;

    // Calculate final price with profit margin
    const price = totalCost * (1 + margin / 100);
    
    setFinalPrice(price.toFixed(2));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h1 className="text-3xl font-bold text-purple-600 mb-6 text-center">
            💎 Pricing Calculator
          </h1>
          
          <p className="text-gray-600 mb-8 text-center">
            Calculate the perfect price for your handmade jewelry
          </p>

          <div className="space-y-4">
            {/* Material Cost Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Material Cost ($)
              </label>
              <input
                type="number"
                value={materialCost}
                onChange={(e) => setMaterialCost(e.target.value)}
                placeholder="e.g., 25.00"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Packaging Cost Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Packaging Cost ($)
              </label>
              <input
                type="number"
                value={packagingCost}
                onChange={(e) => setPackagingCost(e.target.value)}
                placeholder="e.g., 5.00"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Time Spent Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Time Spent (hours)
              </label>
              <input
                type="number"
                value={timeSpent}
                onChange={(e) => setTimeSpent(e.target.value)}
                placeholder="e.g., 3.5"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">
                We calculate labor at $15/hour
              </p>
            </div>

            {/* Profit Margin Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Profit Margin (%)
              </label>
              <input
                type="number"
                value={profitMargin}
                onChange={(e) => setProfitMargin(e.target.value)}
                placeholder="e.g., 40"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Calculate Button */}
            <button
              onClick={calculatePrice}
              className="w-full bg-purple-600 text-white py-4 rounded-lg font-semibold hover:bg-purple-700 transition duration-200 shadow-lg"
            >
              Calculate Price
            </button>

            {/* Result Display */}
            {finalPrice !== null && (
              <div className="mt-6 p-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-center">
                <p className="text-white text-sm mb-2">Recommended Selling Price</p>
                <p className="text-white text-5xl font-bold">
                  ${finalPrice}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Helpful Tips */}
        <div className="mt-8 bg-white rounded-lg p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            💡 Pricing Tips
          </h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li>• Include ALL costs: materials, packaging, shipping, platform fees</li>
            <li>• Don't undervalue your time - $15/hour is a baseline</li>
            <li>• Typical profit margins: 30-50% for handmade items</li>
            <li>• Research competitor pricing for similar items</li>
          </ul>
        </div>
      </div>
    </div>
  );
}