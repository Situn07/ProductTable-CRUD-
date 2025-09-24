
import React, { useState } from 'react';
import { FiEdit, FiTrash2, FiPlus, FiSave, FiX, FiShoppingBag, FiSearch } from 'react-icons/fi';

const ProductTable = () => {
  const [products, setProducts] = useState([
    { id: 1, name: 'MacBook Pro', category: 'Electronics', price: 129999 },
    { id: 2, name: 'Office Chair', category: 'Furniture', price: 8999 },
    { id: 3, name: 'Wireless Headphones', category: 'Electronics', price: 5999 },
    { id: 4, name: 'Desk Lamp', category: 'Home Decor', price: 2499 }
  ]);

  const [editingId, setEditingId] = useState(null);
  const [newProduct, setNewProduct] = useState({ name: '', category: '', price: '' });
  const [editForm, setEditForm] = useState({});
  const [isAdding, setIsAdding] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };


  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );


const handleAddProduct = () => {
  if (!newProduct.name || !newProduct.category || !newProduct.price) return;

  const product = {
    id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
    name: newProduct.name,
    category: newProduct.category,
    price: parseInt(newProduct.price) || 0
  };

 
  setProducts([product, ...products]); 
  setNewProduct({ name: '', category: '', price: '' });
  setIsAdding(false);
};

  
  const startEditing = (product) => {
    setEditingId(product.id);
    setEditForm({ ...product });
  };

  
  const saveEdit = () => {
    setProducts(products.map(product =>
      product.id === editingId
        ? {
            ...product,
            name: editForm.name,
            category: editForm.category,
            price: parseInt(editForm.price) || 0
          }
        : product
    ));
    setEditingId(null);
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
  };

  // Delete product
  const deleteProduct = (id) => {
    setProducts(products.filter(product => product.id !== id));
    if (editingId === id) setEditingId(null);
  };

  // Handle input changes
  const handleNewProductChange = (e) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({ ...prev, [name]: value }));
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 py-4 px-3 sm:py-6 sm:px-4 lg:py-8 lg:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Card */}
        <div className="bg-white rounded-2xl shadow-xl mb-4 sm:mb-6 lg:mb-8 overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
            {/* Main Header Row */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              {/* Title Section */}
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="p-2 sm:p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <FiShoppingBag className="text-white text-xl sm:text-2xl" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">Product Manager</h1>
                  <p className="text-purple-200 text-xs sm:text-sm">Manage your product inventory</p>
                </div>
              </div>
              
              {/* Search and Add Button Section */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                {/* Search Bar */}
                <div className="relative flex-1 min-w-[200px]">
                  <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-white/30 bg-white/20 text-white placeholder-purple-200 focus:outline-none focus:ring-2 focus:ring-white text-sm sm:text-base"
                  />
                </div>

                {/* Add Product Button */}
                <button
                  onClick={() => setIsAdding(!isAdding)}
                  className="bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl whitespace-nowrap text-sm sm:text-base"
                >
                  <FiPlus className="mr-2" />
                  {isAdding ? 'Cancel' : 'Add Product'}
                </button>
              </div>
            </div>
          </div>

          {/* Add Product Form */}
          {isAdding && (
            <div className="px-4 py-4 sm:px-6 sm:py-6 lg:px-8 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Add New Product</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="md:col-span-2 lg:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter product name"
                    value={newProduct.name}
                    onChange={handleNewProductChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200"
                  />
                </div>
                <div className="md:col-span-2 lg:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <input
                    type="text"
                    name="category"
                    placeholder="Enter category"
                    value={newProduct.category}
                    onChange={handleNewProductChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200"
                  />
                </div>
                <div className="md:col-span-2 lg:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    name="price"
                    placeholder="Enter price"
                    value={newProduct.price}
                    onChange={handleNewProductChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200"
                  />
                </div>
                <div className="md:col-span-2 lg:col-span-1 flex items-end">
                  <button
                    onClick={handleAddProduct}
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 flex items-center justify-center"
                  >
                    <FiPlus className="mr-2" />
                    Add Product
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Products Table Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Table Header */}
          <div className="px-4 py-3 sm:px-6 sm:py-4 border-b border-gray-100">
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
              <h2 className="text-lg sm:text-xl font-bold text-gray-800">Product List</h2>
              <div className="text-sm text-gray-600">
                Showing <span className="font-semibold text-purple-600">{filteredProducts.length}</span> products
              </div>
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              {/* Table Head */}
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider whitespace-nowrap">
                    Product Name
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider whitespace-nowrap">
                    Category
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider whitespace-nowrap">
                    Price
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider whitespace-nowrap">
                    Actions
                  </th>
                </tr>
              </thead>
              
              {/* Table Body */}
              <tbody className="divide-y divide-gray-200">
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-4 py-8 text-center">
                      <div className="flex flex-col items-center justify-center text-gray-500">
                        <FiShoppingBag className="text-4xl mb-3 text-gray-400" />
                        <p className="text-lg">No products found</p>
                        <p className="text-sm mt-1">Try changing your search or add a new product</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50 transition-colors duration-150">
                      {editingId === product.id ? (
                        // Edit Mode
                        <>
                          <td className="px-4 py-3">
                            <input
                              type="text"
                              name="name"
                              value={editForm.name}
                              onChange={handleEditChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                              autoFocus
                            />
                          </td>
                          <td className="px-4 py-3">
                            <input
                              type="text"
                              name="category"
                              value={editForm.category}
                              onChange={handleEditChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center">
                              <span className="mr-2 text-gray-600">₹</span>
                              <input
                                type="number"
                                name="price"
                                value={editForm.price}
                                onChange={handleEditChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                              />
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex space-x-2">
                              <button
                                onClick={saveEdit}
                                className="text-green-600 hover:text-green-900 p-2 rounded-full hover:bg-green-50 transition-colors duration-150"
                                title="Save"
                              >
                                <FiSave size={18} />
                              </button>
                              <button
                                onClick={cancelEdit}
                                className="text-red-600 hover:text-red-900 p-2 rounded-full hover:bg-red-50 transition-colors duration-150"
                                title="Cancel"
                              >
                                <FiX size={18} />
                              </button>
                            </div>
                          </td>
                        </>
                      ) : (
                        // View Mode
                        <>
                          <td className="px-4 py-3">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-r from-purple-100 to-indigo-100 rounded-lg flex items-center justify-center mr-3">
                                <span className="text-purple-600 font-bold">{product.name.charAt(0)}</span>
                              </div>
                              <div className="text-sm font-medium text-gray-900 truncate max-w-[150px]">
                                {product.name}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-purple-100 text-purple-800">
                              {product.category}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-sm font-bold text-gray-900">
                              {formatPrice(product.price)}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => startEditing(product)}
                                className="text-indigo-600 hover:text-indigo-900 p-2 rounded-full hover:bg-indigo-50 transition-colors duration-150"
                                title="Edit"
                              >
                                <FiEdit size={18} />
                              </button>
                              <button
                                onClick={() => deleteProduct(product.id)}
                                className="text-red-600 hover:text-red-900 p-2 rounded-full hover:bg-red-50 transition-colors duration-150"
                                title="Delete"
                              >
                                <FiTrash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="bg-gray-50 px-4 py-3 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
              <span className="text-sm text-gray-700">
                Total <span className="font-semibold">{filteredProducts.length}</span> products
              </span>
              <div className="text-sm font-semibold text-gray-900">
                Total Value: {formatPrice(filteredProducts.reduce((total, product) => total + product.price, 0))}
              </div>
            </div>
          </div>
        </div>

       
        <div className="mt-6 text-center text-gray-600 text-sm">
          <p>Product Manager App • Made By Situn</p>
        </div>
      </div>
    </div>
  );
};

export default ProductTable;