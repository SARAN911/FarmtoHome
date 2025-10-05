const Home = () => {
  const featuredProducts = [
    { id: 1, name: "Organic Rice", price: "₹120/kg", image: "🌾" },
    { id: 2, name: "Fresh Vegetables", price: "₹80/kg", image: "🥦" },
    { id: 3, name: "Indian Spices", price: "₹200/kg", image: "🌶️" },
    { id: 4, name: "Dairy Products", price: "₹60/L", image: "🥛" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <section className="text-center py-16 bg-gradient-to-r from-green-600 to-green-800 rounded-3xl text-white mb-12">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Direct from Farm to Your Home
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
          Connect directly with farmers. No middlemen. Best prices for authentic Indian farming products.
        </p>
        <div className="space-x-4">
          <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-full font-semibold text-lg transition duration-300">
            Shop Now
          </button>
          <button className="border-2 border-white hover:bg-white hover:text-green-800 text-white px-8 py-3 rounded-full font-semibold text-lg transition duration-300">
            Sell Products
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="text-center p-6 bg-white rounded-xl shadow-lg">
          <div className="text-4xl mb-4">🚜</div>
          <h3 className="text-xl font-bold mb-2">Direct from Farmers</h3>
          <p className="text-gray-600">Connect directly with farmers without any middlemen</p>
        </div>
        <div className="text-center p-6 bg-white rounded-xl shadow-lg">
          <div className="text-4xl mb-4">💰</div>
          <h3 className="text-xl font-bold mb-2">Best Prices</h3>
          <p className="text-gray-600">Get the best prices for fresh farm products</p>
        </div>
        <div className="text-center p-6 bg-white rounded-xl shadow-lg">
          <div className="text-4xl mb-4">🌱</div>
          <h3 className="text-xl font-bold mb-2">100% Organic</h3>
          <p className="text-gray-600">Fresh, organic, and chemical-free products</p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
              <div className="text-6xl text-center py-4 bg-green-50">{product.image}</div>
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                <p className="text-green-600 font-bold">{product.price}</p>
                <button className="w-full mt-3 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg transition duration-300">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;  