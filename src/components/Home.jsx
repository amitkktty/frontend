import React from 'react'


// import Swiper JS
// import Swiper from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react'; // Import Swiper and SwiperSlide

import 'swiper/css';
import HeroImg from '../assets/images/banner-1.jpg';
import HeroImg2 from '../assets/images/banner-2.jpg';
import Footer from './commons/Footer';
import Arrival from './commons/Arrival';
import FeaturedProduct from './commons/FeaturedProduct';
import Header from './commons/Header';
import Layout from './commons/Layout';

function Home() {



  return (
    <>
      <Layout >


        {/* // banner slider code start here */}
        <section className='hero-banner'>
          <Swiper
            spaceBetween={0}
            slidesPerView={1}
            breakpoints={{
              1024: {
                slidesPerView: 1,
                spaceBetween: 0,
              }
            }}
          >
            <SwiperSlide>
              <div className="content" style={{ backgroundImage: `url(${HeroImg2})` }}>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="content" style={{ backgroundImage: `url(${HeroImg})` }}>
              </div>
            </SwiperSlide>
          </Swiper>
        </section>
        {/* // banner slider code end here */}


        {/* featured product code start here */}
        <Arrival />
        {/* featured product code end here */}


        {/* featured product code start here */}

        <FeaturedProduct />
        {/* featured product code end here */}
      </Layout>
    </>
  )
}

export default Home