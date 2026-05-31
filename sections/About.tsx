import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import Image from "next/image";
import profile from "@/public/img/profile/profile.webp";

export default function About() {
  return (
    <section id="about">
      <div className="about">
        <h1 className="pt-3 text-center font-details pb-3">ABOUT ME</h1>
        <Container>
          <Row className="pt-3 pb-5 align-items-center">
            <Col xs={12} md={6}>
              <Row className="justify-content-center mb-2 me-2">
                <Image
                  className="profile justify-content-end img-thumbnail img-fluid"
                  alt="Ravi Kumar Roy"
                  src={profile}
                  width={288}
                  height={288}
                  style={{ height: "auto", maxWidth: "18em", width: "100%" }}
                  priority
                />
              </Row>
            </Col>
            <Col xs={12} md={6}>
              <Row className="align-items-start p-2 my-details rounded">
                Hi there! I am <strong>&nbsp;Ravi Kumar</strong>
                <br />A passionate programmer and Web Developer, born and brought
                up in India. I am a Full Stack Web Developer with React.js, React
                Native, MSSQL as my tech stack.
                <br />
                In 2019, I am pursuing my Engineering with specialization in
                &apos;Computer Science and Engineering&apos;.
                <br />
                Working with clients, my goal is always driven towards providing
                an amazing experience with the best level of quality and service
                to them.
                <br />
                Along with that, I also help people as a COACH on their journey
                of becoming a professional programmer. I love learning about new
                technologies, what problems they are solving and how I can use
                them to build better and scalable products.
                <br /> <br />
                <Col className="d-flex justify-content-center flex-wrap">
                  <div>
                    <a href="#contact">
                      <Button className="m-2" variant="outline-primary">
                        Let&apos;s talk
                      </Button>
                    </a>
                  </div>
                  <div>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      <Button className="m-2" variant="outline-success">
                        My Resume
                      </Button>
                    </a>
                  </div>
                  <div>
                    <a
                      href="https://github.com/raviroygit"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="m-2" variant="outline-dark">
                        GitHub
                      </Button>
                    </a>
                  </div>
                  <div>
                    <a
                      href="https://www.linkedin.com/in/ravikumarroy"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="m-2" variant="outline-info">
                        LinkedIn
                      </Button>
                    </a>
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </div>
    </section>
  );
}
