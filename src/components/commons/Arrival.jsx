import React, { useEffect, useState } from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';
import { ApiUrl } from './http';
function Arrival() {

const[loading, setLoading] = useState(true);
const[arrivalData, setarrivalData] = useState([]);
  // get new arival data from api

const getArrival = async()=>{


try{

  const response = await fetch(`${ApiUrl}get-latest-products`);
  const data = await response.json();
  console.log(data);

  if(data.status==200){

    setLoading(false);
    setarrivalData(data.data);
  }else{
    setLoading(true);
    setarrivalData([]);

  }
}catch(err){

  // console.log(err);

      console.error("API error:", err.message);


}
}

  // get new arival data from api end


      useEffect(() => {
        AOS.init({
          duration: 1000,
          once: true,
        });
      }, []);

      useEffect(()=>{

        getArrival();
      },[]);
    
console.log(loading);

  return (
    <>
    
    
    <section className='ptb-70'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12'>
              <div className='section-title text-center'>
                <h2>New Arrivals</h2>
              </div>
            </div>
          </div>

          <div className='section-content'>
            <div className='row'>

              {

                !loading && arrivalData.map((value,index)=>{

                  console.log(value.image_url);

                  return ( 
                     <div className='col-md-3' key={index}>
                <div className={`product-list ${index}`} data-aos="fade-up">
                  <Link to={`product/${value.id}`} >

                  <div className='product-img'>
                    <img src={value.image_url} className='w-100' />
                  </div>
                  </Link>
                  <div className='product-list-content'>
                  <Link to={`product/${value.id}`} >
                    <h3>{value.title}</h3>
                    </Link>
                    <div className="product-price">
                      <span className='price-new'>${value.compare_price}</span><span className='price-old'><del>${value.price}</del></span>
                    </div>
                  </div>
                </div>
              </div>);
                })
              }


            </div>
          </div>
        </div>
      </section>
    
    
    </>
  )
}

export default Arrival