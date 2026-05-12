import LocationFooter from './components/LocationFooter'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import ManagerDashboard from './pages/ManagerDashboard'
import StaffDashboard from './pages/StaffDashboard'
import './App.css'

function App() {
  const path = window.location.pathname
  let page = <HomePage />

  if (path === '/staff-login') {
    page = <LoginPage role="staff" />
  } else if (path === '/manager-login') {
    page = <LoginPage role="manager" />
  } else if (path === '/staff-dashboard') {
    page = <StaffDashboard />
  } else if (path === '/manager-dashboard') {
    page = <ManagerDashboard />
  }

  return (
    <>
      <Navbar />
      {page}
      <LocationFooter />
    </>
  )
}

export default App
