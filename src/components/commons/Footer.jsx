import React from 'react'
import logo from '../../assets/images/logo-white.png';
import { NavLink } from 'react-router-dom';
function Footer() {
  return (

    <>
          <footer className="footer-area">
		   
           <div className="footer-top ">
               <div className="container">
                   <div className="row">
                       <div className="col-xl-3 col-lg-3 col-md-6 col-sm-6">
                           <div className="footer-widget mb-30">
                               <div className="footer-info-wrapper">
                                   <div className="footer-logo">
                                       <NavLink to="/">
                                           <img src={logo} alt="" className="w-100"  />
                                       </NavLink>
                                   </div>
                                   <p>Lorem ipsum dolor sit amet, co adipisi elit, sed eiusmod tempor incididunt ut labore et dolore</p>
                                   <div className="social-icon">
                                       <ul>
                                           <li><a href="#"><i className="icon-social-twitter"></i></a></li>
                                           <li><a href="#"><i className="icon-social-instagram"></i></a></li>
                                           <li><a href="#"><i className="icon-social-linkedin"></i></a></li>
                                           <li><a href="#"><i className="icon-social-skype"></i></a></li>
                                           <li><a href="#"><i className="icon-social-dribbble"></i></a></li>
                                       </ul>
                                   </div>
                               </div>
                           </div>
                       </div>
                       <div className="col-xl-3 col-lg-3 col-md-6 col-sm-6">
                           <div className="footer-widget mb-30 pl-50">
                               <h4 className="footer-title">USEFUL LINKS</h4>
                               <div className="footer-content">
                                   <ul>
                                       <li><a href="index.php">Home</a></li>
                                       <li><a href="about-us.php">About Us</a></li>
                                       <li><a href="blogs-articles.php">Blogs &amp; Articles</a></li>
                                        <li><a href="contact-us.php">Contact Us</a></li>
                                       <li><a href="faqs.php">FAQs</a></li>
                                   </ul>
                               </div>
                           </div>
                       </div>
                       <div className="col-xl-3 col-lg-2 col-md-6 col-sm-6">
                           <div className="footer-widget mb-30 pl-70">
                               <h4 className="footer-title">QUICK LINKS</h4>
                               <div className="footer-content">
                                   <ul>
                                          <li><a href="#">All Products</a></li>
                                       <li><a href="#">Shipping Policy</a></li>
                                       <li><a href="#">Return Policy</a></li>
                                       <li><a href="#">Terms of Service</a></li>
                                       <li><a href="#">Privacy Policy </a></li>
                                   </ul>
                               </div>
                           </div>
                       </div>
                       <div className="col-xl-3 col-lg-2 col-md-6 col-sm-6">
                           <div className="footer-widget mb-30 pl-70">
                               <h4 className="footer-title">QUICK LINKS</h4>
                               <div className="footer-content">
                                   <ul>
                                          <li><a href="#">All Products</a></li>
                                       <li><a href="#">Shipping Policy</a></li>
                                       <li><a href="#">Return Policy</a></li>
                                       <li><a href="#">Terms of Service</a></li>
                                       <li><a href="#">Privacy Policy </a></li>
                                   </ul>
                               </div>
                           </div>
                       </div>

                   </div>
               </div>
           </div>
           <div className="footer-bottom">
               <div className="container">
                   <div className="row">
                       <div className="col-12">
                           <div className="copyright text-center">
                               <p>Copyright © <a href="#">FurHealth .</a> All Right Reserved.</p>
                           </div>
                       </div>
                   </div>
               </div>
           </div>
       </footer>
    </>

  )
}

export default Footer