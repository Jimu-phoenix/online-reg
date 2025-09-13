import { useState, useEffect } from 'react';
import './App.css';
import Class from './pages/Class';
import Rep from './pages/Rep';
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Lander from './pages/Lander';
import Login from './pages/Login';

function App() {
  return(

   <>
   
    <BrowserRouter>
    <Routes>
      <Route path = "/" element = {<Lander />}></Route>
      <Route path = "/login" element = {<Login />}></Route>
      <Route path = "/class/:classId" element = {<Class />}></Route>
      <Route path = "/rep" element = {<Rep />}></Route>
    </Routes>
    </BrowserRouter>
    

   </>
  )
}

export default App;