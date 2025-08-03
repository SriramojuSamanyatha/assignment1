import React  from "react"
import {NavLink, useNavigate} from 'react-router-dom'
import './index.css'
const Navbar = () => {

    const navigate = useNavigate()
    return (

        <div className="nav-con">
            <div className="img-con" onClick={() => navigate("/")}>
                <div className="logo-con">
            <img src="https://res.cloudinary.com/dti41e3cu/image/upload/v1754032883/Group_4123_kqj6go.png" className="logo-style" alt= "logo" />
            </div>
            <h1 className="head">HealVisit</h1>
            </div>
            <ul className="un-order">
                <NavLink to ="/">
                <li className="link">
                    HOME  
                </li>
                </NavLink>
                <NavLink to ="/doctors">
                <li className="link">
                    ALL DOCTORS
                </li>
                </NavLink>
                <NavLink to ="/about">
                <li className="link">
                    ABOUT
                </li>
                </NavLink>
                <NavLink to ="/contact">
                <li className="link">
                    CONTACT
                </li>
                </NavLink>
            </ul>
            <button type="button" className="button" onClick={() => navigate('/login')}>Create account</button>
        </div>
    )
}
export default Navbar