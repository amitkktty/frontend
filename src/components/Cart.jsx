import React from 'react'
import Layout from './commons/Layout'
import productimg from '../assets/images/mens/six.jpg';
import { Link } from 'react-router-dom';

function Cart() {
    return (
        <Layout>

            <section className='ptb-70'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-md-12'>
                            <nav aria-label="breadcrumb">
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item"><a href="#">Home</a></li>
                                    <li className="breadcrumb-item active" aria-current="page">Cart</li>
                                </ol>
                            </nav>
                        </div>
                    </div>
                    <div className='row mt-5'>
                        <div className='col-md-12'>
                            <h2 className='border-bottom pb-3'>Cart</h2>

                            <table className='table'>
                                <tbody>
                                    <tr>
                                        <td width={100} valign='middle'>
                                            <img src={productimg} alt="" width={80} />
                                        </td>
                                        <td width={600} valign='middle'>
                                            <div>
                                                <h4 className='text-left'>Product dummy title</h4>
                                                <div className='d-flex align-items-center gap-3'>
                                                    <span><strong>$10</strong></span><span>                                        <button className='btn btn-size btn-sm'>XL</button></span>
                                                </div>
                                            </div>
                                        </td>
                                        <td width={600} valign='middle'>
                                            <div>
                                                <input type="number" style={{width: "150px"}}  className='form-control' value="2" />
                                            </div>
                                        </td>
                                        <td width={100} valign='middle'>

                                            <button className='btn'>
                                                <i className='fa fa-trash'></i>
                                            </button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td width={100} valign='middle'>
                                            <img src={productimg} alt="" width={80} />
                                        </td>
                                        <td width={600} valign='middle'>
                                            <div>
                                                <h4 className='text-left'>Product dummy title</h4>
                                                <div className='d-flex align-items-center gap-3'>
                                                    <span><strong>$10</strong></span><span>                                        <button className='btn btn-size btn-sm'>XL</button></span>
                                                </div>
                                            </div>
                                        </td>
                                        <td width={600} valign='middle'>
                                            <div>
                                                <input type="number" style={{width: "150px"}}  className='form-control' value="2" />
                                            </div>
                                        </td>
                                        <td width={100} valign='middle'>

                                            <button className='btn'>
                                                <i className='fa fa-trash'></i>
                                            </button>
                                        </td>
                                    </tr>

                                    <tr>
                                        <td width={100} valign='middle'>
                                            <img src={productimg} alt="" width={80} />
                                        </td>
                                        <td width={600} valign='middle'>
                                            <div>
                                                <h4 className='text-left'>Product dummy title</h4>
                                                <div className='d-flex align-items-center gap-3'>
                                                    <span><strong>$10</strong></span><span>                                        <button className='btn btn-size btn-sm'>XL</button></span>
                                                </div>
                                            </div>
                                        </td>
                                        <td width={600} valign='middle'>
                                            <div>
                                                <input type="number" style={{width: "150px"}}  className='form-control' value="2" />
                                            </div>
                                        </td>
                                        <td width={100} valign='middle'>

                                            <button className='btn'>
                                                <i className='fa fa-trash'></i>
                                            </button>
                                        </td>
                                    </tr>

                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className='row justify-content-end'>
                        <div className='col-md-3'>
                            <div>
                            <div className='d-flex border-bottom pb-2 justify-content-between'>
                                <div>
                                    <p>Subtotal</p>
                                </div>
                                <div>
                                    <p>$20</p>
                                </div>
                            </div>
                            <div className='d-flex border-bottom py-2 justify-content-between'>
                                <div>
                                    <p>Shipping</p>
                                </div>
                                <div>
                                    <p>$20</p>
                                </div>
                            </div>
                            <div className='d-flex border-bottom py-2 justify-content-between'>
                                <div>
                                    <p><strong>Grant Total</strong></p>
                                </div>
                                <div>
                                    <p><strong>$20</strong></p>
                                </div>
                            </div>
                            </div>
                            <div className='mt-2 pt-2'>
                                <Link className='btn btn-primary' to="/checkout">Procced To Checkout</Link>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}

export default Cart