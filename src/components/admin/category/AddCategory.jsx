import React, { useState } from 'react';
import Layout from '../../commons/Layout';
import SideBar from '../SideBar';
import { Link } from 'react-router-dom';
import { ApiUrl, adminToken } from '../../commons/http';

function AddCategory() {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Convert title to URL slug
  const handleTitleChange = (e) => {
    const inputTitle = e.target.value;
    setTitle(inputTitle);

    const slug = inputTitle
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')     // remove special chars
      .replace(/\s+/g, '-')             // spaces to hyphens
      .replace(/-+/g, '-');             // collapse multiple hyphens

    setUrl(slug);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setErrors({});


    try {
      const response = await fetch(`${ApiUrl}category/store`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken()}`
        },
        body: JSON.stringify({
          name: title,
          url: url
        })
      });

      const result = await response.json();
console.log(response);
      if (response.ok) {
        setMessage('Category created successfully!');
        setTitle('');
        setUrl('');
      } else if (response.status === 422) {
        setErrors(result.errors || {});
      } else {
        setMessage(result.message || 'Something went wrong.');
      }
    } catch (error) {
      setMessage('Server error. Please try again later.');
    } finally {
      setLoading(false);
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
                  <h3>Create Categories</h3>
                  <Link to='/admin/categories' className="btn btn-primary">Back</Link>
                </div>
                <div className='card-body'>
                  {message && <div className='alert alert-info'>{message}</div>}

                  <form onSubmit={handleSubmit}>
                    <div className='mb-3'>
                      <label className='form-label'>Title</label>
                      <input
                        type='text'
                        className='form-control'
                        placeholder='Title'
                        value={title}
                        onChange={handleTitleChange}
                      />
                      {errors.title && <small className="text-danger">{errors.title[0]}</small>}
                    </div>

                    <div className='mb-3'>
                      <label className='form-label'>URL</label>
                      <input
                        type='text'
                        className='form-control'
                        placeholder='URL'
                        value={url}
                        readOnly
                      />
                      {errors.url && <small className="text-danger">{errors.url[0]}</small>}
                    </div>


                    <div className='mb-3'>
                      <button
                        type='submit'
                        className='btn btn-primary'
                        disabled={loading}
                      >
                        {loading ? 'Submitting...' : 'Submit'}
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

export default AddCategory;
