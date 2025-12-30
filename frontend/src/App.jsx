
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/home'
import EmailVerify from './pages/EmailVerify'
import ResetPassword from './pages/ResetPassword'
import Login from './pages/login'
import { ToastContainer, toast } from 'react-toastify';
 function  App() {
  return (
    <>
    <ToastContainer/>
    <Routes>
     <Route path='/' element = {<Home/>}/>  
     <Route path='/Login' element = {<Login/>}/>  
     <Route path='/EmailVerify' element = {<EmailVerify/>}/>  
     <Route path='/ResetPassword' element = {<ResetPassword/>}/>  

    </Routes>
    </>
  )
}

export default App
