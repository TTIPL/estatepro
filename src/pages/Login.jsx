import { Link, useNavigate } from "react-router-dom";
import { Container, Card, Form, Button } from "react-bootstrap";
import { useState } from "react";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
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

    console.log(formData);

    alert("Login successful!");

    navigate("/");
  };

  return (

    <div className="auth-page">

      <Container>

        <div className="row justify-content-center">

          <div className="col-md-6 col-lg-5">

            <Card className="border-0 shadow">

              <Card.Body className="p-4 p-md-5">

                <div className="text-center mb-4">

                  <h2 className="fw-bold">
                    Welcome Back
                  </h2>

                  <p className="text-muted">
                    Login to your EstatePro account
                  </p>

                </div>

                <Form onSubmit={handleSubmit}>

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
                      Password
                    </Form.Label>

                    <Form.Control
                      type="password"
                      name="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />

                  </Form.Group>

                  <div className="d-flex justify-content-between mb-4">

                    <Form.Check
                      type="checkbox"
                      label="Remember me"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleChange}
                    />

                    <a
                      href="#forgot"
                      className="text-primary"
                    >
                      Forgot Password?
                    </a>

                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    className="w-100 py-2"
                  >
                    Login
                  </Button>

                </Form>

                <div className="text-center mt-4">

                  <span className="text-muted">
                    Don't have an account?{" "}
                  </span>

                  <Link
                    to="/register"
                    className="fw-bold text-primary"
                  >
                    Create Account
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

export default Login;