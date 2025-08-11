import React, { useEffect, useState } from 'react'
import Layout from './commons/Layout'
import productimg from '../assets/images/mens/two.jpg';
import { ApiUrl } from './commons/http';
import { Link } from 'react-router-dom';

function Shop() {

  const [loading, setLoading] = useState(true);
  const [brandData, setbrandData] = useState([]);


  const [catloading, setcatLoading] = useState(true);
  const [categoriesData, setcategoriesData] = useState([]);
  const [products, setProducts] = useState([]);
  const[catChecked, setcatChecked] = useState([]);
  const[brandChecked, setbrandChecked] = useState([]);


 const handleCategory = function(event) {
    const isChecked = event.target.checked;
    const checkboxValue = event.target.value;

    if (isChecked) {

      const newCheckedList = [...catChecked, checkboxValue];

      setcatChecked(newCheckedList);
    } else {
      const updatedList = catChecked.filter(function(id) {
        return id !== checkboxValue;
      });

      setcatChecked(updatedList);
    }
  };

   const handleBrand= function(event) {
    const isChecked = event.target.checked;
    const checkboxValue = event.target.value;

    if (isChecked) {

      const newCheckedList = [...brandChecked, checkboxValue];

      setbrandChecked(newCheckedList);
    } else {
      const updatedList = brandChecked.filter(function(id) {
        return id !== checkboxValue;
      });

      setbrandChecked(updatedList);
    }
  };

  // Fetch API data
  const getBrandData = async () => {

    console.log(brandChecked);
    try {
      const response = await fetch(`${ApiUrl}get-brands`);
      const data = await response.json();
      // console.log(data);

      if (data.status === 200) {
        setbrandData(data.data);
        setLoading(false);
      } else {
        setbrandData([]);
        setLoading(true);
      }
    } catch (err) {
      console.error("API error:", err.message);
    }
  };

  const getcategoriesData = async () => {
    try {
      const response = await fetch(`${ApiUrl}get-categories`);
      const data = await response.json();
      //  console.log(data);

      if (data.status === 200) {
        setcategoriesData(data.data);
        setcatLoading(false);
      } else {
        setcategoriesData([]);
        setcatLoading(true);
      }
    } catch (err) {
      console.error("API error:", err.message);
    }
  };

  async function getproducts(){

    let search = [];
    let params = [];

    if(catChecked.length > 0){

      search.push(['categoryId', catChecked]);
    }

     if(brandChecked.length > 0){

      search.push(['brandId', brandChecked]);
    }

   

    if(search.length > 0){

      params = new URLSearchParams(search);
    }

    console.log(params.toString())

    try{

      console.log(`${ApiUrl}get-products?${params}`);
      const response = await fetch(`${ApiUrl}get-products?${params}`);
      const productData = await response.json();

      if(productData.status==200){

        setProducts(productData.data);
      }else{
  setProducts([]); // 🔥 CLEAR old data

        console.log(productData.message);
      }

    }catch(err){

      console.log(err.meesage)
    }
  }
  useEffect(() => {

    getBrandData();
    getcategoriesData();
    getproducts();

  }, [catChecked, brandChecked]);



  return (
    <Layout >


      <section className='ptb-20 '>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12'>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item"><a href="/">Home</a></li>
                  <li className="breadcrumb-item active" aria-current="page">Library</li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </section>
      <section className='ptb-70 bg-second'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-3'>
              <div className='card shadow border-0'>
                <div className='card-body p-4'>
                  <h3>Categorries</h3>
                  <ul>
                    {

                      !catloading && categoriesData.map(function (value, index) {

                        // console.log(value);
                        return (
                          <li className='mb-2' key={index}>
                            <input type="checkbox"  value={value.id} name="categoryes[]" onChange={handleCategory}id={`categories${value.id}`} />
                            <label className='ps-2' htmlFor={`categories${value.id}`}>{value.title}</label>
                          </li>);

                      })
                    }

                  </ul>
                </div>
              </div>
              <div className='card shadow border-0 mt-3'>
                <div className='card-body p-4 '>
                  <h3>Brands</h3>
                  <ul>
                    {

                      !loading && brandData.map((value, index) => {
                        // console.log(value);

                        return (
                          <li className='mb-2' key={index}>
                            <input type="checkbox" name="brands[]" onChange={handleBrand} value={value.id} id={`brand${value.id}`} />
                            <label className='ps-2'

                              htmlFor={`brand${value.id}`}>{value.title}</label>
                          </li>);
                      })
                    }

                  </ul>
                </div>
              </div>
            </div>
            <div className='col-md-9'>
              <div className='row'>
                {

                  products.length > 0 && products.map((product)=>{

                    // console.log(product);
return (               <div className='col-md-4' key={product.id}>
                        <Link to={`product/${product.id}`} >
                  <div className='product-list' >
                    <div className='product-img'>
                      <img src={product.image_url} className='w-100' />
                    </div>
                    <div className='product-list-content'>
                      <h3>{product.title}</h3>
                      <div className="product-price">
                        <span className='price-new'>₹{product.compare_price}</span>
                        <span className='price-old'><del>₹{product.price}</del></span>
                      </div>
                    </div>
                  </div>
                  </Link>
                </div>);
                  })
                }
 
              </div>
            </div>
          </div>
        </div>
      </section>

    </Layout>
  )
}

export default Shop