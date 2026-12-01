import Image from "next/image";
import { ArrowRight, Database, ExternalLink, Network, ShieldCheck } from "lucide-react";

const repositoryUrl = "https://github.com/Kiran6126/SOA_-PS31-S52-14";
const collectionUrl = "https://github.com/Kiran6126/SOA_-PS31-S52-14/blob/main/postman/EduPulse-PS031.postman_collection.json";

const services = [
  { name: "Authentication", port: "8081" },
  { name: "Student", port: "8082" },
  { name: "Attendance", port: "8083" },
  { name: "Result", port: "8084" },
];

const databases = ["Authentication", "Student", "Attendance", "Result"];

function StudySection({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section className="case-study-section">
      <p className="eyebrow">{eyebrow}</p>
      <h3>{title}</h3>
      {children}
    </section>
  );
}

function SourceLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="case-source-link" href={href} target="_blank" rel="noreferrer">
      {children}
      <ExternalLink size={14} aria-hidden="true" />
    </a>
  );
}

export function EduPulseCaseStudy() {
  return (
    <div className="case-study-content">
      <div className="case-study-summary-grid">
        <section className="case-study-panel">
          <p className="eyebrow">PROBLEM</p>
          <h3>Keep academic workflows connected.</h3>
          <p>
            Student profiles, attendance, and results belong to related academic workflows. The project brief
            calls for those capabilities to work together without placing every responsibility in one service.
          </p>
        </section>
        <section className="case-study-panel">
          <p className="eyebrow">PROPOSED SOLUTION</p>
          <h3>Separate services, shared entry point.</h3>
          <p>
            EduPulse uses Java and Spring Boot services for authentication, students, attendance, and results,
            with an API Gateway at the edge, Eureka for service registration, JWT-protected requests, and
            service-specific MySQL databases.
          </p>
        </section>
      </div>

      <StudySection eyebrow="SYSTEM DESIGN" title="A service-oriented academic platform">
        <figure className="architecture-figure">
          <figcaption className="architecture-caption">
            Request routing and data ownership shown from the checked-in project configuration.
          </figcaption>
          <div className="architecture-entry">
            <div className="architecture-node architecture-client">
              <span>REQUEST ORIGIN</span>
              <strong>Web UI / REST client</strong>
              <small>Bearer token on protected requests</small>
            </div>
            <ArrowRight className="architecture-entry-arrow" size={19} aria-hidden="true" />
            <div className="architecture-node architecture-gateway">
              <span>APPLICATION ENTRY</span>
              <strong>Spring API Gateway</strong>
              <small>Configured local port · 8080</small>
            </div>
          </div>
          <div className="architecture-down-arrow" aria-hidden="true"><ArrowRight size={16} /></div>
          <div className="architecture-service-area">
            <div className="architecture-area-heading">
              <span>DOWNSTREAM SERVICES</span>
              <small>Gateway routes are configured to fixed local ports</small>
            </div>
            <div className="architecture-services">
              {services.map((service) => (
                <div className="architecture-node architecture-service" key={service.name}>
                  <span>SPRING BOOT</span>
                  <strong>{service.name}</strong>
                  <small>:{service.port}</small>
                </div>
              ))}
            </div>
          </div>
          <div className="architecture-registry">
            <Network size={17} aria-hidden="true" />
            <div><span>SERVICE REGISTRY</span><strong>Eureka · :8761</strong></div>
            <small>Registration / discovery</small>
          </div>
          <div className="architecture-data-area">
            <div className="architecture-area-heading">
              <span>DATA LAYER</span>
              <small>MySQL configuration is isolated by service</small>
            </div>
            <div className="architecture-databases">
              {databases.map((database) => (
                <div className="architecture-database" key={database}>
                  <Database size={15} aria-hidden="true" />
                  <span>{database}</span>
                  <strong>MySQL</strong>
                </div>
              ))}
            </div>
          </div>
        </figure>
        <p className="case-study-caveat">
          <strong>Gateway and load balancing:</strong> Eureka registration/discovery and the Gateway discovery locator
          are enabled. The explicit Gateway routes still target fixed localhost service URLs. The project brief
          describes multiple Student Service instances, but no load-balanced route or multi-instance test is
          evidenced, so that capability is reported but not presented as verified.
        </p>
      </StudySection>

      <StudySection eyebrow="SECURITY FLOW" title="JWT authentication and role checks">
        <ol className="security-flow">
          <li><span>01</span><div><strong>Authenticate</strong><p>Send credentials to <code>POST /api/auth/login</code>.</p></div></li>
          <li><span>02</span><div><strong>Receive a token</strong><p>The Postman collection defines token extraction for authenticated requests.</p></div></li>
          <li><span>03</span><div><strong>Call a protected route</strong><p>Send the JWT as a Bearer token through the Gateway.</p></div></li>
          <li><span>04</span><div><strong>Validate access</strong><p>Spring Security checks the token and role-based permissions before protected operations.</p></div></li>
        </ol>
        <div className="security-evidence"><ShieldCheck size={17} aria-hidden="true" /><p>
          The collection documents expected unauthorized and forbidden responses. These are test-case expectations,
          not a claim that the requests were executed successfully during this portfolio review.
        </p></div>
      </StudySection>

      <StudySection eyebrow="MY CONTRIBUTIONS" title="Work across the service boundaries">
        <p className="case-study-copy">
          My contribution, as described for this project, included student registration and profile management,
          attendance and result functionality, authentication, database connectivity, frontend work, integration,
          and testing—with guidance where applicable. This is a contributor summary, not a claim of sole authorship
          of the full architecture.
        </p>
      </StudySection>

      <section className="case-evidence-grid" aria-label="Project evidence and verification status">
        <article><span>VERIFIED IN REPOSITORY</span><strong>Four domain services</strong><p>Auth, Student, Attendance, and Result modules; Gateway and Eureka configuration.</p></article>
        <article><span>REQUEST DEFINITIONS</span><strong>Postman collection</strong><p>Includes auth, CRUD, attendance, results, and access-control cases.</p></article>
        <article><span>NOT PROVIDED</span><strong>No live demo</strong><p>No public running instance is linked with the supplied project materials.</p></article>
      </section>

      <div className="case-study-links">
        <SourceLink href={repositoryUrl}>Open EduPulse repository</SourceLink>
        <SourceLink href={collectionUrl}>View Postman collection JSON</SourceLink>
      </div>
    </div>
  );
}

