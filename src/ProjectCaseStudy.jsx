import React, { useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Stethoscope,
  GraduationCap,
  FlaskConical,
  MapPinned,
  BedDouble,
  ScanEye,
  Users,
  ClipboardCheck,
  FileText,
  Smartphone,
  PackageSearch,
  ChartNoAxesCombined,
  CalendarCheck,
  Hotel,
  Hand,
  Monitor,
  Database,
  ShieldCheck,
} from "lucide-react";
import "./investment-case-study.css";
import "./project-case-study.css";

export const caseStudies = {
  "clinic-management": {
    number: "02",
    year: "2026",
    title: "Clinic Management",
    category: "HEALTHCARE / PLATFORM",
    role: "Platform development",
    stack: "Laravel · MySQL · REST APIs · ReactJs",
    icon: Stethoscope,
    accent: "#a8c4da",
    lede: "A connected platform for doctors, staff and patients, bringing everyday clinic work into one place.",
    briefTitle: "Care needs clear information at every step.",
    brief:
      "Patient management, treatment tracking and reporting involve different people and responsibilities. This system brings those workflows together while making the data available to an Android application through mobile-ready APIs.",
    briefContext: "A doctor needs a view of a patient's treatment history, staff need dependable patient records, and patients interact with the same broader care process. Keeping these activities connected is central to the platform's design.",
    briefGoal: "The project scope covered a multi-role web platform, patient and treatment information, report generation, and APIs that an Android app could consume. The web and mobile experiences therefore needed to work from a consistent set of records.",
    contribution:
      "I developed the multi-role platform and exposed the APIs used by the mobile application.",
    details: [
      ["The day-to-day workflow", "Doctors, staff and patients interact with different parts of the same care journey. The platform gives each role a relevant view while keeping patient information, treatments and reports connected."],
      ["The backend work", "Laravel services handle the platform's core records and expose REST APIs for the Android application. The mobile interface can use the same underlying information as the web platform."],
      ["Why it matters", "A clinic needs a clear path from patient administration to treatment follow-up and reporting. Bringing those tasks together reduces the need to piece together information from separate workflows."],
    ],
    features: [
      [
        Users,
        "Role-based workflows",
        "Separate experiences for doctors, staff and patients.",
      ],
      [
        ClipboardCheck,
        "Patient management",
        "Organized records for day-to-day patient administration.",
      ],
      [
        FileText,
        "Treatments & reports",
        "Treatment tracking and report generation in the same system.",
      ],
      [
        Smartphone,
        "Mobile-ready APIs",
        "REST APIs consumed by an Android application.",
      ],
    ],
    flowTitle: "One source of clinic information.",
    flow: "The web platform and Android app connect through Laravel APIs, with MySQL holding the underlying records.",
    steps: ["DOCTORS + STAFF + PATIENTS", "LARAVEL REST APIS", "MYSQL RECORDS"],
    branches: ["Treatment tracking", "Android app access"],
    visual: ["PATIENTS", "TREATMENTS", "REPORTS"],
    visualTitle: "Clinic workspace",
    visualCaption: "A shared view across roles and records.",
  },
  "tuition-management-system": {
    number: "03",
    year: "2026",
    title: "Tuition Management System",
    category: "EDUCATION / MANAGEMENT PLATFORM",
    role: "Full stack development",
    stack: "NodeJs · MySQL · REST APIs · ReactJs",
    icon: GraduationCap,
    accent: "#e5b5c1",
    lede: "A tuition management system that keeps attendance, tests and results accessible to administrators, faculty and students.",
    briefTitle: "Three roles. One clearer academic workflow.",
    brief:
      "Administrators need oversight of attendance and tests. Faculty need a straightforward way to mark their batch attendance and record exam results. Students need a place to see their own attendance and test records.",
    briefContext: "Attendance and assessment records pass through several hands during a term. Faculty create them, administrators oversee them, and students need to understand their own progress. A single generic screen would not serve all three roles well.",
    briefGoal: "The system needed separate portals with clear responsibilities: administrative control of attendance and tests, batch-level attendance and result entry for faculty, and a student view of attendance and test records.",
    contribution:
      "The system provides dedicated portals for each role, connecting classroom records to the people who use them.",
    details: [
      ["For administrators", "The admin portal supports oversight of attendance and tests. It gives the people running the tuition center a central place to manage academic records."],
      ["For faculty", "Faculty can mark attendance for their own batches and record exam and test results. That keeps the data close to the classroom workflow where it is created."],
      ["For students", "Students can review their attendance and test records through their portal. The same information captured by faculty becomes useful feedback for learners."],
    ],
    features: [
      [
        Users,
        "Role-specific portals",
        "Dedicated views for administrators, faculty and students.",
      ],
      [
        ClipboardCheck,
        "Attendance",
        "Administrators can manage records while faculty mark attendance for their batches.",
      ],
      [
        FileText,
        "Tests & exams",
        "Faculty record results and administrators manage the test workflow.",
      ],
      [
        ChartNoAxesCombined,
        "Student visibility",
        "Students can review their attendance and test records.",
      ],
    ],
    flowTitle: "Records move from classroom to portal.",
    flow: "Faculty and administrators work with attendance and test data; students see their own records through the student portal.",
    steps: ["ADMIN + FACULTY", "NODEJS REST APIS", "MYSQL RECORDS"],
    branches: ["Student attendance view", "Student test view"],
    visual: ["ATTENDANCE", "TESTS", "RESULTS"],
    visualTitle: "Learning dashboard",
    visualCaption: "Academic records, organized by role.",
  },
  "chemical-manufacturing": {
    number: "04",
    year: "2026",
    title: "Chemical Manufacturing",
    category: "OPERATIONS / BACKEND",
    role: "Backend development",
    stack: "Laravel · MySQL",
    icon: FlaskConical,
    accent: "#e7b887",
    lede: "A private manufacturing backend that brings product inquiries, pricing and administration into a single workflow.",
    briefTitle: "Operational details need a dependable home.",
    brief:
      "A chemical manufacturer needed backend support for product inquiries and price tracking, alongside an admin dashboard for products, users and sales data.",
    briefContext: "The project centers on the information that supports a private manufacturer's commercial operations. A product inquiry, its associated pricing, and the product and sales records all need to be available to the people managing the business.",
    briefGoal: "The requested scope was a backend for inquiries and price tracking plus an admin dashboard covering products, users and sales information. The work brought these related records into one application workflow.",
    contribution:
      "I built the backend services and administrative tools that organize those day-to-day operations.",
    details: [
      ["Inquiry and pricing", "Product inquiries and price information are important parts of the manufacturer's commercial workflow. The backend provides a structured place for these records instead of leaving them disconnected."],
      ["Administration", "The dashboard covers products, users and sales information. Those areas give administrators a single operational view of the data they manage."],
      ["Backend focus", "Laravel and MySQL provide the application layer and data store for this private system. The work centered on making the core business records accessible through the admin workflow."],
    ],
    features: [
      [
        PackageSearch,
        "Product inquiries",
        "A structured way to handle incoming product interest.",
      ],
      [
        ChartNoAxesCombined,
        "Price tracking",
        "Pricing information available within the operational system.",
      ],
      [
        Database,
        "Product administration",
        "Dashboard management for products and users.",
      ],
      [FileText, "Sales information", "Administrative access to sales data."],
    ],
    flowTitle: "From inquiry to administration.",
    flow: "The Laravel backend brings inquiry and pricing information together with the product, user and sales data in MySQL.",
    steps: ["PRODUCT INQUIRIES", "LARAVEL BACKEND", "MYSQL DATA"],
    branches: ["Pricing records", "Admin dashboard"],
    visual: ["PRODUCTS", "PRICING", "SALES"],
    visualTitle: "Operations view",
    visualCaption: "Core business information in one system.",
  },
  "ghana-tourism": {
    number: "05",
    year: "2026",
    title: "Ghana Tourism",
    category: "TRAVEL / BOOKING PLATFORM",
    role: "Platform development",
    stack: "Laravel · React Native · MySQL",
    icon: MapPinned,
    accent: "#bcb5e1",
    lede: "A tourism booking platform for discovering and booking hotels, resorts and travel packages across web and mobile.",
    briefTitle: "Make exploring Ghana easier to turn into a trip.",
    brief:
      "Travelers need to browse destinations and accommodation, then move into booking without losing context. The platform connects destination listings and booking management across a website and mobile application.",
    briefContext: "A traveler might start with a destination, look at hotels or resorts, compare travel packages, and then choose what to book. The platform needed to support that journey on both the website and the mobile application.",
    briefGoal: "The scope included destination listings, hotel and resort discovery, travel packages, booking management and RESTful APIs. Those APIs connect the web and React Native experiences to the same booking platform.",
    contribution:
      "I developed the booking experience and REST APIs supporting the web and mobile integration.",
    details: [
      ["Explore Ghana", "The platform presents destinations alongside hotels, resorts and travel packages, helping travelers move from general interest to a specific place or experience."],
      ["Manage bookings", "Booking management connects the selected stay or package to the reservation workflow. It is part of the same experience as browsing and discovery."],
      ["Across web and mobile", "Laravel REST APIs support both the website and React Native app. Shared backend services help the two interfaces work with the same destination and booking information."],
    ],
    features: [
      [
        MapPinned,
        "Destination discovery",
        "Listings help travelers explore places and packages in Ghana.",
      ],
      [
        Hotel,
        "Places to stay",
        "Hotels and resorts available through the booking platform.",
      ],
      [
        CalendarCheck,
        "Booking management",
        "A connected workflow for travel reservations.",
      ],
      [
        Smartphone,
        "Web + mobile APIs",
        "REST APIs connect the website and React Native application.",
      ],
    ],
    flowTitle: "Discovery and booking across devices.",
    flow: "The website and mobile app use shared APIs for destination listings and booking management, backed by Laravel and MySQL.",
    steps: ["WEB + MOBILE APP", "LARAVEL REST APIS", "MYSQL DATA"],
    branches: ["Destination listings", "Booking management"],
    visual: ["EXPLORE", "STAYS", "BOOKINGS"],
    visualTitle: "Travel discovery",
    visualCaption: "Places and packages across web and mobile.",
  },
  stayfinder: {
    number: "06",
    year: "2025",
    title: "StayFinder",
    category: "HOSPITALITY / WEB APP",
    role: "Freelance development",
    stack: "Django · MySQL · ReactJs",
    icon: BedDouble,
    accent: "#bcb5e1",
    lede: "A hostel listing and booking platform with a secure backend and a responsive interface.",
    briefTitle: "A simpler path from search to stay.",
    brief:
      "StayFinder brings hostel listings and booking into one web experience. The interface needs to work across screen sizes while the backend supports the core listing and reservation workflow.",
    briefContext: "Someone searching for a hostel needs enough information to browse available places and move toward a booking. The product brings discovery and reservation together so those steps feel like one journey.",
    briefGoal: "The freelance scope was a hostel listing and booking platform with a secure backend and responsive interface. Django and MySQL support the application data, while the web UI presents the experience across screen sizes.",
    contribution:
      "As a freelance project, I built the platform with a Django backend, MySQL data layer and responsive UI.",
    details: [
      ["Find a place", "Visitors can browse hostel listings and compare options before deciding where to stay. The listing experience is the starting point for the booking journey."],
      ["Book a stay", "The platform connects hostel discovery to a booking workflow, so a visitor can move from a listing to a reservation within the same product."],
      ["Built for different screens", "The user interface adapts to desktop and mobile layouts, while the Django backend and MySQL store support the listing and booking data behind it."],
    ],
    features: [
      [BedDouble, "Hostel listings", "A browseable view of available hostels."],
      [
        PackageSearch,
        "Discovery",
        "The interface helps visitors find a suitable stay.",
      ],
      [
        CalendarCheck,
        "Bookings",
        "A connected reservation flow for chosen listings.",
      ],
      [
        ShieldCheck,
        "Secure backend",
        "Django services support the platform's core operations.",
      ],
    ],
    flowTitle: "From listing to reservation.",
    flow: "The responsive web interface connects visitors to hostel listings and bookings through the Django backend.",
    steps: ["RESPONSIVE WEB UI", "DJANGO BACKEND", "MYSQL DATA"],
    branches: ["Hostel listings", "Booking records"],
    visual: ["DISCOVER", "SELECT", "BOOK"],
    visualTitle: "Stay finder",
    visualCaption: "Hostel discovery and booking in one place.",
  },
  "computer-vision-assistant": {
    number: "07",
    title: "Computer Vision Assistant",
    category: "EXPERIMENT / COMPUTER VISION",
    role: "Prototype development",
    stack: "Python · OpenCV",
    icon: ScanEye,
    accent: "#e5b5c1",
    lede: "A gesture-based computer control experiment that turns tracked hand movement into system interactions.",
    briefTitle: "What if the interface followed your hands?",
    brief:
      "This experiment explores computer control through gestures instead of conventional input alone. OpenCV hand tracking interprets physical movement and maps it to system interactions.",
    briefContext: "The starting idea was to see whether visible hand movement could serve as an input method for a computer. That calls for more than detecting a hand: the prototype also needs to interpret a gesture and associate it with an action.",
    briefGoal: "The scope was a Python and OpenCV experiment that tracks hands through a camera feed and translates selected gestures into system interactions. It explores a practical connection between computer vision and interface control.",
    contribution:
      "I built the Python and OpenCV prototype for gesture recognition and control.",
    details: [
      ["Observe movement", "A camera feed supplies the visual input. OpenCV hand tracking locates and follows the user's hand so movement can be interpreted by the prototype."],
      ["Map gestures", "The experiment translates selected physical gestures into computer interactions. The focus is on the relationship between a visible movement and an intentional action."],
      ["Explore a different interface", "This project tests an alternative to mouse and keyboard input for selected controls. It demonstrates how computer vision can become part of an interactive software experience."],
    ],
    features: [
      [
        ScanEye,
        "Hand tracking",
        "OpenCV identifies hand movement from a camera feed.",
      ],
      [Hand, "Gesture input", "Physical gestures become intentional controls."],
      [
        Monitor,
        "System interaction",
        "Tracked input is translated into computer actions.",
      ],
      [
        FileText,
        "Prototype approach",
        "A practical experiment in alternative interaction design.",
      ],
    ],
    flowTitle: "From movement to interaction.",
    flow: "The camera feed passes through OpenCV hand tracking; recognized gestures are mapped to system controls.",
    steps: ["CAMERA INPUT", "OPENCV TRACKING", "SYSTEM ACTION"],
    branches: ["Hand movement", "Gesture mapping"],
    visual: ["CAMERA", "TRACK", "CONTROL"],
    visualTitle: "Gesture interface",
    visualCaption: "A hands-on experiment in computer control.",
  },
};

