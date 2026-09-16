import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Card, Badge, Button, Form } from "react-bootstrap";
import { plots } from "../data/plots";
import { useState } from "react";
import plots1 from "../assets/plots1.png";

function PlotDetails() {

  const { id } = useParams();

  const plot = plots.find(
    (item) => String(item.id) === String(id)
  );

  const [activeImage, setActiveImage] = useState(0);

  if (!plot) {
    return (
      <Container className="py-5 text-center">
        <h1>Plot Not Found</h1>

        <p className="text-muted">
          The requested plot does not exist.
        </p>

        <Link
          to="/plots"
          className="btn btn-primary"
        >
          Back to Plots
        </Link>
      </Container>
    );
  }

  const images =
    plot.images?.length
      ? plot.images
      : [plot.image];

  const statusVariant =
    plot.status === "Available"
      ? "success"
      : plot.status === "Reserved"
      ? "warning"
      : "danger";

  return (

    <div className="bg-light">

      {/* BREADCRUMB */}

      <Container className="py-3">

        <nav>

          <Link to="/" className="text-primary">
            Home
          </Link>

          {" / "}

          <Link to="/plots" className="text-primary">
            Plots
          </Link>

          {" / Plot "}

          {plot.plotNumber}

        </nav>

      </Container>


      {/* MAIN DETAILS */}

      <Container className="pb-5">

        <Row className="g-4">

          {/* GALLERY */}

          <Col lg={7}>

            <Card className="border-0 shadow-sm">

              <div className="position-relative">

                <img
                  src={plots1}
                  alt={`Plot ${plot.plotNumber}`}
                  className="w-100 rounded-top"
                  style={{
                    height: "480px",
                    objectFit: "cover",
                  }}
                />

                <Badge
                  bg={statusVariant}
                  className="position-absolute top-0 end-0 m-3 fs-6"
                >
                  {plot.status}
                </Badge>

              </div>

              <Card.Body>

                <div className="d-flex gap-2 overflow-auto">

                  {images.map((image, index) => (

                    <button
                      key={index}
                      onClick={() => setActiveImage(index)}
                      className={`border rounded ${
                        activeImage === index
                          ? "border-primary border-3"
                          : ""
                      }`}
                      style={{
                        width: "90px",
                        height: "70px",
                        padding: 0,
                        overflow: "hidden",
                      }}
                    >

                      <img
                        src={plots1}
                        alt=""
                        className="w-100 h-100"
                        style={{ objectFit: "cover" }}
                      />

                    </button>

                  ))}

                </div>

              </Card.Body>

            </Card>

          </Col>


          {/* SUMMARY */}

          <Col lg={5}>

            <Card className="border-0 shadow-sm h-100">

              <Card.Body className="p-4">

                <Badge bg="light" text="primary">
                  {plot.propertyType}
                </Badge>

                <h1 className="fw-bold mt-3">
                  Plot {plot.plotNumber}
                </h1>

                <h5 className="text-primary">
                  {plot.projectName}
                </h5>

                <p className="text-muted">
                  📍 {plot.location}
                </p>

                <h2 className="fw-bold mt-4">
                  ₹{plot.price.toLocaleString("en-IN")}
                </h2>

                <p className="text-muted">
                  ₹{plot.pricePerSqft.toLocaleString("en-IN")} / sq.ft
                </p>


                {/* HIGHLIGHTS */}

                <Row className="g-2 my-4">

                  <Col xs={6}>
                    <Card className="bg-light border-0">
                      <Card.Body>
                        <small className="text-muted">
                          Plot Area
                        </small>
                        <h6 className="fw-bold">
                          {plot.area} sq.ft
                        </h6>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col xs={6}>
                    <Card className="bg-light border-0">
                      <Card.Body>
                        <small className="text-muted">
                          Dimensions
                        </small>
                        <h6 className="fw-bold">
                          {plot.dimensions}
                        </h6>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col xs={6}>
                    <Card className="bg-light border-0">
                      <Card.Body>
                        <small className="text-muted">
                          Facing
                        </small>
                        <h6 className="fw-bold">
                          {plot.facing}
                        </h6>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col xs={6}>
                    <Card className="bg-light border-0">
                      <Card.Body>
                        <small className="text-muted">
                          Road Width
                        </small>
                        <h6 className="fw-bold">
                          {plot.roadWidth} ft
                        </h6>
                      </Card.Body>
                    </Card>
                  </Col>

                </Row>


                <div className="d-grid gap-2">

                  <Button variant="primary" size="lg">
                    Enquire Now
                  </Button>

                  <Button
                    variant="outline-primary"
                    size="lg"
                  >
                    Schedule Site Visit
                  </Button>

                </div>

              </Card.Body>

            </Card>

          </Col>

        </Row>


        {/* DESCRIPTION */}

        <Row className="g-4 mt-1">

          <Col lg={8}>

            <Card className="border-0 shadow-sm mb-4">

              <Card.Body className="p-4">

                <h3 className="fw-bold">
                  About This Plot
                </h3>

                <p className="text-muted">
                  {plot.description ||
                    "This residential plot is located in a developing area with convenient access to major roads and important facilities."}
                </p>

              </Card.Body>

            </Card>


            {/* DETAILS */}

            <Card className="border-0 shadow-sm mb-4">

              <Card.Body className="p-4">

                <h3 className="fw-bold mb-3">
                  Property Details
                </h3>

                <Row>

                  <Col md={6} className="mb-3">
                    <small className="text-muted">
                      Project
                    </small>
                    <div className="fw-bold">
                      {plot.projectName}
                    </div>
                  </Col>

                  <Col md={6} className="mb-3">
                    <small className="text-muted">
                      Plot Number
                    </small>
                    <div className="fw-bold">
                      {plot.plotNumber}
                    </div>
                  </Col>

                  <Col md={6} className="mb-3">
                    <small className="text-muted">
                      Area
                    </small>
                    <div className="fw-bold">
                      {plot.area} sq.ft
                    </div>
                  </Col>

                  <Col md={6} className="mb-3">
                    <small className="text-muted">
                      Facing
                    </small>
                    <div className="fw-bold">
                      {plot.facing}
                    </div>
                  </Col>

                  <Col md={6}>
                    <small className="text-muted">
                      Road Width
                    </small>
                    <div className="fw-bold">
                      {plot.roadWidth} ft
                    </div>
                  </Col>

                  <Col md={6}>
                    <small className="text-muted">
                      Status
                    </small>
                    <div className="fw-bold">
                      {plot.status}
                    </div>
                  </Col>

                </Row>

              </Card.Body>

            </Card>


            {/* AMENITIES */}

            {plot.amenities && (

              <Card className="border-0 shadow-sm mb-4">

                <Card.Body className="p-4">

                  <h3 className="fw-bold mb-3">
                    Project Amenities
                  </h3>

                  <Row>

                    {plot.amenities.map(
                      (amenity, index) => (

                        <Col md={6} key={index} className="mb-2">

                          <span className="text-success">
                            ✓
                          </span>{" "}

                          {amenity}

                        </Col>

                      )
                    )}

                  </Row>

                </Card.Body>

              </Card>

            )}

          </Col>


          {/* ENQUIRY */}

          <Col lg={4}>

            <Card className="border-0 shadow-sm sticky-lg-top"
              style={{ top: "90px" }}>

              <Card.Body className="p-4">

                <h4 className="fw-bold">
                  Interested in This Plot?
                </h4>

                <p className="text-muted">
                  Submit your details and our property
                  team will contact you.
                </p>

                <Form>

                  <Form.Control
                    className="mb-3"
                    placeholder="Your Name"
                  />

                  <Form.Control
                    className="mb-3"
                    placeholder="Phone Number"
                  />

                  <Form.Control
                    type="email"
                    className="mb-3"
                    placeholder="Email Address"
                  />

                  <Form.Control
                    as="textarea"
                    rows={4}
                    className="mb-3"
                    placeholder="Your Message"
                    defaultValue={`I am interested in Plot ${plot.plotNumber}.`}
                  />

                  <Button
                    variant="primary"
                    className="w-100"
                  >
                    Send Enquiry
                  </Button>

                </Form>

                <hr />

                <p className="mb-0">
                  📞 <strong>+91 98765 43210</strong>
                </p>

              </Card.Body>

            </Card>

          </Col>

        </Row>

      </Container>

    </div>
  );
}

export default PlotDetails;