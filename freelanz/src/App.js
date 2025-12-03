import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import ContactPage from "./components/ContactPage";
import WebDevelopment from "./components/WebDevelopment";
import GraphicDesign from "./components/GraphicDesign";
import ContentWriting from "./components/ContentWriting";
import DigitalMarketing from "./components/DigitalMarketing";
import Testimonials from "./components/Testimonials";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import LogoDesign  from "./components/LogoDesign";

import "./styles/portfolio.css";
import "./styles/stats.css";
import "./styles/testimonials.css";
import "./styles/howItWorks.css";
import "./styles/contact.css";
import "./styles/services.css";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            margin: 0,
            padding: 0,
          }}
        >
          <Routes>
            <Route
              path="/login"
              element={<Login />}
            />
            <Route
              path="/signup"
              element={<Signup />}
            />
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <>
                    <Header />
                    <main
                      style={{
                        flex: "1 0 auto",
                        background: `url('/images/bg.jpg') no-repeat center center/cover`,
                        backgroundAttachment: "fixed",
                        position: "relative",
                        minHeight: "100%",
                      }}
                    >
                      <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/contact" element={<ContactPage />} />
                        <Route path="/webdev" element={<WebDevelopment />} />
                        <Route path="/graphics" element={<GraphicDesign />} />
                        <Route path="/logo" element={<LogoDesign/>} />
                        <Route path="/content-writing" element={<ContentWriting />} />
                        <Route path="/digital-marketing" element={<DigitalMarketing />} />
                        <Route path="/testimonials" element={<Testimonials />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                      </Routes>
                    </main>
                  </>
                </ProtectedRoute>
              }
            />
          </Routes>
          <Footer style={{ flexShrink: 0 }} /> {/* Moved outside ProtectedRoute */}
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;