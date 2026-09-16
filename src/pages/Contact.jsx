import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";

function Contact() {

  const whatsappNumber = "919876543210";

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const name = form.name.value;
    const phone = form.phone.value;
    const message = form.message.value;

    const whatsappMessage = `Hello EstatePro,

Name: ${name}
Phone: ${phone}

Enquiry:
${message}`;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <div>

      {/* Header */}
      <section className="bg-dark text-white py-5">
        <Container>
          <div className="text-center py-5">
            <h1 className="display-5 fw-bold">Contact Us</h1>
            <p className="lead mb-0">
              Have a property enquiry? We would love to hear from you.
            </p>
          </div>
        </Container>
      </section>

      {/* Contact Section */}
      <section className="py-5">
        <Container>

          <Row className="g-5">

            {/* Contact Information */}
            <Col lg={5}>

              <h2 className="fw-bold mb-4">
                Get In Touch
              </h2>

              <p className="text-muted mb-4">
                Contact us for plot availability, pricing, site visits
                and other property-related enquiries.
              </p>

              <Card className="border-0 shadow-sm mb-3">
                <Card.Body className="p-4">
                  <h5 className="fw-bold">📍 Office</h5>
                  <p className="text-muted mb-0">
                    Chennai, Tamil Nadu
                  </p>
                </Card.Body>
              </Card>

              <Card className="border-0 shadow-sm mb-3">
                <Card.Body className="p-4">
                  <h5 className="fw-bold">📞 Phone</h5>
                  <p className="text-muted mb-0">
                    +91 98765 43210
                  </p>
                </Card.Body>
              </Card>

              <Card className="border-0 shadow-sm mb-3">
                <Card.Body className="p-4">
                  <h5 className="fw-bold">✉️ Email</h5>
                  <p className="text-muted mb-0">
                    info@estatepro.in
                  </p>
                </Card.Body>
              </Card>

              <Button
                as="a"
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                variant="success"
                size="lg"
                className="mt-2"
              >
                💬 Chat on WhatsApp
              </Button>

            </Col>

            {/* Contact Form */}
            <Col lg={7}>

              <Card className="border-0 shadow-sm">
                <Card.Body className="p-4 p-lg-5">

                  <h3 className="fw-bold mb-4">
                    Send Us an Enquiry
                  </h3>

                  <Form onSubmit={handleSubmit}>

                    <Form.Group className="mb-3">
                      <Form.Label>Your Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Phone Number</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        placeholder="Enter your phone number"
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                      />
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label>Your Enquiry</Form.Label>
                      <Form.Control
                        as="textarea"
                        name="message"
                        rows={5}
                        placeholder="Tell us which project or plot you are interested in..."
                        required
                      />
                    </Form.Group>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-100"
                    >
                      Send Enquiry on WhatsApp
                    </Button>

                  </Form>

                </Card.Body>
              </Card>

            </Col>

          </Row>

        </Container>
      </section>

    </div>
  );
}

export default Contact;