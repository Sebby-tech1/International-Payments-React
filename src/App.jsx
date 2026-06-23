import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/Login'
import PaymentForm from './components/PaymentForm'
import EmployeeDashboard from './components/EmployeeDashboard'

function App() {
  return(
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Navigate to="/login" />} />
      <Route path='/login' element={<Login />} />
      <Route path='/payment' element={<PaymentForm />} />
      <Route path='/employee' element={<EmployeeDashboard/>}/>
      
    </Routes>
    </BrowserRouter>
  )
}
export default App