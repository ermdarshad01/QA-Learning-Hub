
import { useState } from "react";
import "./App.css";
import CourseManagement from "./Components/CourseManagement";
import GovernmentJobs from "./Components/GovernmentJobs";

const courses = [
  {
    id: 1,
    title: "Manual Testing",
    category: "Software Testing",
    description: "Learn software testing fundamentals, STLC, test cases and bug reporting.",
    lessons: 35,
    duration: "12 Hours",
    icon: "🧪",
    progress: 65,
    color: "blue"
  },
  {
    id: 2,
    title: "API Testing",
    category: "API & Web Services",
    description: "Learn REST APIs, Postman, JSON, HTTP methods and API validation.",
    lessons: 25,
    duration: "10 Hours",
    icon: "🔌",
    progress: 30,
    color: "purple"
  },
  {
    id: 3,
    title: "Automation Testing",
    category: "Test Automation",
    description: "Learn browser automation using Playwright and Selenium.",
    lessons: 40,
    duration: "18 Hours",
    icon: "🤖",
    progress: 10,
    color: "orange"
  },
  {
    id: 4,
    title: "Performance Testing",
    category: "Performance",
    description: "Understand load testing, stress testing and Apache JMeter.",
    lessons: 20,
    duration: "8 Hours",
    icon: "📊",
    progress: 0,
    color: "green"
  },
  {
    id: 5,
    title: "SQL & Database Testing",
    category: "Database",
    description: "Learn SQL queries, joins, database validation and testing.",
    lessons: 28,
    duration: "9 Hours",
    icon: "🗄️",
    progress: 0,
    color: "pink"
  }
];

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const completedLessons = 24;

  const pageTitle =
    activePage === "government-jobs" ? "Government IT Jobs" :
    activePage === "courses" ? "All Courses" :
    activePage === "learning" ? "My Learning" :
    activePage === "categories" ? "Categories" :
    activePage === "videos" ? "Video Tutorials" :
    activePage === "notes" ? "Notes & Documents" :
    activePage === "settings" ? "Settings" : "Dashboard";

  const navigateTo = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
  };

  return (
    <div className="app">

      {/* Sidebar */}
      {mobileMenuOpen && (
        <button
          className="sidebar-backdrop"
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      <aside className={`sidebar ${mobileMenuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <span className="brand-icon">QA</span>
          <span>Learning Hub</span>
        </div>
        <div className="profile">
  <div className="avatar">MA</div>
  <div>
    <strong>Mohammad Arshad</strong>
    <small>QA Engineer & Creator</small>
  </div>
</div>

        <div className="menu-label">MAIN MENU</div>

        
<nav className="navigation">

  <button
    className={`nav-link ${activePage === "dashboard" ? "active" : ""}`}
    onClick={() => navigateTo("dashboard")}
  >
    <span>▦</span> Dashboard
  </button>

  <button
    className={`nav-link ${activePage === "courses" ? "active" : ""}`}
    onClick={() => navigateTo("courses")}
  >
    <span>📚</span> All Courses
  </button>

  <button
    className={`nav-link ${activePage === "learning" ? "active" : ""}`}
    onClick={() => navigateTo("learning")}
  >
    <span>▶</span> My Learning
  </button>

  <button
    className={`nav-link ${activePage === "categories" ? "active" : ""}`}
    onClick={() => navigateTo("categories")}
  >
    <span>▤</span> Categories
  </button>

  <div className="menu-label">RESOURCES</div>

  
<button
  className={`nav-link jobs-nav-link ${
    activePage === "government-jobs" ? "active" : ""
  }`}
  onClick={() => navigateTo("government-jobs")}
>
  <span>💼</span> Government IT Jobs
  <span className="jobs-new-badge">NEW</span>
</button>


  <button
    className="nav-link"
    onClick={() => navigateTo("videos")}
  >
    <span>🎬</span> Video Tutorials
  </button>

  <button
    className="nav-link"
    onClick={() => navigateTo("notes")}
  >
    <span>📄</span> Notes & Documents
  </button>

  <button
    className="nav-link"
    onClick={() => navigateTo("settings")}
  >
    <span>⚙</span> Settings
  </button>

</nav>


      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Top Navbar */}
        <header className="topbar">
          <div className="topbar-title">
            <button
              className="mobile-menu-button"
              aria-label="Open navigation"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(true)}
            >
              ☰
            </button>
            <div>
              <span className="breadcrumb">Pages / {pageTitle}</span>
              <h2>{pageTitle}</h2>
            </div>
          </div>
          <button
  className="primary-button"
  onClick={() => setActivePage("government-jobs")}
>
  💼 Government IT Jobs
</button> 

          <div className="topbar-right">
            <input
              className="search-box"
              type="text"
              placeholder="Search courses..."
            />
            <button className="notification">🔔</button>
            <div className="top-avatar">QA</div>
          </div>
        </header>
        {activePage === "government-jobs" ? (
  <GovernmentJobs onClose={() => setActivePage("dashboard")} />
) : activePage === "courses" ? (
  <CourseManagement />
) : activePage === "learning" ? (
  <section className="activity-section">
    <h2>My Learning</h2>
    <p>Continue your learning journey.</p>

    <div className="activity-card">
      <div className="activity-icon">🧪</div>
      <div className="activity-info">
        <h3>Manual Testing</h3>
        <p>Chapter 3: Test Case Design Techniques</p>
        <small>Last lesson: Equivalence Partitioning</small>
      </div>
      <button className="continue-button">
        Resume Lesson →
      </button>
    </div>
  </section>
) : activePage === "categories" ? (
  <section className="activity-section">
    <h2>Course Categories</h2>
    <p>Explore courses by category.</p>
  </section>
) : activePage === "videos" ? (
  <section className="activity-section">
    <h2>Video Tutorials</h2>
    <p>Your video tutorials will appear here.</p>
  </section>
) : activePage === "notes" ? (
  <section className="activity-section">
    <h2>Notes & Documents</h2>
    <p>Your study materials will appear here.</p>
  </section>
) : activePage === "settings" ? (
  <section className="activity-section">
    <h2>Settings</h2>
    <p>Manage your learning hub settings.</p>
  </section>
) : (
  <>

        {/* Welcome Banner */}
        
<section className="welcome-banner" id="dashboard">
  <div className="welcome-content">
    <span className="welcome-tag">
      YOUR LEARNING JOURNEY
    </span>

    <h1>Learn Software Testing. Build Your Future.</h1>

    <p>
      Master Manual Testing, API Testing, Automation
      and Performance Testing with practical tutorials.
    </p>

    <button className="primary-button">
      Explore Courses →
    </button>
  </div>

  <div className="welcome-illustration">
    <div className="illustration-icon">🎓</div>
    <div className="illustration-text">
      Learn. Practice. Grow.
    </div>
  </div>
</section>

        {/* Statistics */}
        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon blue-bg">📚</div>
            <div>
              <small>Total Courses</small>
              <h2>05</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple-bg">🎬</div>
            <div>
              <small>Total Lessons</small>
              <h2>148</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green-bg">✅</div>
            <div>
              <small>Completed Lessons</small>
              <h2>{completedLessons}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange-bg">⏱️</div>
            <div>
              <small>Learning Hours</small>
              <h2>12.5</h2>
            </div>
          </div>
        </section>

        {/* Course Slider */}
        <section className="courses-section" id="courses">

          <div className="section-heading">
            <div>
              <h2>Explore Courses</h2>
              <p>Choose a course and start learning today.</p>
            </div>

            <a href="#all-courses" className="view-all">
              View All Courses →
            </a>
          </div>

          <div className="course-slider">

            {courses.map((course) => (
              <article className="course-card" key={course.id}>

                <div className={`course-cover ${course.color}`}>
                  <span className="course-emoji">{course.icon}</span>
                  <span className="course-category">
                    {course.category}
                  </span>
                </div>

                <div className="course-details">
                  <h3>{course.title}</h3>

                  <p className="course-description">
                    {course.description}
                  </p>

                  <div className="course-meta">
                    <span>🎬 {course.lessons} Lessons</span>
                    <span>⏱ {course.duration}</span>
                  </div>

                  <div className="progress-heading">
                    <span>Progress</span>
                    <strong>{course.progress}%</strong>
                  </div>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>

                  <button className="course-button">
                    {course.progress > 0
                      ? "Continue Learning →"
                      : "Start Learning →"}
                  </button>
                </div>

              </article>
            ))}

          </div>
        </section>

        {/* Recent Activity */}
        <section className="activity-section" id="learning">
          <div className="section-heading">
            <div>
              <h2>Continue Learning</h2>
              <p>Pick up where you left off.</p>
            </div>
          </div>

          <div className="activity-card">
            <div className="activity-icon">🧪</div>

            <div className="activity-info">
              <h3>Manual Testing</h3>
              <p>Chapter 3: Test Case Design Techniques</p>
              <small>Last lesson: Equivalence Partitioning</small>
            </div>

            <button className="continue-button">
              Resume Lesson →
            </button>
          </div>
        </section>

        <footer>
  Designed & Developed by Mohammad Arshad
  <br />
  QA Learning Hub © 2026
</footer>
  </>
)}


      </main>
    </div>
  );
}

export default App;
