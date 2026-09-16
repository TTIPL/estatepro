import { Link, useNavigate } from "react-router-dom";
import { Container, Card, Form, Button } from "react-bootstrap";
import { useState } from "react";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });

  const handleChange = (e) => {

    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (!formData.agreeTerms) {
      alert("Please agree to Terms & Conditions");
      return;
    }

    console.log(formData);

    alert("Registration successful!");

    navigate("/login");
  };

  return (

    <div className="auth-page">

      <Container>

        <div className="row justify-content-center">

          <div className="col-md-7 col-lg-6">

            <Card className="border-0 shadow">

              <Card.Body className="p-4 p-md-5">

                <div className="text-center mb-4">

                  <h2 className="fw-bold">
                    Create Account
                  </h2>

                  <p className="text-muted">
                    Register to explore properties
                  </p>

                </div>

                <Form onSubmit={handleSubmit}>

                  <Form.Group className="mb-3">

                    <Form.Label>
                      Full Name
                    </Form.Label>

                    <Form.Control
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />

                  </Form.Group>

                  <Form.Group className="mb-3">

                    <Form.Label>
                      Email Address
                    </Form.Label>

                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />

                  </Form.Group>

                  <Form.Group className="mb-3">

                    <Form.Label>
                      Phone Number
                    </Form.Label>

                    <Form.Control
                      type="tel"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />

                  </Form.Group>

                  <Form.Group className="mb-3">

                    <Form.Label>
                      Password
                    </Form.Label>

                    <Form.Control
                      type="password"
                      name="password"
                      placeholder="Create password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />

                  </Form.Group>

                  <Form.Group className="mb-3">

                    <Form.Label>
                      Confirm Password
                    </Form.Label>

                    <Form.Control
                      type="password"
                      name="confirmPassword"
                      placeholder="Confirm password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />

                  </Form.Group>

                  <Form.Check
                    type="checkbox"
                    className="mb-4"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                    label="I agree to the Terms & Conditions"
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    className="w-100 py-2"
                  >
                    Create Account
                  </Button>

                </Form>

                <div className="text-center mt-4">

                  <span className="text-muted">
                    Already have an account?{" "}
                  </span>

                  <Link
                    to="/login"
                    className="fw-bold text-primary"
                  >
                    Login
                  </Link>

                </div>

              </Card.Body>

            </Card>

          </div>

        </div>

      </Container>

    </div>
  );
}

export default Register;