
import { useState } from "react";
import "./TopicManagement.css";

function TopicManagement({ course, onBack, onUpdateCourse }) {
  const chapters = course.chapters || [];

  const [chapterForm, setChapterForm] = useState(null);
  const [topicForm, setTopicForm] = useState(null);

  const [editingChapterId, setEditingChapterId] = useState(null);
  const [editingTopicId, setEditingTopicId] = useState(null);

  function saveChapter(event) {
    event.preventDefault();

    let updatedChapters;

    if (editingChapterId !== null) {
      updatedChapters = chapters.map((chapter) =>
        chapter.id === editingChapterId
          ? { ...chapter, ...chapterForm }
          : chapter
      );
    } else {
      updatedChapters = [
        ...chapters,
        {
          ...chapterForm,
          id: Date.now(),
          topics: []
        }
      ];
    }

    onUpdateCourse({
      ...course,
      chapters: updatedChapters
    });

    setChapterForm(null);
    setEditingChapterId(null);
  }

  function deleteChapter(chapterId) {
    if (!window.confirm("Delete this chapter and all its topics?")) {
      return;
    }

    onUpdateCourse({
      ...course,
      chapters: chapters.filter((c) => c.id !== chapterId)
    });
  }

  function saveTopic(event) {
    event.preventDefault();

    const { chapterId, ...topicData } = topicForm;

    const updatedChapters = chapters.map((chapter) => {
      if (chapter.id !== chapterId) return chapter;

      const topics = chapter.topics || [];

      return {
        ...chapter,
        topics: editingTopicId !== null
          ? topics.map((topic) =>
              topic.id === editingTopicId
                ? { ...topic, ...topicData }
                : topic
            )
          : [
              ...topics,
              { ...topicData, id: Date.now() }
            ]
      };
    });

    onUpdateCourse({
      ...course,
      chapters: updatedChapters
    });

    setTopicForm(null);
    setEditingTopicId(null);
  }

  function deleteTopic(chapterId, topicId) {
    if (!window.confirm("Delete this topic?")) return;

    onUpdateCourse({
      ...course,
      chapters: chapters.map((chapter) =>
        chapter.id === chapterId
          ? {
              ...chapter,
              topics: (chapter.topics || []).filter(
                (topic) => topic.id !== topicId
              )
            }
          : chapter
      )
    });
  }

  const totalTopics = chapters.reduce(
    (total, chapter) => total + (chapter.topics || []).length,
    0
  );

  return (
    <div className="tm-container">

      <div className="tm-header">
        <div>
          <button className="tm-back" onClick={onBack}>
            ← Back to Courses
          </button>

          <h1>Topic & Chapter Management</h1>
          <p>Manage learning content for {course.title}</p>
        </div>

        <button
          className="tm-add-button"
          onClick={() => {
            setEditingChapterId(null);
            setChapterForm({
              title: "",
              description: ""
            });
          }}
        >
          + Add Chapter
        </button>
      </div>

      <div className="tm-stats">
        <div className="tm-stat">
          <span>📚</span>
          <div>
            <small>Total Chapters</small>
            <h2>{chapters.length}</h2>
          </div>
        </div>

        <div className="tm-stat">
          <span>📖</span>
          <div>
            <small>Total Topics</small>
            <h2>{totalTopics}</h2>
          </div>
        </div>
      </div>

      {chapters.length === 0 && (
        <div className="tm-empty">
          <span>📂</span>
          <h3>No chapters added yet</h3>
          <p>Start by creating your first course chapter.</p>
        </div>
      )}

      <div className="tm-chapter-list">

        {chapters.map((chapter, index) => (
          <div className="tm-chapter" key={chapter.id}>

            <div className="tm-chapter-header">
              <div>
                <span className="tm-chapter-number">
                  CHAPTER {index + 1}
                </span>
                <h3>{chapter.title}</h3>
                <p>{chapter.description}</p>
                <small>
                  {(chapter.topics || []).length} Topics
                </small>
              </div>

              <div className="tm-actions">
                <button
                  onClick={() => {
                    setEditingChapterId(chapter.id);
                    setChapterForm({
                      title: chapter.title,
                      description: chapter.description
                    });
                  }}
                >
                  ✏ Edit
                </button>

                <button
                  className="tm-delete"
                  onClick={() => deleteChapter(chapter.id)}
                >
                  🗑 Delete
                </button>
              </div>
            </div>

            <div className="tm-topics">

              {(chapter.topics || []).map((topic, topicIndex) => (
                <div className="tm-topic" key={topic.id}>
                  <div className="tm-topic-info">
                    <span>▶</span>
                    <div>
                      <strong>
                        {topicIndex + 1}. {topic.title}
                      </strong>
                      <small>{topic.description}</small>
                      <small>
                        {topic.videoUrl ? "Video added" : "No video added"}
                      </small>
                    </div>
                  </div>

                  <div className="tm-actions">
                    <button
                      onClick={() => {
                        setEditingTopicId(topic.id);
                        setTopicForm({
                          chapterId: chapter.id,
                          title: topic.title,
                          description: topic.description,
                          videoUrl: topic.videoUrl || "",
                          notes: topic.notes || ""
                        });
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="tm-delete"
                      onClick={() =>
                        deleteTopic(chapter.id, topic.id)
                      }
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}

              <button
                className="tm-add-topic"
                onClick={() => {
                  setEditingTopicId(null);
                  setTopicForm({
                    chapterId: chapter.id,
                    title: "",
                    description: "",
                    videoUrl: "",
                    notes: ""
                  });
                }}
              >
                + Add Topic
              </button>

            </div>
          </div>
        ))}

      </div>

      {chapterForm && (
        <div className="tm-overlay">
          <form className="tm-modal" onSubmit={saveChapter}>
            <h2>
              {editingChapterId !== null
                ? "Edit Chapter"
                : "Add New Chapter"}
            </h2>

            <label>Chapter Name *</label>
            <input
              value={chapterForm.title}
              onChange={(e) =>
                setChapterForm({
                  ...chapterForm,
                  title: e.target.value
                })
              }
              placeholder="e.g. Introduction to Testing"
              required
            />

            <label>Chapter Description</label>
            <textarea
              value={chapterForm.description}
              onChange={(e) =>
                setChapterForm({
                  ...chapterForm,
                  description: e.target.value
                })
              }
              placeholder="Enter chapter description"
            />

            <div className="tm-modal-buttons">
              <button
                type="button"
                onClick={() => setChapterForm(null)}
              >
                Cancel
              </button>
              <button type="submit">
                Save Chapter
              </button>
            </div>
          </form>
        </div>
      )}

      {topicForm && (
        <div className="tm-overlay">
          <form className="tm-modal" onSubmit={saveTopic}>
            <h2>
              {editingTopicId !== null
                ? "Edit Topic"
                : "Add New Topic"}
            </h2>

            <label>Topic Name *</label>
            <input
              value={topicForm.title}
              onChange={(e) =>
                setTopicForm({
                  ...topicForm,
                  title: e.target.value
                })
              }
              placeholder="e.g. What is Software Testing?"
              required
            />

            <label>Topic Description</label>
            <textarea
              value={topicForm.description}
              onChange={(e) =>
                setTopicForm({
                  ...topicForm,
                  description: e.target.value
                })
              }
              placeholder="Enter topic description"
            />

            <label>Video URL</label>
            <input
              type="url"
              value={topicForm.videoUrl}
              onChange={(e) =>
                setTopicForm({
                  ...topicForm,
                  videoUrl: e.target.value
                })
              }
              placeholder="https://example.com/video.mp4"
            />

            <label>Learning Notes</label>
            <textarea
              value={topicForm.notes}
              onChange={(e) =>
                setTopicForm({
                  ...topicForm,
                  notes: e.target.value
                })
              }
              placeholder="Enter topic notes or learning material"
            />

            <div className="tm-modal-buttons">
              <button
                type="button"
                onClick={() => setTopicForm(null)}
              >
                Cancel
              </button>
              <button type="submit">
                Save Topic
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}

export default TopicManagement;
