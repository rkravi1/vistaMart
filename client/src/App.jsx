import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Homepage from './pages/Homepage'
import About from './pages/About'
import Contact from './pages/Contact'
import Policy from './pages/Policy';
import PageNotfound from './pages/PageNotfound';
import Register from './pages/auth/Register'
import { ToastContainer } from 'react-toastify';
import Login from './pages/auth/Login'
import Dashboard from './pages/user/Dashboard'
import PrivateRoute from './components/routes/Private'
import ForgotPassword from './pages/auth/ForgotPassword'
import AdminRoute from './components/routes/AdminRoute'
import AdminDashboard from './pages/Admin/AdminDashboard';
import CreateCategory from './pages/Admin/createCategory'
import CreateProduct from './pages/Admin/CreateProduct'
import users from './pages/Admin/users';
import Users from './pages/Admin/users'
import Orders from './pages/user/Orders'
import Profile from './pages/user/Profile'
import 'antd/dist/reset.css';
import Products from './pages/Admin/Products'
import UpdateProduct from "./pages/Admin/UpdateProduct"; 
import Search from './pages/Search'
import ProductDetail from './pages/ProductDetail'
import AllCategories from './pages/AllCategories'
import CategoryProduct from './pages/CategoryProduct'
import CartPage from './pages/CartPage'
import AdminOrders from './pages/Admin/AdminOrders'
function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<Homepage/>}/>
      <Route path='/product/:slug' element={<ProductDetail/>}/>
      <Route path='/categories' element={<AllCategories/>}/>
      <Route path='/cart' element={<CartPage/>}/>
      <Route path='/category/:slug' element={<CategoryProduct/>}/>
      <Route path='/search' element={<Search/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>

      {/* ✅ Protected User Routes */}
       <Route path="/dashboard" element={<PrivateRoute />}>
          <Route path="user" element={<Dashboard />} />
          <Route path="user/orders" element={<Orders />} />
          <Route path="user/profile" element={<Profile />} />
        </Route>

        
        {/* ✅ Protected Admin Routes */}
        <Route path="/dashboard" element={<AdminRoute />}>
          <Route path="admin" element={<AdminDashboard />} />
          <Route path="admin/create-category" element={<CreateCategory />} />
          <Route path="admin/create-product" element={<CreateProduct />} />
          <Route path="admin/product/:slug" element={<UpdateProduct />} />

          <Route path="admin/products" element={<Products />} />
          <Route path="admin/users" element={<Users />} />
          <Route path="admin/orders" element={<AdminOrders />} />
        </Route>

        
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/policy' element={<Policy/>}/>
      <Route path='*' element={<PageNotfound/>}/>
      
      <Route path='/forgot-password' element={<ForgotPassword/>}/>
    </Routes>
    </>
  )
}

export default App
