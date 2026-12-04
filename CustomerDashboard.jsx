// import { useEffect, useState } from "react";
// import { collection, addDoc, query, where, orderBy, onSnapshot, deleteDoc, doc, updateDoc, serverTimestamp } from "firebase/firestore";
// import { ref as storageRef, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
// import { db, storage } from "../Firebase";
// import { useAuth } from "../context/AuthContext";
// import Header from "../components/Header";
// import { markPresence } from "../utils/presence";

// export default function CustomerDashboard(){

// const{user,profile}=useAuth();
// const[projects,setProjects]=useState([]);
// const[title,setTitle]=useState("");
// const[body,setBody]=useState("");
// const[busy,setBusy]=useState(false);
// const[msg,setMsg]=useState("");

// useEffect(()=>{
// if(!user)return;
// return onSnapshot(query(collection(db,"projects"),
// where("ownerUid","==",user.uid),orderBy("updatedAt","desc")),
// s=>setProjects(s.docs.map(d=>({id:d.id,...d.data()}))),e=>console.error(e));
// },[user]);

// useEffect(()=>{
// if(user)markPresence(user,profile);},[user,profile]);

// async function createProject(e){e.preventDefault();if(!title.trim())return;setBusy(true);
// try{await addDoc(collection(db,"projects"),
// {ownerUid:user.uid,title:title.trim(),body,status:"draft",
// createdAt:serverTimestamp(),updatedAt:serverTimestamp()});
// setTitle("");setBody("");setMsg("Draft saved.");
// }catch(e){setMsg(e.message);}finally{setBusy(false);}}

// async function uploadFile(project,file){
// if(!file)return;
// const path=`submissions/${user.uid}/${project.id}/${Date.now()}-${file.name}`;
// const target=storageRef(storage,path);await uploadBytes(target,file);
// const url=await getDownloadURL(target);
// await updateDoc(doc(db,"projects",project.id),
// {attachment:{name:file.name,path,url},
// updatedAt:serverTimestamp()
// });}

// async function remove(project){
// if(!confirm("Delete this draft?"))return;
// try{if(project.attachment?.path)
// await deleteObject(storageRef(storage,project.attachment.path));
// await deleteDoc(doc(db,"projects",project.id));
// }catch(e){setMsg(e.message);}}

// async function submitWork(project){
// await updateDoc(doc(db,"projects",project.id),
// {status:"submitted",submittedAt:serverTimestamp(),updatedAt:serverTimestamp()});
// setMsg("Your work has been submitted to the team.");
// }

// return <>
// <Header/>
// <main className="dashboard wrap">
// <div className="dashboard-heading"><div>
// <div className="eyebrow">WRITER WORKSPACE</div>
// <h1>Welcome, {profile?.username||"writer"}.</h1>
// <p>Keep your ideas moving. Every draft is progress.</p>
// </div>
// <span className="pill">Customer space</span>
// </div>
// <div className="stats"><div><small>Your drafts</small>
// <strong>{projects.length}</strong>
// </div>
// <div><small>Submitted</small>
// <strong>{projects.filter(p=>p.status==="submitted").length}</strong></div>
// <div><small>Feedback</small><strong>{projects.filter(p=>p.feedback).length}</strong>
// </div>
// </div>
// <section className="panel">
// <h2>Start a piece</h2>
// <form onSubmit={createProject} className="draft-form">
// <input 
// placeholder="Working title" 
// value={title} 
// onChange={e=>setTitle(e.target.value)}
// required/>
// <textarea placeholder="Begin writing here…" rows="6" 
// value={body} 
// onChange={e=>setBody(e.target.value)}/>
// <button className="btn btn-navy" disabled={busy}>{busy?"Saving…":"Save draft"}</button>
// </form>{msg&&<p className="success">{msg}</p>}
// </section>
// <section className="panel">
//     <h2>Your work</h2>
//     {projects.length===0?
//     <p className="muted">Your saved work will appear here.</p>
//     :projects.map(p=><article className="work-item" key={p.id}>
// <div>
// <h3>{p.title}</h3>
// <p className="muted">{p.status} {p.feedback?`· Feedback: ${p.feedback}`:""}</p>
// {p.attachment&&<a href={p.attachment.url} target="_blank" rel="noreferrer">{p.attachment.name}</a>}
// </div>
// <div className="work-actions">
// <label className="file-btn">Upload
//     <input type="file" onChange={e=>uploadFile(p,e.target.files?.[0])}/>
//     </label>
//     <button className="btn btn-light" onClick={()=>updateDoc(doc(db,"projects",p.id),{status:"draft",updatedAt:serverTimestamp()})}>Edit status</button>
//     <button className="btn btn-gold" onClick={()=>submitWork(p)} disabled={p.status==="submitted"}>Submit</button>
//     <button className="btn btn-danger" onClick={()=>remove(p)}>Delete</button>
//     </div>
//     <details><summary>Edit writing</summary>
//     <textarea defaultValue={p.body||""} rows="5" onBlur={e=>updateDoc(doc(db,"projects",p.id),{body:e.target.value,updatedAt:serverTimestamp()})}/></details>
//     </article>)}
//     </section>
// <section className="panel">
//     <h2>Connect & transactions</h2>
//     <p>Send a service or mentorship enquiry to the team. Payment checkout can be connected after the owner configures a verified payment provider.</p>
//     <Link className="btn btn-gold" to="/#mentorship">View mentorship</Link>
//     <p className="muted">Do not send card or bank credentials in messages or project files.</p>
//     </section>
// </main>
// </>;
// }



// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { collection, addDoc, query, where, orderBy, onSnapshot, deleteDoc, doc, updateDoc, serverTimestamp } from "firebase/firestore";
// import { ref as storageRef, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
// import { db, storage } from "../Firebase";
// import { useAuth } from "../context/AuthContext";
// import Header from "../Components/Header";
// import { markPresence } from "../Utils/Presence";

// export default function CustomerDashboard(){

// const{user,profile}=useAuth();
// const[projects,setProjects]=useState([]);
// const[title,setTitle]=useState("");
// const[body,setBody]=useState("");
// const[busy,setBusy]=useState(false);
// const[msg,setMsg]=useState("");

// useEffect(()=>{
// if(!user)return;
// return onSnapshot(query(collection(db,"projects"),
// where("ownerUid","==",user.uid),orderBy("updatedAt","desc")),
// s=>setProjects(s.docs.map(d=>({id:d.id,...d.data()}))),e=>console.error(e));
// },[user]);

// useEffect(()=>{
// if(user)markPresence(user,profile);},[user,profile]);

// async function createProject(e){e.preventDefault();if(!title.trim())return;setBusy(true);
// try{await addDoc(collection(db,"projects"),
// {ownerUid:user.uid,title:title.trim(),body,status:"draft",
// createdAt:serverTimestamp(),updatedAt:serverTimestamp()});
// setTitle("");setBody("");setMsg("Draft saved.");
// }catch(e){setMsg(e.message);}finally{setBusy(false);}}

// async function uploadFile(project,file){
// if(!file)return;
// const path=`submissions/${user.uid}/${project.id}/${Date.now()}-${file.name}`;
// const target=storageRef(storage,path);await uploadBytes(target,file);
// const url=await getDownloadURL(target);
// await updateDoc(doc(db,"projects",project.id),
// {attachment:{name:file.name,path,url},
// updatedAt:serverTimestamp()
// });}

// async function remove(project){
// if(!confirm("Delete this draft?"))return;
// try{if(project.attachment?.path)
// await deleteObject(storageRef(storage,project.attachment.path));
// await deleteDoc(doc(db,"projects",project.id));
// }catch(e){setMsg(e.message);}}

// async function submitWork(project){
// await updateDoc(doc(db,"projects",project.id),
// {status:"submitted",submittedAt:serverTimestamp(),updatedAt:serverTimestamp()});
// setMsg("Your work has been submitted to the team.");
// }

