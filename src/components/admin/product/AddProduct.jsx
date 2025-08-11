import React, { useEffect, useState, useRef, useMemo } from 'react';
import Layout from '../../commons/Layout';
import SideBar from '../SideBar';
import { Link, useNavigate } from 'react-router-dom';
import { ApiUrl, adminToken } from '../../commons/http';
import { useForm } from 'react-hook-form';
import JoditEditor from 'jodit-react';


function AddProduct({ placeholder }) {

  const [brand, setBrand] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [disableBtn, setDisableBtn] = useState(false);
  const [category, setcategory] = useState([]);
  const editor = useRef(null);
  const [content, setContent] = useState('');
  const [gallery, setGallery] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);

  const redirectpage = useNavigate();

  // get category data

  const fetchcateogry = async () => {
    try {
      const response = await fetch(`${ApiUrl}categories`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${adminToken()}`,
        }
      });

      const result = await response.json();
      //console.log(result);
      setcategory(result.data);
    } catch (error) {
      console.error("Error fetching cateogry:", error);
      setcategory([]);
    }
  };


  // get brand data api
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
      //console.log(result);
      setBrand(result.data);
    } catch (error) {
      console.error("Error fetching brands:", error);
      setBrand([]);
    }
  };

// get size code

async function fetchsize() {
    try {
      const response = await fetch(`${ApiUrl}sizes`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${adminToken()}`,
        }
      });

      const result = await response.json();
      console.log(result);
      setSizes(result.data);
    } catch (error) {
      console.error("Error fetching size:", error);
      setSizes([]);
    }
  };
  // file upload code js

  const handleFile = async (e) => {
    const formData = new FormData();
    const file = e.target.files[0];
    formData.append("image", file);
    setDisableBtn(true);

    try {
      const res = await fetch(`${ApiUrl}tempimage/store`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${adminToken()}`
        },
        body: formData
      });
      const result = await res.json();
      console.log(result);
      console.log(result.data.id);

      gallery.push(result.data.id);
      setGallery(gallery);
      galleryImages.push(result.data.image_url);
      setGalleryImages(galleryImages);

      setDisableBtn(false);
      e.target.value = '';
    } catch (err) {
      console.error(err);
    }
  };


  // file code end

  // delete image code start here

  function deleteimg(img){

    const newGalleryimg = galleryImages.filter(function(checkimg){

        return checkimg!=img;
    });

    setGalleryImages(newGalleryimg);
  }

  useEffect(() => {
    fetchbrands();
    fetchcateogry();
    fetchsize();
  }, []);




  const config = useMemo(() => ({
    readonly: false, // all options from https://xdsoft.net/jodit/docs/,
    placeholder: placeholder || 'Start typings...'
  }),
    [placeholder]
  );


  const { register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: {
      category_id: '',  // Set default as empty
      brand_id: '',     // Set default as empty
    }
  });;

  const saveProduct = async (data) => {

    const formData = { ...data, 'description': content, 'gallery': gallery }
    console.log(formData);
    setDisableBtn(true);
    try {
      const response = await fetch(`${ApiUrl}products/store`, {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${adminToken()}`,
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();  // use .json() not .JSON()


      if (result.status == '200') {
        //  console.log(result);
        setDisableBtn(false);
        alert('submit succesfully');
        redirectpage('/admin/products');

      } else {

        alert(result.message);//

      }


    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong.');
    }
  };


  return (
    <Layout>
      <section className='ptb-70'>
        <div className='container'>
          <div className='row'>
            <SideBar />
            <div className='col-md-9'>
              <div className='card shadow rounded'>
                <div className='card-header d-flex justify-content-between align-items-center'>
                  <h3>Add Product</h3>
                  <Link to='/admin/products' className="btn btn-primary">Back</Link>
                </div>
                <div className='card-body'>
                  <form onSubmit={handleSubmit(saveProduct)}>
                    <div className='mb-3'>
                      <label className='form-label'>Title</label>
                      <input type='text' name="title" id="title"
                        placeholder='Title'
                        className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                        {...register('title', {
                          required: 'Title is required',

                        })}
                      />
                      {errors.title && <p className="invalid-feedback">{errors.title.message}</p>}


                    </div>
                    <div className='row'>
                      <div className='col-md-6'>
                        <div className='mb-3'>
                          <label className='form-label' >
                            Category
                          </label>
                          <select
                            className='form-control' {...register('category_id',
                              { required: 'Category is required' })}>
                            <option value=''>Select Category</option>
                            {category.map((value) => (
                              <option key={value.id} value={value.id}>
                                {value.title}
                              </option>
                            ))}
                          </select>
                          {errors.category_id && <p className="invalid-feedback">{errors.category_id.message}</p>}

                        </div>

                      </div>
                      <div className='col-md-6'>

                        <div className='mb-3'>
                          <label className='form-label'  >
                            Brands
                          </label>
                          <select className='form-control' name='brand_id'

                            {...register('brand_id')}

                          >

                            <option value=''>Select Category</option>
                            {

                              brand.map((value, index) => {

                                return (<option value={value.id} key={index}>{value.title}</option>);
                              })
                            }
                          </select>
                        </div>

                      </div>

                    </div>

                    <div className='mb-3'>
                      <label className='form-label'  >Short Description</label>

                      <textarea
                        className={`form-control ${errors.short_description ? 'is-invalid' : ''}`}
                        {...register('short_description', {
                          required: 'Short Description is required',

                        })}

                        rows={3}></textarea>
                      {errors.short_description && <p className="invalid-feedback">{errors.short_description.message}</p>}

                    </div>
                    <div className='mb-3'>
                      <label className='form-label'  >Description</label>
                      <JoditEditor
                        ref={editor}
                        value={content}
                        config={config}
                        tabIndex={1}
                        onBlur={newContent => setContent(newContent)}

                      />
                    </div>

                    <div className='row'>
<div className='col-md-12 mb-2'>
                        <h4>Select Size</h4>
                        {

                          sizes && sizes.map((size) => {

                            return (
                              <div className="form-check form-check-inline" key={size.id}>
                                <input type="checkbox"
                                  {...register('sizes')}
                                 

                                  className="form-check-input" id={`check${size.id}`}
                                  value={size.id} />
                                <label className="form-check-label checkbox-inline" htmlFor={`check${size.id}`}>{size.name}</label>
                              </div>
                            );
                          })
                        }

                      </div>
                      <div className='col-md-6'>
                        <div className='mb-3'>
                          <label className='form-label'>Price</label>
                          <input type='number' placeholder='Price'

                            className={`form-control ${errors.price ? 'is-invalid' : ''}`}
                            {...register('price', {
                              required: 'Price is required',

                            })}



                          />
                        </div>
                      </div>
                      <div className='col-md-6'>
                        <div className='mb-3'>
                          <label className='form-label'>Discount Price</label>
                          <input type='number'

                            {...register('compare_price', {
                              required: 'Discount Price is required',

                            })}

                            className={`form-control ${errors.compare_price ? 'is-invalid' : ''}`}
                            placeholder='Discount Price' />
                        </div>
                      </div>

                      <div className='col-md-6'>
                        <div className='mb-3'>
                          <label className='form-label'>SKU</label>
                          <input type='text'

                            {...register('sku', {
                              required: 'SKU is required',

                            })}

                            className={`form-control ${errors.sku ? 'is-invalid' : ''}`}


                            placeholder='SKU' />
                        </div>
                      </div>

                      <div className='col-md-6'>
                        <div className='mb-3'>
                          <label className='form-label'>BarCode</label>
                          <input type='text'

                            {...register('barcode', {
                              required: 'Price is required',

                            })}

                            className={`form-control ${errors.barcode ? 'is-invalid' : ''}`}

                            placeholder='Barcode' />
                        </div>
                      </div>

                      <div className='col-md-6'>
                        <div className='mb-3'>
                          <label className='form-label'>Qty</label>
                          <input type='text'

                            {...register('qty', {
                              required: 'Qty is required',

                            })}

                            className={`form-control ${errors.qty ? 'is-invalid' : ''}`}

                            placeholder='Qty' />
                        </div>
                      </div>
                      <div className='col-md-6'>
                        <div className='mb-3'>
                          <label className='form-label'>Image</label>
                          <input type='file' className='form-control'
                            onChange={handleFile}
                          />
                        </div>
                      </div>

                      <div className='col-md-12'>
                        <div className='row'>

                          {

                            galleryImages && galleryImages.map(function (img) {

                              return (
                                <div className='col-md-2'>
                                  <div className='card mb-2'>
                                    <img src={img} className='w-100' />
                                    <button className='btn btn-sm btn-danger' onClick={()=>deleteimg(img)}>Delete</button>
                                  </div>
                                </div>

                              );
                            })
                          }

                        </div>
                      </div>
                      <div className='col-md-12'>
                        <div className='mb-3'>
                          <label className='form-label' htmlFor='is_featured'


                          >Featured</label>
                          <select className='form-control' name='is_featured' id='is_featured'

                            {...register('is_featured')}
                          >
                            <option className='yes'>Yes</option>
                            <option className='no'>No</option>
                          </select>
                        </div>
                      </div>

                    </div>

                    <div className='mb-3'>
                      <button
                        type='submit'
                        className='btn btn-primary'
                        disabled={disableBtn}

                      >Submit

                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default AddProduct;
