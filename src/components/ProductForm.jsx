import React, { useState, useEffect } from 'react'
import { Upload, DollarSign, FileText, Package, LogOut, Check, AlertCircle, Menu, X, Tag, Plus, Home, List, Hash, ChevronDown, IndianRupee } from 'lucide-react'
import { useNavigate } from 'react-router'

export default function ProductForm() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [mrp, setMrp] = useState('')
  const [stock, setStock] = useState('')
  const [category, setCategory] = useState('')
  const [categories, setCategories] = useState([])
  const [files, setFiles] = useState(null)
  const [status, setStatus] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [loadingCategories, setLoadingCategories] = useState(false)

  // Fetch categories on component mount
  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      setLoadingCategories(true)
      const response = await fetch('http://localhost:7500/api/category/category')
      if (response.ok) {
        const data = await response.json()
        // Filter for active categories only
        const activeCategories = data.filter(cat => cat.Active === true)
        setCategories(activeCategories)
      } else {
        console.error('Failed to fetch categories')
      }
    } catch (error) {
      console.error('Error fetching categories:', error)
    } finally {
      setLoadingCategories(false)
    }
  }

  const submit = async (e) => {
    e.preventDefault()
    try {
      setIsSubmitting(true)
      setStatus('Uploading...')
      const form = new FormData()
      form.append('name', name)
      form.append('description', description)
      form.append('price', price)
      form.append('stock', stock)
      form.append('category', category)
      form.append('mrp', mrp)
      if (files) {
        for (const f of files) form.append('images', f)
      }

      const response = await fetch('http://localhost:7500/api/products', {
        method: 'POST',
        body: form
      })

      if (response.ok) {
        setStatus('Product created successfully!')
        setName('')
        setDescription('')
        setPrice('')
        setStock('')
        setCategory('')
        setFiles(null)
        // Reset file input
        const fileInput = document.querySelector('input[type="file"]')
        if (fileInput) fileInput.value = ''
        
        setTimeout(() => {
          window.location.reload()
        }, 1500)
      } else {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to create product')
      }
    } catch (err) {
      console.error(err)
      setStatus('Error: ' + err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("uuid")
    navigate("/")
  }

  const navigateToCategories = () => {
    navigate("/categories")
    setSidebarOpen(false)
  }

  const navigateToProducts = () => {
    navigate("/products")
    setSidebarOpen(false)
  }

  const navigateToAddCategory = () => {
    navigate("/add-category")
    setSidebarOpen(false)
  }

  const getStatusIcon = () => {
    if (status.includes('Error')) return <AlertCircle className="w-4 h-4" />
    if (status.includes('success')) return <Check className="w-4 h-4" />
    return null
  }

  const getStatusColor = () => {
    if (status.includes('Error')) return 'text-red-600 bg-red-50 border-red-200'
    if (status.includes('success')) return 'text-green-600 bg-green-50 border-green-200'
    return 'text-blue-600 bg-blue-50 border-blue-200'
  }

  const sidebarItems = [
    {
      icon: Home,
      label: "Dashboard",
      onClick: () => navigate("/add")
    },
    {
      icon: Package,
      label: "Products",
      onClick: navigateToProducts,
      active: true
    },
    {
      icon: Tag,
      label: "Categories",
      onClick: navigateToCategories
    },
    {
      icon: Plus,
      label: "Add Category",
      onClick: navigateToAddCategory,
      highlight: true
    },
    {
      icon: DollarSign,
      label: "Display Payments",
      onClick: () => navigate("/display-payments"),
      highlight: false
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Package className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-semibold text-gray-900">Admin Panel</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {sidebarItems.map((item, index) => (
            <button
              key={index}
              onClick={item.onClick}
              className={`w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg transition-colors duration-200 ${
                item.active
                  ? 'bg-blue-50 text-blue-700 border border-blue-200'
                  : item.highlight
                  ? 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'
                  : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon className={`w-5 h-5 ${item.active ? 'text-blue-600' : item.highlight ? 'text-green-600' : 'text-gray-500'}`} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="border-t border-gray-200 p-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-3 py-2 text-left text-gray-700 hover:bg-gray-50 rounded-lg transition-colors duration-200"
          >
            <LogOut className="w-5 h-5 text-gray-500" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-gray-600 bg-opacity-75 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-0">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between h-16 px-4 bg-white shadow-sm border-b border-gray-200">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Package className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-semibold text-gray-900">Product Management</span>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 py-8 px-4">
          <div className="max-w-2xl mx-auto">
            {/* Desktop Header */}
            <div className="hidden lg:flex justify-between items-center mb-8">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-blue-600 rounded-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Product Management</h1>
                  <p className="text-gray-600">Add new products to your inventory</p>
                </div>
              </div>
            </div>

            {/* Main Form */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div onSubmit={submit} className="space-y-6">
                <div className="border-b border-gray-200 pb-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">Add New Product</h2>
                  <p className="text-gray-600">Fill in the details below to create a new product listing</p>
                </div>

                {/* Product Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product Name *
                  </label>
                  <div className="relative">
                    <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter product name"
                      required
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                    />
                  </div>
                </div>

                {/* Price and Stock Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Price */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Price *
                    </label>
                    <div className="relative">
                      <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="number"
                        step="0.01"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="0.00"
                        required
                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                      />
                    </div>
                  </div>

                  {/* Stock */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Stock Quantity *
                    </label>
                    <div className="relative">
                      <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="number"
                        min="0"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        placeholder="0"
                        required
                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                      />
                    </div>
                  </div>
                </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                     Set MRP *
                    </label>
                    <div className="relative">
                      <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="number"
                        min="0"
                        value={mrp}
                        onChange={(e) => setMrp(e.target.value)}
                        placeholder="0"
                        required
                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                      />
                    </div>
                  </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <div className="relative">
                    <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      required
                      disabled={loadingCategories}
                      className="w-full pl-11 pr-11 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 appearance-none bg-white"
                    >
                      <option value="">
                        {loadingCategories ? 'Loading categories...' : 'Select a category'}
                      </option>
                      {categories.map((cat) => (
                        <option key={cat._id} value={cat._id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  {categories.length === 0 && !loadingCategories && (
                    <p className="text-sm text-amber-600 mt-1">
                      No active categories found. Please add a category first.
                    </p>
                  )}
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Enter product description..."
                      rows="4"
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 resize-none"
                    />
                  </div>
                </div>

                {/* File Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product Images
                  </label>
                  <div className="relative">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors duration-200">
                      <Upload className="mx-auto w-8 h-8 text-gray-400 mb-3" />
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={(e) => setFiles(e.target.files)}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <p className="text-gray-600">
                        <span className="font-medium text-blue-600">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-sm text-gray-400 mt-1">PNG, JPG, GIF up to 10MB each</p>
                      {files && files.length > 0 && (
                        <div className="mt-3 text-sm text-green-600">
                          {files.length} file(s) selected
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Status Message */}
                {status && (
                  <div className={`flex items-center space-x-2 p-3 rounded-lg border ${getStatusColor()}`}>
                    {getStatusIcon()}
                    <span className="text-sm font-medium">{status}</span>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={submit}
                    disabled={isSubmitting}
                    className={`w-full flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                      isSubmitting
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800'
                    } text-white`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Creating Product...</span>
                      </>
                    ) : (
                      <>
                        <Package className="w-4 h-4" />
                        <span>Create Product</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center mt-8 text-gray-500 text-sm">
              <p>Make sure all information is accurate before submitting</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}