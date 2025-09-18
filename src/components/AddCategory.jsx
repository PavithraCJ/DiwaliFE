import React, { useState } from 'react'
import { Upload, DollarSign, FileText, Package, LogOut, Check, AlertCircle, Menu, X, Tag, Plus, Home, List } from 'lucide-react'
import { useNavigate } from 'react-router'
import axios from 'axios'
import {baseUrl} from "../utils/baseUrl"
const AddCategory = ({ onCategoryAdd, existingCategories = [] }) => {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    color: '#3B82F6',
    isActive: true
  })
  
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Category name is required'
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Category name must be at least 2 characters'
    } else if (existingCategories.some(cat => 
      cat.name.toLowerCase() === formData.name.trim().toLowerCase()
    )) {
      newErrors.name = 'Category name already exists'
    }
    
    if (formData.description && formData.description.length > 200) {
      newErrors.description = 'Description must be less than 200 characters'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async () => {
    if (!validateForm()) return
    
    setIsSubmitting(true)
    
    try {
      // Simulate API call
   
      
      const newCategory = {
        id: Date.now(),
        ...formData,
        name: formData.name.trim(),
        createdAt: new Date().toISOString()
      }
      
      // Call parent callback if provided
      if (onCategoryAdd) {
        onCategoryAdd(newCategory)
      }
const data = await axios.post(`${baseUrl}/category/add-category`,newCategory)
console.log(data)
      
      // Reset form
      setFormData({
        name: '',
        description: '',
        color: '#3B82F6',
        isActive: true
      })
      
      alert('Category added successfully!')
      
    } catch (error) {
      alert('Failed to add category. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    setFormData({
      name: '',
      description: '',
      color: '#3B82F6',
      isActive: true
    })
    setErrors({})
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

  const sidebarItems = [
    {
      icon: Home,
      label: "Dashboard",
      onClick: () => navigate("/add")
    },
    {
      icon: Package,
      label: "Products",
      onClick: navigateToProducts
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
      active: true,
      highlight: true
    }
  ]

  return (
    <div className="min-h-screen w-screen bg-gray-50 flex">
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
  <div className="flex-1 flex flex-col lg:ml-0 w-full">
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
              <Tag className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-semibold text-gray-900">Add Category</span>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 py-8 px-4">
          <div className="max-w-2xl mx-auto">
            {/* Desktop Header */}
            <div className="hidden lg:flex justify-between items-center mb-8">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-blue-600 rounded-lg">
                  <Tag className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Category Management</h1>
                  <p className="text-gray-600">Create a new category to organize your content</p>
                </div>
              </div>
            </div>

            {/* Main Form */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="space-y-6">
                <div className="border-b border-gray-200 pb-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">Add New Category</h2>
                  <p className="text-gray-600">Fill in the details below to create a new category</p>
                </div>

                {/* Category Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Category Name *
                  </label>
                  <div className="relative">
                    <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                        errors.name ? 'border-red-500 bg-red-50' : 'border-gray-300'
                      }`}
                      placeholder="Enter category name"
                      maxLength={50}
                    />
                  </div>
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1 flex items-center">
                      <span className="mr-1">⚠️</span>
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Description */}
                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <textarea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={4}
                      className={`w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors resize-none ${
                        errors.description ? 'border-red-500 bg-red-50' : 'border-gray-300'
                      }`}
                      placeholder="Optional description for this category"
                      maxLength={200}
                    />
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    {errors.description && (
                      <p className="text-red-500 text-xs flex items-center">
                        <span className="mr-1">⚠️</span>
                        {errors.description}
                      </p>
                    )}
                    <p className="text-gray-500 text-xs ml-auto">
                      {formData.description.length}/200
                    </p>
                  </div>
                </div>

                {/* Color Picker */}
                <div>
                  <label htmlFor="color" className="block text-sm font-medium text-gray-700 mb-2">
                    Category Color
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      id="color"
                      name="color"
                      value={formData.color}
                      onChange={handleInputChange}
                      className="w-12 h-12 border border-gray-300 rounded-lg cursor-pointer"
                    />
                    <span className="text-sm text-gray-600 font-mono">{formData.color}</span>
                    <div 
                      className="w-6 h-6 rounded-full border-2 border-white shadow-md"
                      style={{ backgroundColor: formData.color }}
                    ></div>
                  </div>
                </div>

                {/* Active Status */}
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="isActive"
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="isActive" className="text-sm font-medium text-gray-700">
                    Active category
                  </label>
                </div>

                {/* Form Actions */}
                <div className="flex space-x-3 pt-6">
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                      isSubmitting
                        ? 'bg-gray-400 cursor-not-allowed text-white'
                        : 'bg-blue-600 hover:bg-blue-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Adding Category...</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Add Category</span>
                      </>
                    )}
                  </button>
                  
                  <button
                    onClick={handleReset}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors duration-200"
                  >
                    Reset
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

export default AddCategory