// return <>
// <Header/>
// <main className="dashboard wrap">
// <div className="dashboard-heading"><div>
// <div className="eyebrow">WRITER WORKSPACE</div>
// <h1>Welcome, {profile?.username||"writer"}.</h1>
// <p>Keep your ideas moving. Every draft is progress.</p>
// </div>
// <span className="pill">Customer space</span>
// </div>
// <div className="stats"><div><small>Your drafts</small>
// <strong>{projects.length}</strong>
// </div>
// <div><small>Submitted</small>
// <strong>{projects.filter(p=>p.status==="submitted").length}</strong></div>
// <div><small>Feedback</small><strong>{projects.filter(p=>p.feedback).length}</strong>
// </div>
// </div>
// <section className="panel">
// <h2>Start a piece</h2>
// <form onSubmit={createProject} className="draft-form">
// <input 
// placeholder="Working title" 
// value={title} 
// onChange={e=>setTitle(e.target.value)}
// required/>
// <textarea placeholder="Begin writing here…" rows="6" 
// value={body} 
// onChange={e=>setBody(e.target.value)}/>
// <button className="btn btn-navy" disabled={busy}>{busy?"Saving…":"Save draft"}</button>
// </form>{msg&&<p className="success">{msg}</p>}
// </section>
// <section className="panel">
//     <h2>Your work</h2>
//     {projects.length===0?
//     <p className="muted">Your saved work will appear here.</p>
//     :projects.map(p=><article className="work-item" key={p.id}>
// <div>
// <h3>{p.title}</h3>
// <p className="muted">{p.status} {p.feedback?`· Feedback: ${p.feedback}`:""}</p>
// {p.attachment&&<a href={p.attachment.url} target="_blank" rel="noreferrer">{p.attachment.name}</a>}
// </div>
// <div className="work-actions">
// <label className="file-btn">Upload
//     <input type="file" onChange={e=>uploadFile(p,e.target.files?.[0])}/>
//     </label>
//     <button className="btn btn-light" onClick={()=>updateDoc(doc(db,"projects",p.id),{status:"draft",updatedAt:serverTimestamp()})}>Edit status</button>
//     <button className="btn btn-gold" onClick={()=>submitWork(p)} disabled={p.status==="submitted"}>Submit</button>
//     <button className="btn btn-danger" onClick={()=>remove(p)}>Delete</button>
//     </div>
//     <details><summary>Edit writing</summary>
//     <textarea defaultValue={p.body||""} rows="5" onBlur={e=>updateDoc(doc(db,"projects",p.id),{body:e.target.value,updatedAt:serverTimestamp()})}/></details>
//     </article>)}
//     </section>
// <section className="panel">
//     <h2>Connect & transactions</h2>
//     <p>Send a service or mentorship enquiry to the team. Payment checkout can be connected after the owner configures a verified payment provider.</p>
//     <Link className="btn btn-gold" to="/#mentorship">View mentorship</Link>
//     <p className="muted">Do not send card or bank credentials in messages or project files.</p>
//     </section>
// </main>
// </>;
// }





import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  deleteDoc,
  doc,
  updateDoc,
  serverTimestamp
} from "firebase/firestore";

import {
  ref as storageRef,
  uploadBytes,
  getDownloadURL,
  deleteObject
} from "firebase/storage";

import { db, storage } from "../Firebase";
import { useAuth } from "../context/AuthContext";
import Header from "../Components/Header";
import { markPresence } from "../Utils/Presence";

const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20 MB

const ALLOWED_TYPES = [
  ".doc", ".docx",
  ".ppt", ".pptx",
  ".pdf",
  ".txt"
];

function getExtension(filename) {
  return filename.substring(filename.lastIndexOf(".")).toLowerCase();
}

function ProjectCard({ project, onSave, onUpload, onSubmit, onDelete, busy }) {
  const [title, setTitle] = useState(project.title || "");
  const [body, setBody] = useState(project.body || "");

  useEffect(() => {
    setTitle(project.title || "");
    setBody(project.body || "");
  }, [project.title, project.body]);

  return (
    <article className="work-item" key={project.id}>
      <div className="work-item-content">
        <h3>{project.title}</h3>

        <p className="muted">
          Status: <strong>{project.status}</strong>
          {project.feedback ? ` · Feedback: ${project.feedback}` : ""}
        </p>

        {project.attachment && (
          <p className="uploaded-document">
            <strong>Attached document:</strong>{" "}
            <a
              href={project.attachment.url}
              target="_blank"
              rel="noreferrer"
            >
              {project.attachment.name}
            </a>
          </p>
        )}
      </div>

      {project.status !== "submitted" && (
        <details className="edit-project">
          <summary>Edit your work</summary>

          <div className="project-edit-form">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Project title"
            />

            <textarea
              rows="7"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write or edit your work here..."
            />

            <button
              type="button"
              className="btn btn-navy"
              disabled={busy}
              onClick={() => onSave(project.id, title, body)}
            >
              {busy ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </details>
      )}

      <div className="work-actions">
        {project.status !== "submitted" && (
          <>
            <label className="file-btn">
              {busy ? "Please wait..." : "Upload / Replace File"}
              <input
                type="file"
                accept=".doc,.docx,.ppt,.pptx,.pdf,.txt"
                disabled={busy}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onUpload(project, file);
                  e.target.value = "";
                }}
              />
            </label>

            <button
              type="button"
              className="btn btn-gold"
              disabled={busy}
              onClick={() => onSubmit(project)}
            >
              Submit for Review
            </button>

            <button
              type="button"
              className="btn btn-danger"
              disabled={busy}
              onClick={() => onDelete(project)}
            >
              Delete
            </button>
          </>
        )}
      </div>

      {project.status === "submitted" && (
        <p className="success">
          Your work has been submitted. You can view the owner's feedback here
          when it is available.
        </p>
      )}
    </article>
  );
}

