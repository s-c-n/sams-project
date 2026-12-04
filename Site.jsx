// import Header from "../components/Header";
// import { Link } from "react-router-dom";
// export default function Site() {
//   return <>
//   <Header />
//     <main>
//       <section className="hero wrap">
//         <div className="eyebrow">A HOME FOR AFRICAN WRITERS</div>
//         <h1>Write into<br/><em>your influence.</em></h1>
//         <p className="lead">A writing community built on craft, accountability and faith. Draft bravely, 
//           get thoughtful feedback, and grow into the writer you know you can become.
//         </p>
//         <div className="hero-actions">
//             <Link className="btn btn-gold" to="/signup">
//                 Join PEN-INFLUENCE <span>↗</span>
//             </Link>
//             <a className="btn btn-outline" href="#community">
//                 Explore the community
//             </a>
//             </div>
//         <div className="hero-note">365 days of showing up · African writers, everywhere</div>
//       </section>
//       <section id="community" className="section wrap split">
//         <div>
//           <div className="eyebrow">THE COMMUNITY</div>
//           <h2>Your words deserve<br/>a place to grow.</h2>
//           </div>
//           <div>
//             <p>Consistency changes a writer. Our daily challenge, 
//               coordinator feedback and spotlighting nights help turn 
//               scattered ideas into a body of work you can be proud of.</p>
//           <Link className="text-link" to="/signup">Find your writing circle →</Link>
//           </div>
//           </section>
//       <section id="mentorship" className="section band">
//         <div className="wrap split">
//           <div>
//             <div className="eyebrow">PMP · MENTORSHIP</div>
//             <h2>From drafts<br/>to direction.</h2>
//             </div>
//             <div>
//               <p>Focused coaching, honest feedback and a clear path 
//                 forward—designed for writers ready to take their craft seriously.
//               </p>
//               <Link className="btn btn-gold" to="/signup">
//                 Explore mentorship</Link>
//               </div>
//               </div>
//               </section>
//       <section id="services" className="section wrap">
//         <div className="eyebrow">BEYOND THE COMMUNITY</div>
//         <h2>Writing, brand &<br/>community support.</h2>
//         <div className="service-grid">
//         {["Writing & coaching","Brand strategy","Community management","Content & video editing"].map((s,i)=><article className="service-card" key={s}><span>0{i+1}</span><h3>{s}</h3><p>Thoughtful creative support that helps people and brands communicate with clarity and confidence.</p></article>)}
//       </div>
//       </section>
//       <section className="cta wrap">
//         <div>
//           <div className="eyebrow">START WHERE YOU ARE</div>
//           <h2>Your next page<br/>is waiting.</h2>
//           </div>
//           <Link className="btn btn-gold" to="/signup">Create your account ↗</Link>
//           </section>
//     </main>
//     <footer className="footer wrap">
//       <div className="brand">PEN-INFLUENCE<small>
//         WRITE. GROW. GLOW.</small>
//       </div>
//       <p>A Pan-African writing community built on craft, accountability and faith.</p>
//       <span>© {new Date().getFullYear()} PEN-INFLUENCE · Lagos, Nigeria</span>
//       </footer>
//   </>;
// }




