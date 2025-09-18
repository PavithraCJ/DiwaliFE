import React from 'react'
import ProductList from './components/ProductList'
import ProductForm from './components/ProductForm'
import { Routes, Route } from 'react-router'
import LoginForm from './components/Login'
import ProtectedRoute from './components/ProtectedRoutes' // Import the ProtectedRoute component
import AddCategory from './components/AddCategory'
import CategoryList from './components/CategoryList'
import AddToCart from './components/AddToCart';
import PaymentConfirmation from './components/PaymentConfirmation';
import DisplayPayments from './components/DisplayPayments';

export default function App() {
  return (
    <div className="container">
      <Routes>
        {/* Public route - anyone can access */}
        <Route path='/' element={<ProductList/>}/>
  <Route path='/add-to-cart' element={<AddToCart />} />
  <Route path='/payment-confirmation' element={<PaymentConfirmation />} />
  <Route path='/display-payments' element={<DisplayPayments />} />
        {/* Protected route - only authenticated users can access */}
        <Route 
          path='/add' 
          element={
            <ProtectedRoute>
              <ProductForm/>
            </ProtectedRoute>
          }
        />
        <Route 
          path='/add-category' 
          element={
            <ProtectedRoute>
              <AddCategory/>
            </ProtectedRoute>
          }
        />
        <Route 
          path='/categories' 
          element={
            <ProtectedRoute>
              <CategoryList/>
            </ProtectedRoute>
          }
        />  
        {/* Public route - login page */}
        <Route path='/login' element={<LoginForm/>}/>
      </Routes>
    </div>
  )
}