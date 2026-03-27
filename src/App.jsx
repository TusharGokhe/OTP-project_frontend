import { useState } from 'react'
import Signup from './mycomponenet/Signup'
import Login from './mycomponenet/Login'
import Userdashboard from './mycomponenet/Userdashboard'
import Navbar from './mycomponenet/Navbar'
import Admin from './admincomponenet/Admin'
import Home from './mycomponenet/Home'
import Adminadd from './admincomponenet/Adminadd'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Footer from './mycomponenet/Footer'
import Verify from './mycomponenet/Verify'


function App() {
  

  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path="/signup" element={<Signup/>}></Route>
          <Route path='/login' element={<Login/>}></Route>
      <Route path='/admin' element={<Admin/>}></Route>
      <Route path='/adminadd'element={<Adminadd/>}></Route>
      <Route path='/userdashboard'element={<Userdashboard/>}></Route>
      <Route path='/verify'element={<Verify/>}></Route>


          {/* <Route path='/Superadmin' element={<Superadmin/>}></Route> */}
        </Routes>
  <Footer/>
      </Router>
    </>
  )
}

export default App;
