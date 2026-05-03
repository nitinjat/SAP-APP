// "use client";

// import { useEffect, useState } from "react";

// export default function Home() {
//   const [posts, setPosts] = useState([]);

//   useEffect(() => {
//     fetch("/api/posts")
//       .then(res => res.json())
//       .then(data => setPosts(data.slice(0, 3))); // show latest 3
//   }, []);

//   return (
//     <div>
//       <div className="section" data-aos="fade-up">
//         <h2>What Our Clients Say</h2>

//         <div className="services">
//           <div className="service-card">
//             <p>"Excellent CA services, very professional."</p>
//             <strong>- Rahul Sharma</strong>
//           </div>

//           <div className="service-card">
//             <p>"Helped me save taxes and manage GST easily."</p>
//             <strong>- Priya Verma</strong>
//           </div>

//           <div className="service-card">
//             <p>"Highly recommended for business registration."</p>
//             <strong>- Amit Jain</strong>
//           </div>
//         </div>
//       </div>
//       {/* HERO */}
//       <div className="hero fade-in">
//         <h1>Trusted Chartered Accountant Services</h1>
//         <p>GST | Income Tax | Business Registration | Financial Advisory</p>
//         <a href="/contact" className="cta-btn">Book Consultation</a>
//       </div>

//       {/* SERVICES */}
//       <div className="section">
//         <h2>Our Services</h2>

//         <div className="services">
//           <div className="service-card fade-in">
//             <h3>GST Filing</h3>
//             <p>Accurate GST returns & compliance.</p>
//           </div>

//           <div className="service-card fade-in">
//             <h3>Income Tax</h3>
//             <p>ITR filing and tax saving strategies.</p>
//           </div>

//           <div className="service-card fade-in">
//             <h3>Business Setup</h3>
//             <p>Company & LLP registration services.</p>
//           </div>
//         </div>
//       </div>

//       {/* BLOG PREVIEW */}
//       <div className="section">
//         <h2>Latest Blogs</h2>

//         <div className="blog-grid">
//           {posts.map(p => (
//             <div key={p._id} className="blog-card fade-in">
//               {p.image && <img src={p.image} />}

//               <div className="blog-content">
//                 <h3>{p.title}</h3>
//                 <p>
//                   {p.content.replace(/<[^>]+>/g, "").substring(0, 80)}...
//                 </p>
//                 <a href={`/posts/${p._id}`} className="read-btn">
//                   Read More →
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//     </div>
//   );
// }

// "use client";

// import { useEffect, useState } from "react";

// export default function Home() {
//   const [sections, setSections] = useState([]);
//   const [posts, setPosts] = useState([]);

//   useEffect(() => {
//     fetch("/api/sections")
//       .then(res => res.json())
//       .then(setSections);

//     fetch("/api/posts")
//       .then(res => res.json())
//       .then(data => setPosts(data.slice(0, 3)));
//   }, []);

//   const renderSection = (section) => {
//     switch (section.type) {

//       case "hero":
//         return (
//           <div className="hero" key={section._id}>
//             <h1>Trusted Chartered Accountant Services</h1>
//             <p>GST | Income Tax | Business Registration</p>
//           </div>
//         );

//       case "services":
//         return (
//           <div className="section" key={section._id}>
//             <h2>Our Services</h2>
//             <div className="services">
//               <div className="service-card">GST Filing</div>
//               <div className="service-card">Income Tax</div>
//               <div className="service-card">Business Setup</div>
//             </div>
//           </div>
//         );

//       case "testimonials":
//         return (
//           <div className="section" key={section._id}>
//             <h2>Testimonials</h2>
//             <div className="services">
//               <div className="service-card">Great service</div>
//               <div className="service-card">Very helpful</div>
//             </div>
//           </div>
//         );

//       case "blogs":
//         return (
//           <div className="section" key={section._id}>
//             <h2>Latest Blogs</h2>
//             <div className="blog-grid">
//               {posts.map(p => (
//                 <div key={p._id} className="blog-card">
//                   {p.image && <img src={p.image} />}
//                   <div className="blog-content">
//                     <h3>{p.title}</h3>
//                     <p>
//                       {p.content.replace(/<[^>]+>/g, "").substring(0, 80)}...
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         );
//       case "services":
//         return (
//           <div className="section" key={section._id}>
//             <h2>{section.content?.title}</h2>

//             <div className="services">
//               {section.content?.items?.map((s, i) => (
//                 <div className="service-card" key={i}>
//                   <h3>{s.name}</h3>
//                   <p>{s.desc}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         );

//       default:
//         return null;
//     }
//   };

//   return (
//     <div>
//       {sections.map(renderSection)}
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [sections, setSections] = useState([]);
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState(null);

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    fetch("/api/site-content")
      .then(res => res.json())
      .then(setContent);
  }, []);

 

  const load = async () => {
    // load sections
    const secRes = await fetch("/api/sections?category=home");
    const secData = await secRes.json();
    setSections(secData);

    // load all posts
    const postRes = await fetch("/api/posts");
    const postData = await postRes.json();
    setPosts(postData);
  };

  // 🔥 render sections
  const renderSection = (s) => {
    if (!s) return null;

    switch (s.type) {

      case "hero":
        return (
          <div className="hero" key={s._id}>
            <h1>{s.content?.title || "Default Title"}</h1>
            <p>{s.content?.subtitle || ""}</p>
          </div>
        );

      case "services":
        const servicesPosts = posts.filter(p => p.category === "services");

        return (
          <div className="section" key={s._id}>
            <h2>{s.content?.title || "Our Services"}</h2>

            <div className="services">
              {servicesPosts.map(p => (
                <div key={p._id} className="service-card">
                  <h3>{p.title}</h3>
                  <p>
                    {p.content?.replace(/<[^>]+>/g, "").substring(0, 80)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case "blogs":
        const blogPosts = posts
          .filter(p => p.category === "blog")
          .slice(0, 3);

        return (
          <div className="section" key={s._id}>
            <h2>{s.content?.title || "Latest Blogs"}</h2>

            <div className="blog-grid">
              {blogPosts.map(p => (
                <div key={p._id} className="blog-card">
                  <h3>{p.title}</h3>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };
  return <div>{sections.map(renderSection)}</div>;
}