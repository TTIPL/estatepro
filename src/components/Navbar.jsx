import { Link } from "react-router-dom";
import {
  Navbar as BSNavbar,
  Nav,
  Container,
  Button,
} from "react-bootstrap";

function Navbar() {
  return (
    <BSNavbar
      expand="lg"
      bg="white"
      variant="light"
      sticky="top"
      className="shadow-sm"
    >
      <Container>

        {/* LOGO */}
        <BSNavbar.Brand
          as={Link}
          to="/"
          className="fw-bold text-primary fs-4"
        >
          🏡 BKV Plots
        </BSNavbar.Brand>


        {/* MOBILE MENU BUTTON */}
        <BSNavbar.Toggle aria-controls="main-navbar" />


        {/* MENU */}
        <BSNavbar.Collapse id="main-navbar">

          <Nav className="mx-auto">

            <Nav.Link
              as={Link}
              to="/"
              className="fw-semibold px-3"
            >
              Home
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/plots"
              className="fw-semibold px-3"
            >
              Plots
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/projects"
              className="fw-semibold px-3"
            >
              Projects
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/about"
              className="fw-semibold px-3"
            >
              About Us
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/contact"
              className="fw-semibold px-3"
            >
              Contact
            </Nav.Link>

          </Nav>


          {/* RIGHT SIDE */}
          <div className="d-flex gap-2">

            <Button
              as={Link}
              to="/login"
              variant="outline-primary"
            >
              Login
            </Button>

            <Button
              as={Link}
              to="/register"
              variant="primary"
            >
              Register
            </Button>

          </div>

        </BSNavbar.Collapse>

      </Container>
    </BSNavbar>
  );
}

export default Navbar;