export default function CustomerDashboard() {
  const { user, profile } = useAuth();

  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [busyProject, setBusyProject] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;

    const projectsQuery = query(
      collection(db, "projects"),
      where("ownerUid", "==", user.uid),
      orderBy("updatedAt", "desc")
    );

    return onSnapshot(
      projectsQuery,
      (snapshot) => {
        setProjects(
          snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data()
          }))
        );
      },
      (err) => setError(err.message)
    );
  }, [user]);

  useEffect(() => {
    if (user) markPresence(user, profile);
  }, [user, profile]);

  function validateFile(file) {
    if (!file) return "Please choose a file.";

    const extension = getExtension(file.name);

    if (!ALLOWED_TYPES.includes(extension)) {
      return "Choose a Word, PowerPoint, PDF, or TXT file.";
    }

    if (file.size > MAX_FILE_SIZE) {
      return "Your file must be 20 MB or smaller.";
    }

    return "";
  }

  async function uploadToProject(project, file) {
    const validationError = validateFile(file);
    if (validationError) throw new Error(validationError);

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path =
      `submissions/${user.uid}/${project.id}/${Date.now()}-${safeName}`;

    const target = storageRef(storage, path);

    await uploadBytes(target, file);
    const url = await getDownloadURL(target);

    const attachment = {
      name: file.name,
      path,
      url,
      size: file.size,
      type: file.type || getExtension(file.name),
      uploadedAt: new Date().toISOString()
    };

    await updateDoc(doc(db, "projects", project.id), {
      attachment,
      updatedAt: serverTimestamp()
    });

    // Remove the old uploaded file only after the new one is saved.
    if (project.attachment?.path) {
      try {
        await deleteObject(storageRef(storage, project.attachment.path));
      } catch (err) {
        console.warn("Old attachment could not be deleted:", err);
      }
    }
  }

  async function createProject(e) {
    e.preventDefault();

    setMsg("");
    setError("");

    if (!user) {
      setError("Please log in before saving your work.");
      return;
    }

    if (!title.trim()) {
      setError("Please enter a title.");
      return;
    }

    if (!body.trim() && !selectedFile) {
      setError("Write something or attach a document before saving.");
      return;
    }

    if (selectedFile) {
      const validationError = validateFile(selectedFile);
      if (validationError) {
        setError(validationError);
        return;
      }
    }

    setBusy(true);

    try {
      const projectRef = await addDoc(collection(db, "projects"), {
        ownerUid: user.uid,
        title: title.trim(),
        body: body.trim(),
        status: "draft",
        attachment: null,
        feedback: "",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });

      if (selectedFile) {
        await uploadToProject({ id: projectRef.id }, selectedFile);
      }

      setTitle("");
      setBody("");
      setSelectedFile(null);
      setMsg("Your work has been saved to your personal dashboard.");
    } catch (err) {
      setError(err.message || "Could not save your work.");
    } finally {
      setBusy(false);
    }
  }

  async function saveChanges(projectId, newTitle, newBody) {
    if (!newTitle.trim()) {
      setError("Your project needs a title.");
      return;
    }

    setBusyProject(projectId);
    setError("");
    setMsg("");

    try {
      await updateDoc(doc(db, "projects", projectId), {
        title: newTitle.trim(),
        body: newBody,
        updatedAt: serverTimestamp()
      });

      setMsg("Your changes have been saved.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyProject("");
    }
  }

  async function uploadExistingFile(project, file) {
    setBusyProject(project.id);
    setError("");
    setMsg("");

    try {
      await uploadToProject(project, file);
      setMsg("Your document has been uploaded successfully.");
    } catch (err) {
      setError(err.message || "File upload failed.");
    } finally {
      setBusyProject("");
    }
  }

  async function submitWork(project) {
    if (project.status === "submitted") return;

    if (!project.body?.trim() && !project.attachment) {
      setError("Add some writing or upload a document before submitting.");
      return;
    }

    const confirmed = window.confirm(
      "Submit this work to PEN-INFLUENCE for review?"
    );

    if (!confirmed) return;

    setBusyProject(project.id);
    setError("");
    setMsg("");

    try {
      await updateDoc(doc(db, "projects", project.id), {
        status: "submitted",
        submittedAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });

      setMsg("Your work has been submitted to PEN-INFLUENCE for review.");
    } catch (err) {
      setError(err.message || "Could not submit your work.");
    } finally {
      setBusyProject("");
    }
  }

  async function removeProject(project) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this draft?"
    );

    if (!confirmed) return;

    setBusyProject(project.id);
    setError("");

    try {
      if (project.attachment?.path) {
        await deleteObject(storageRef(storage, project.attachment.path));
      }

      await deleteDoc(doc(db, "projects", project.id));
      setMsg("Your draft has been deleted.");
    } catch (err) {
      setError(err.message || "Could not delete this project.");
    } finally {
      setBusyProject("");
    }
  }

  const submittedProjects = projects.filter(
    (project) => project.status === "submitted"
  );

  const draftProjects = projects.filter(
    (project) => project.status === "draft"
  );

  return (
    <>
      <Header />

      <main className="dashboard wrap">
        <div className="dashboard-heading">
          <div>
            <div className="eyebrow">WRITER WORKSPACE</div>
            <h1>Welcome, {profile?.username || "writer"}.</h1>
            <p>
              Write, upload, save and submit your work from one place.
            </p>
          </div>

          <span className="pill">Customer space</span>
        </div>

        <div className="stats">
          <div>
            <small>Total work</small>
            <strong>{projects.length}</strong>
          </div>

          <div>
            <small>Drafts</small>
            <strong>{draftProjects.length}</strong>
          </div>

          <div>
            <small>Submitted</small>
            <strong>{submittedProjects.length}</strong>
          </div>
        </div>

        <section className="panel">
          <h2>Create new work</h2>
          <p className="muted">
            Type your work below or upload a document from your computer.
          </p>

          <form onSubmit={createProject} className="draft-form">
            <input
              type="text"
              placeholder="Enter your work title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <textarea
              placeholder="Start writing your work here..."
              rows="8"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />

            <div className="document-upload">
              <label htmlFor="new-project-file">
                Upload a document from your computer
              </label>

              <input
                id="new-project-file"
                type="file"
                accept=".doc,.docx,.ppt,.pptx,.pdf,.txt"
                onChange={(e) =>
                  setSelectedFile(e.target.files?.[0] || null)
                }
              />

              {selectedFile && (
                <p className="muted">
                  Selected: {selectedFile.name}
                  <button
                    type="button"
                    className="remove-selected-file"
                    onClick={() => setSelectedFile(null)}
                  >
                    Remove
                  </button>
                </p>
              )}

              <small>
                Accepted formats: Word, PowerPoint, PDF and TXT. Maximum
                file size: 20 MB.
              </small>
            </div>

            <button
              type="submit"
              className="btn btn-navy"
              disabled={busy}
            >
              {busy ? "Saving..." : "Save Draft"}
            </button>
          </form>

          {msg && <p className="success">{msg}</p>}
          {error && <p className="form-error">{error}</p>}
        </section>

        <section className="panel">
          <h2>Your personal dashboard</h2>
          <p className="muted">
            Your saved writing and uploaded documents will appear here.
          </p>

          {projects.length === 0 ? (
            <p className="muted">
              You have not saved any work yet.
            </p>
          ) : (
            projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSave={saveChanges}
                onUpload={uploadExistingFile}
                onSubmit={submitWork}
                onDelete={removeProject}
                busy={busyProject === project.id}
              />
            ))
          )}
        </section>

        <section className="panel">
          <h2>Connect with PEN-INFLUENCE</h2>
          <p>
            Explore our services and mentorship opportunities.
          </p>

          <Link className="btn btn-gold" to="/#mentorship">
            View mentorship
          </Link>
        </section>
      </main>
    </>
  );
}
