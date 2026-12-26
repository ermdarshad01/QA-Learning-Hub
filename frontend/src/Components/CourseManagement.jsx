
import { useState } from "react";
import "./CourseManagement.css";
import TopicManagement from "./TopicManagement";

const initialCourses = [
  {
    id: 1,
    title: "Manual Testing",
    category: "Manual Testing",
    description: "Learn STLC, SDLC, test cases and defect management.",
    duration: "12 Hours",
    lessons: 35,
    thumbnail: "",
    status: "Active"
  },
  {
    id: 2,
    title: "API Testing",
    category: "API Testing",
    description: "Learn REST API testing using Postman and JSON.",
    duration: "10 Hours",
    lessons: 25,
    thumbnail: "",
    status: "Active"
  },
  {
    id: 3,
    title: "Automation Testing",
    category: "Automation Testing",
    description: "Learn Playwright, Selenium and automation frameworks.",
    duration: "18 Hours",
    lessons: 40,
    thumbnail: "",
    status: "Active"
  }
];

function CourseManagement() {
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [courses, setCourses] = useState(initialCourses);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    title: "",
    category: "Manual Testing",
    description: "",
    duration: "",
    lessons: "",
    thumbnail: "",
    status: "Active"
  };

  const [form, setForm] = useState(emptyForm);

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase()) ||
    course.category.toLowerCase().includes(search.toLowerCase())
  );

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  }
  function handleThumbnailChange(event) {
  const file = event.target.files[0];

  if (!file) return;

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
  ];

  if (!allowedTypes.includes(file.type)) {
    alert("Please upload a JPG, PNG or WEBP image.");
    event.target.value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("Image size must be less than 5 MB.");
    event.target.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    setForm((previous) => ({
      ...previous,
      thumbnail: reader.result
    }));
  };

  reader.readAsDataURL(file);
}

  function openAddForm() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  function openEditForm(course) {
    setEditingId(course.id);
    setForm({
      ...course,
      lessons: String(course.lessons)
    });
    setShowForm(true);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const courseData = {
      ...form,
      lessons: Number(form.lessons)
    };

    if (editingId !== null) {
      setCourses((previous) =>
        previous.map((course) =>
          course.id === editingId
            ? { ...course, ...courseData }
            : course
        )
      );
    } else {
      setCourses((previous) => [
        ...previous,
        {
          ...courseData,
          id: Date.now()
        }
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  function deleteCourse(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (confirmed) {
      setCourses((previous) =>
        previous.filter((course) => course.id !== id)
      );
    }
  }
if (selectedCourseId !== null) {
  const selectedCourse = courses.find(
    (course) => course.id === selectedCourseId
  );

  if (!selectedCourse) {
    return <p>Course not found.</p>;
  }

  return (
    <TopicManagement
      course={selectedCourse}
      onBack={() => setSelectedCourseId(null)}
      onUpdateCourse={(updatedCourse) => {
        setCourses((previous) =>
          previous.map((course) =>
            course.id === updatedCourse.id
              ? updatedCourse
              : course
          )
        );
      }}
    />
  );
}
  return (
    <div className="course-management">

      {/* Page Heading */}
      <div className="cm-header">
        <div>
          <span className="cm-breadcrumb">
            Dashboard / Course Management
          </span>
          <h1>Course Management</h1>
          <p>Manage all your QA tutorial courses here.</p>
        </div>

        <button className="cm-add-button" onClick={openAddForm}>
          + Add New Course
        </button>
      </div>

      {/* Statistics */}
      <div className="cm-stats">

        <div className="cm-stat-card">
          <span>📚</span>
          <div>
            <small>Total Courses</small>
            <h2>{courses.length}</h2>
          </div>
        </div>

        <div className="cm-stat-card">
          <span>✅</span>
          <div>
            <small>Active Courses</small>
            <h2>
              {courses.filter((c) => c.status === "Active").length}
            </h2>
          </div>
        </div>

        <div className="cm-stat-card">
          <span>🎬</span>
          <div>
            <small>Total Lessons</small>
            <h2>
              {courses.reduce(
                (total, course) => total + course.lessons, 0
              )}
            </h2>
          </div>
        </div>

      </div>

      {/* Search */}
      <div className="cm-toolbar">
        <input
          type="text"
          placeholder="Search courses by name or category..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <span>{filteredCourses.length} courses found</span>
      </div>

      {/* Course List */}
      <div className="cm-course-grid">

        {filteredCourses.map((course) => (
          <div className="cm-course-card" key={course.id}>

            <div className="cm-thumbnail">
              {course.thumbnail ? (
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <span>📘</span>
              )}
            </div>

            <div className="cm-card-content">

              <div className="cm-card-top">
                <span className="cm-category">
                  {course.category}
                </span>

                <span
                  className={
                    course.status === "Active"
                      ? "cm-status active-status"
                      : "cm-status draft-status"
                  }
                >
                  {course.status}
                </span>
              </div>

              <h3>{course.title}</h3>

              <p>{course.description}</p>

              <div className="cm-course-info">
                <span>🎬 {course.lessons} Lessons</span>
                <span>⏱ {course.duration}</span>
              </div>

              <div className="cm-actions">
                <button
                  className="cm-edit-button"
                  onClick={() => openEditForm(course)}
                >
                  ✏ Edit
                </button>

                <button
                  className="cm-delete-button"
                  onClick={() => deleteCourse(course.id)}
                >
                  🗑 Delete
                </button>
                <button
                  className="cm-topic-button"
                 onClick={() => setSelectedCourseId(course.id)}
>
  📚 Manage Topics
</button>
              </div>

            </div>
          </div>
        ))}

        {filteredCourses.length === 0 && (
          <div className="cm-empty">
            No courses found. Try another search.
          </div>
        )}

      </div>

      {/* Add / Edit Course Form */}
      {showForm && (
        <div className="cm-modal-overlay">

          <div className="cm-modal">

            <div className="cm-modal-header">
              <div>
                <h2>
                  {editingId !== null
                    ? "Edit Course"
                    : "Add New Course"}
                </h2>
                <p>Enter your course information below.</p>
              </div>

              <button
                className="cm-close"
                type="button"
                onClick={() => setShowForm(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <label>Course Title *</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Manual Testing"
                required
              />

              <label>Course Category *</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option>Manual Testing</option>
                <option>API Testing</option>
                <option>Automation Testing</option>
                <option>Performance Testing</option>
                <option>Database Testing</option>
                <option>Other</option>
              </select>

              <label>Course Description *</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Write a short course description..."
                required
              />

              <div className="cm-form-row">
                <div>
                  <label>Duration *</label>
                  <input
                    name="duration"
                    value={form.duration}
                    onChange={handleChange}
                    placeholder="e.g. 12 Hours"
                    required
                  />
                </div>

                <div>
                  <label>Total Lessons *</label>
                  <input
                    name="lessons"
                    type="number"
                    min="1"
                    value={form.lessons}
                    onChange={handleChange}
                    placeholder="e.g. 35"
                    required
                  />
                </div>
              </div>

         <label>Course Thumbnail Image</label>

<div className="cm-upload-area">

  <input
    type="file"
    id="courseThumbnail"
    accept="image/png,image/jpeg,image/webp"
    onChange={handleThumbnailChange}
    hidden
  />

  <label
    htmlFor="courseThumbnail"
    className="cm-upload-button"
  >
    <span>📸</span>
    <strong>Choose Course Image</strong>
    <small>PNG, JPG or WEBP (Maximum 5 MB)</small>
  </label>

  {form.thumbnail && (
    <div className="cm-image-preview">
      <img
        src={form.thumbnail}
        alt="Course thumbnail preview"
      />

      <button
        type="button"
        className="cm-remove-image"
        onClick={() =>
          setForm((previous) => ({
            ...previous,
            thumbnail: ""
          }))
        }
      >
        Remove Image ×
      </button>
    </div>
  )}

</div>

              <label>Course Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option>Active</option>
                <option>Draft</option>
              </select>

              <div className="cm-form-actions">
                <button
                  type="button"
                  className="cm-cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="cm-save-button">
                  {editingId !== null
                    ? "Update Course"
                    : "Save Course"}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default CourseManagement;
