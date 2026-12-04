// import { useEffect, useState } from "react";
// import { collection, addDoc, deleteDoc, doc, onSnapshot, orderBy, query, updateDoc, serverTimestamp } from "firebase/firestore";
// import { ref, onValue } from "firebase/database";
// import { db, rtdb } from "../Firebase";
// import { useAuth } from "../context/AuthContext";
// import Header from "../components/Header";
// import { markPresence } from "../utils/presence";

// export default function OwnerDashboard(){
// const{user,profile}=useAuth();const[members,setMembers]=useState([]);
// const[online,setOnline]=useState([]);
// const[projects,setProjects]=useState([]);
// const[items,setItems]=useState([]);
// const[title,setTitle]=useState("");
// const[content,setContent]=useState("");
// const[notice,setNotice]=useState("");

// useEffect(()=>{if(user)markPresence(user,profile);},[user,profile]);

// useEffect(()=>onSnapshot(query(collection(db,"users"),orderBy("createdAt","desc")),
// s=>setMembers(s.docs.map(d=>({id:d.id,...d.data()})))),[]);

// useEffect(()=>onValue(ref(rtdb,"presence"),s=>{const v=s.val()||{};
// setOnline(Object.entries(v).filter(([,x])=>x?.state==="online").map(([uid,x])=>({uid,...x})));
// }),[]);

// useEffect(()=>onSnapshot(query(collection(db,"projects"),orderBy("updatedAt","desc")),
// s=>setProjects(s.docs.map(d=>({id:d.id,...d.data()})))),[]);

// useEffect(()=>onSnapshot(query(collection(db,"siteContent"),
// orderBy("createdAt","desc")),s=>setItems(s.docs.map(d=>({id:d.id,...d.data()
// })))),
// []);

// async function addContent(e){e.preventDefault();if(!title.trim())return;
// await addDoc(collection(db,"siteContent"),
// {title,content,active:true,createdAt:serverTimestamp(),
// updatedAt:serverTimestamp(),createdBy:user.uid});
// setTitle("");setContent("");setNotice("Content added.");}

