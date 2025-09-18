import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantities, setQuantities] = useState({});
  const [totalAmount, setTotalAmount] = useState(0);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [modalImage, setModalImage] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  useEffect(() => {
    calculateTotal();
  }, [quantities, filteredProducts]);

  useEffect(() => {
    filterProducts();
  }, [selectedCategory, products]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:7500/api/products');
      const data = await response.json();
      setProducts(data);
      console.log(data)
      // Initialize quantities
      const initialQuantities = {};
      data.forEach(product => {
        initialQuantities[product._id] = 0;
      });
      setQuantities(initialQuantities);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch('http://localhost:7500/api/category/category');
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const filterProducts = () => {
    if (selectedCategory === 'all') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product => product.category === selectedCategory);
      setFilteredProducts(filtered);
    }
  };

  const updateQuantity = (productId, change) => {
    setQuantities(prev => {
      const currentQty = prev[productId] || 0;
      const newQuantity = Math.max(0, currentQty + change);

      // Update products stock accordingly
      setProducts(prevProducts => {
        return prevProducts.map(p => {
          if (p._id !== productId) return p;
          // Calculate how much the stock should change: decrease when quantity increases, increase when quantity decreases
          const qtyDelta = newQuantity - currentQty;
          const newStock = Math.max(0, (p.stock || 0) - qtyDelta);
          return { ...p, stock: newStock };
        });
      });

      return {
        ...prev,
        [productId]: newQuantity
      };
    });
  };

  const calculateTotal = () => {
    const total = filteredProducts.reduce((sum, product) => {
      const quantity = quantities[product._id] || 0;
      return sum + (product.price * quantity);
    }, 0);
    setTotalAmount(total);
  };

  const getCategoryName = (categoryId) => {
    const category = categories.find(cat => cat._id === categoryId);
    return category ? category.name : 'Unknown Category';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen min-w-screen bg-gray-50">
      {/* Header */}
      <div className="bg-green-600 text-white py-3">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex space-x-4">
            <button className="border border-white px-4 py-2 rounded hover:bg-green-700 transition">
              DOWNLOAD PRICE LIST
            </button>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <span className="mr-2">🛒</span>
              <span className="font-semibold">NET TOTAL: ₹ {totalAmount.toFixed(2)}</span>
            </div>
            <button
              className="border border-white px-4 py-2 rounded hover:bg-green-700 transition"
              onClick={() => navigate('/payment-confirmation')}
            >
              PAYMENT CONFIRMATION
            </button>
            <button className="border border-white px-4 py-2 rounded hover:bg-green-700 transition">
              📞 CONTACT
            </button>
            {/* Add to Cart Icon/Button */}
            <button
              className="relative bg-white border border-green-600 px-3 py-2 rounded flex items-center hover:bg-green-100 transition"
              onClick={() => {
                const items = filteredProducts
                  .filter(product => (quantities[product._id] || 0) > 0)
                  .map(product => ({
                    _id: product._id,
                    name: product.name,
                    price: typeof product.price === 'number' && !isNaN(product.price) ? product.price : 0,
                    quantity: quantities[product._id],
                    amount: (typeof product.price === 'number' && !isNaN(product.price) ? product.price : 0) * quantities[product._id],
                    imageUrl: product.images?.[0]?.url || null
                  }));
                navigate('/add-to-cart', {
                  state: {
                    items,
                    totalAmount
                  }
                });
              }}
              aria-label="View Cart"
            >
              <span className="text-2xl">🛒</span>
              {/* Notification badge */}
              {Object.values(quantities).reduce((a, b) => a + (b > 0 ? 1 : 0), 0) > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow">
                  {Object.values(quantities).reduce((a, b) => a + (b > 0 ? 1 : 0), 0)}
                </span>
              )}
            </button>
            <button className="bg-red-500 text-white px-3 py-2 rounded">▶</button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-wrap gap-2">
            <button className="bg-pink-500 text-white px-4 py-2 rounded">RETAIL PRICE</button>
            <button className="bg-pink-500 text-white px-4 py-2 rounded">FAMILY PACK</button>
            <button className="bg-pink-500 text-white px-4 py-2 rounded">WHOLESALE CASE</button>
            <button className="bg-pink-500 text-white px-4 py-2 rounded">WHOLE SALE</button>
            <button className="bg-pink-500 text-white px-4 py-2 rounded">GIFT BOX</button>
            <button className="bg-pink-500 text-white px-4 py-2 rounded">ABOUT US</button>
            <button className="bg-pink-500 text-white px-4 py-2 rounded">CONTACT US</button>
          </div>
        </div>
      </div>

      {/* Brand Logo */}
      <div className="text-center py-4">
        <div className="inline-flex items-center">
          <span className="text-2xl">🎆</span>
          <h1 className="text-3xl font-bold text-pink-600 mx-2">DIWALI DHAMAKA</h1>
          <span className="text-2xl">🎇</span>
        </div>
        <p className="text-sm text-gray-600 mt-2">Best Quality Fireworks Online @ Affordable prices</p>
      </div>

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-2">
        <p className="text-red-600">🧨 Crackers in Delhi | Delhi Online Crackers | Diwali crackers</p>
      </div>

      {/* Hero Section */}
      <div className="bg-green-600 text-white py-8 mx-4 rounded-lg mb-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">DIWALI DHAMAKA</h2>

          <p className="mb-4">Dear Customer Kindly upload your Payment Screenshot in Payment Confirmation Page in our website</p>
          <h3 className="text-2xl font-bold mb-4">Diwali Order Delivery for Delhi,Noida & Haryana Only</h3>
          <p className="text-lg mb-4">Minimum Order Rs 3,000/-</p>
          <p className="text-sm mb-4">The Product Image is only for your reference, the packing and brand may change</p>

        </div>
      </div>

      {/* Category Filter */}
      <div className="container min-w-screen mx-auto px-4 mb-6">
        <div className="bg-white rounded-lg shadow-lg p-4">
          <h3 className="text-lg font-bold text-gray-800 mb-3">🎯 Filter by Category:</h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                selectedCategory === 'all'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Products ({products.length})
            </button>
            {categories
              .filter(category => category.Active)
              .map(category => {
                const productCount = products.filter(product => product.category === category._id).length;
                return (
                  <button
                    key={category._id}
                    onClick={() => setSelectedCategory(category._id)}
                    className={`px-4 py-2 rounded-lg font-medium transition capitalize ${
                      selectedCategory === category._id
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category.name} ({productCount})
                  </button>
                );
              })}
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="container min-w-screen mx-auto px-4 pb-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-red-100 p-4 border-b">
            <h3 className="text-xl font-bold text-red-600 text-center">🎇 PRODUCT ITEMS 🎇</h3>
          </div>
          
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 p-4 bg-gray-50 font-semibold border-b">
            <div className="col-span-4 text-green-600">Name</div>
            <div className="col-span-2 text-red-600">Stock</div>
            <div className="col-span-2 text-green-600">MRP</div>
            <div className="col-span-2 text-green-600">Sales Price</div>
            <div className="col-span-2">Quantity</div>
            <div className="col-span-2">Total</div>
          </div>

          {/* Product Rows */}
          {products.map((product, index) => {
            const quantity = quantities[product._id] || 0;
            const itemTotal = product.price * quantity;
            
            return ( 

              product.stock > 0 && 
              <div key={product._id} className="grid grid-cols-12 gap-4 p-4 border-b hover:bg-gray-50">
                <div className="col-span-4">
                  <div className="flex items-start">
                    <span className="text-red-600 font-bold mr-2">{index + 1}.</span>
                                <div className="flex items-center">
                                  {product.images && product.images.length > 0 && (
                                    <img
                                      src={product.images[0].url}
                                      alt={product.name}
                                      className="w-16 h-12 object-cover rounded mr-3 cursor-pointer border"
                                      onClick={() => setModalImage(product.images[0].url)}
                                    />
                                  )}
                                  <div>
                      <h4 className="font-semibold text-green-600 uppercase">{product.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">{product.description}</p>
                                  </div>
                                </div>
                  </div>
                </div>
                
                <div className="col-span-2 flex items-center">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-medium">
                    {product.stock} Available
                  </span>
                </div>
                    <div className="col-span-2 flex items-center">
                  <span className="text-green-600 font-bold">Rs. {product.mrp && product?.mrp.toFixed(2)}</span>
                </div>
                
                <div className="col-span-2 flex items-center">
                  <span className="text-green-600 font-bold">Rs. {product.price.toFixed(2)}</span>
                </div>
                
                <div className="col-span-2 flex items-center">
                  <div className="flex items-center border rounded">
                    <button
                      onClick={() => updateQuantity(product._id, -1)}
                      className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 border-r"
                      disabled={quantity <= 0}
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => {
                        const raw = Math.max(0, parseInt(e.target.value) || 0);
                        setQuantities(prev => {
                          const currentQty = prev[product._id] || 0;
                          const newQuantity = Math.max(0, raw);

                          // Update products stock accordingly for manual input
                          setProducts(prevProducts => {
                            return prevProducts.map(p => {
                              if (p._id !== product._id) return p;
                              const qtyDelta = newQuantity - currentQty;
                              const newStock = Math.max(0, (p.stock || 0) - qtyDelta);
                              return { ...p, stock: newStock };
                            });
                          });

                          return { ...prev, [product._id]: newQuantity };
                        });
                      }}
                      className="w-12 h-8 text-center border-0 focus:ring-0 focus:outline-none"
                      min="0"
                      max={product.stock}
                    />
                    <button
                      onClick={() => updateQuantity(product._id, 1)}
                      className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 border-l"
                      disabled={quantity >= product.stock}
                    >
                      +
                    </button>
                  </div>
                </div>
                
                <div className="col-span-2 flex items-center">
                  <span className="text-pink-600 font-bold">Rs. {itemTotal.toFixed(2)}</span>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Total Summary */}
        <div className="mt-6 bg-green-600 text-white p-4 rounded-lg">
          <div className="text-right">
            <h3 className="text-xl font-bold">Total Amount: ₹ {totalAmount.toFixed(2)}</h3>
            <p className="text-sm mt-2">* Minimum order amount: ₹ 3,000</p>
            {Object.values(quantities).some(qty => qty > 0) && (
              <button
                className="mt-4 bg-pink-600 text-white px-6 py-2 rounded shadow hover:bg-pink-700 transition font-bold"
                onClick={() => {
                  // Prepare items to send
                  const items = filteredProducts
                    .filter(product => (quantities[product._id] || 0) > 0)
                    .map(product => ({
                      _id: product._id,
                      name: product.name,
                      quantity: quantities[product._id],
                      amount: product.price * quantities[product._id]
                    }));
                  navigate('/add-to-cart', {
                    state: {
                      items,
                      totalAmount
                    }
                  });
                }}
              >
                Proceed Items
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Fixed Chat Button */}
      <div className="fixed bottom-6 right-6">
        <button className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700 transition">
          💬
        </button>
      </div>
      {/* Image Modal */}
      {modalImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={() => setModalImage(null)}>
          <div className="bg-white rounded-lg p-4 max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-end">
              <button onClick={() => setModalImage(null)} className="text-gray-600 px-2">✕</button>
            </div>
            <div className="p-2">
              <img src={modalImage} alt="Product" className="w-full h-auto object-contain" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;