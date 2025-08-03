import { Routes,Route } from "react-router-dom"
import Home from './components/Home'
import About from './components/About'
import Doctors from './components/Doctors'
import Contact from './components/Contact'
import Login from './components/Login'
import Navbar  from "./components/Navbar"
import Appointment from './components/Appointment'

const App = () => {
  return (
    <div>
      <Navbar />
     <Routes>
      <Route exact path="/" element={<Home />} /> 
      <Route exact path="/about" element={<About />} />
      <Route exact path="/contact" element={<Contact />} />
      <Route exact path="/doctors" element= {<Doctors />} />
      <Route exact path="/doctors/:speciality" element={<Doctors />} />
      <Route exact path="/login" element={<Login />} />
      <Route exact path="/appointment/:docId"  element={<Appointment />} />
     </Routes>
    </div>

  )
}
export default App