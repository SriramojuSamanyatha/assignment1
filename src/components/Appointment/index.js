import { useParams } from "react-router-dom"
import { AppContext } from '../../context/AppContext'
import { useContext, useEffect,useState} from "react"
import './index.css'

const Appointment = () => {
    const {docId} = useParams()
    const {DoctorsDetails} = useContext(AppContext)
    const daysOfWeek = ['SUN','MON','TUE','WED','THU','FRI','SAT']
    const [doctorInfo,setDoctorInfo] = useState([])
    const [docSlots,setDocSlots] = useState([])
    const [slotIndex,setSlotIndex] = useState(0)
    const [slotTime,setSlotTime] = useState("")

    console.log(docSlots)


    const fetchedDataInfo = () => {
        const doctorInfo = DoctorsDetails.find(each => each._id === docId)
        setDoctorInfo(doctorInfo)
    }

    const getAvailableSlots = async () => {
        setDocSlots([])
        let today = new Date()
        for (let i=0; i <7;i++){
            let currentDate = new Date()
            currentDate.setDate(today.getDate()+i)
            let endTime = new Date()
            endTime.setDate(today.getDate() + i)
            endTime.setHours(21,0,0,0)
            if (today.getDate() === currentDate.getDate()){
                currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1:10)
                currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30:0)
            }else{
                currentDate.setHours(10)
                currentDate.setMinutes(0)
            }

            let timeSlots= []

            while(currentDate < endTime){
                let formattedTime = currentDate.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})
                timeSlots.push({
                    datetime:new Date(currentDate),
                    time:formattedTime
                })
                currentDate.setMinutes(currentDate.getMinutes() + 30)
            }
            setDocSlots(prev => [...prev,timeSlots])
        }

    }


    useEffect(() => {
        fetchedDataInfo()
    },[DoctorsDetails,docId])

    useEffect(() => {
       getAvailableSlots()
    },[doctorInfo])

    useEffect(() => {
         console.log(docSlots)
    },[docSlots])

    return (
        <>
        <div className="app-con">
           <div className="specific-img">
            <img src={doctorInfo.image} alt="doctor" className="doc-img" />
           </div>
           <div className="specific-details">
            <h1>{doctorInfo.name}</h1>
            <p>{doctorInfo.degree} {doctorInfo.speciality}</p>
            <button className="doc-experience">{doctorInfo.experience}</button>
            <h1 className="text">About </h1>
            <p>{doctorInfo.about}</p>
            <h1 className="text">Appointment fee: ${doctorInfo.fees}</h1>
           </div>
        </div>
        <div>
            <h1 className="booking-head">Booking Slots</h1>
            <div className="un-date">
                {
                    docSlots.length && docSlots.map((item,index) => (
                     <div onClick = {() => setSlotIndex(index)} key = {index} className="datecon">
                        <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                        <p>{item[0] && item[0].datetime.getDate()}</p>
                        </div>

                    ))
                }
            </div>
            <div className="un-time">
                {docSlots.length && docSlots[slotIndex].map((item,index) => (
                  <p onClick={() => setSlotTime(item.time)} className="datecon" key = {index}>
                    {item.time.toLowerCase()}
                  </p>
                ))}
            </div>
            <button className="book-appointment">Book an appointment</button>
        </div>
        </>
    )
}
export default Appointment