import React, { useState } from 'react'
import Layout from './commons/Layout'
import { Link } from 'react-router-dom'
import productimg from '../assets/images/mens/six.jpg';
function Checkout() {

const[paymentmethod, setPaymentMethod] = useState('cod');

const hadlePaymentmethod = (e)=>{

setPaymentMethod(e.target.value);
}

    return (

        <Layout>
            <section className='ptb-70'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-md-12'>
                            <nav aria-label="breadcrumb">
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item"><a href="#">Home</a></li>
                                    <li className="breadcrumb-item active" aria-current="page">Checkout</li>
                                </ol>
                            </nav>
                        </div>
                    </div>

                    <div className='row mt-5'>
                        <div className='col-md-7'>
                            <div>
                                <h3 className='py-3 border-bottom'><strong>Billing Address</strong></h3>
                            </div>
                            <div className='row'>
                                <div className='col-md-6'>
                                    <div className='mb-2'>


                                        <input type='text' className='form-control' placeholder='Name' />
                                    </div>
                                </div>
                                <div className='col-md-6'>
                                    <div className='mb-2'>


                                        <input type='text' className='form-control' placeholder='Email' />
                                    </div>
                                </div>
                                <div className='col-md-12'>
                                    <div className='mb-2'>


                                        <textarea  className='form-control'
                                         placeholder='Address' rows={3} ></textarea>
                                    </div>
                                </div>
                                <div className='col-md-6'>
                                    <div className='mb-2'>


                                        <input type='text' className='form-control' placeholder='City' />
                                    </div>
                                </div>
                                <div className='col-md-6'>
                                    <div className='mb-2'>


                                        <input type='text' className='form-control' placeholder='State' />
                                    </div>
                                </div>
                                <div className='col-md-6'>
                                    <div className='mb-2'>


                                        <input type='text' className='form-control' placeholder='ZIP' />
                                    </div>
                                </div>
                                <div className='col-md-6'>
                                    <div className='mb-2'>


                                        <input type='text' className='form-control' placeholder='Phone' />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='col-md-5'>
                            <div>
                                <h3 className='py-3 border-bottom'><strong>Item</strong></h3>
                            </div>
                            <div className='row justify-content-end'>
                        <div className='col-md-12'>


                            <div className="row py-2 mb-3">
                                <div className='col-md-3'>
  <img src={productimg} alt="" width={80} />
                                        
                                </div>
<div className='col-md-9'>
<div>
                                                <h4 className='text-left'>Product dummy title</h4>
                                                <div className='d-flex align-items-center gap-3'>
                                                    <span><strong>$10</strong></span><span>                                        <button className='btn btn-size btn-sm'>XL</button></span>
                                                </div>
                                            </div>
</div>
                            </div>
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
                            <div className=''>
                                <h4 className='border-bottom py-3'>Payment Method:</h4>
                                <div className="form-check">
      <input type="radio" className="form-check-input"  onClick={hadlePaymentmethod}  value="strip" checked={paymentmethod=='strip'} />
      <label className="form-check-label" htmlFor="radio1">Strip</label>
    </div>
    <div className="form-check">
      <input type="radio" className="form-check-input" onClick={hadlePaymentmethod}  value="cod" checked={paymentmethod=='cod'}/>
      <label className="form-check-label" htmlFor="radio2">COD</label>
    </div>

                            </div>
                            <div className='mt-2 pt-2'>
                                <Link className='btn btn-primary' to="/checkout">Pay Now</Link>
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

export default Checkout