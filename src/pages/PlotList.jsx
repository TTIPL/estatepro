import { useState } from "react";
import { Container, Row, Col, Form, Button, Card, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import { plots } from "../data/plots";
import plots1 from "../assets/plots1.png";
function PlotList() {

  const [location, setLocation] = useState("All Locations");
  const [facing, setFacing] = useState("All Facing");
  const [status, setStatus] = useState("Available");

  const filteredPlots = plots.filter((plot) => {

    const locationMatch =
      location === "All Locations" ||
      plot.location === location;

    const facingMatch =
      facing === "All Facing" ||
      plot.facing === facing;

    const statusMatch =
      status === "All Status" ||
      plot.status === status;

    return locationMatch && facingMatch && statusMatch;
  });

  return (
    <div className="bg-light min-vh-100">

      {/* HEADER */}

      <section className="bg-primary text-white py-5">

        <Container>

          <h1 className="fw-bold">
            Available Plots
          </h1>

          <p className="mb-0">
            Find residential plots that match your requirements.
          </p>

        </Container>

      </section>


      <Container className="py-5">

        {/* FILTER CARD */}

        <Card className="border-0 shadow-sm mb-4">

          <Card.Body className="p-4">

            <Row className="g-3 align-items-end">

              {/* LOCATION */}

              <Col md={4} lg={3}>

                <Form.Label className="fw-semibold">
                  Location
                </Form.Label>

                <Form.Select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                >

                  <option>All Locations</option>
                  <option>Avadi</option>
                  <option>Poonamallee</option>
                  <option>Thirumullaivoyal</option>

                </Form.Select>

              </Col>


              {/* FACING */}

              <Col md={4} lg={3}>

                <Form.Label className="fw-semibold">
                  Facing
                </Form.Label>

                <Form.Select
                  value={facing}
                  onChange={(e) => setFacing(e.target.value)}
                >

                  <option>All Facing</option>
                  <option>East</option>
                  <option>West</option>
                  <option>North</option>
                  <option>South</option>
                  <option>North-East</option>
                  <option>North-West</option>
                  <option>South-East</option>
                  <option>South-West</option>

                </Form.Select>

              </Col>


              {/* STATUS */}

              <Col md={4} lg={3}>

                <Form.Label className="fw-semibold">
                  Status
                </Form.Label>

                <Form.Select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >

                  <option>Available</option>
                  <option>All Status</option>
                  <option>Reserved</option>
                  <option>Sold</option>

                </Form.Select>

              </Col>


              {/* RESET */}

              <Col lg={3}>

                <Button
                  variant="outline-secondary"
                  className="w-100"
                  onClick={() => {
                    setLocation("All Locations");
                    setFacing("All Facing");
                    setStatus("Available");
                  }}
                >
                  Reset Filters
                </Button>

              </Col>

            </Row>

          </Card.Body>

        </Card>


        {/* RESULT COUNT */}

        <div className="d-flex justify-content-between align-items-center mb-4">

          <div>

            <h4 className="fw-bold mb-1">
              Residential Plots
            </h4>

            <span className="text-muted">
              {filteredPlots.length} plots found
            </span>

          </div>

        </div>


        {/* PLOTS */}

        <Row className="g-4">

          {filteredPlots.map((plot) => (

            <Col
              key={plot.id}
              xs={12}
              md={6}
              lg={4}
            >

              <Card className="h-100 border-0 shadow-sm">

                {/* IMAGE */}

                <div className="position-relative">

                  <img
                    src={plots1}
                    alt={`Plot ${plot.plotNumber}`}
                    className="w-100"
                    style={{
                      height: "220px",
                      objectFit: "cover",
                    }}
                  />

                  <Badge
                    bg={
                      plot.status === "Available"
                        ? "success"
                        : plot.status === "Reserved"
                        ? "warning"
                        : "danger"
                    }
                    text={
                      plot.status === "Reserved"
                        ? "dark"
                        : "white"
                    }
                    className="position-absolute top-0 end-0 m-3"
                  >
                    {plot.status}
                  </Badge>

                </div>


                {/* CONTENT */}

                <Card.Body className="p-4">

                  <div className="d-flex justify-content-between">

                    <h5 className="fw-bold mb-1">
                      Plot {plot.plotNumber}
                    </h5>

                    <span className="text-primary fw-bold">
                      {plot.area} sq.ft
                    </span>

                  </div>


                  <p className="text-primary fw-semibold mb-1">
                    {plot.projectName}
                  </p>


                  <p className="text-muted mb-3">
                    📍 {plot.location}
                  </p>


                  {/* INFO */}

                  <Row className="border-top border-bottom py-3 mb-3">

                    <Col xs={4}>

                      <small className="text-muted d-block">
                        Facing
                      </small>

                      <strong>
                        {plot.facing}
                      </strong>

                    </Col>


                    <Col xs={4}>

                      <small className="text-muted d-block">
                        Road
                      </small>

                      <strong>
                        {plot.roadWidth} ft
                      </strong>

                    </Col>


                    <Col xs={4}>

                      <small className="text-muted d-block">
                        Size
                      </small>

                      <strong>
                        {plot.dimensions}
                      </strong>

                    </Col>

                  </Row>


                  {/* PRICE */}

                  <h4 className="fw-bold mb-0">
                    ₹{plot.price.toLocaleString("en-IN")}
                  </h4>

                  <small className="text-muted">
                    ₹{plot.pricePerSqft.toLocaleString("en-IN")} / sq.ft
                  </small>


                  {/* BUTTON */}

                  <div className="d-flex gap-2 mt-4">

                    <Link
                      to={`/plots/${plot.id}`}
                      className="btn btn-primary flex-fill"
                    >
                      View Details
                    </Link>

                    <Button
                      variant="outline-primary"
                      className="flex-fill"
                    >
                      Enquire
                    </Button>

                  </div>

                </Card.Body>

              </Card>

            </Col>

          ))}

        </Row>


        {/* NO RESULTS */}

        {filteredPlots.length === 0 && (

          <Card className="border-0 shadow-sm text-center p-5">

            <h4>
              No plots found
            </h4>

            <p className="text-muted">
              Try changing your search filters.
            </p>

            <Button
              variant="primary"
              onClick={() => {
                setLocation("All Locations");
                setFacing("All Facing");
                setStatus("Available");
              }}
            >
              Clear Filters
            </Button>

          </Card>

        )}

      </Container>

    </div>
  );
}

export default PlotList;