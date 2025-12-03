import React from 'react'
import Home from './component/Navbar'
import {BrowserRouter,  Route, Routes } from "react-router-dom"
import Aboutus from './component/About'
const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/about' element={<Aboutus/>} />
        </Routes>
      </BrowserRouter>







    {/* <About/> */}
    </>
  )
}

export default App



