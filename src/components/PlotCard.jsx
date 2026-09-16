import { Link } from "react-router-dom";
import { Card, Badge, Button } from "react-bootstrap";
import plots1 from "../assets/plots1.png";
function PlotCard({ plot }) {

  const statusVariant =
    plot.status === "Available"
      ? "success"
      : plot.status === "Reserved"
      ? "warning"
      : "danger";

  // WhatsApp number
  const whatsappNumber = "918072003754";

  // Pre-filled WhatsApp message
  const message = `Hello, I am interested in Plot ${plot.plotNumber}.

Project: ${plot.projectName}
Location: ${plot.location}
Area: ${plot.area} sq.ft
Facing: ${plot.facing}
Price: ₹${plot.price.toLocaleString("en-IN")}

Please provide more details.`;

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <Card className="h-100 border-0 shadow-sm plot-card">

      <div className="position-relative">
        <Card.Img
          variant="top"
          src={plots1}
          style={{
            height: "220px",
            objectFit: "cover",
          }}
        />

        <Badge
          bg={statusVariant}
          className="position-absolute top-0 end-0 m-3"
        >
          {plot.status}
        </Badge>
      </div>

      <Card.Body>

        <h5 className="fw-bold">
          Plot {plot.plotNumber}
        </h5>

        <p className="text-primary fw-semibold mb-1">
          {plot.projectName}
        </p>

        <p className="text-muted small">
          📍 {plot.location}
        </p>

        <div className="row border-top border-bottom py-3 my-3">

          <div className="col-4">
            <small className="text-muted d-block">
              Area
            </small>
            <strong>{plot.area}</strong>
            <small> sq.ft</small>
          </div>

          <div className="col-4">
            <small className="text-muted d-block">
              Facing
            </small>
            <strong>{plot.facing}</strong>
          </div>

          <div className="col-4">
            <small className="text-muted d-block">
              Road
            </small>
            <strong>{plot.roadWidth}</strong>
            <small> ft</small>
          </div>

        </div>

        <h4 className="fw-bold">
          ₹{plot.price.toLocaleString("en-IN")}
        </h4>

        <small className="text-muted">
          ₹{plot.pricePerSqft.toLocaleString("en-IN")} / sq.ft
        </small>

        <div className="d-flex gap-2 mt-3">

          <Link
            to={`/plots/${plot.id}`}
            className="btn btn-outline-primary flex-fill"
          >
            View Details
          </Link>

          <Button
            as="a"
            href={whatsappUrl}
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
  );
}

export default PlotCard;