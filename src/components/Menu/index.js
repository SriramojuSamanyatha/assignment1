import {Link} from 'react-router-dom'
import './index.css'
const specialityData = [
    {
        speciality:"General physician",
        image:"https://res.cloudinary.com/dti41e3cu/image/upload/v1754043168/General_physician_av6bbi.svg"
    },
    {
        speciality:"Gynecologist",
        image:"https://res.cloudinary.com/dti41e3cu/image/upload/v1754043236/Gynecologist_pk4msn.svg"
    },
    {
        speciality:"Dermatologist",
        image:"https://res.cloudinary.com/dti41e3cu/image/upload/v1754043252/Dermatologist_dsphu7.svg"
    },
    {
        speciality:"Pediatricians",
        image:"https://res.cloudinary.com/dti41e3cu/image/upload/v1754043266/Pediatricians_zlshyb.svg"
    },
    {
        speciality:"Neurologist",
        image:"https://res.cloudinary.com/dti41e3cu/image/upload/v1754043280/Neurologist_ilwwm6.svg"
    },
    {
        speciality:"Gastroenterologist",
        image:"https://res.cloudinary.com/dti41e3cu/image/upload/v1754043289/Gastroenterologist_usid4n.svg"
    }
]

const Menu = () => (
   <div id ="redirect" className="menu-con">
  <h1>Find by Speciality </h1>
  <p>Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free.</p>
  <ul className='item-un'>
{specialityData.map((item,index) => (
    <Link to = {`/doctors/${item.speciality}`}>
    <li className='item-li'>
    <img src={item.image} alt ="" className='item-img'/>
    <p>{item.speciality}</p>
    </li>
    </Link>
))}
</ul>
    </div>

)
export default Menu