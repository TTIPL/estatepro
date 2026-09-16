import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

function About() {
  return (
    <div>

      {/* Hero */}
      <section className="bg-dark text-white py-5">
        <Container>
          <div className="text-center py-5">
            <h1 className="display-5 fw-bold">About EstatePro</h1>
            <p className="lead mb-0">
              Your trusted destination for residential plots and properties.
            </p>
          </div>
        </Container>
      </section>

      {/* About Content */}
      <section className="py-5">
        <Container>
          <Row className="align-items-center g-5">

            <Col lg={6}>
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80"
                alt="Residential plots"
                className="img-fluid rounded shadow"
              />
            </Col>

            <Col lg={6}>
              <h2 className="fw-bold mb-3">
                Building Better Property Choices
              </h2>

              <p className="text-muted">
                EstatePro is a residential plot listing platform designed
                to help customers discover suitable plots in developing
                and well-connected locations.
              </p>

              <p className="text-muted">
                We provide property information such as plot size,
                dimensions, facing, road width, location, pricing and
                availability to make property searching easier.
              </p>

              <p className="text-muted">
                Our goal is to make the property discovery process
                simple, transparent and convenient for customers.
              </p>

              <Button as={Link} to="/plots" variant="primary">
                Explore Our Plots
              </Button>
            </Col>

          </Row>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="bg-light py-5">
        <Container>

          <div className="text-center mb-5">
            <h2 className="fw-bold">Why Choose EstatePro?</h2>
            <p className="text-muted">
              Everything you need to explore your next property.
            </p>
          </div>

          <Row className="g-4">

            <Col lg={4} md={6}>
              <Card className="border-0 shadow-sm h-100 text-center p-4">
                <div className="feature-icon mb-3">✓</div>
                <h5 className="fw-bold">Verified Information</h5>
                <p className="text-muted mb-0">
                  Get essential plot details including area,
                  location, facing and pricing.
                </p>
              </Card>
            </Col>

            <Col lg={4} md={6}>
              <Card className="border-0 shadow-sm h-100 text-center p-4">
                <div className="feature-icon mb-3">📍</div>
                <h5 className="fw-bold">Prime Locations</h5>
                <p className="text-muted mb-0">
                  Explore residential plots in developing and
                  well-connected locations.
                </p>
              </Card>
            </Col>

            <Col lg={4} md={6}>
              <Card className="border-0 shadow-sm h-100 text-center p-4">
                <div className="feature-icon mb-3">💬</div>
                <h5 className="fw-bold">Easy Enquiry</h5>
                <p className="text-muted mb-0">
                  Contact our team directly through WhatsApp
                  for property enquiries.
                </p>
              </Card>
            </Col>

          </Row>

        </Container>
      </section>

      {/* CTA */}
      <section className="py-5">
        <Container>
          <div className="bg-primary text-white rounded-4 p-5 text-center">
            <h2 className="fw-bold">Looking for Your Perfect Plot?</h2>
            <p className="mb-4">
              Explore our available residential plots today.
            </p>

            <Button
              as={Link}
              to="/plots"
              variant="light"
              className="px-4"
            >
              View Available Plots
            </Button>
          </div>
        </Container>
      </section>

    </div>
  );
}

export default About;