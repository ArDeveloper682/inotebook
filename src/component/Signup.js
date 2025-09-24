import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router';

const Signup = (props) => {

    const [credential, setCredential] = useState({ name: "", email: "", password: "", cpassword: "" })
    let navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { name, email, password } = credential;
        const response = await fetch("http://localhost:5000/api/auth/createuser", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name, email, password }),
        });
        const json = await response.json()
        console.log(json);
        if (json.success) {
            // save the authtoken and redirect
            localStorage.setItem('token', json.authtoken);
            props.showAlert("Account Created Successfully ", "success")
            navigate("/")
        } else {
            props.showAlert("Invalid Details", "danger")
        }
    }

    const onchange = (e) => {
        setCredential({ ...credential, [e.target.name]: e.target.value })
    }
    return (
        <div className='template d-flex justify-content-center align-items-center'>
            <form onSubmit={handleSubmit}>
                <h2>Create an account to use iNotebook</h2>
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input type="text" className="form-control" id="name" autoComplete='off' name='name' aria-describedby="emailHelp" placeholder='Enter name' onChange={onchange} />
                </div>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email address</label>
                    <input type="email" className="form-control" id="email" autoComplete='off' name="email" aria-describedby="emailHelp" placeholder='Enter email' onChange={onchange} />
                </div>
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input type="password" className="form-control" id="password" autoComplete='off' name="password" placeholder='Enter password' onChange={onchange} minLength={5} required />
                </div>
                <div className="mb-3">
                    <label htmlFor="cPassword" className="form-label">Confirm Password</label>
                    <input type="password" className="form-control" id="cPassword" autoComplete='off' name="cpassword" placeholder='Enter confirm password' onChange={onchange} minLength={5} required />
                </div>
                <div className="d-grid">
                    <button type="submit" className="btn btn-primary">Sign Up</button>
                </div>
                <p className='text-center mt-2'>
                    Already Registered? <Link to="/login" role="button">Sign in</Link>
                </p>
            </form>
        </div>
    )
}

export default Signup