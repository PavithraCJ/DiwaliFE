import React, { useState, useEffect } from 'react'
import { Upload, DollarSign, FileText, Package, LogOut, Check, AlertCircle, Menu, X, Tag, Plus, Home, List, Edit, Trash2, Eye, Search, Filter } from 'lucide-react'
import { useNavigate } from 'react-router'
import axios from 'axios'

const CategoryList = () => {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [categories, setCategories] = useState([])
  const [filteredCategories, setFilteredCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all') // 'all', 'active', 'inactive'
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  // Fetch categories from API
  const fetchCategories = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:7500/api/category/category')
      setCategories(response.data || [])
      setFilteredCategories(response.data || [])
      setError('')
    } catch (err) {
      console.error('Error fetching categories:', err)
      setError('Failed to load categories')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  // Filter categories based on search and status
  useEffect(() => {
    let filtered = categories

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(category =>
        category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        category.description?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by status
    if (filterStatus === 'active') {
      filtered = filtered.filter(category => category.Active)
    } else if (filterStatus === 'inactive') {
      filtered = filtered.filter(category => !category.Active)
    }

    setFilteredCategories(filtered)
  }, [categories, searchTerm, filterStatus])

  const handleDeleteCategory = async (categoryId) => {
    try {
      await axios.delete(`http://localhost:7500/api/category/category/${categoryId}`)
      setCategories(prev => prev.filter(cat => cat._id !== categoryId))
      setShowDeleteModal(false)
      setSelectedCategory(null)
      alert('Category deleted successfully!')
    } catch (err) {
      console.error('Error deleting category:', err)
      alert('Failed to delete category')
    }
  }

  const handleToggleStatus = async (categoryId, currentStatus) => {
    try {
      await axios.patch(`http://localhost:7500/api/category/category/${categoryId}`, {
        Active: !currentStatus
      })
      setCategories(prev =>
        prev.map(cat =>
          cat._id === categoryId ? { ...cat, Active: !currentStatus } : cat
        )
      )
      alert('Category status updated successfully!')
    } catch (err) {
      console.error('Error updating category status:', err)
      alert('Failed to update category status')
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
      onClick: navigateToCategories,
      active: true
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
              active: true
            }
  ]

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }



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
            <span className="text-lg font-semibold text-gray-900">Categories</span>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 py-8 px-4">
          <div className="max-w-7xl mx-auto">
            {/* Desktop Header */}
            <div className="hidden lg:flex justify-between items-center mb-8">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-blue-600 rounded-lg">
                  <List className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Category Management</h1>
                  <p className="text-gray-600">Manage your product categories</p>
                </div>
              </div>
              <button
                onClick={() => navigate('/add-category')}
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
              >
                <Plus className="w-4 h-4" />
                <span>Add Category</span>
              </button>
            </div>

            {/* Filters and Search */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Search */}
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search categories..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-11 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Status Filter */}
                <div className="flex items-center space-x-3">
                  <Filter className="w-5 h-5 text-gray-400" />
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="all">All Categories</option>
                    <option value="active">Active Only</option>
                    <option value="inactive">Inactive Only</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Categories Grid */}
            <div className="bg-white rounded-xl shadow-lg">
              {loading ? (
                <div className="flex items-center justify-center py-20">
                  <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="ml-3 text-gray-600">Loading categories...</span>
                </div>
              ) : error ? (
                <div className="flex items-center justify-center py-20 text-red-600">
                  <AlertCircle className="w-6 h-6 mr-2" />
                  <span>{error}</span>
                </div>
              ) : filteredCategories.length === 0 ? (
                <div className="text-center py-20">
                  <Tag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No categories found</h3>
                  <p className="text-gray-500 mb-6">
                    {searchTerm || filterStatus !== 'all'
                      ? 'Try adjusting your search or filter criteria'
                      : 'Get started by creating your first category'}
                  </p>
                  <button
                    onClick={() => navigate('/add-category')}
                    className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Category</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                  {filteredCategories.map((category) => (
                    <div key={category._id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
                      {/* Category Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-blue-600">
                            <Tag className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{category.name}</h3>
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              category.Active
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {category.Active ? 'Active' : 'Inactive'}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Category Description */}
                      {category.description && (
                        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                          {category.description}
                        </p>
                      )}

                      {/* Category Meta */}
                      <div className="text-xs text-gray-500 mb-4">
                        Created: {formatDate(category.createdAt)}
                      </div>

                      {/* Actions */}
                      {/* <div className="flex items-center space-x-2">
                        <button
                          onClick={() => console.log('View category:', category._id)}
                          className="flex items-center space-x-1 px-3 py-1 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 transition-colors text-sm"
                        >
                          <Eye className="w-3 h-3" />
                          <span>View</span>
                        </button>
                        
                        <button
                          onClick={() => console.log('Edit category:', category._id)}
                          className="flex items-center space-x-1 px-3 py-1 bg-yellow-50 text-yellow-600 rounded-md hover:bg-yellow-100 transition-colors text-sm"
                        >
                          <Edit className="w-3 h-3" />
                          <span>Edit</span>
                        </button>

                        <button
                          onClick={() => handleToggleStatus(category._id, category.Active)}
                          className={`flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-sm ${
                            category.Active
                              ? 'bg-red-50 text-red-600 hover:bg-red-100'
                              : 'bg-green-50 text-green-600 hover:bg-green-100'
                          }`}
                        >
                          <span>{category.Active ? 'Deactivate' : 'Activate'}</span>
                        </button>

                        <button
                          onClick={() => {
                            setSelectedCategory(category)
                            setShowDeleteModal(true)
                          }}
                          className="flex items-center space-x-1 px-3 py-1 bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition-colors text-sm"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Delete</span>
                        </button>
                      </div> */}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div className="bg-white rounded-lg p-6 shadow">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Tag className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Total Categories</p>
                    <p className="text-2xl font-bold text-gray-900">{categories.length}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Check className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Active Categories</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {categories.filter(cat => cat.Active).length}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow">
                <div className="flex items-center">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <AlertCircle className="w-6 h-6 text-red-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Inactive Categories</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {categories.filter(cat => !cat.Active).length}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedCategory && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm mx-4">
            <div className="flex items-center mb-4">
              <div className="p-2 bg-red-100 rounded-full">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 ml-3">Delete Category</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete "{selectedCategory.name}"? This action cannot be undone.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => handleDeleteCategory(selectedCategory._id)}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg font-medium"
              >
                Delete
              </button>
              <button
                onClick={() => {
                  setShowDeleteModal(false)
                  setSelectedCategory(null)
                }}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-2 px-4 rounded-lg font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CategoryList