const gmail =
  "https://mail.google.com/mail/?view=cm&fs=1&to=mithildbhatt%40gmail.com";

export default function ProjectCaseStudy({ study }) {
  const Icon = study.icon;
  useEffect(() => {
    const previous = document.title;
    document.title = `${study.title} — Case Study | Mithil Bhatt`;
    return () => {
      document.title = previous;
    };
  }, [study.title]);
  return (
    <div
      className="case-study project-case"
      style={{ "--case-accent": study.accent }}
    >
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
              <span>{study.number} / SELECTED WORK</span>
              <span>{study.year || "EXPERIMENT"}</span>
            </p>
            <div className="case-hero-heading">
              <div className="case-symbol">
                <Icon size={44} strokeWidth={1.5} />
              </div>
              <p>{study.category}</p>
              <h1>
                {study.title}
                <em>.</em>
              </h1>
            </div>
            <p className="case-lede">{study.lede}</p>
            <div className="case-hero-meta">
              <div>
                <small>ROLE</small>
                <strong>{study.role}</strong>
              </div>
              <div>
                <small>STACK</small>
                <strong>{study.stack}</strong>
              </div>
              <div>
                <small>PROJECT</small>
                <strong>{study.year || "Experiment"}</strong>
              </div>
            </div>
          </div>
          <div
            className="case-visual project-case-visual"
            role="img"
            aria-label={`${study.title} conceptual system illustration`}
          >
            <div className="case-visual-grid" />
            <span className="case-visual-label">
              PROJECT OVERVIEW / {study.number}
            </span>
            <div className="project-case-panel">
              <div className="project-case-panel-top">
                <Icon size={24} />
                <span>{study.visualTitle}</span>
                <span>↗</span>
              </div>
              <div className="project-case-panel-center">
                <Icon size={70} strokeWidth={1.1} />
                <strong>{study.title}</strong>
              </div>
              <div className="project-case-panel-items">
                {study.visual.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
            <span className="case-visual-caption">{study.visualCaption}</span>
          </div>
        </section>
        <section className="case-intro case-container">
          <div className="case-section-number">01 / THE BRIEF</div>
          <div>
            <h2>{study.briefTitle}</h2>
            <p>{study.brief}</p>
            <p>{study.briefContext}</p>
            <p>{study.briefGoal}</p>
            <p>{study.contribution}</p>
          </div>
        </section>
        <section className="case-features case-container">
          <div className="case-section-number">02 / WHAT I BUILT</div>
          <div className="case-feature-content">
            <h2>How the platform works.</h2>
            <div className="case-feature-grid">
              {study.features.map(([FeatureIcon, title, description], i) => (
                <article key={title}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <FeatureIcon />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="case-flow case-container">
          <div className="case-section-number">03 / HOW IT CONNECTS</div>
          <div>
            <h2>{study.flowTitle}</h2>
            <p className="case-flow-intro">{study.flow}</p>
            <div className="case-flow-track">
              {study.steps.map((step, i) => (
                <React.Fragment key={step}>
                  {i > 0 && <ArrowRight />}
                  <span>{step}</span>
                </React.Fragment>
              ))}
            </div>
            <div className="case-flow-secondary">
              {study.branches.map((branch) => (
                <span key={branch}>
                  <ArrowUpRight size={18} />
                  {branch}
                </span>
              ))}
            </div>
          </div>
        </section>
      <section className="case-details case-container">
        <div className="case-section-number">04 / A CLOSER LOOK</div>
        <div><h2>Inside the project.</h2><div className="case-detail-list">{study.details.map(([heading, copy], index) => <article key={heading}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{heading}</h3><p>{copy}</p></div></article>)}</div></div>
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
