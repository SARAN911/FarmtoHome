const Join = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-4xl font-bold text-center text-green-800 mb-8">Join FarmConnect</h1>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* For Farmers */}
          <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200">
            <div className="text-center mb-4">
              <span className="text-5xl">👨‍🌾</span>
            </div>
            <h2 className="text-2xl font-bold text-green-800 text-center mb-4">For Farmers</h2>
            <ul className="space-y-3 text-gray-700 mb-6">
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Sell directly to consumers
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Get better prices for your produce
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                No middlemen commissions
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Reach wider customer base
              </li>
            </ul>
            <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition duration-300">
              Register as Farmer
            </button>
          </div>

          {/* For Customers */}
          <div className="bg-amber-50 p-6 rounded-xl border-2 border-amber-200">
            <div className="text-center mb-4">
              <span className="text-5xl">🛒</span>
            </div>
            <h2 className="text-2xl font-bold text-amber-800 text-center mb-4">For Customers</h2>
            <ul className="space-y-3 text-gray-700 mb-6">
              <li className="flex items-center">
                <span className="text-amber-500 mr-2">✓</span>
                Buy fresh farm products directly
              </li>
              <li className="flex items-center">
                <span className="text-amber-500 mr-2">✓</span>
                Best prices without middlemen
              </li>
              <li className="flex items-center">
                <span className="text-amber-500 mr-2">✓</span>
                100% authentic and organic
              </li>
              <li className="flex items-center">
                <span className="text-amber-500 mr-2">✓</span>
                Support local farmers
              </li>
            </ul>
            <button className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-lg font-semibold transition duration-300">
              Register as Customer
            </button>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-gray-50 p-6 rounded-xl">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Why Join Our Platform?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="p-4">
              <div className="text-3xl mb-2">🚀</div>
              <h3 className="font-semibold mb-2">Easy to Use</h3>
              <p className="text-sm text-gray-600">Simple and intuitive platform for everyone</p>
            </div>
            <div className="p-4">
              <div className="text-3xl mb-2">🛡️</div>
              <h3 className="font-semibold mb-2">Secure Payments</h3>
              <p className="text-sm text-gray-600">Safe and secure transaction methods</p>
            </div>
            <div className="p-4">
              <div className="text-3xl mb-2">🚚</div>
              <h3 className="font-semibold mb-2">Fast Delivery</h3>
              <p className="text-sm text-gray-600">Quick delivery to your doorstep</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Join;