// return <>
// <Header/>
// <main className="dashboard wrap">
// <div className="dashboard-heading"><div>
// <div className="eyebrow">OWNER CONTROL ROOM</div>
// <h1>Good work, {profile?.username||"Owner"}.</h1>
// <p>Manage your community and keep the work moving.</p>
// </div>
// <span className="pill owner-pill">Owner access</span>
// </div>
// <div className="stats"><div>
// <small>Registered members</small><strong>{members.length}</strong>
// </div>
// <div>
// <small>Online now</small><strong>{online.length}</strong>
// </div>
// <div>
// <small>Work submissions</small><strong>{projects.filter(p=>p.status==="submitted").length}</strong>
// </div>
// <div><small>All projects</small><strong>{projects.length}</strong>
// </div>
// </div>
// <section className="panel">
// <h2>Member activity</h2>
// <div className="table-wrap">
// <table>
// <thead>
// <tr>
//     <th>Username</th>
//     <th>Email</th>
//     <th>Joined</th>
//     <th>Last sign-in</th>
//     <th>Status</th>
//     </tr>
//     </thead>
//     <tbody
//     >{members.map(m=><tr key={m.id}><td>{m.username}</td>
//     <td>{m.email}</td>
//     <td>{m.createdAt?.toDate?.().toLocaleDateString()||"—"}</td>
//     <td>{m.lastLoginAt?.toDate?.().toLocaleString()||"—"}</td>
//     <td>
//         <span className={online.some(o=>o.uid===m.uid)?"online":"offline"}>{online.some(o=>o.uid===m.uid)?"Online":"Offline"}</span>
//     </td>
//     </tr>)}
//     </tbody>
//     </table>
//     </div>
//     </section>
// <section className="panel">
//     <h2>Review submissions</h2>
//     {projects.map(p=><article className="work-item" key={p.id}>
// <div>
//     <h3>{p.title}</h3>
//     <p>{p.status} · member {p.ownerUid}</p>
//     {p.attachment&&<a href={p.attachment.url} target="_blank" rel="noreferrer">{p.attachment.name}</a>}
// </div>
// <div className="work-actions">
//     <input placeholder="Feedback for writer" 
//     onBlur={e=>e.target.value.trim()&&updateDoc(doc(db,"projects",p.id),
//     {feedback:e.target.value.trim(),reviewedBy:user.uid,
//     updatedAt:serverTimestamp()})}/>
// <button className="btn btn-light"
//     onClick={()=>updateDoc(doc(db,"projects",p.id),
//     {status:"reviewed",updatedAt:serverTimestamp()})}>Mark reviewed
// </button>
// </div>
// </article>)}
// </section>
// <section className="panel">
//     <h2>Manage website content</h2>
//     <form className="draft-form" onSubmit={addContent}>
//     <input placeholder="Content title / announcement" 
//     value={title} 
//     onChange={e=>setTitle(e.target.value)} required/>
// <textarea placeholder="Content details" value={content} 
//     Change={e=>setContent(e.target.value)} rows="4"/>
// <button className="btn btn-navy">
//     Publish content item
// </button>
// </form>{notice&&<p className="success">{notice}</p>}
//     {items.map(i=><article className="work-item" key={i.id}>
// <div>
// <h3>{i.title}</h3>
// <p>{i.content}</p>
// </div>
// <div className="work-actions">
// <button className="btn btn-light" 
// onClick={()=>updateDoc(doc(db,"siteContent",i.id),{active:!i.active,
// updatedAt:serverTimestamp()})}>{i.active?"Unpublish":"Publish"}
// </button>
// <button className="btn btn-danger" 
// onClick={()=>deleteDoc(doc(db,"siteContent",i.id))}>Delete
// </button>
// </div>
// </article>)}
// </section>
// <section className="panel">
// <h2>Transactions</h2>
// <p>Transaction records and payment status should be created from a trusted payment-verification backend.
// Do not mark a payment “successful” from the browser alone.</p>
// <p className="muted">Payment gateway setup is intentionally not simulated in this starter.</p>
// </section>
// </main></>;
// }




import { useEffect, useState } from "react";
import { collection, addDoc, deleteDoc, doc, onSnapshot, orderBy, query, updateDoc, serverTimestamp } from "firebase/firestore";
import { ref, onValue } from "firebase/database";
import { db, rtdb } from "../Firebase";
import { useAuth } from "../context/AuthContext";
import Header from "../Components/Header";
import { markPresence } from "../Utils/Presence";

