import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Tracking from './pages/Tracking';
import Ship from './pages/Ship';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ServiceBookingPage from './pages/ServiceBookingPage';
import AIChatbot from './components/AIChatbot';

import MyOrders from './pages/MyOrders';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/track" element={<Tracking />} />
              <Route path="/ship" element={<Ship />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/my-orders" element={<MyOrders />} />

              {/* Service Routes */}
              <Route path="/services/express" element={<ServiceBookingPage title="Express Delivery" variant="express" description="Fast and reliable delivery for your urgent shipments." features={["24-48 Hour Delivery", "Real-time Tracking", "Money-back Guarantee", "Priority Support"]} />} />
              <Route path="/services/truckloads" element={<ServiceBookingPage title="Truckloads" variant="standard" description="Full truckload services for large volume shipments." features={["Full Truck Load (FTL)", "Pan-India Coverage", "GPS Enabled Trucks", "Industrial Logistics"]} />} />
              <Route path="/services/international" element={<ServiceBookingPage title="International" variant="standard" description="Global shipping solutions to over 220+ countries." features={["Customs Clearance", "Air & Sea Freight", "Door-to-Door Delivery", "Global Tracking"]} />} />
              <Route path="/services/same-day" element={<ServiceBookingPage title="Same-Day Delivery" variant="express" description="Urgent delivery within the same city on the same day." features={["Within 4 Hours", "City-wide Coverage", "Bike & Van Options", "Live Tracking"]} />} />
              <Route path="/services/railway" element={<ServiceBookingPage title="Railway Cargo" variant="railway" description="Economical and eco-friendly transport for bulk shipments." features={["Cost Effective", "Low Carbon Footprint", "Bulk Capacity", "Scheduled Network"]} />} />

              {/* Ship Now Routes */}
              <Route path="/ship/business" element={<ServiceBookingPage title="Business Deal" variant="business" description="Exclusive shipping rates and partners for businesses." features={["B2B Solutions", "GST Invoicing", "Dedicated Account Manager", "Volume Discounts"]} />} />
              <Route path="/ship/local" element={<ServiceBookingPage title="Local Delivery" variant="standard" description="Efficient hyper-local delivery services." features={["Radius up to 50km", "Instant Pickup", "Small to Medium Packages", "Affordable Rates"]} />} />
              <Route path="/ship/national" element={<ServiceBookingPage title="National Courier" variant="standard" description="Reliable domestic courier services across the nation." features={["19000+ Pin Codes", "Standard & Express", "Cash on Delivery", "Secure Handling"]} />} />
            </Routes>
          </div>
          <Footer />
          <AIChatbot />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
