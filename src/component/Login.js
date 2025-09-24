import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import { Link } from 'react-router'

const Login = (props) => {
    const [credential, setCredential] = useState({ email: "", password: "" })
    let navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email: credential.email, password: credential.password }),
        });
        const json = await response.json()
        console.log(json);
        if (json.success) {
            // save the authtoken and redirect
            localStorage.setItem('token', json.authtoken);
            props.showAlert("Logged in Successfully ", "success")
            navigate("/")
        } else {
            props.showAlert("Invalid Credentials ", "danger")
        }
    }
    const onchange = (e) => {
        setCredential({ ...credential, [e.target.name]: e.target.value })
    }

    return (
        <div className="template d-flex justify-content-center align-items-center">
            <div className='p-5 rounded bg-white'>
                <form onSubmit={handleSubmit}>
                    <h2>Login to continue to iNotebook</h2>
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label" value={credential.email}>Email address</label>
                        <input type="email" className="form-control" id="email" name="email" aria-describedby="emailHelp" autoComplete="email" placeholder='Enter email' onChange={onchange} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="password" className="form-label" value={credential.password}>Password</label>
                        <input type="password" className="form-control" id="password" name="password" autoComplete="password" placeholder='Enter password' onChange={onchange} />
                    </div>

                    <div className="d-grid">
                        <button type="submit" className="btn btn-primary">Log In</button>
                        <p className='text-center mt-2'>
                            Don't have an account? <Link to="/signup" role="button">Sign up</Link>
                        </p>

                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login