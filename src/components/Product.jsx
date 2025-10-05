import { useEffect, useState } from "react"

const Product = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        try {
            const res = await fetch("https://dummyjson.com/products/category/groceries");
            const data = await res.json();
            setProducts(data.products);
        } catch (error) {
            console.log("Something Error:", error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <div className="text-xl">Loading fresh products...</div>
        </div>
    );

    return (
        <div className="min-h-screen bg-green-50 py-8">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold text-center text-green-800 mb-2">Fresh Farm Products</h1>
                <p className="text-center text-green-600 mb-8">Direct from farm to your table</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <div 
                            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-green-100"
                            key={product.id}
                        >
                            {/* Product Image */}
                            <div className="h-48 overflow-hidden">
                                <img 
                                    src={product.thumbnail} 
                                    alt={product.title}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            
                            {/* Product Info */}
                            <div className="p-4">
                                <h3 className="font-semibold text-lg text-gray-800 mb-2 line-clamp-1">
                                    {product.title}
                                </h3>
                                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                                    {product.description}
                                </p>
                                
                                {/* Price and Rating */}
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-2xl font-bold text-green-700">
                                        ${product.price}
                                    </span>
                                    <div className="flex items-center bg-green-100 px-2 py-1 rounded-full">
                                        <span className="text-yellow-500">⭐</span>
                                        <span className="text-sm font-medium ml-1">
                                            {product.rating}
                                        </span>
                                    </div>
                                </div>
                                
                                {/* Add to Cart Button */}
                                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center gap-2">
                                    <span>🛒</span>
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                
                {products.length === 0 && !loading && (
                    <div className="text-center text-gray-500 text-xl mt-16">
                        No farm products available at the moment.
                    </div>
                )}
            </div>
        </div>
    );
}

export default Product;