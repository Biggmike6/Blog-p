import { useState } from 'react';
import './App.css';
import CreatePost from '../pages/CreatePost';
import Home from '../pages/Home';
import {Routes, Route, BrowserRouter} from "react-router-dom";
import Details from '../pages/Details';
import AdminDashboard from "../pages/AdminDashboard";
import Register from '../pages/Register';
import Login from '../pages/Login';

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/:id' element={<Details/>}/>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/login" element={<Login/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
