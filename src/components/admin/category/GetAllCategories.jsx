import React, { useEffect, useState } from 'react';
import Layout from '../../commons/Layout';
import SideBar from '../SideBar';
import { Link } from 'react-router-dom';
import { ApiUrl, adminToken } from '../../commons/http';

function GetAllCategories() {
    const [categories, setCategories] = useState(null);

    const fetchCategories = async () => {
        try {
            const response = await fetch(`${ApiUrl}categories`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${adminToken()}`,
                }
            });

            const result = await response.json();
            console.log(result);
            setCategories(result.data);
        } catch (error) {
            console.error("Error fetching categories:", error);
            setCategories(null);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    var deletecatfunction = async (id) => {

         // Show confirmation popup
    var confirmDelete = window.confirm("Are you sure you want to delete this category?");

    // If user cancels, exit the function
    if (!confirmDelete) {
        return false;
    }
        try {


            var deleteapi = await fetch(`${ApiUrl}categories/${id}`,

                 {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${adminToken()}`,
                }
            });
            var deleteapirespose = await deleteapi.json()
            if (deleteapirespose) {
                if(deleteapirespose.status=='200'){

                alert('delete successfully');
    var updatedCategories = categories.filter(function(category) {
        return category.id !== id;
    });

    setCategories(updatedCategories);
                }else{

                    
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
                                    <h3>All Categories</h3>
                                    <Link to='/admin/category/create' className="btn btn-primary">Create</Link>
                                </div>
                                <div className='card-body'>
                                    <div className='table-responsive'>
                                        <table className='table table-striped'>
                                            <thead className='table-dark'>
                                                <tr>
                                                    <th>Sr</th>
                                                    <th>Title</th>
                                                    <th>Url</th>
                                                    <th>Status</th>
                                                    <th>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {categories === null ? (
                                                    <tr>
                                                        <td colSpan="5" className="text-center">Loading...</td>
                                                    </tr>
                                                ) : categories.length === 0 ? (
                                                    <tr>
                                                        <td colSpan="5" className="text-center">No categories found</td>
                                                    </tr>
                                                ) : (
                                                    categories.map((category, index) => (
                                                        <tr key={category.id}>
                                                            <td>{index + 1}</td>
                                                            <td>{category.title}</td>
                                                            <td>{category.url}</td>
                                                            <td>
                                                                {category.status === 1 ? (
                                                                    <span className="badge bg-success">Active {category.status}</span>
                                                                ) : (
                                                                    <span className="badge bg-danger">Inactive {category.status}</span>
                                                                )}
                                                            </td>
                                                            <td>
                                                                <Link to={`/admin/category/edit/${category.id}`} className='btn btn-dark btn-sm'>Edit</Link> |
                                            <button  className='btn btn-danger btn-sm ms-1' onClick={()=>deletecatfunction(category.id)} >Delete</button>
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

export default GetAllCategories;
