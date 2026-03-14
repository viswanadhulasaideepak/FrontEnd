import React from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Task13 from './assets/Router/Task13'
import ParamHook from './assets/Router/ParamHook'

//Import
export default function App() {
  //Functionality
  return (
    <div>
       <BrowserRouter>
       <Routes>
        <Route path='/' element={<Task13 />}/>
        <Route path='/Task13/:id' element={<ParamHook/>}/>
       </Routes>
       </BrowserRouter>
    </div>
    
  )
}
