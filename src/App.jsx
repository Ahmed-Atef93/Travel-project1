import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Home from './components/Home/Home'
import Egypt from './components/Egypt/Egypt'
import France from './components/France/France'
import Japan from './components/Japan/Japan'
import Usa from './components/Usa/Usa'
import Brazil from './components/Brazil/Brazil'
import Weather from './components/Weather/Weather'
import Contact from './components/Contact/Contact'

import './App.css'

function App() {
  

  return (
    <>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/Egypt' element={<Egypt/>}></Route>
        <Route path='/France' element={<France/>}></Route>
        <Route path='/Japan' element={<Japan/>}></Route>
        <Route path='/Usa' element={<Usa/>}></Route>
        <Route path='/Brazil' element={<Brazil/>}></Route>
        <Route path='/Footer' element={<Footer/>}></Route>
        <Route path="/weather" element={<Weather/>}></Route>
        <Route path='/Contact' element={<Contact/>}></Route>

      </Routes>
      <Footer />
    </>
  )
}

export default App