// import Header from "../Components/Header";
// import { useEffect, useState } from "react";
// import { collection, onSnapshot, query, where } from "firebase/firestore";
// import { db } from "../Firebase";
// import { Link } from "react-router-dom";
// export default function Site() {
//   const [announcements, setAnnouncements] = useState([]);
//   useEffect(() => onSnapshot(
//     query(collection(db, "siteContent"), where("active", "==", true)),
//     snapshot => setAnnouncements(snapshot.docs.map(d => ({ id: d.id, ...d.data() }))),
//     () => setAnnouncements([])
//   ), []); 
//   return <>
//   <Header />
//     <main>
//       <section className="hero wrap">
//         <div className="eyebrow">A HOME FOR AFRICAN WRITERS</div>
//         <h1>Write into<br/><em>your influence.</em></h1>
//         <p className="lead">A writing community built on craft, accountability and faith. Draft bravely, 
//           get thoughtful feedback, and grow into the writer you know you can become.
//         </p>
//         <div className="hero-actions">
//             <Link className="btn btn-gold" to="/signup">
//                 Join PEN-INFLUENCE <span>↗</span>
//             </Link>
//             <a className="btn btn-outline" href="#community">
//                 Explore the community
//             </a>
//             </div>
//         <div className="hero-note">365 days of showing up · African writers, everywhere</div>
//       </section>
//       <section id="community" className="section wrap split">
//         <div>
//           <div className="eyebrow">THE COMMUNITY</div>
//           <h2>Your words deserve<br/>a place to grow.</h2>
//           </div>
//           <div>
//             <p>Consistency changes a writer. Our daily challenge, 
//               coordinator feedback and spotlighting nights help turn 
//               scattered ideas into a body of work you can be proud of.</p>
//           <Link className="text-link" to="/signup">Find your writing circle →</Link>
//           </div>
//           </section>
//       <section id="mentorship" className="section band">
//         <div className="wrap split">
//           <div>
//             <div className="eyebrow">PMP · MENTORSHIP</div>
//             <h2>From drafts<br/>to direction.</h2>
//             </div>
//             <div>
//               <p>Focused coaching, honest feedback and a clear path 
//                 forward—designed for writers ready to take their craft seriously.
//               </p>
//               <Link className="btn btn-gold" to="/signup">
//                 Explore mentorship</Link>
//               </div>
//               </div>
//               </section>
//       <section id="services" className="section wrap">
//         <div className="eyebrow">BEYOND THE COMMUNITY</div>
//         <h2>Writing, brand &<br/>community support.</h2>
//         <div className="service-grid">
//         {["Writing & coaching","Brand strategy","Community management","Content & video editing"].map((s,i)=><article className="service-card" key={s}><span>0{i+1}</span><h3>{s}</h3><p>Thoughtful creative support that helps people and brands communicate with clarity and confidence.</p></article>)}
//       </div>
//       </section>
//       <section className="cta wrap">
//         <div>
//           <div className="eyebrow">START WHERE YOU ARE</div>
//           <h2>Your next page<br/>is waiting.</h2>
//           </div>
//           <Link className="btn btn-gold" to="/signup">Create your account ↗</Link>
//           </section>
//     </main>
//     <footer className="footer wrap">
//       <div className="brand">PEN-INFLUENCE<small>
//         WRITE. GROW. GLOW.</small>
//       </div>
//       <p>A Pan-African writing community built on craft, accountability and faith.</p>
//       <span>© {new Date().getFullYear()} PEN-INFLUENCE · Lagos, Nigeria</span>
//       </footer>
//   </>;
// }




