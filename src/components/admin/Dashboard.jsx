import React, { useContext } from 'react'
import Layout from '../commons/Layout'
import { AdminAuthContext } from '../context/AdminAuth'
import SideBar from './SideBar';

const Dashboard = () => {

  const { logout } = useContext(AdminAuthContext);
  return (
    <Layout>
      <section className='ptb-70 dashboardsection'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12'>

              <h3 className='mb-3'>Admin Dashboard</h3>
            </div>

          </div>

          <div className='row'>
            <SideBar />
            <div className='col-md-9'>
              <div className='row'>
                <div className='col-md-4'>
                  <div className='card shadow border-1'>
                    <div className='card-body'>
                      <h2 className='mb-1'>0</h2>
                      <p>User</p>
                    </div>
                    <div className='card-footer'>
                      <a href='#'>View Users</a>
                    </div>
                  </div>
                </div>
                <div className='col-md-4'>
                  <div className='card shadow border-1'>
                    <div className='card-body'>
                      <h2 className='mb-1'>0</h2>
                      <p>Orders</p>
                    </div>
                    <div className='card-footer'>
                      <a href='#'>View Orders</a>
                    </div>
                  </div>
                </div>
                <div className='col-md-4'>
                  <div className='card shadow border-1'>
                    <div className='card-body'>
                      <h2 className='mb-1'>0</h2>
                      <p>Products</p>
                    </div>
                    <div className='card-footer'>
                      <a href='#'>View Products</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export default Dashboard