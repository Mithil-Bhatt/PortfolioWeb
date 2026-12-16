import React, { useEffect } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  LockKeyhole,
  MessagesSquare,
  BellRing,
  Database,
  TrendingUp,
} from "lucide-react";
import "./investment-case-study.css";

const gmail =
  "https://mail.google.com/mail/?view=cm&fs=1&to=mithildbhatt%40gmail.com";

export default function InvestmentCaseStudy() {
  useEffect(() => {
    const previous = document.title;
    document.title = "Investment Platform — Case Study | Mithil Bhatt";
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <div className="case-study">
      <header className="case-nav">
        <a className="case-brand" href="#home" aria-label="Mithil Bhatt home">
          M<span>B</span>
          <small> MITHIL BHATT</small>
        </a>
        <a className="case-back" href="#work">
          <ArrowLeft size={17} /> Back to work
        </a>
      </header>

      <main>
        <section className="case-hero">
          <div className="case-hero-copy">
            <p className="case-eyebrow">
              <span>01 / SELECTED WORK</span>
              <span>2026</span>
            </p>
            <div className="case-hero-heading">
              <div className="case-symbol">
                <TrendingUp size={44} strokeWidth={1.5} />
              </div>
              <p>FINTECH / BACKEND DEVELOPMENT</p>
              <h1>
                Investment
                <br />
                <em>Platform.</em>
              </h1>
            </div>
            <p className="case-lede">
              A secure backend for an interactive investment experience,
              connecting a swipe based interface with real time conversations
              and timely notifications.
            </p>
            <div className="case-hero-meta">
              <div>
                <small>ROLE</small>
                <strong>Backend development</strong>
              </div>
              <div>
                <small>STACK</small>
                <strong>Laravel · Socket.IO · MySQL · FCM</strong>
              </div>
              <div>
                <small>YEAR</small>
                <strong>2026</strong>
              </div>
            </div>
          </div>
          <div
            className="case-visual"
            aria-label="Diagram of the investment platform's application services"
          >
            <div className="case-visual-grid" />
            <span className="case-visual-label">SYSTEM OVERVIEW / 001</span>
            <div className="case-phone">
              <div className="case-phone-top">
                <span>PORTFOLIO</span>
                <span>•••</span>
              </div>
              <div className="case-phone-card">
                <span>DISCOVER</span>
                <TrendingUp size={58} strokeWidth={1.1} />
                <b>Explore opportunities</b>
                <small>Swipe to discover</small>
              </div>
              <div className="case-phone-bottom">
                <span />
                <span />
                <span />
              </div>
            </div>
            <div className="case-float case-float-chat">
              <MessagesSquare size={20} />
              <span>
                Live conversation<small>Socket.IO</small>
              </span>
            </div>
            <div className="case-float case-float-notify">
              <BellRing size={20} />
              <span>
                Push updates<small>FCM</small>
              </span>
            </div>
            <span className="case-visual-caption">
              A connected experience from discovery to conversation.
            </span>
          </div>
        </section>

        <section className="case-intro case-container">
          <div className="case-section-number">01 / THE BRIEF</div>
          <div>
            <h2>Built for an experience that keeps moving.</h2>
            <p>
              The platform pairs a swipe based interface with the services an
              investment product needs behind the scenes: authenticated access,
              reliable data APIs, direct in app communication, and push
              notifications.
            </p>
            <p>
              The swipe based interface makes discovery feel immediate, but the
              experience depends on backend services that can deliver application
              data and keep access protected. The platform also brings conversation
              into the product, so users can communicate without leaving the app.
            </p>
            <p>
              The project scope covered REST APIs, JWT authentication, real time
              in app chat with Socket.IO, and push notifications through FCM. These
              pieces connect the browsing experience with communication and updates
              across the user journey.
            </p>
            <p>
              My work focused on the backend that brings those pieces together.
            </p>
          </div>
        </section>

        <section className="case-features case-container">
          <div className="case-section-number">02 / WHAT I BUILT</div>
          <div className="case-feature-content">
            <h2>Four connected foundations.</h2>
            <div className="case-feature-grid">
              <article>
                <span>01</span>
                <LockKeyhole />
                <h3>Secure access</h3>
                <p>
                  JWT authentication to support protected user sessions and API
                  requests.
                </p>
              </article>
              <article>
                <span>02</span>
                <Database />
                <h3>REST APIs</h3>
                <p>
                  Laravel endpoints and MySQL data services for the platform's
                  core experience.
                </p>
              </article>
              <article>
                <span>03</span>
                <MessagesSquare />
                <h3>Real time chat</h3>
                <p>
                  In app conversations powered by Socket.IO for immediate
                  communication.
                </p>
              </article>
              <article>
                <span>04</span>
                <BellRing />
                <h3>Push notifications</h3>
                <p>
                  FCM integration to deliver timely updates beyond the active
                  app session.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="case-flow case-container">
          <div className="case-section-number">03 / HOW IT CONNECTS</div>
          <div>
            <h2>One experience. Several services working together.</h2>
            <p className="case-flow-intro">
              The application uses Laravel APIs for authenticated requests and
              data, Socket.IO for live chat, and FCM for push notifications.
            </p>
            <div className="case-flow-track">
              <span>SWIPE BASED APP</span>
              <ArrowRight />
              <span>LARAVEL API + JWT</span>
              <ArrowRight />
              <span>MYSQL DATA</span>
            </div>
            <div className="case-flow-secondary">
              <span>
                <MessagesSquare size={18} /> Socket.IO / live chat
              </span>
              <span>
                <BellRing size={18} /> FCM / push notifications
              </span>
            </div>
          </div>
        </section>

        <section className="case-details case-container">
          <div className="case-section-number">04 / A CLOSER LOOK</div>
          <div>
            <h2>Inside the project.</h2>
            <div className="case-detail-list">
              <article><span>01</span><div><h3>Discovery needs a dependable backend</h3><p>The swipe based interface is the visible part of the product. Behind it, the Laravel backend provides REST APIs for the application data and JWT authentication for protected requests.</p></div></article>
              <article><span>02</span><div><h3>Conversation in the same experience</h3><p>In app chat uses Socket.IO to support live exchanges. This gives users a way to communicate while staying inside the investment platform experience.</p></div></article>
              <article><span>03</span><div><h3>Updates beyond the active session</h3><p>FCM push notifications carry important updates to the mobile experience. Together with real time chat, they cover both active conversations and moments when the app is not in the foreground.</p></div></article>
            </div>
          </div>
        </section>

        <section className="case-outro">
          <div className="case-container">
            <div>
              <p className="case-section-number">HAVE A SIMILAR PROJECT?</p>
              <h2>
                Let’s build what
                <br />
                <em>comes next.</em>
              </h2>
            </div>
            <a href={gmail} target="_blank" rel="noopener noreferrer">
              Start a conversation <ArrowUpRight size={22} />
            </a>
          </div>
        </section>
      </main>
      <footer className="case-footer">
        <span>© 2026 MITHIL BHATT</span>
        <a href="#work">
          BACK TO SELECTED WORK <ArrowUpRight size={15} />
        </a>
      </footer>
    </div>
  );
}
