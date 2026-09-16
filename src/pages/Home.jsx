import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";
import { plots, projects } from "../data/plots";
import PlotCard from "../components/PlotCard";
import plots1 from "../assets/plots1.png";

function Home() {
  const featuredPlots = plots.filter((plot) => plot.featured);

  return (
    <div>

      {/* HERO */}
      <section className="hero-section">
        <Container>
          <Row className="align-items-center min-vh-75">
            <Col lg={7} className="text-white">

              <span className="badge bg-warning text-dark mb-3">
                Trusted Residential Plots
              </span>

              <h1 className="display-3 fw-bold">
                Find the Right Plot
                <br />
                for Your Future
              </h1>

              <p className="lead my-4">
                Explore verified residential plots in prime and
                developing locations around Chennai.
              </p>

              <div className="d-flex gap-3">
                <Link to="/plots" className="btn btn-warning btn-lg">
                  Explore Plots
                </Link>

                <a href="#projects" className="btn btn-outline-light btn-lg">
                  View Projects
                </a>
              </div>

            </Col>
          </Row>
        </Container>
      </section>


      {/* SEARCH */}
      <Container className="search-wrapper">
        <Card className="shadow border-0">
          <Card.Body className="p-4">

            <h4 className="fw-bold mb-3">
              Find Your Perfect Plot
            </h4>

            <Row className="g-3">

              <Col md={3}>
                <Form.Select>
                  <option>All Locations</option>
                  <option>Avadi</option>
                  <option>Poonamallee</option>
                  <option>Thirumullaivoyal</option>
                </Form.Select>
              </Col>

              <Col md={3}>
                <Form.Select>
                  <option>Property Type</option>
                  <option>Residential</option>
                  <option>Commercial</option>
                </Form.Select>
              </Col>

              <Col md={3}>
                <Form.Select>
                  <option>Budget</option>
                  <option>Below ₹25 Lakhs</option>
                  <option>₹25 - ₹40 Lakhs</option>
                  <option>₹40 - ₹60 Lakhs</option>
                  <option>Above ₹60 Lakhs</option>
                </Form.Select>
              </Col>

              <Col md={3}>
                <Link
                  to="/plots"
                  className="btn btn-primary w-100"
                >
                  Search Plots
                </Link>
              </Col>

            </Row>

          </Card.Body>
        </Card>
      </Container>


      {/* STATS */}
      <section className="py-5">
        <Container>

          <Row className="text-center">

            <Col md={3} className="mb-4 mb-md-0">
              <h2 className="fw-bold text-primary">100+</h2>
              <p className="text-muted mb-0">Plots Listed</p>
            </Col>

            <Col md={3} className="mb-4 mb-md-0">
              <h2 className="fw-bold text-primary">10+</h2>
              <p className="text-muted mb-0">Projects</p>
            </Col>

            <Col md={3} className="mb-4 mb-md-0">
              <h2 className="fw-bold text-primary">500+</h2>
              <p className="text-muted mb-0">Happy Customers</p>
            </Col>

            <Col md={3}>
              <h2 className="fw-bold text-primary">5+</h2>
              <p className="text-muted mb-0">Locations</p>
            </Col>

          </Row>

        </Container>
      </section>


      {/* PROJECTS */}
      <section id="projects" className="py-5 bg-light">
        <Container>

          <div className="d-flex justify-content-between align-items-center mb-4">

            <div>
              <small className="text-primary fw-bold">
                OUR PROJECTS
              </small>

              <h2 className="fw-bold">
                Featured Projects
              </h2>
            </div>

            <Link to="/plots" className="text-primary fw-bold">
              View All →
            </Link>

          </div>

          <Row className="g-4">

            {projects.map((project) => (
              <Col lg={4} md={6} key={project.id}>

                <Card className="h-100 border-0 shadow-sm">

                  <Card.Img
                    variant="top"
                    src={plots1}
                    style={{
                      height: "220px",
                      objectFit: "cover",
                    }}
                  />

                  <Card.Body>

                    <h5 className="fw-bold">
                      {project.name}
                    </h5>

                    <p className="text-muted">
                      📍 {project.location}
                    </p>

                    <div className="d-flex gap-2 mb-3">

                      <span className="badge bg-light text-dark">
                        {project.totalPlots} Plots
                      </span>

                      <span className="badge bg-success">
                        {project.availablePlots} Available
                      </span>

                    </div>

                    <Link
                      to="/plots"
                      className="btn btn-outline-primary"
                    >
                      View Project
                    </Link>

                  </Card.Body>

                </Card>

              </Col>
            ))}

          </Row>

        </Container>
      </section>


      {/* FEATURED PLOTS */}
      <section className="py-5">

        <Container>

          <div className="d-flex justify-content-between align-items-center mb-4">

            <div>
              <small className="text-primary fw-bold">
                AVAILABLE NOW
              </small>

              <h2 className="fw-bold">
                Featured Plots
              </h2>
            </div>

            <Link to="/plots" className="text-primary fw-bold">
              View All →
            </Link>

          </div>

          <Row className="g-4">

            {featuredPlots.map((plot) => (
              <Col lg={4} md={6} key={plot.id}>
                <PlotCard plot={plot} />
              </Col>
            ))}

          </Row>

        </Container>

      </section>


      {/* WHY CHOOSE US */}
      <section className="py-5 bg-light">

        <Container>

          <div className="text-center mb-5">

            <small className="text-primary fw-bold">
              WHY CHOOSE US
            </small>

            <h2 className="fw-bold">
              Buy Your Plot With Confidence
            </h2>

          </div>

          <Row className="g-4">

            {[
              {
                icon: "✓",
                title: "Verified Listings",
                text: "Browse property listings with important plot information clearly displayed.",
              },
              {
                icon: "📍",
                title: "Prime Locations",
                text: "Explore plots in developing residential locations.",
              },
              {
                icon: "₹",
                title: "Transparent Pricing",
                text: "View plot area, price per sq.ft and total price clearly.",
              },
              {
                icon: "🏠",
                title: "Site Visit",
                text: "Contact our team to arrange a property site visit.",
              },
            ].map((item, index) => (

              <Col lg={3} md={6} key={index}>

                <Card className="border-0 shadow-sm h-100 text-center">

                  <Card.Body className="p-4">

                    <div className="feature-icon mb-3">
                      {item.icon}
                    </div>

                    <h5 className="fw-bold">
                      {item.title}
                    </h5>

                    <p className="text-muted">
                      {item.text}
                    </p>

                  </Card.Body>

                </Card>

              </Col>

            ))}

          </Row>

        </Container>

      </section>


      {/* CTA */}
      <section className="py-5 bg-primary text-white text-center">

        <Container>

          <h2 className="fw-bold">
            Looking for Your Dream Plot?
          </h2>

          <p className="mb-4">
            Explore our available properties and find a plot
            that suits your requirements.
          </p>

          <Link
            to="/plots"
            className="btn btn-warning btn-lg"
          >
            Browse Available Plots
          </Link>

        </Container>

      </section>

    </div>
  );
}

export default Home;