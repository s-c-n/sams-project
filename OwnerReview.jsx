
import { useEffect, useState } from "react";

import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  doc,
  updateDoc,
  serverTimestamp
} from "firebase/firestore";

import { db } from "../Firebase";
import { useAuth } from "../context/AuthContext";
import Header from "../Components/Header";

export default function OwnerReviews() {
  const { user, profile } = useAuth();

  const [submissions, setSubmissions] = useState([]);
  const [feedback, setFeedback] = useState({});
  const [busyId, setBusyId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;

    const submissionsQuery = query(
      collection(db, "projects"),
      where("status", "==", "submitted"),
      orderBy("submittedAt", "desc")
    );

    return onSnapshot(
      submissionsQuery,
      (snapshot) => {
        setSubmissions(
          snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data()
          }))
        );
      },
      (err) => setError(err.message)
    );
  }, [user]);

  async function sendFeedback(project) {
    const text = feedback[project.id]?.trim();

    if (!text) {
      setError("Enter feedback before saving.");
      return;
    }

    setBusyId(project.id);
    setError("");
    setMessage("");

    try {
      await updateDoc(doc(db, "projects", project.id), {
        feedback: text,
        reviewedAt: serverTimestamp(),
        reviewedBy: user.uid,
        updatedAt: serverTimestamp()
      });

      setMessage(`Feedback saved for "${project.title}".`);
    } catch (err) {
      setError(err.message || "Could not save feedback.");
    } finally {
      setBusyId("");
    }
  }

  async function markAsReviewed(project) {
    setBusyId(project.id);
    setError("");
    setMessage("");

    try {
      await updateDoc(doc(db, "projects", project.id), {
        status: "reviewed",
        reviewedAt: serverTimestamp(),
        reviewedBy: user.uid,
        updatedAt: serverTimestamp()
      });

      setMessage(`"${project.title}" has been marked as reviewed.`);
    } catch (err) {
      setError(err.message || "Could not update submission.");
    } finally {
      setBusyId("");
    }
  }

  if (!user || profile?.role !== "owner") {
    return (
      <main className="dashboard wrap">
        <h2>Access restricted</h2>
        <p>You do not have permission to view this page.</p>
      </main>
    );
  }

  return (
    <>
      <Header />

      <main className="dashboard wrap">
        <div className="dashboard-heading">
          <div>
            <div className="eyebrow">PEN-INFLUENCE ADMINISTRATION</div>
            <h1>Work submissions</h1>
            <p>Review customer work and provide feedback.</p>
          </div>

          <span className="pill">Owner workspace</span>
        </div>

        <div className="stats">
          <div>
            <small>Awaiting review</small>
            <strong>{submissions.length}</strong>
          </div>
        </div>

        {message && <p className="success">{message}</p>}
        {error && <p className="form-error">{error}</p>}

        <section className="panel">
          <h2>Customer submissions</h2>

          {submissions.length === 0 ? (
            <p className="muted">There are no submitted projects yet.</p>
          ) : (
            submissions.map((project) => (
              <article className="work-item" key={project.id}>
                <h3>{project.title}</h3>

                <p className="muted">
                  Customer ID: {project.ownerUid}
                </p>

                {project.body && (
                  <div className="review-writing">
                    <h4>Website writing</h4>
                    <p>{project.body}</p>
                  </div>
                )}

                {project.attachment && (
                  <p>
                    <strong>Uploaded document: </strong>
                    <a
                      href={project.attachment.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open {project.attachment.name}
                    </a>
                  </p>
                )}

                {project.feedback && (
                  <p className="success">
                    Existing feedback: {project.feedback}
                  </p>
                )}

                <div className="owner-feedback">
                  <label htmlFor={`feedback-${project.id}`}>
                    Feedback for customer
                  </label>

                  <textarea
                    id={`feedback-${project.id}`}
                    rows="4"
                    value={feedback[project.id] ?? project.feedback ?? ""}
                    onChange={(e) =>
                      setFeedback((previous) => ({
                        ...previous,
                        [project.id]: e.target.value
                      }))
                    }
                    placeholder="Write your feedback here..."
                  />

                  <div className="work-actions">
                    <button
                      type="button"
                      className="btn btn-navy"
                      disabled={busyId === project.id}
                      onClick={() => sendFeedback(project)}
                    >
                      {busyId === project.id ? "Saving..." : "Save Feedback"}
                    </button>

                    <button
                      type="button"
                      className="btn btn-gold"
                      disabled={busyId === project.id}
                      onClick={() => markAsReviewed(project)}
                    >
                      Mark as Reviewed
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </section>
      </main>
    </>
  );
}
