import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import Shop from './components/Shop'
import Error404 from './components/Error404'
import Product from './components/Product'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import Login from './components/admin/Login'
import Dashboard from './components/admin/Dashboard'
import { AdminRequireAuth } from './components/admin/AdminRequireAuth'
import GetAllCategories from './components/admin/category/GetAllCategories'
import AddCategory from './components/admin/category/AddCategory'
import EditCategory from './components/admin/category/EditCategory'
import GetAllBrands from './components/admin/brand/GetAllBrands'
import AddBrand from './components/admin/brand/AddBrand'
import EditBrand from './components/admin/brand/EditBrand'
import GetAllProducts from './components/admin/product/GetAllProducts'
import AddProduct from './components/admin/product/AddProduct'
import EditProduct from './components/admin/product/EditProduct'



function App() {

  return (
    <>
      <BrowserRouter >
        <Routes >

          <Route path='/' element={<Home />} />
          <Route path='/shop' element={<Shop />} />
          <Route path='/product/:id' element={<Product />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/checkout' element={<Checkout />} />
          {/* <Route path="blog/:id" element={<BlogDetails />} /> */}



          {/* admin releated route code start here */}

          <Route path='/admin/login' element={<Login />} />
          <Route path='/admin/dashboard' element={
            <AdminRequireAuth>
              <Dashboard />
            </AdminRequireAuth>
          } />

          <Route path='/admin/categories' element={
            <AdminRequireAuth>

              <GetAllCategories />
            </AdminRequireAuth>
          } />

          <Route path='/admin/category/create' element={
            <AdminRequireAuth>

              <AddCategory />
            </AdminRequireAuth>
          } />

          <Route path='/admin/category/edit/:id' element={
            <AdminRequireAuth>

              <EditCategory />
            </AdminRequireAuth>
          } />

          <Route path='/admin/brands' element={
            <AdminRequireAuth>

              <GetAllBrands />
            </AdminRequireAuth>
          } />

          <Route path='/admin/brands/create' element={
            <AdminRequireAuth>

              <AddBrand />
            </AdminRequireAuth>
          } />

          <Route path='/admin/brands/edit/:id' element={
            <AdminRequireAuth>

              <EditBrand />
            </AdminRequireAuth>
          } />

          <Route path='/admin/products' element={
            <AdminRequireAuth>

              <GetAllProducts />
            </AdminRequireAuth>
          } />

          <Route path='/admin/products/create' element={
            <AdminRequireAuth>

              <AddProduct />
            </AdminRequireAuth>
          } />

          <Route path='/admin/products/edit/:pid' element={
            <AdminRequireAuth>

              <EditProduct />
            </AdminRequireAuth>
          } />


          {/* admin releated route code end here */}


          <Route path="*" element={<Error404 />} />



        </Routes>

      </BrowserRouter>
    </>
  )
}

export default App
