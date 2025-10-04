import { useEffect } from 'react'
import './App.css'
import Aos from 'aos'
import { Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from './Layouts/DashboardLayout'
import Analytics from './Pages/Analytics'
import Users from './Pages/Users'
import Overview from './Pages/Overview'
import Settings from './Pages/Settings'
import useAuth from './Store/useAuth'
import LoginPage from './Pages/LoginPage'
import RegisterPage from './Pages/RegisterPage'
import Notification from './Pages/Notification'
import Profile from './Pages/Profile'
import Message from './Pages/Message'
import Transaction from './Pages/Transaction'
import Report from './Pages/Report'

function App() {
const {isAuthenticated} = useAuth()

useEffect(()=>{Aos.init({duration: 700, once: true})},[])

  return (
    <Routes>
  <Route path='/login' element={<LoginPage/>}/>
  <Route path='/register' element={<RegisterPage/>}/>

      <Route path='/' element={isAuthenticated ? <DashboardLayout/> : <Navigate to='/login' replace/>}>

      <Route index element={<Overview/>}/>
       <Route path='users' element={<Users/>}/>
        <Route path='analytics' element={<Analytics/>}/>
         <Route path='settings' element={<Settings/>}/>
         <Route path='notification' element={<Notification/>}/>
           <Route path='profile' element={<Profile/>}/>
             <Route path='message' element={<Message/>}/>
              <Route path='transactions' element={<Transaction/>}/>
                 <Route path='reports' element={<Report/>}/>
      </Route>

    <Route path='*' element={<Navigate to={isAuthenticated ? "/" : "/login"} replace/>}/>
      
    </Routes>
    
  )
}

export default App
