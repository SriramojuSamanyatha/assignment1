import { useNavigate } from 'react-router-dom'
import './index.css'
const Contact = () => {
    const navigate = useNavigate()
    return(
<div>
    <h1 className='contact-head'>Contact</h1>
    <div className='contact-content'>
        <div>
            <img src ="https://res.cloudinary.com/dti41e3cu/image/upload/v1754150606/contact_image_usmbg8.png" alt ="contact" className="about" />
        </div>
        <div className='conta'>
            <h1 className='contact-head'>Our OFFICE</h1>
            <p>54709 Willms Station 
Suite 350, Washington, USA</p>
<h1 className='contact-head'>Careers at HealVisit</h1>

<button className="button" onClick={() => navigate(`/doctors`)}>Explore</button>

        </div>
    </div>
</div>
)
}
export default Contact