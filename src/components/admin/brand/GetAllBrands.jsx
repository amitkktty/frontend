import React, { useEffect, useState } from 'react';
import Layout from '../../commons/Layout';
import SideBar from '../SideBar';
import { Link } from 'react-router-dom';
import { ApiUrl, adminToken } from '../../commons/http';

function GetAllBrands() {
    const [brands, setbrands] = useState([]);

    const fetchbrands = async () => {
        try {
            const response = await fetch(`${ApiUrl}brands`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${adminToken()}`,
                }
            });

            const result = await response.json();
            console.log(result);
            setbrands(result.data);
        } catch (error) {
            console.error("Error fetching brands:", error);
            setbrands(null);
        }
    };

    useEffect(() => {
        fetchbrands();
    }, []);

    var deletecatfunction = async (id) => {

         // Show confirmation popup
    var confirmDelete = window.confirm("Are you sure you want to delete this brands?");

    // If user cancels, exit the function
    if (!confirmDelete) {
        return false;
    }
        try {


            var deleteapi = await fetch(`${ApiUrl}brands/${id}`,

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
    var updatedbrands = brands.filter(function(brands) {
        return brands.id !== id;
    });

    setbrands(updatedbrands);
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
                                    <h3>All Brands</h3>
                                    <Link to='/admin/brands/create' className="btn btn-primary">Create</Link>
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
                                                {brands.length === 0 ? (
                                                    <tr>
                                                        <td colSpan="5" className="text-center">Loading Brands </td>
                                                    </tr>
                                                ) : (
                                                    brands.map((brands, index) => (
                                                        <tr key={brands.id}>
                                                            <td>{index + 1}</td>
                                                            <td>{brands.title}</td>
                                                            <td>{brands.url}</td>
                                                            <td>
                                                                {brands.status === 'active' ? (
                                                                    <span className="badge bg-success">Active</span>
                                                                ) : (
                                                                    <span className="badge bg-danger">Inactive</span>
                                                                )}
                                                            </td>
                                                            <td>
                                                                <Link to={`/admin/brands/edit/${brands.id}`} className='btn btn-dark btn-sm'>Edit</Link> |
                                            <button  className='btn btn-danger btn-sm ms-1' onClick={()=>deletecatfunction(brands.id)} >Delete</button>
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

export default GetAllBrands;
