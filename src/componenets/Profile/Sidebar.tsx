import { Link } from 'react-router-dom';
import '../../styles/Sidebar.css';

const Sidebar = ({ role }: { role: string }) => (
  <div className="sidebar">

    {role === 'CUSTOMER' && (
      <>
        <Link to="/car/add">Add Car</Link>
        <Link to="/car/view">My Cars</Link>
        {/* <Link to="/booking/create">Create Booking</Link> */}
        <Link to={"/booking/current"}>Current Booking</Link>
        <Link to={"/payments/pending"}>Payment Pending</Link>
        <Link to={"/booking/past"}>Past Booking</Link>
      </>
    )}

    {role === 'WASHER' && (
      <>
        {/* <Link to={"/booking/current"}>Current Booking</Link> */}
       
        <Link to={"/orders/pending"}>Pending Orders</Link>
        <Link to={"/washer/invoice"}>Invoice Generation</Link>
        <Link to={"/washer/invoices"}>Invoice History</Link>
         <Link to={"/booking/past"}>Past Booking</Link>
        
      </>
    )}
  </div>
);
export default Sidebar;
