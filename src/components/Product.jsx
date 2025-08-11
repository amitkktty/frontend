import React, { useEffect, useState } from 'react'
import Layout from './commons/Layout'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Thumbs, FreeMode, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/free-mode'
import 'swiper/css/navigation'
import 'swiper/css/thumbs'
import { Rating } from 'react-simple-star-rating'
import Tab from 'react-bootstrap/Tab'
import Tabs from 'react-bootstrap/Tabs'
import { Link } from 'react-router-dom'
import { ApiUrl } from './commons/http'

const Product = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null)
  const [rating] = useState(4)
  const [loading, setLoading] = useState(true)
  const [singleProduct, setSingleProductData] = useState({})
  const [productImages, setProductImages] = useState([])
  const[productSizes, setProductSizes] = useState([])

  const fetchData = async () => {
    setLoading(true)
    const response = await fetch(`${ApiUrl}singleproduct/20`)
    const data = await response.json()

    if (data.status === 200) {
      setSingleProductData(data.data)
      // put single main image first, then others
    //   const images = [data.data].concat(data.data.product_images)
      setProductImages(data.data.product_images)
      setProductSizes(data.data.product_sizes)
      setLoading(false)
      // console.log(data.data.product_sizes);
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <Layout>
      <section className='ptb-20'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12'>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item"><a href="#">Home</a></li>
                  <li className="breadcrumb-item">Shop</li>
                  <li className="breadcrumb-item active" aria-current="page">Product Name</li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </section>

      {
        loading ? (
          <div><h2>Data is loading...</h2></div>
        ) : (
          <section className='ptb-70 bg-second product-details'>
            <div className='container'>
              <div className='row'>
                <div className='col-md-5'>
                  <div className='row'>
                    <div className='col-md-3'>
                      <Swiper
                        onSwiper={setThumbsSwiper}
                        direction="vertical"
                        spaceBetween={10}
                        slidesPerView={5}
                        freeMode={true}
                        watchSlidesProgress={true}
                        modules={[FreeMode, Navigation, Thumbs]}
                        className="mySwiper mt-2"
                      >
                        {/* <SwiperSlide key={0}>
                            <div className='content'>
                              <img
                                src={singleProduct.image_url}
                                alt=""
                                height={100}
                                className='w-100'
                              />
                            </div>
                          </SwiperSlide> */}
                        {productImages.length > 0 && productImages.map((imgObj, index) => (
                          <SwiperSlide key={index+1}>
                            <div className='content'>
                              <img
                                src={imgObj.image_url || imgObj.image}
                                alt=""
                                height={100}
                                className='w-100'
                              />
                            </div>
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    </div>
                    <div className='col-md-9'>
                      <Swiper
                        style={{
                          '--swiper-navigation-color': '#000',
                          '--swiper-pagination-color': '#000',
                        }}
                        loop={true}
                        spaceBetween={10}
                        navigation={true}
                        thumbs={{ swiper: thumbsSwiper }}
                        modules={[FreeMode, Navigation, Thumbs]}
                        className="mySwiper2"
                      >
                        {productImages.map((imgObj, index) => (
                          <SwiperSlide key={index}>
                            <div className='content'>
                              <img
                                src={imgObj.image_url || imgObj.image}
                                alt=""
                                className='w-100'
                              />
                            </div>
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    </div>
                  </div>
                </div>
                <div className='col-md-7'>
                  <div className='product-details-content'>
                    <h2>{singleProduct.title}</h2>
                    <div className='rating-parent'>
                      <div className='d-flex'>
                        <Rating readonly initialValue={rating} />
                        <div className="rating-text-content pt-1 ps-2">
                          240 Reviews
                        </div>
                      </div>
                    </div>
                    <div className='product-pricing-section'>
                      <h3 className='sellingprice'>${singleProduct.price} <span>
                        <del className='actulalprice'>${singleProduct.compare_price}</del></span></h3>
                    </div>
                    <div className='productshortdescription'>
                      {singleProduct.short_description}
                    </div>
                    <div className='selectsizedesign mt-2'>
                      <h3 className="smallheading">Select Size</h3>
                      <div className='btn-group gap-2'>

                        {

                          productSizes.length>0 && productSizes.map((productsize,key)=>{

console.log(productsize.size.id);
                            return (
                        <button className='btn btn-size' key={key}>{productsize.size.name}</button>);
                          })
                        }
                      </div>
                    </div>
                    <div>
                      <Link className='btn btn-primary mt-4'> Add to Cart</Link>
                    </div>
                    <div className='pt-2'>
                      <hr />
                      <p><strong>SKU:</strong> {singleProduct.sku}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* tab section */}
              <div className='row mt-5'>
                <div className='col-md-12'>
                  <div className='akutabbox'>
                    <Tabs defaultActiveKey="home" id="uncontrolled-tab-example" className="mb-3">
                      <Tab eventKey="home" title="Description">
                        Product Description Area
                      </Tab>
                      <Tab eventKey="review1" title="Reviews(10)">
                        Reviews Area
                      </Tab>
                    </Tabs>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )
      }
    </Layout>
  )
}

export default Product
