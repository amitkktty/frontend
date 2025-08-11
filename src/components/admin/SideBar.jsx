import React, { useContext } from 'react'
import { AdminAuthContext } from '../context/AdminAuth'
import { Link } from 'react-router-dom';

const SideBar = () => {

    const { logout} = useContext(AdminAuthContext);
  return (
    <>
     <div className='col-md-3'>
              <div className='sidebar card rounded shadow'>
                <ul>
                  <li>
                    <Link to='/admin/dashboard'>Dashboard</Link>
                  </li>
                  <li>
                    <Link to="/admin/categories"> Categories</Link>
                  </li>
                  <li>
                    <Link to='/admin/brands'>Brands</Link>
                  </li>
                  <li>
                    <Link to='/admin/products'>Products</Link>
                  </li>
                  <li>
                    <a>Orders</a>
                  </li>
                  <li>
                    <a>Users</a>
                  </li>
                  <li>
                    <a>Change Password</a>
                  </li>
                  <li>
                    <a onClick={logout} className='logoutBtn'>Logout</a>
                  </li>
                </ul>
              </div>
            </div></>
  )
}

export default SideBar