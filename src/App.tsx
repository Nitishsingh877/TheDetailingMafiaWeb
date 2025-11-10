import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import Navbar from '../src/componenets/Layouts/Navbar'
import HomePage from './pages/HomePage'
import AboutUs from './pages/AboutUs';
import NotFound from './pages/NotFound';
import SignUp from './componenets/auth/SignUp';
import Login from './componenets/auth/Login';
import Profile from '../src/pages/Profile';
import AuthNavbar from './componenets/Layouts/AuthNavbar';
import { useState, useEffect } from 'react';
import CustomerDashboard from './pages/CustomerDashboard';
import WasherDashboard from './pages/WasherDashboard';
import AddCarForm from './componenets/Customer/AddCar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Chatbot from './componenets/Chatbot/Chatbot';
import CarList from './componenets/Customer/CarList';
import ProfileView from './componenets/Customer/ProfileView';
import UpdateProfile from './componenets/Customer/UpdateProfile';
import CreateBooking from './pages/Bookings/CreateBookings';
import CurrentBookings from './pages/Bookings/CurrentBooking';
import PastBookings from './pages/Bookings/PastBooking';
import WasherPendingRequests from './componenets/Washer/WasherPendingRequest';
import GenerateInvoice from './componenets/Washer/GenrateInvoice';
import InvoiceHistory from './pages/Washer/InvoiceHistory';
import PendingPayments from './componenets/payments/PendingPayments';
import PaymentSuccess from './componenets/payments/PaymentSuccess';
import PaymentFailed from './componenets/payments/PaymentFailed';
import BecomeWasherPrompt from './componenets/Layout/BecomeWasherPrompt';
import Footer from './componenets/Layout/Footer';
import AnimatedBackground from './componenets/Layout/AnimatedBackground';
import EnhancedHome from './pages/EnhancedHome';






function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  // On mount, check localStorage token
  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsAuthenticated(!!token);
  }, []);
 
  return (
    <Router>
      <a href="#main-content" className="skip-to-main">
        Skip to main content
      </a>
      <ToastContainer 
        position='top-center'         
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        className="custom-toast-container"
        role="alert"
        aria-live="polite"
      />
     {isAuthenticated ? (
        <AuthNavbar onLogout={() => setIsAuthenticated(false)} />
      ) : (
        <Navbar />
      )}
      <main id="main-content" role="main">
        <Routes>
          <Route path="/" element={<EnhancedHome/>} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="*" element={<NotFound />} />
          <Route path='/signup' element={<SignUp onLogin={() => setIsAuthenticated(true)} />} />
          <Route path='/login' element={<Login onLogin={() => setIsAuthenticated(true)} />} />
          <Route path="/profile" element={<Profile />} />
          <Route path='profile/view' element= {<ProfileView/>} />
          <Route path='/profile/update' element = {<UpdateProfile/>} />
          <Route path='/dashboard/customer' element= {<CustomerDashboard/>} />
          <Route path='/dashboard/washer' element= {<WasherDashboard/>} />
          <Route path='/car/add' element ={<AddCarForm/>} />
          <Route path='/car/view' element= {<CarList/>} />
          <Route path='booking/create' element={<CreateBooking/>} />
          <Route path='/booking/current' element= {<CurrentBookings/>} />
          <Route path='/booking/past' element= {<PastBookings/>} />
          <Route path='/orders/pending' element={<WasherPendingRequests/>} />
          <Route path='/washer/invoice' element= {<GenerateInvoice/>} />
          <Route path='/washer/invoices' element= {<InvoiceHistory/>} />
          <Route path='/payments/pending' element={<PendingPayments/>} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/payment-failed" element={<PaymentFailed />} />
        </Routes>
      </main>
      {isAuthenticated && <AnimatedBackground />}
      {!isAuthenticated && <BecomeWasherPrompt />}
      {!isAuthenticated && <Footer />}
      <Chatbot />
    </Router>
  )
}

export default App
