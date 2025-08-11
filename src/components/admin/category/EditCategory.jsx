import React, { useEffect, useState } from 'react';
import Layout from '../../commons/Layout';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ApiUrl , adminToken } from '../../commons/http';
import SideBar from '../SideBar';

const EditCategory = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);

  // const token = localStorage.getItem('token');

  // Convert title to URL slug
  const generateUrl = (text) => {
    return text.trim().toLowerCase().replace(/\s+/g, '-');
  };

  // Fetch category data
  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const response = await fetch(`${ApiUrl}categories/${id}`, {
          headers: {
            Authorization: `Bearer ${adminToken()}`
          }
        });
        const result = await response.json();

        if (result.status === 200) {
          setName(result.data.title);
          setUrl(result.data.url);
        } else {
          alert(result.message || "Category not found");
        }
      } catch (err) {
        alert("Error fetching category"+err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategory();
  }, [id]);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: name,
      url: generateUrl(name),
    };

    try {
      const response = await fetch(
       ` ${ApiUrl}categories/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken()}`
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (result.status === 200) {
        alert(result.message);
        navigate('/admin/categories');
      } else if (result.status === 400) {
        setErrors(result.errors);
      } else {
        alert(result.message || "Something went wrong");
      }
    } catch (error) {
      alert("Error while updating category");
    }
  };

  if (loading) {
    return <Layout><p>Loading...</p></Layout>;
  }

  return (
    <Layout>
      <section className="ptb-70">
        <div className="container">
          <div className="row">
            <SideBar></SideBar>
            <div className="col-md-9">
              <div className="card shadow rounded">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <h3>Edit Category</h3>
                  <Link to="/admin/categories" className="btn btn-primary">Back</Link>
                </div>
                <div className="card-body">
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label">Name</label>
                      <input
                        type="text"
                        className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setUrl(generateUrl(e.target.value));
                        }}
                      />
                      {errors.name && <div className="invalid-feedback">{errors.name[0]}</div>}
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Generated URL</label>
                      <input
                        type="text"
                        className="form-control"
                        value={url}
                        readOnly
                      />
                    </div>


                    <button type="submit" className="btn btn-success">Update</button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default EditCategory;
