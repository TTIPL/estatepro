import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-light">

      <div className="container py-5">

        <div className="row g-4">

          {/* COLUMN 1 */}
          <div className="col-lg-4 col-md-6">

            <h4 className="fw-bold mb-3">
              🏡 EstatePro
            </h4>

            <p className="text-secondary">
              Discover verified residential plots and
              properties in prime locations around Chennai.
            </p>

            <p className="mb-2">
              📍 Chennai, Tamil Nadu
            </p>

            <p className="mb-2">
              📞 +91 98765 43210
            </p>

            <p>
              ✉️ info@estatepro.in
            </p>

          </div>


          {/* COLUMN 2 */}
          <div className="col-lg-4 col-md-6">

            <h5 className="fw-bold mb-3">
              Quick Links
            </h5>

            <div className="row">

              <div className="col-6">

                <ul className="list-unstyled">

                  <li className="mb-2">
                    <Link
                      to="/"
                      className="text-secondary text-decoration-none"
                    >
                      Home
                    </Link>
                  </li>

                  <li className="mb-2">
                    <Link
                      to="/plots"
                      className="text-secondary text-decoration-none"
                    >
                      Plots
                    </Link>
                  </li>

                  <li className="mb-2">
                    <Link
                      to="/login"
                      className="text-secondary text-decoration-none"
                    >
                      Login
                    </Link>
                  </li>

                </ul>

              </div>

              <div className="col-6">

                <ul className="list-unstyled">

                  <li className="mb-2">
                    <Link
                      to="/register"
                      className="text-secondary text-decoration-none"
                    >
                      Register
                    </Link>
                  </li>

                  <li className="mb-2">
                    <a
                      href="#about"
                      className="text-secondary text-decoration-none"
                    >
                      About Us
                    </a>
                  </li>

                  <li className="mb-2">
                    <a
                      href="#contact"
                      className="text-secondary text-decoration-none"
                    >
                      Contact
                    </a>
                  </li>

                </ul>

              </div>

            </div>

          </div>


          {/* COLUMN 3 */}
          <div className="col-lg-4 col-md-12">

            <h5 className="fw-bold mb-3">
              Our Services
            </h5>

            <div className="row">

              <div className="col-6">

                <ul className="list-unstyled text-secondary">

                  <li className="mb-2">
                    Residential Plots
                  </li>

                  <li className="mb-2">
                    Premium Plots
                  </li>

                  <li className="mb-2">
                    Approved Layouts
                  </li>

                </ul>

              </div>

              <div className="col-6">

                <ul className="list-unstyled text-secondary">

                  <li className="mb-2">
                    Site Visit
                  </li>

                  <li className="mb-2">
                    Property Enquiry
                  </li>

                  <li className="mb-2">
                    Customer Support
                  </li>

                </ul>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* BOTTOM */}
      <div className="border-top border-secondary">

        <div className="container py-3">

          <div className="row align-items-center">

            <div className="col-lg-4">

              <small className="text-secondary">
                © {new Date().getFullYear()} EstatePro.
                All Rights Reserved.
              </small>

            </div>

            <div className="col-lg-4">

              <Link
                to="/"
                className="text-secondary text-decoration-none me-3"
              >
                Privacy Policy
              </Link>

              <Link
                to="/"
                className="text-secondary text-decoration-none"
              >
                Terms & Conditions
              </Link>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
