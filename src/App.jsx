import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import PlotList from "./pages/PlotList";
import PlotDetails from "./pages/PlotDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Projects from "./pages/Projects";
function App() {
  return (
    <BrowserRouter>
      <div className="app">

        {/* Common Header */}
        <Navbar />

        {/* Page Content */}
        <main>
          <Routes>

            {/* Home */}
            <Route path="/" element={<Home />} />

            {/* Plot Listing */}
            <Route path="/plots" element={<PlotList />} />
<Route path="/projects" element={<Projects />} />
<Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />
            {/* Individual Plot */}
            <Route
              path="/plots/:id"
              element={<PlotDetails />}
            />

            {/* Authentication */}
            <Route path="/login" element={<Login />} />

            <Route
              path="/register"
              element={<Register />}
            />

            {/* 404 */}
            <Route
              path="*"
              element={
                <div className="not-found">
                  <h1>404</h1>
                  <p>Page not found.</p>
                </div>
              }
            />

          </Routes>
        </main>

        {/* Common Footer */}
         {/* <Footer /> */}

      </div>
    </BrowserRouter>
  );
}

export default App;