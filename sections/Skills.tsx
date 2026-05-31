import Card from "react-bootstrap/Card";
import Image from "react-bootstrap/Image";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

const L_HTML5 = "/img/skills/html-5.svg";
const L_CSS3 = "/img/skills/css3.svg";
const L_REACT = "/img/skills/react.svg";
const L_REACT_BOOTSTRAP = "/img/skills/react-bootstrap.svg";
const L_NODE_JS = "/img/skills/nodejs.svg";
const L_MSSQL = "/img/skills/mssql.svg";
const L_DIGITAL_OCEAN = "/img/skills/digital-ocean.svg";
const L_GITHUB_PAGES = "/img/skills/github.svg";
const L_JAVASCRIPT = "/img/skills/javascript.svg";
const L_PYTHON = "/img/skills/python.svg";
const L_JAVA = "/img/skills/java.svg";
const L_C = "/img/skills/c.svg";

type Skill = { src: string; label: string; href: string };

function SkillLink({ src, label, href }: Skill) {
  return (
    <span className="p-2">
      <a
        className="text-dark text-decoration-none"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Image src={src} alt={label} rounded className="image-style m-1" />{" "}
        {label}
      </a>
    </span>
  );
}

function SkillCard({ title, skills }: { title: string; skills: Skill[] }) {
  return (
    <Card className="focus mt-2 mb-2">
      <Card.Body>
        <Card.Title className="text-center card-title">{title}</Card.Title>
        <hr />
        <div className="card-text d-flex justify-content-start flex-column">
          {skills.map((s) => (
            <SkillLink key={s.label + s.href} {...s} />
          ))}
        </div>
      </Card.Body>
    </Card>
  );
}

export default function Skills() {
  return (
    <section className="pt-3 pb-3" id="skills">
      <h1 className="text-center font-details-b pb-4">TECH SKILLS</h1>
      {/* Bootstrap 5 removed CardDeck — using a responsive grid instead */}
      <Row xs={1} md={3} className="g-3 justify-content-around">
        <Col>
          <SkillCard
            title="Frontend"
            skills={[
              { src: L_HTML5, label: "HTML5", href: "https://en.wikipedia.org/wiki/HTML5" },
              { src: L_CSS3, label: "CSS3", href: "https://developer.mozilla.org/docs/Web/CSS" },
              { src: L_JAVASCRIPT, label: "JavaScript", href: "https://www.javascript.com/" },
              { src: L_REACT, label: "React", href: "https://react.dev/" },
              { src: L_REACT_BOOTSTRAP, label: "React-Bootstrap", href: "https://react-bootstrap.github.io/" },
            ]}
          />
        </Col>
        <Col>
          <SkillCard
            title="Backend"
            skills={[
              { src: L_NODE_JS, label: "Node.js", href: "https://nodejs.org/en/" },
            ]}
          />
          <SkillCard
            title="Hosting Platforms"
            skills={[
              { src: L_DIGITAL_OCEAN, label: "Digital-Ocean", href: "https://www.digitalocean.com/" },
              { src: L_GITHUB_PAGES, label: "GitHub-Pages", href: "https://pages.github.com/" },
            ]}
          />
        </Col>
        <Col>
          <SkillCard
            title="Programming Languages"
            skills={[
              { src: L_JAVASCRIPT, label: "JavaScript", href: "https://www.javascript.com/" },
              { src: L_PYTHON, label: "Python", href: "https://www.python.org/" },
              { src: L_JAVA, label: "Java", href: "https://www.java.com/" },
              { src: L_C, label: "C-Programming", href: "https://en.cppreference.com/w/c" },
            ]}
          />
          <SkillCard
            title="Database"
            skills={[
              { src: L_MSSQL, label: "MS-SQL", href: "https://www.microsoft.com/en-us/sql-server/sql-server-2019" },
            ]}
          />
        </Col>
      </Row>
    </section>
  );
}
