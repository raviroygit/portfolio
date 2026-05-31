"use client";

import { Parallax } from "react-parallax";
import Container from "react-bootstrap/Container";

import MyCarousel from "@/components/Carousel";
import TitleMessage from "@/components/TitleMessage";
import MyNavbar from "@/components/Navbar";
import FadeIn from "@/components/FadeIn";
import Footer from "@/components/Footer";
import Timer from "@/components/Timer";
import ProjectsTimeline from "@/components/ProjectsTimeline";

import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Experience from "@/sections/Experience";
import ContactForm from "@/sections/ContactForm";

export default function Home() {
  return (
    <main className="App" style={{ position: "relative" }}>
      <MyCarousel />
      <TitleMessage />
      <MyNavbar />

      <div>
        <Parallax
          className="parallax"
          blur={{ min: -30, max: 30 }}
          bgImage="/img/parallax/background.webp"
          bgImageAlt=""
          strength={-200}
        >
          <div>
            <Container className="container-box rounded">
              <FadeIn duration={0.7}>
                <About />
              </FadeIn>
            </Container>
          </div>
        </Parallax>

        <Parallax
          blur={{ min: -30, max: 30 }}
          bgImage="/img/parallax/techbackground.webp"
          bgImageAlt=""
          strength={-200}
        >
          <div>
            <Container className="container-box rounded">
              <FadeIn duration={0.7}>
                <hr />
                <Skills />
              </FadeIn>
            </Container>
          </div>

          <div>
            <Container className="container-box rounded">
              <FadeIn duration={0.5}>
                <hr />
                <Experience />
              </FadeIn>
            </Container>
          </div>

          <div>
            <Container className="container-box rounded">
              <FadeIn duration={0.7}>
                <hr />
                <ProjectsTimeline />
              </FadeIn>
            </Container>
          </div>

          <div>
            <Container className="container-box rounded">
              <FadeIn duration={0.7}>
                <hr />
                <ContactForm />
              </FadeIn>
            </Container>
          </div>
        </Parallax>
      </div>

      <hr />
      <div>
        <Footer />
        <Timer />
      </div>
    </main>
  );
}
