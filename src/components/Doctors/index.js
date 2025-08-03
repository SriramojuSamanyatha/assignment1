import { useParams,useNavigate } from "react-router-dom"
import { AppContext } from '../../context/AppContext'
import { useState ,useContext, useEffect} from "react"
import './index.css'

const Doctors =() => {
    const {speciality} =useParams()
    const navigator = useNavigate()
    const [filterData,setFilterData] = useState([])

    const {DoctorsDetails} = useContext(AppContext)
    const applyFilters = () => {
        if (speciality) {
            setFilterData(DoctorsDetails.filter(each => each.speciality === speciality))
        }else{
            setFilterData(DoctorsDetails)
        }
    }
    useEffect(() => {
        applyFilters()
    },[DoctorsDetails,speciality])


    return (
        <div className="doctors-specialist-con">
            
        <div>
            <p>Browse through the doctors specialist.</p>
            <div>
                <p className="specific-doc" onClick={() => speciality === "General physician" ? navigator("/doctors"):navigator("/doctors/General physician")}>General physician</p>
                <p className="specific-doc" onClick={() => speciality === "Gynecologist" ? navigator("/doctors"):navigator("/doctors/Gynecologist")}>Gynecologist</p>
                <p className="specific-doc" onClick={() => speciality === "Dermatologist" ? navigator("/doctors"):navigator("/doctors/Dermatologist")}>Dermatologist</p>
                <p className="specific-doc" onClick={() => speciality === "Pediatricians" ? navigator("/doctors"):navigator("/doctors/Pediatricians")}>Pediatricians</p>
                <p className="specific-doc" onClick={() => speciality === "Neurologist" ? navigator("/doctors"):navigator("/doctors/Neurologist")}>Neurologist</p>
                <p className="specific-doc" onClick={() => speciality === "Gastroenterologist" ? navigator("/doctors"):navigator("/doctors/Gastroenterologist")}>Gastroenterologist</p>
            </div>
        </div>
        <ul className="filter-con">
           {filterData.map((item,index) => (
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
        </div>
    )
}
export default Doctors