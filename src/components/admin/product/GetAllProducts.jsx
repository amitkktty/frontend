
import React, { useEffect, useState } from 'react';
import Layout from '../../commons/Layout';
import SideBar from '../SideBar';
import { Link } from 'react-router-dom';
import { ApiUrl, adminToken } from '../../commons/http';

function GetAllProducts() {
    const [products, setproducts] = useState([]);

    const fetchrpoducts = async () => {
        try {
            const response = await fetch(`${ApiUrl}products`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${adminToken()}`,
                }
            });

            const result = await response.json();
            console.log(result);
            setproducts(result.data);
        } catch (error) {
            console.error("Error fetching products:", error);
            setproducts(null);
        }
    };

    useEffect(() => {
        fetchrpoducts();
    }, []);

    var deleteproductfunction = async (id) => {

        // Show confirmation popup
        var confirmDelete = window.confirm("Are you sure you want to delete this products?");

        // If user cancels, exit the function
        if (!confirmDelete) {
            return false;
        }
        try {


            var deleteapi = await fetch(`${ApiUrl}products/${id}`,

                {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${adminToken()}`,
                    }
                });
            var deleteapirespose = await deleteapi.json()
            if (deleteapirespose) {
                if (deleteapirespose.status == '200') {

                    alert('delete successfully');
                    var updatedproducts = products.filter(function (products) {
                        return products.id !== id;
                    });

                    setproducts(updatedproducts);
                } else {


                    alert('Error');
                }
            } else {

                alert('failded');
            }
        } catch (error) {

            console.log(error);
        }


    }


    return (
        <Layout>
            <section className='ptb-70'>
                <div className='container'>
                    <div className='row'>
                        <SideBar />
                        <div className='col-md-9'>
                            <div className='card shadow rounded'>
                                <div className='card-header d-flex justify-content-between align-items-center'>
                                    <h3>All products</h3>
                                    <Link to='/admin/products/create' className="btn btn-primary">Create</Link>
                                </div>
                                <div className='card-body'>
                                    <div className='table-responsive'>
                                        <table className='table table-striped'>
                                            <thead className='table-dark'>
                                                <tr>
                                                    <th>Sr</th>
                                                    <th>Image</th>
                                                    <th>Title</th>
                                                    <th>Price</th>
                                                    <th>Qty</th>
                                                    <th>SKU</th>

                                                    <th>Status</th>
                                                    <th>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {products.length === 0 ? (
                                                    <tr>
                                                        <td colSpan="5" className="text-center">Loading products </td>
                                                    </tr>
                                                ) : (
                                                    products.map((products, index) => (
                                                        <tr key={products.id}>
                                                            <td>{index + 1}</td>
                                                            <td>

                                    <img src={products.image_url} className='shortimg' />
                                                            </td>
                                                            <td>{products.title}</td>
                                                            <td>{products.price}</td>
                                                            <td>{products.qty}</td>
                                                            <td>{products.sku}</td>
                                                            <td>
                                                                {products.status == '1' ? (
                                                                    <span className="badge bg-success">Active</span>
                                                                ) : (
                                                                    <span className="badge bg-danger">Inactive</span>
                                                                )}
                                                            </td>
                                                            <td>
                                                                <Link to={`/admin/products/edit/${products.id}`} className='btn btn-dark btn-sm'>Edit</Link> |
                                                                <button className='btn btn-danger btn-sm ms-1' onClick={() => deleteproductfunction(products.id)} >Delete</button>
                                                            </td>
                                                        </tr>
                                                    ))
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}

export default GetAllProducts;