import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Site() {
  const { user, profile } = useAuth();

  const dashboardLink =
    profile?.role === "owner" ? "/owner" : "/workspace";

  return (
    <div className="pi-layout">
      {/* LEFT SIDEBAR */}
      <aside className="pi-sidebar">
        <Link to="/" className="pi-logo">
          PEN<span>-</span>INFLUENCE
          <small>WRITE. GROW. GLOW.</small>
        </Link>

        <div className="pi-sidebar-intro">
          A CREATIVE COMMUNITY
          <br />
          FOR AFRICAN WRITERS.
        </div>

        <nav className="pi-sidebar-nav">
          <a href="#home">
            <span>01</span> HOME
          </a>

          <a href="#community">
            <span>02</span> COMMUNITY
          </a>

          <a href="#mentorship">
            <span>03</span> MENTORSHIP
          </a>

          <a href="#services">
            <span>04</span> WHAT WE DO
          </a>

          <a href="#contact">
            <span>05</span> START A PROJECT
          </a>
        </nav>

        <div className="pi-sidebar-bottom">
          <p>
            <span className="pi-gold-square"></span>
            Open for good ideas.
          </p>

          <div className="pi-sidebar-location">
            NIGERIA, AFRICA
            <br />
            LOCAL ROOTS. GLOBAL STORIES.
          </div>

          <div className="pi-sidebar-account">
            {user ? (
              <Link to={dashboardLink}>
                MY DASHBOARD ↗
              </Link>
            ) : (
              <Link to="/login">
                SIGN IN ↗
              </Link>
            )}
          </div>
        </div>
      </aside>

      {/* MAIN WEBSITE */}
      <main className="pi-main">
        <section className="pi-hero" id="home">
          <div className="pi-hero-top">
            <span>INDEPENDENT VOICES. COLLECTIVE GROWTH.</span>

            <a href="#contact">
              HAVE AN IDEA? ↗
            </a>
          </div>

          <div className="pi-hero-content">
            <div className="pi-eyebrow">
              <span className="pi-gold-square"></span>
              WRITING COMMUNITY / AFRICA & BEYOND
            </div>

            <h1>
              Write into.
              <br />
              <em>your influence.</em>
            </h1>

            <p className="pi-hero-description">
              A writing community built on craft, accountability
              and faith. Draft bravely, get thoughtful feedback,
              and grow into the writer you know you can become.
            </p>

            <div className="pi-hero-buttons">
              {user ? (
                <Link className="pi-button pi-button-gold" to={dashboardLink}>
                  GO TO DASHBOARD ↗
                </Link>
              ) : (
                <Link className="pi-button pi-button-gold" to="/signup">
                  JOIN PEN-INFLUENCE ↗
                </Link>
              )}

              <a className="pi-button pi-button-outline" href="#community">
                EXPLORE THE COMMUNITY
              </a>
            </div>
          </div>

          <div className="pi-hero-bottom">
            <span>365 DAYS OF SHOWING UP</span>
            <span>AFRICAN WRITERS, EVERYWHERE.</span>
          </div>
        </section>

        {/* COMMUNITY */}
        <section className="pi-section pi-community" id="community">
          <div className="pi-section-label">
            01 / THE COMMUNITY
          </div>

          <div className="pi-section-grid">
            <h2>
              Your words deserve
              <br />
              <em>a place to grow.</em>
            </h2>

            <div className="pi-section-text">
              <p>
                Consistency changes a writer. Our daily challenge,
                coordinator feedback and spotlighting nights help
                turn scattered ideas into a body of work you can
                be proud of.
              </p>

              <Link className="pi-text-link" to="/signup">
                FIND YOUR WRITING CIRCLE ↗
              </Link>
            </div>
          </div>
        </section>

        {/* MENTORSHIP */}
        <section className="pi-section pi-mentorship" id="mentorship">
          <div className="pi-section-label">
            02 / PMP · MENTORSHIP
          </div>

          <div className="pi-section-grid">
            <h2>
              From drafts
              <br />
              <em>to direction.</em>
            </h2>

            <div className="pi-section-text">
              <p>
                Focused coaching, honest feedback and a clear
                path forward — designed for writers ready to
                take their craft seriously.
              </p>

              <Link className="pi-button pi-button-gold" to="/signup">
                EXPLORE MENTORSHIP ↗
              </Link>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="pi-section pi-services" id="services">
          <div className="pi-section-label">
            03 / BEYOND THE COMMUNITY
          </div>

          <h2>
            Writing, brand &
            <br />
            <em>community support.</em>
          </h2>

          <div className="pi-service-grid">
            {[
              "Writing & coaching",
              "Brand strategy",
              "Community management",
              "Content & video editing",
            ].map((service, index) => (
              <article className="pi-service-card" key={service}>
                <span>0{index + 1}</span>
                <h3>{service}</h3>
                <p>
                  Thoughtful creative support that helps people
                  and brands communicate with clarity and confidence.
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT / CTA */}
        <section className="pi-contact" id="contact">
          <div className="pi-section-label">
            04 / START WHERE YOU ARE
          </div>

          <div className="pi-contact-content">
            <h2>
              Your next page
              <br />
              <em>is waiting.</em>
            </h2>

            <Link className="pi-button pi-button-gold" to="/signup">
              CREATE YOUR ACCOUNT ↗
            </Link>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="pi-footer">
          <div className="pi-footer-brand">
            PEN-INFLUENCE
            <small>WRITE. GROW. GLOW.</small>
          </div>

          <p>
            A Pan-African writing community built on craft,
            accountability and faith.
          </p>

          <span>
            © {new Date().getFullYear()} PEN-INFLUENCE · NIGERIA
          </span>
        </footer>
      </main>
    </div>
  );
}
