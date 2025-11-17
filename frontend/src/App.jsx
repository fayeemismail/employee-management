import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/Navbar'
import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import ProtectedRoute from './components/ProtectedRoute'
import EmployeeDashBoard from './pages/EmployeeDashBoard'
import ApplyLeave from './pages/ApplyLeave'
import LeaveList from './pages/LeaveList'
import AdminDashboard from './pages/AdminDashboard'
import AdminLeaveApproval from './pages/AdminLeaveApproval'
import Register from './pages/Register'

export default function App() {
  return (
      <div>
        <Navbar />

        <main>
          <Routes>
            <Route path='/' element={ <Navigate to='/login' replace /> } />
            <Route path='/login' element={ <Login /> } />
            <Route path='/register' element={ <Register /> } />

            <Route path='/employee' element={<ProtectedRoute allowedRoles={["employee"]}><EmployeeDashBoard /></ProtectedRoute>} />
            <Route path='/employee/apply' element={<ProtectedRoute allowedRoles={["employee"]}><ApplyLeave /></ProtectedRoute>} />
            <Route path='/employee/leaves' element={<ProtectedRoute allowedRoles={["employee"]}><LeaveList /></ProtectedRoute>} />
            <Route path='/employee/leaves/edit/:id' element={<ProtectedRoute allowedRoles={["employee"]}><ApplyLeave /></ProtectedRoute>} />

            <Route path='/admin' element={ <ProtectedRoute allowedRoles={['admin']} > <AdminDashboard /> </ProtectedRoute> } />
            <Route path='/admin/leaves' element={ <ProtectedRoute allowedRoles={['admin']} > <AdminLeaveApproval /> </ProtectedRoute> } />

            
          </Routes>
        </main>

      </div>
  )
}
