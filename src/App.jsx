import { Route, Routes } from 'react-router-dom'
import './App.css'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Books from './pages/Books'
import Profile from './pages/Profile'
import Auth from './pages/Auth'
import PNF from './pages/PNF'
import Career from './pages/Career'
import { useState } from 'react'
import Loader from './components/Loader'
import { Bounce, ToastContainer } from 'react-toastify'
import SingleBooks from './pages/SingleBooks'
import PaymentSuccess from './components/PaymentSucess'
import PaymentCancel from './components/PaymentCancel'
import AdminDashboard from './admin/pages/AdminDashboard'
import AdminSidebar from './admin/components/AdminSidebar'
import AdminBooks from './admin/pages/AdminBooks'
import AdminUsers from './admin/pages/AdminUsers'

function App() {

  const [loading,setLoading] = useState(true)

  setTimeout(()=>{
    setLoading(false)
  },7000)

  return (
    <>
      <Routes>
        <Route path='/' element ={loading?<Loader/> :<Home/>}/>
        <Route path='/contact' element ={<Contact/>}/>
        <Route path='/books' element ={<Books/>}/>
        <Route path='/profile' element ={<Profile/>}/>
        <Route path='/login' element ={<Auth/>}/>
        <Route path='/register' element ={<Auth isFromRegister={true}/>}/>
        <Route path='/:id/book' element ={<SingleBooks/>}/>
        <Route path='/*' element ={<PNF/>}/>
        <Route path='/career' element={<Career/>}/>
         <Route path='/payment-success' element ={<PaymentSuccess/>}/>
         <Route path="/payment-cancel" element={<PaymentCancel />} />

         //Admin
          <Route path='/admin' element ={<AdminDashboard/>}/>
          <Route path='/adminSidebar' element ={<AdminSidebar/>}/>
          <Route path='/admin-books' element ={<AdminBooks/>}/>
          <Route path='/admin-users' element ={<AdminUsers/>}/>
          

      </Routes>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />
    </>
  )
}

export default App