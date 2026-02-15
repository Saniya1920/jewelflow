import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-purple-600">
      <div className="container mx-auto px-4 py-20">
        {/* Hero Section */}
        <div className="text-center text-white mb-16">
          <h1 className="text-6xl font-bold mb-4 drop-shadow-lg">
            💎 JewelFlow
          </h1>
          <p className="text-2xl mb-2 font-semibold">
            Your Business Helper for Handmade Jewelry
          </p>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Calculate prices perfectly. Track orders effortlessly. 
            Grow your jewelry business with confidence.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          {/* Calculator Card */}
          <Link href="/calculator">
            <div className="bg-white rounded-2xl p-8 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 cursor-pointer group">
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                🧮
              </div>
              <h2 className="text-2xl font-bold text-purple-600 mb-3">
                Pricing Calculator
              </h2>
              <p className="text-gray-600 mb-4">
                Calculate the perfect selling price based on materials, 
                time spent, and desired profit margin. Never undervalue 
                your work again.
              </p>
              <div className="text-purple-600 font-semibold flex items-center">
                Start Calculating 
                <span className="ml-2 group-hover:translate-x-2 transition-transform">
                  →
                </span>
              </div>
            </div>
          </Link>

          {/* Orders Card */}
          <Link href="/orders">
            <div className="bg-white rounded-2xl p-8 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 cursor-pointer group">
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                📦
              </div>
              <h2 className="text-2xl font-bold text-purple-600 mb-3">
                Order Tracker
              </h2>
              <p className="text-gray-600 mb-4">
                Manage all your customer orders in one place. Track 
                status from pending to delivered and never lose track 
                of a sale.
              </p>
              <div className="text-purple-600 font-semibold flex items-center">
                View Orders 
                <span className="ml-2 group-hover:translate-x-2 transition-transform">
                  →
                </span>
              </div>
            </div>
          </Link>
        </div>

        {/* Benefits Section */}
        <div className="text-center text-white">
          <h3 className="text-3xl font-bold mb-8">Why JewelFlow?</h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="backdrop-blur-sm bg-white/10 rounded-xl p-6">
              <div className="text-5xl mb-3">⚡</div>
              <h4 className="text-xl font-semibold mb-2">Fast & Simple</h4>
              <p className="opacity-90">
                No complicated setup. Start tracking orders and calculating 
                prices in seconds.
              </p>
            </div>
            <div className="backdrop-blur-sm bg-white/10 rounded-xl p-6">
              <div className="text-5xl mb-3">💰</div>
              <h4 className="text-xl font-semibold mb-2">Smart Pricing</h4>
              <p className="opacity-90">
                Never undervalue your work. Our calculator factors in all 
                costs plus your desired profit.
              </p>
            </div>
            <div className="backdrop-blur-sm bg-white/10 rounded-xl p-6">
              <div className="text-5xl mb-3">📱</div>
              <h4 className="text-xl font-semibold mb-2">Mobile Friendly</h4>
              <p className="opacity-90">
                Manage your business on the go from any device, anywhere, 
                anytime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}