const designSteps = [
  "UX research",
  "Persona creation",
  "Empathy mapping",
  "Customer journey mapping",
  "Admin interface design",
  "Figma prototyping",
];

export function SmartVijayawadaCaseStudy() {
  return (
    <div className="case-study-content">
      <div className="case-study-summary-grid">
        <section className="case-study-panel">
          <p className="eyebrow">DESIGN QUESTION</p>
          <h3>How might residents find the next step?</h3>
          <p>
            The project explores a clearer way to navigate civic services, track an application, and find city
            information. This is a framing question—not a reported research finding.
          </p>
        </section>
        <section className="case-study-panel">
          <p className="eyebrow">DESIGN RESPONSE</p>
          <h3>Research into a Figma prototype.</h3>
          <p>
            The documented process moves from user research and mapping activities into citizen-facing and admin
            interface design. Only the supplied homepage screenshot is available to show in this case study.
          </p>
        </section>
      </div>

      <StudySection eyebrow="SUPPLIED VISUAL" title="Homepage concept">
        <figure className="smart-case-figure">
          <div className="smart-case-image">
            <Image
              src="/smart-vijayawada-homepage.png"
              alt="Provided Smart Vijayawada civic-services homepage concept screenshot used as a visual reference; it does not verify an official live deployment"
              fill
              sizes="(max-width: 760px) 90vw, 680px"
            />
          </div>
          <figcaption>Provided screenshot only · no live deployment or public Figma file supplied</figcaption>
        </figure>
      </StudySection>

      <StudySection eyebrow="DESIGN PROCESS" title="From research to prototype">
        <ol className="design-process-list">
          {designSteps.map((step, index) => (
            <li key={step}><span>0{index + 1}</span><strong>{step}</strong></li>
          ))}
        </ol>
        <p className="case-study-caveat">
          Specific research findings, persona details, additional screens, and a public Figma link were not supplied.
          They are intentionally left out rather than inferred.
        </p>
      </StudySection>
    </div>
  );
}