export default function OwnerDashboard() {
  const { user, profile } = useAuth();
  const [members,setMembers]=useState([]),[online,setOnline]=useState([]),[projects,setProjects]=useState([]),[items,setItems]=useState([]);
  const [title,setTitle]=useState(""),[content,setContent]=useState(""),[notice,setNotice]=useState("");
  useEffect(()=>{if(user) markPresence(user,profile);},[user,profile]);
  useEffect(()=>onSnapshot(query(collection(db,"users"),orderBy("createdAt","desc")),s=>setMembers(s.docs.map(d=>({id:d.id,...d.data()}))),console.error),[]);
  useEffect(()=>onValue(ref(rtdb,"presence"),s=>{const v=s.val()||{};setOnline(Object.entries(v).filter(([,x])=>x?.state==="online").map(([uid,x])=>({uid,...x})));}),[]);
  useEffect(()=>onSnapshot(query(collection(db,"projects"),orderBy("updatedAt","desc")),s=>setProjects(s.docs.map(d=>({id:d.id,...d.data()}))),console.error),[]);
  useEffect(()=>onSnapshot(query(collection(db,"siteContent"),orderBy("createdAt","desc")),s=>setItems(s.docs.map(d=>({id:d.id,...d.data()}))),console.error),[]);
  async function addContent(e){e.preventDefault();if(!title.trim())return;try{await addDoc(collection(db,"siteContent"),{title:title.trim(),content:content.trim(),active:true,createdAt:serverTimestamp(),updatedAt:serverTimestamp(),createdBy:user.uid});setTitle("");setContent("");setNotice("Content item created.");}catch(err){setNotice(err.message);}}
  return <><Header/><main className="dashboard page-shell">
    <div className="dashboard-heading"><div><p className="eyebrow">ADMINISTRATION</p><h1>Welcome, {profile?.username||"Owner"}.</h1><p>Manage members, review work and update the website.</p></div><span className="role-chip">Owner dashboard</span></div>
    <div className="stats-grid"><div><small>Members</small><strong>{members.length}</strong></div><div><small>Online now</small><strong>{online.length}</strong></div><div><small>Submitted work</small><strong>{projects.filter(p=>p.status==="submitted").length}</strong></div><div><small>Total projects</small><strong>{projects.length}</strong></div></div>
    <section className="dashboard-panel"><div className="panel-heading"><h2>Community members</h2><span>{members.length} registered</span></div><div className="table-scroll"><table><thead><tr><th>Username</th><th>Email</th><th>Joined</th><th>Last login</th><th>Presence</th></tr></thead><tbody>{members.map(m=><tr key={m.id}><td>{m.username||"—"}</td><td>{m.email||"—"}</td><td>{m.createdAt?.toDate?.().toLocaleDateString()||"—"}</td><td>{m.lastLoginAt?.toDate?.().toLocaleString()||"—"}</td><td><span className={online.some(o=>o.uid===m.uid)?"presence online":"presence"}>{online.some(o=>o.uid===m.uid)?"Online":"Offline"}</span></td></tr>)}</tbody></table></div></section>
    <section className="dashboard-panel"><h2>Review submissions</h2>{projects.length===0?<p className="muted">No member work submitted yet.</p>:projects.map(p=><article className="submission-row" key={p.id}><div><h3>{p.title}</h3><p className="muted">Status: {p.status} · member ID: {p.ownerUid}</p>{p.attachment&&<a href={p.attachment.url} target="_blank" rel="noreferrer">{p.attachment.name}</a>}</div><div className="submission-tools"><input aria-label="Feedback" placeholder="Feedback for writer" defaultValue={p.feedback||""} onBlur={e=>updateDoc(doc(db,"projects",p.id),{feedback:e.target.value.trim(),updatedAt:serverTimestamp()})}/><button className="button button-navy" onClick={()=>updateDoc(doc(db,"projects",p.id),{status:"reviewed",updatedAt:serverTimestamp()})}>Mark reviewed</button></div></article>)}</section>
    <section className="dashboard-panel"><h2>Manage website announcements</h2><form className="content-form" onSubmit={addContent}><label>Title<input value={title} onChange={e=>setTitle(e.target.value)} required placeholder="Announcement title"/></label><label>Details<textarea value={content} onChange={e=>setContent(e.target.value)} rows="4" placeholder="Write your announcement"/></label><button className="button button-gold">Create announcement</button></form>{notice&&<p className="success-message">{notice}</p>}{items.map(i=><article className="submission-row" key={i.id}><div><h3>{i.title}</h3><p>{i.content}</p><small>{i.active?"Published":"Hidden"}</small></div><div className="submission-tools"><button className="button button-outline" onClick={()=>updateDoc(doc(db,"siteContent",i.id),{active:!i.active,updatedAt:serverTimestamp()})}>{i.active?"Unpublish":"Publish"}</button><button className="button button-danger" onClick={()=>deleteDoc(doc(db,"siteContent",i.id))}>Delete</button></div></article>)}</section>
    <section className="dashboard-panel"><h2>Payments & transactions</h2><p className="muted">Payment tracking should be connected to a verified payment provider and server-side payment confirmation. No payment is marked successful from the browser alone.</p></section>
  </main></>;
}
