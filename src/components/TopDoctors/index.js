import {useNavigate} from 'react-router-dom'
import './index.css'
import { useContext } from 'react'
import { AppContext } from '../../context/AppContext'

const TopDoctors = () => {
    const navigator = useNavigate()
    const {DoctorsDetails} = useContext(AppContext)
    return (
        <div className='top-details'>
            <h1>Top Doctors to Book</h1>
            <p>Simply browse through our extensive list of trusted doctors.</p>
    <ul className="un-topdoctors">
       {DoctorsDetails.slice(0,10).map((item,index) => (
        <li onClick={() => navigator(`/appointment/${item._id}`)} className='doctor-detail'>
            <img src={item.image} alt="top-doctor" className="top-doctor-img"/>
            <div className='content-details'>
            <p className='availability'>* Available</p>
            <h1 className='name'>{item.name}</h1>
            <p className='speciality'>{item.speciality}</p>
            </div>
            
        </li>
       ))}
    </ul>
    <button type="button" onClick={() => {navigator('/doctors')}} className='more'>more</button>
    </div>

    )

}
export default TopDoctors