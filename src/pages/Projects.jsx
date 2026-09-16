import { Link } from "react-router-dom";
import { Card, Button, Badge } from "react-bootstrap";
import { projects } from "../data/plots";
import plots1 from "../assets/plots1.png";
function Projects() {
  return (
    <div className="bg-light py-5">

      <div className="container">

        {/* Page Header */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">Our Projects</h1>
          <p className="text-muted">
            Explore our residential plot projects in prime locations.
          </p>
        </div>

        {/* Projects */}
        <div className="row g-4">

          {projects.map((project) => (

            <div className="col-lg-4 col-md-6" key={project.id}>

              <Card className="h-100 border-0 shadow-sm overflow-hidden">

                <div className="position-relative">

                  <Card.Img
                    variant="top"
                    src={plots1}
                    style={{
                      height: "240px",
                      objectFit: "cover",
                    }}
                  />

                  <Badge
                    bg="success"
                    className="position-absolute top-0 end-0 m-3"
                  >
                    {project.availablePlots} Available
                  </Badge>

                </div>

                <Card.Body className="p-4">

                  <h4 className="fw-bold mb-2">
                    {project.name}
                  </h4>

                  <p className="text-muted mb-3">
                    📍 {project.location}
                  </p>

                  <div className="row border-top border-bottom py-3 mb-3">

                    <div className="col-6">
                      <small className="text-muted d-block">
                        Total Plots
                      </small>
                      <strong>
                        {project.totalPlots}
                      </strong>
                    </div>

                    <div className="col-6">
                      <small className="text-muted d-block">
                        Available
                      </small>
                      <strong className="text-success">
                        {project.availablePlots}
                      </strong>
                    </div>

                  </div>

                  <p className="text-muted">
                    Premium residential plots with good road
                    connectivity and essential facilities.
                  </p>

                  <div className="d-flex gap-2">

                    <Button
                      as={Link}
                      to="/plots"
                      variant="primary"
                      className="flex-fill"
                    >
                      View Plots
                    </Button>

                    <Button
                      as="a"
                      href={`https://wa.me/919876543210?text=${encodeURIComponent(
                        `Hello, I am interested in ${project.name} located in ${project.location}. Please provide more details about the available plots.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="success"
                      className="flex-fill"
                    >
                      💬 Enquire
                    </Button>

                  </div>

                </Card.Body>

              </Card>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Projects;