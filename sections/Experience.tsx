"use client";

import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import { Tilt } from "react-tilt";
import Image from "next/image";
import aptron from "@/public/img/experience/aptron.jpg";

const tiltOptions = {
  reverse: false,
  max: 25,
  perspective: 1000,
  scale: 1,
  speed: 1000,
  transition: true,
  axis: null,
  reset: true,
  easing: "cubic-bezier(.03,.98,.52,.99)",
};

export default function Experience() {
  return (
    <section id="experience">
      <h1 className="pt-3 text-center font-details-b pb-3">EXPERIENCE</h1>
      {/* Bootstrap 5 removed Jumbotron — replaced with a padded container */}
      <div className="p-5 mb-4 rounded-3 jumbo-style">
        <Container>
          <Tilt options={tiltOptions}>
            <Card>
              <Card.Header
                as="h5"
                className="d-flex justify-content-center flex-wrap"
              >
                <Image
                  className="img-resize"
                  src={aptron}
                  alt="Aptron logo"
                  width={160}
                  height={160}
                  style={{ width: "10em", height: "auto" }}
                />
              </Card.Header>
              <Card.Body className="d-flex justify-content-center flex-column">
                <div>
                  <Card.Title className="text-center">
                    Python Internship Training
                  </Card.Title>
                </div>
                <div>
                  <Card.Text as="div" className="text-center style">
                    <strong>Domain:</strong> Python Programmer
                    <br />
                    <strong>Role:</strong> Developer
                    <br />
                    <strong>Description:</strong> Problem Solving
                    <br />
                    <strong>Technology:</strong> Python
                    <br />
                    <strong>Duration:</strong> June 2019 - Sept 2019
                  </Card.Text>
                </div>
              </Card.Body>
            </Card>
          </Tilt>
        </Container>
      </div>
    </section>
  );
}
