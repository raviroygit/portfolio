"use client";

import { Timeline, Events, UrlButton, ImageEvent } from "@merc/react-timeline";
import Accordion from "react-bootstrap/Accordion";
import Image from "react-bootstrap/Image";

const L_REACT = "/img/skills/react.svg";
const L_HTML5 = "/img/skills/html-5.svg";
const L_CSS3 = "/img/skills/css3.svg";
const L_REACT_BOOTSTRAP = "/img/skills/react-bootstrap.svg";
const L_PORTFOLIO = "/img/projects/portfolio.webp";
const L_COMMING = "/img/projects/commingsoon.webp";

function ProjectDetails() {
  return (
    <div className="d-flex justify-content-between flex-column mt-1">
      <div>
        <Accordion>
          <Accordion.Item eventKey="0">
            <Accordion.Header>PROJECT DETAILS</Accordion.Header>
            <Accordion.Body className="text-start">
              <strong>Description:</strong> This is my first portfolio, built
              using React.js
              <hr />
              <strong>Features:</strong>
              <ul className="list-styles pt-1">
                <li>Send Emails</li>
                <li>View My Projects</li>
                <li>Social media profile</li>
                <li>My Resume</li>
              </ul>
              <hr />
              <strong>Tech Used:</strong>
              <ul>
                <li>
                  <span className="p-2">
                    <Image
                      src={L_REACT}
                      alt="React"
                      rounded
                      className="image-style1 m-1"
                    />{" "}
                    React
                  </span>
                </li>
                <li>
                  <span className="p-2">
                    <Image
                      src={L_HTML5}
                      alt="HTML 5"
                      rounded
                      className="image-style m-1"
                    />
                  </span>
                </li>
                <li>
                  <span className="p-2">
                    <Image
                      src={L_CSS3}
                      alt="CSS 3"
                      rounded
                      className="image-style m-1"
                    />
                  </span>
                </li>
                <li>
                  <span className="p-2">
                    <Image
                      src={L_REACT_BOOTSTRAP}
                      alt="react-bootstrap"
                      rounded
                      className="image-style m-1"
                    />
                  </span>
                </li>
              </ul>
              <hr />
              <em>
                <strong>View Demo video:</strong>
                <br />
                <br />
                If you are reading this, that means I have updated my portfolio
                website to the recent one.
                <br />
                You can still see a video of my project by clicking the button
                below.
                <br />
                <br />
              </em>
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </div>

      <div className="d-flex justify-content-between flex-nowrap text-center">
        <UrlButton href="https://smart-face-detect-app.herokuapp.com/" target="_blank">
          SEE LIVE
        </UrlButton>
        <UrlButton href="https://github.com/akjha96/Smart_Brain" target="_blank">
          SOURCE CODE
        </UrlButton>
        <UrlButton href="#" target="_blank">
          WATCH VIDEO
        </UrlButton>
      </div>
    </div>
  );
}

export default function ProjectsTimeline() {
  return (
    <div id="projects">
      <h1 className="pt-3 text-center font-details-b pb-3">PROJECTS</h1>
      <Timeline>
        <Events>
          <ImageEvent
            date="19/07/2020"
            className="text-center"
            text="Portfolio"
            src={L_PORTFOLIO}
            alt="Portfolio"
          >
            <ProjectDetails />
          </ImageEvent>

          <ImageEvent
            date="19/07/2020"
            className="text-center"
            text="Coming Soon"
            src={L_COMMING}
            alt="Coming Soon"
          >
            <ProjectDetails />
          </ImageEvent>
        </Events>
      </Timeline>
    </div>
  );
}
