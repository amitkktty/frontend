import React, { useEffect, useState } from 'react';
import { ApiUrl } from './http';
import { Link } from 'react-router-dom';

function FeaturedProduct() {
  const [loading, setLoading] = useState(true);
  const [arrivalData, setArrivalData] = useState([]);

  // Fetch API data
  const getArrival = async () => {
    try {
      const response = await fetch(`${ApiUrl}get-featured-products`);
      const data = await response.json();
      console.log(data);

      if (data.status === 200) {
        setArrivalData(data.data);
        setLoading(false);
      } else {
        setArrivalData([]);
        setLoading(true);
      }
    } catch (err) {
      console.error("API error:", err.message);
    }
  };

  useEffect(() => {
    getArrival();
  }, []);

  // Re-init Owl Carousel when data is ready
  useEffect(() => {
    if (!loading && arrivalData.length > 0) {
      $('.portfolio-slider').owlCarousel({
        items: 4,
        autoplay: true,
        autoplayTimeout: 3500,
        margin: 15,
        smartSpeed: 400,
        autoplayHoverPause: true,
        loop: true,
        nav: false,
        dots: false,
        responsive: {
          480: { items: 1 },
          768: { items: 3 },
          1170: { items: 4 }
        }
      });
    }
  }, [loading, arrivalData]);

  // Show loading text
  if (loading) {
    return <p style={{ textAlign: 'center', padding: '50px' }}>Loading...</p>;
  }

  return (
    <section className='ptb-70 bg-second'>
      <div className='container'>
        <div className='row'>
          <div className='col-md-12'>
            <div className='section-title text-center'>
              <h2>Featured Product</h2>
            </div>
          </div>
        </div>

        <div className='section-content'>
          <div className='row'>
            <div className='col-md-12'>
              <div className='owl-carousel portfolio-slider owl-theme'>
                {arrivalData.map((value, index) => (
                  <div className='product-list' key={index}>
                    <div className='product-img'>
                    <Link to={`product/${value.id}`} >
                    
                      <img src={value.image_url} className='w-100' />
                        </Link>
                    </div>
                    <div className='product-list-content'>
                      <h3>{value.title}</h3>
                      <div className="product-price">
                        <span className='price-new'>${value.compare_price}</span><span className='price-old'><del>${value.price}</del></span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProduct;
