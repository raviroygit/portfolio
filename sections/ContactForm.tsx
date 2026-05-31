import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";

export default function ContactForm() {
  return (
    <section id="contact">
      <h1 className="pt-3 text-center font-details-b pb-3">CONTACT ME</h1>
      {/* Bootstrap 5 removed Jumbotron — replaced with a padded container */}
      <div className="p-5 mb-4 rounded-3 contact-jumbotron">
        <Row>
          <Col className="d-flex justify-content-center flex-wrap">
            <div className="m-2">
              <a
                href="mailto:akjha96@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline-danger" title="akjha96@gmail.com">
                  <i className="fas fa-envelope-square"></i> Email Me
                </Button>
              </a>
            </div>
            <div className="m-2">
              <a
                href="https://www.linkedin.com/in/ravikumarroy"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline-primary" title="Visit my LinkedIn">
                  <i className="fab fa-linkedin"></i> LinkedIn
                </Button>
              </a>
            </div>
            <div className="m-2">
              <a
                href="https://www.facebook.com/ravi93448"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline-primary" title="Say Hello on Facebook">
                  <i className="fab fa-facebook-square"></i> Facebook
                </Button>
              </a>
            </div>
            <div className="m-2">
              <a
                href="https://github.com/raviroygit"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline-primary" title="My GitHub page">
                  <i className="fab fa-github-square"></i> GitHub
                </Button>
              </a>
            </div>
          </Col>
        </Row>
      </div>
    </section>
  );
}
