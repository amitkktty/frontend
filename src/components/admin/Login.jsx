import React, { useContext } from 'react'
import Layout from '../commons/Layout'
import { useForm } from 'react-hook-form';
import { ApiUrl } from '../commons/http';
import { useNavigate } from 'react-router-dom';
import { AdminAuthContext } from '../context/AdminAuth';

const Login = () => {

    let navigate = useNavigate();
const {login} = useContext(AdminAuthContext);
    const { register,
        handleSubmit,
        watch,
        formState: { errors }
    } = useForm();

    const onSubmit = async (data) => {
        try {
          const response = await fetch(`${ApiUrl}admin/login`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
          });
      
          const result = await response.json();  // use .json() not .JSON()
      
          console.log(result);
          if(result.status=='200'){

            alert('login succesfully');
            const adminInfo = {

                token:result.token,
                id:result.id,
                name:result.name
            }
            // localStorage.setItem(adminInfo);

            const stringifiedObj = JSON.stringify(adminInfo);
            localStorage.setItem("adminInfo",stringifiedObj);
            login(adminInfo);
            navigate("/admin/dashboard");

          }else{

            alert(result.message);
          }
      
          
        } catch (error) {
          console.error('Error:', error);
          alert('Something went wrong.');
        }
      };
      





    return (
        <Layout>

            <section className='py-5'>
                <div className='container'>
                    <div className='row justify-content-center'>
                        <div className='col-md-5'>
                            <div className='card border-0 shadow'>
                                <div className='card-body'>
                                    <h3>Admin Login</h3>
                                    <form onSubmit={handleSubmit(onSubmit)}>

                                        <div className='mb-3'>
                                            <label className='form-label' htmlFor='email'>Email</label>
                                            <input type='email'

                                                {...register("email", {
                                                    required: "the email field is required",
                                                    pattern: {
                                                        value: /\S+@\S+\.\S+/,
                                                        message: 'Invalid email address'
                                                    }
                                                })}

                                                className={`form-control ${errors.email && 'is-invalid'}`}
                                                name="email" id="email" placeholder="Email" />

                                            {

                                                errors.email && <p className='invalid-feedback'>
                                                    {errors.email?.message}
                                                </p>
                                            }
                                        </div>
                                        <div className='mb-3'>
                                            <label className='form-label' htmlFor='password'>Password</label>

                                            <input
                                                type="password"
                                                id="password"
                                                name="password"
                                                placeholder='Password'
                                                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                                                {...register('password', {
                                                    required: 'Password is required',
                                                    // minLength: {
                                                    //   value: 6,
                                                    //   message: 'Password must be at least 6 characters'
                                                    // }
                                                })}
                                            />
                                            {errors.password && <p className="invalid-feedback">{errors.password.message}</p>}


                                        </div>
                                        <div className='mb-3'>
                                            <button type='submit' name="adminloginformbtn" id="adminloginformbtn" className='btn btn-primary'>
                                                Login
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
    )
}

export default Login