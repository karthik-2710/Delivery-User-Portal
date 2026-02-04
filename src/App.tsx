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

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/track" element={<Tracking />} />
              <Route path="/ship" element={<Ship />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* Service Routes */}
              <Route path="/services/express" element={<ServiceBookingPage title="Express Delivery" description="Fast and reliable delivery for your urgent shipments." features={["24-48 Hour Delivery", "Real-time Tracking", "Money-back Guarantee", "Priority Support"]} />} />
              <Route path="/services/truckloads" element={<ServiceBookingPage title="Truckloads" description="Full truckload services for large volume shipments." features={["Full Truck Load (FTL)", "Pan-India Coverage", "GPS Enabled Trucks", "Industrial Logistics"]} />} />
              <Route path="/services/international" element={<ServiceBookingPage title="International" description="Global shipping solutions to over 220+ countries." features={["Customs Clearance", "Air & Sea Freight", "Door-to-Door Delivery", "Global Tracking"]} />} />
              <Route path="/services/same-day" element={<ServiceBookingPage title="Same-Day Delivery" description="Urgent delivery within the same city on the same day." features={["Within 4 Hours", "City-wide Coverage", "Bike & Van Options", "Live Tracking"]} />} />

              {/* Ship Now Routes */}
              <Route path="/ship/business" element={<ServiceBookingPage title="Business Deal" description="Exclusive shipping rates and partners for businesses." features={["B2B Solutions", "GST Invoicing", "Dedicated Account Manager", "Volume Discounts"]} />} />
              <Route path="/ship/local" element={<ServiceBookingPage title="Local Delivery" description="Efficient hyper-local delivery services." features={["Radius up to 50km", "Instant Pickup", "Small to Medium Packages", "Affordable Rates"]} />} />
              <Route path="/ship/national" element={<ServiceBookingPage title="National Courier" description="Reliable domestic courier services across the nation." features={["19000+ Pin Codes", "Standard & Express", "Cash on Delivery", "Secure Handling"]} />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
