import { useState } from 'react'
import './index.css'
const Login = () => {
    const [state,setState] = useState('Sign up')
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')
    const [fullname,setName] = useState('')

    const onSubmitHandler = async (event) => {
        event.preventDefault()
        
    }

    return (
        <div className='login-con'>
            <div className='login-content'>
                <h1 className='log-head'>{state === "Sign up" ? "Create Account" : "Login" }</h1>
                <p className='log-para'>{state==="Sign up"?"Please sign up to book appointment":"Please login to book appointment"}</p>
                <form className='input-container' onSubmit={() => onSubmitHandler}>
                    {state === 'Sign up' &&
                    <div className='input-label'>
                    <label className='label' htmlFor ="name">FULL NAME</label>
                    <input id="name" type="text" value={fullname} placeholder='name'onChange={(e) => setName(e.target.fullname)} required/>
                    </div>
                }
                  <div className='input-label'>
                    <label className="label" htmlFor ="email">EMAIL</label>
                    <input id="email" type="email" value={email} placeholder='email' onChange={(e) => setEmail(e.target.email)} required/>
                </div>

                <div className='input-label'>
                    <label className="label" htmlFor ="password">PASSWORD</label>
                    <input id="password" type="password" value={password} placeholder='password' onChange={(e) => setPassword(e.target.password)} required/>
                </div>
                <div className='button-container'>
                <button className="button" type="submit">{state==="Sign up"?"Create account":"Login"}</button>
                </div>

                {
                    state==="Sign up"? <p>Already have an account? <span className='here' onClick={() => setState('Login')}>Login here</span></p>:
                    <p>Create an new account? <span className='here'onClick={() => setState('Sign up')}>Login here</span></p>
                }
                
            </form>

            </div>

        </div>

    )
}
export default Login