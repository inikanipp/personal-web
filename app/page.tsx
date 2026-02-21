// "use client";
// import { useEffect, useState } from "react";
// import { supabase } from "@/lib/supabase";

// export default function Home() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [projects, setProjects] = useState<any[]>([]);
//   const [blogs, setBlogs] = useState<any[]>([]);

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     const { data: projData } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
//     const { data: blogData } = await supabase.from('blogs').select('*').order('created_at', { ascending: false });
//     if (projData) setProjects(projData);
//     if (blogData) setBlogs(blogData);
//   };

//   return (
//     <div className="relative overflow-x-hidden">
//       {/* Background dekoratif yang bersih (opsional, memberikan tekstur subtle) */}
//       <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-white to-transparent -z-10"></div>

//       {/* --- NAVBAR --- */}
//       <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-border transition-all duration-300">
//         <div className="container mx-auto px-6 py-4 flex justify-between items-center max-w-6xl relative z-50">
          
//           <a href="#home" className="text-xl md:text-2xl font-extrabold tracking-tight text-textMain">
//             Maulana<span className="text-accent"> K.</span>
//           </a>
          
//           <div className="hidden md:flex items-center space-x-8 font-semibold text-textMuted text-sm">
//             <a href="#home" className="hover:text-accent transition-colors">Overview</a>
//             <a href="#skills" className="hover:text-accent transition-colors">Stack</a>
//             <a href="#porto" className="hover:text-accent transition-colors">Projects</a>
//           </div>

//           <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-textMain hover:text-accent focus:outline-none z-50">
//             {isMenuOpen ? (
//               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
//             ) : (
//               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
//             )}
//           </button>
//         </div>

//         <div className={`md:hidden absolute top-full left-0 w-full bg-white border-b border-border transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-64 opacity-100 shadow-lg' : 'max-h-0 opacity-0'}`}>
//           <div className="flex flex-col items-center space-y-6 py-8 font-semibold text-textMain">
//             <a href="#home" onClick={() => setIsMenuOpen(false)} className="hover:text-accent transition-colors">Overview</a>
//             <a href="#skills" onClick={() => setIsMenuOpen(false)} className="hover:text-accent transition-colors">Stack</a>
//             <a href="#porto" onClick={() => setIsMenuOpen(false)} className="hover:text-accent transition-colors">Projects</a>
//           </div>
//         </div>
//       </nav>

//       {/* --- HERO SECTION --- */}
//       <section id="home" className="pt-28 md:pt-32 pb-16 md:pb-20 px-6 min-h-screen flex items-center relative overflow-hidden">
//         <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 relative z-10 mt-6 md:mt-0">
          
//           <div className="w-full md:w-1/2 animate__animated animate__fadeInUp md:animate__fadeInLeft text-center md:text-left relative z-10">
//             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-border shadow-sm mb-6">
//               <span className="w-2 h-2 rounded-full bg-accent"></span>
//               <span className="text-xs font-semibold text-textMuted tracking-wide uppercase">Univ. Trunojoyo Madura</span>
//             </div>
            
//             <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-[1.15] tracking-tight text-textMain">
//               Muhammad <br className="hidden md:block" />
//               <span className="text-accent">Maulana K.</span>
//             </h1>
            
//             <h2 className="text-xl md:text-2xl font-bold mt-5 text-textMain">Data Enthusiast & ML Student.</h2>
            
//             <p className="mt-5 text-base text-textMuted max-w-lg mx-auto md:mx-0 leading-relaxed">
//               Mahasiswa Sistem Informasi dan Data Enthusiast. Sangat antusias mengeksplorasi dunia Data Mining, Data Engineering, Visualisasi Data, dan sedang senang-senangnya belajar membangun model Machine Learning.
//             </p>
            
//             <div className="mt-10 flex flex-col sm:flex-row gap-5 justify-center md:justify-start items-center">
//               <a href="#porto" className="w-full sm:w-auto text-center px-8 py-4 font-bold text-white bg-textMain hover:bg-accent rounded-full transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
//                 View Projects 
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
//                 </svg>
//               </a>
              
//               <div className="flex gap-4">
//                 {/* Social Icons - Clean Version */}
//                 {[
//                   { link: "https://github.com/inikanipp", icon: "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" },
//                   { link: "https://linkedin.com/in/YOUR_LINKEDIN", icon: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" },
//                   { link: "https://instagram.com/YOUR_INSTAGRAM", icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" }
//                 ].map((social, i) => (
//                   <a key={i} href={social.link} target="_blank" rel="noreferrer" className="w-14 h-14 bg-white border border-border rounded-full flex items-center justify-center text-textMain hover:bg-accent hover:text-white hover:border-accent transition-all shadow-sm">
//                     <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d={social.icon} clipRule="evenodd"/></svg>
//                   </a>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Image Container - Clean styling without glows */}
//           <div className="hidden md:flex w-full md:w-1/2 justify-center animate__animated animate__fadeInRight relative">
//             <div className="absolute -inset-4 bg-accent/5 rounded-[40px] transform rotate-3 -z-10"></div>
//             <div className="relative w-full max-w-[450px] h-[550px] z-10 mx-auto bg-white p-4 rounded-[32px] border border-border shadow-xl">
//               <div className="w-full h-full rounded-[24px] overflow-hidden bg-bgLight">
//                 <img 
//                   src="/profile.png" 
//                   alt="Muhammad Maulana Khanif" 
//                   className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700" 
//                 />
//               </div>
//             </div>
//           </div>

//         </div>
//       </section>

//       {/* --- SKILLS / STACK SECTION --- */}
//       <section id="skills" className="py-20 relative bg-white border-y border-border">
//         <div className="container mx-auto max-w-5xl px-6 text-center relative z-10">
//           <h2 className="text-3xl font-bold mb-10 text-textMain">
//             Languages & Tools <span className="text-blue-600">I Work With</span>
//           </h2>
          
//           <div className="flex flex-wrap justify-center gap-4 font-poppins font-medium text-sm">
//             {['Python', 'Pandas', 'Numpy', 'Matplotlib', 'Scikit-Learn', 'Polars', 'FastAPI', 'PostgreSQL', 'MySQL', 'HTML5 & CSS3', 'TailwindCSS', 'Figma', 'Blender'].map((skill, index) => (
//               <span key={index} className="px-6 py-3 bg-bgLight border border-border text-textMain rounded-xl hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-300 shadow-sm cursor-default">
//                 {skill}
//               </span>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* --- PROJECTS SECTION (Redesigned based on Reference Images) --- */}
//       <section id="porto" className="py-24 px-6 relative">
//         <div className="container mx-auto max-w-7xl relative z-10">
//           <div className="mb-14 text-center md:text-left"> 
//             <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-textMain">My <span className="text-blue-600">Portfolio.</span></h2>
//             <p className="text-textMuted mt-4 max-w-2xl">A selection of my recent data and machine learning projects.</p>
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {projects.map((proj) => (
//               <div key={proj.id} className="group flex flex-col justify-between bg-white rounded-[24px] p-6 md:p-8 border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                
//                 <div>
//                   {/* Header: Logo Placeholder & Bookmark */}
//                   <div className="flex justify-between items-start mb-6">
//                     <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
//                       <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
//                       </svg>
//                     </div>
//                     <button className="text-gray-400 hover:text-textMain transition-colors">
//                       <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
//                       </svg>
//                     </button>
//                   </div>

//                   {/* Title */}
//                   <h3 className="text-xl md:text-2xl font-bold text-textMain mb-3 group-hover:text-blue-600 transition-colors leading-tight">
//                     {proj.title}
//                   </h3>
                  
//                   {/* Tags (Pill Style) */}
//                   <div className="flex flex-wrap items-center gap-2 mb-5">
//                     {proj.tech_stack.split(',').map((tech: string, i: number) => (
//                       <span key={i} className="px-3 py-1 text-xs font-medium text-textMain bg-gray-100 rounded-md">
//                         {tech.trim()}
//                       </span>
//                     ))}
//                   </div>
                  
//                   {/* Description */}
//                   <p className="text-textMuted text-sm leading-relaxed line-clamp-3 mb-6">
//                     {proj.description}
//                   </p>
//                 </div>

//                 {/* Bottom Section: Info & Button */}
//                 <div className="mt-auto flex items-center justify-between pt-5 border-t border-border/50">
//                   <div>
//                     <p className="text-sm font-bold text-textMain">Personal Project</p>
//                     <p className="text-xs text-textMuted mt-0.5">Data & ML</p>
//                   </div>
//                   <a href={proj.source_link} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center px-5 py-2.5 bg-textMain text-white text-sm font-bold rounded-full hover:bg-blue-600 transition-colors">
//                     View Project
//                   </a>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* --- BLOG SECTION --- */}
//       <section id="blog" className="py-24 px-6 relative bg-white border-t border-border">
//         <div className="container mx-auto max-w-4xl relative z-10">
//           <div className="mb-14 text-center">
//             <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-textMain">Latest <span className="text-accent">Articles.</span></h2>
//             <p className="text-textMuted mt-4">Thoughts, learnings, and tutorials.</p>
//           </div>
          
//           <div className="space-y-6">
//             {blogs.map((blog) => (
//               <a key={blog.id} href={blog.medium_url} target="_blank" rel="noreferrer" className="group flex flex-col md:flex-row justify-between items-start md:items-center bg-bgLight rounded-[24px] p-6 md:p-8 border border-border hover:shadow-lg hover:border-accent transition-all duration-300 gap-6">
                
//                 <div className="flex-1">
//                   <h3 className="text-xl md:text-2xl font-bold text-textMain mb-3 group-hover:text-accent transition-colors">{blog.title}</h3>
//                   <p className="text-textMuted text-sm md:text-base leading-relaxed line-clamp-2">{blog.excerpt}</p>
//                 </div>
                
//                 <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
//                    <div className="flex items-center gap-2 text-textMuted">
//                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
//                      <p className="text-xs font-semibold uppercase">{blog.publish_date}</p>
//                    </div>
//                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-border group-hover:bg-accent  group-hover:border-accent transition-all">
//                      <svg className="w-5 h-5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
//                    </span>
//                 </div>
//               </a>
//             ))}
//           </div>
//         </div>
//       </section>

//       <footer className="py-8 border-t border-border bg-bgLight text-center">
//         <p className="text-sm font-medium text-textMuted">&copy; 2024 Muhammad Maulana Khanif. All rights reserved.</p>
//       </footer>
//     </div>
//   );
// }

"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [projects, setProjects] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<any[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const { data: projData } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
    const { data: blogData } = await supabase.from('blogs').select('*').order('created_at', { ascending: false });
    if (projData) setProjects(projData);
    if (blogData) setBlogs(blogData);
  };

  return (
    <div className="relative overflow-x-hidden bg-bgLight">
      {/* Background dekoratif yang bersih */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-blue-50/50 to-transparent -z-10"></div>

      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-border/50 transition-all duration-300">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center max-w-6xl relative z-50">
          
          <a href="#home" className="text-xl md:text-2xl font-extrabold tracking-tight text-textMain hover:scale-105 transition-transform duration-300">
            Maulana<span className="text-blue-600">.</span>
          </a>
          
          <div className="hidden md:flex items-center space-x-8 font-semibold text-textMuted text-sm">
            {['Overview', 'Stack', 'Projects'].map((item) => (
              <a key={item} href={`#${item.toLowerCase() === 'projects' ? 'porto' : item.toLowerCase()}`} className="relative group text-textMain">
                <span className="group-hover:text-blue-600 transition-colors duration-300">{item}</span>
                {/* Underline Hover Effect */}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-textMain hover:text-blue-600 focus:outline-none z-50 transition-transform active:scale-90">
            {isMenuOpen ? (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            ) : (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden absolute top-full left-0 w-full bg-white border-b border-border transition-all duration-500 overflow-hidden ${isMenuOpen ? 'max-h-64 opacity-100 shadow-2xl' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-col items-center space-y-6 py-8 font-semibold text-textMain">
            <a href="#home" onClick={() => setIsMenuOpen(false)} className="hover:text-blue-600 transition-colors">Overview</a>
            <a href="#skills" onClick={() => setIsMenuOpen(false)} className="hover:text-blue-600 transition-colors">Stack</a>
            <a href="#porto" onClick={() => setIsMenuOpen(false)} className="hover:text-blue-600 transition-colors">Projects</a>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="pt-32 pb-16 md:pb-20 px-6 min-h-[90vh] flex items-center relative overflow-hidden">
        <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 relative z-10">
          
          <div className="w-full md:w-1/2 animate__animated animate__fadeInUp text-center md:text-left relative z-10">
            {/* Floating Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-border shadow-sm mb-8">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 relative">
                <span className="absolute inset-0 rounded-full bg-blue-600 animate-ping opacity-75"></span>
              </span>
              <span className="text-xs font-semibold text-textMain tracking-wide uppercase">Univ. Trunojoyo Madura</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-[1.15] tracking-tight text-textMain">
              Muhammad <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Maulana K.</span>
            </h1>
            
            <h2 className="text-xl md:text-2xl font-bold mt-6 text-textMain">Data Enthusiast & ML Student.</h2>
            
            <p className="mt-5 text-base text-textMuted max-w-lg mx-auto md:mx-0 leading-relaxed">
              Mahasiswa Sistem Informasi dan Data Enthusiast. Sangat antusias mengeksplorasi dunia Data Mining, Data Engineering, Visualisasi Data, dan senang belajar membangun model Machine Learning.
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row gap-5 justify-center md:justify-start items-center">
              <a href="#porto" className="group w-full sm:w-auto text-center px-8 py-4 font-bold text-white bg-textMain rounded-full transition-all duration-300 hover:bg-blue-600 hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-3">
                View Projects 
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
              
              <div className="flex gap-4">
                {/* Social Icons with bounce effect */}
                {[
                  { link: "https://github.com/inikanipp", icon: "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" },
                  { link: "https://linkedin.com/in/YOUR_LINKEDIN", icon: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" },
                  { link: "https://instagram.com/YOUR_INSTAGRAM", icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" }
                ].map((social, i) => (
                  <a key={i} href={social.link} target="_blank" rel="noreferrer" className="w-14 h-14 bg-white border border-border rounded-full flex items-center justify-center text-textMain hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-lg">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d={social.icon} clipRule="evenodd"/></svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="hidden md:flex w-full md:w-1/2 justify-center animate__animated animate__fadeInRight relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-100 to-indigo-50 rounded-[40px] transform rotate-3 -z-10 transition-transform duration-700 hover:rotate-6"></div>
            <div className="relative w-full max-w-[420px] h-[520px] z-10 mx-auto bg-white p-3 rounded-[32px] border border-border shadow-2xl hover:shadow-blue-900/10 transition-shadow duration-500">
              <div className="w-full h-full rounded-[24px] overflow-hidden bg-bgLight group relative">
                {/* Overlay gradient saat hover gambar */}
                <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"></div>
                <img 
                  src="/profile.png" 
                  alt="Muhammad Maulana Khanif" 
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out" 
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* --- SKILLS / STACK SECTION --- */}
      <section id="skills" className="py-24 relative bg-white border-y border-border">
        <div className="container mx-auto max-w-5xl px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-12 text-textMain">
            Languages & Tools <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">I Work With</span>
          </h2>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-5 font-poppins font-medium text-sm md:text-base">
            {['Python', 'Pandas', 'Numpy', 'Matplotlib', 'Scikit-Learn', 'Polars', 'FastAPI', 'PostgreSQL', 'MySQL', 'HTML5 & CSS3', 'TailwindCSS', 'Figma', 'Blender'].map((skill, index) => (
              <span 
                key={index} 
                className="px-6 py-3 bg-white border border-border text-textMain rounded-full hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-300 shadow-sm hover:shadow-lg hover:-translate-y-1.5 cursor-crosshair"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section id="porto" className="py-28 px-6 relative bg-bgLight">
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="mb-16 text-center md:text-left flex flex-col md:flex-row justify-between items-end gap-6"> 
            <div>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-textMain">
                My <span className="text-blue-600">Portfolio.</span>
              </h2>
              <p className="text-textMuted mt-4 max-w-2xl text-lg">A selection of my recent data and machine learning projects.</p>
            </div>
            {/* Dekorasi Panah */}
            <div className="hidden md:block text-blue-200 animate-pulse">
               <svg className="w-12 h-12 rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((proj) => (
              <div key={proj.id} className="group flex flex-col justify-between bg-white rounded-[28px] p-8 border border-border shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
                
                <div>
                  {/* Header: Logo & Bookmark Interaction */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    </div>
                    <button className="text-gray-300 hover:text-blue-600 transition-colors duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" fillOpacity="0.2" className="group-hover:fill-opacity-100 transition-all duration-300" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" stroke="currentColor" fill="none" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                      </svg>
                    </button>
                  </div>

                  {/* Title with Gradient Line Reveal */}
                  <h3 className="text-2xl font-bold text-textMain mb-4 leading-tight inline-block bg-left-bottom bg-gradient-to-r from-blue-600 to-indigo-600 bg-[length:0%_3px] bg-no-repeat group-hover:bg-[length:100%_3px] transition-all duration-500 ease-out">
                    {proj.title}
                  </h3>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap items-center gap-2 mb-5">
                    {proj.tech_stack.split(',').map((tech: string, i: number) => (
                      <span key={i} className="px-3 py-1.5 text-xs font-semibold text-textMain bg-bgLight rounded-md border border-border group-hover:border-blue-200 transition-colors">
                        {tech.trim()}
                      </span>
                    ))}
                  </div>
                  
                  {/* Description */}
                  <p className="text-textMuted text-sm leading-relaxed line-clamp-3 mb-8">
                    {proj.description}
                  </p>
                </div>

                {/* Bottom Section: Info & Animated Button */}
                <div className="mt-auto flex items-center justify-between pt-6 border-t border-border/50">
                  <div>
                    <p className="text-sm font-bold text-textMain">Personal Project</p>
                    <p className="text-xs text-textMuted mt-1">Data & ML</p>
                  </div>
                  <a href={proj.source_link} target="_blank" rel="noreferrer" className="flex items-center justify-center px-5 py-2.5 bg-textMain text-white text-sm font-bold rounded-full hover:bg-blue-600 transition-all duration-300 gap-2">
                    View
                    {/* Ikon panah baru yang dijamin aman */}
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- BLOG SECTION --- */}
      <section id="blog" className="py-28 px-6 relative bg-white border-t border-border">
        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-textMain">Latest <span className="text-blue-600">Articles.</span></h2>
            <p className="text-textMuted mt-4 text-lg">Thoughts, learnings, and tutorials.</p>
          </div>
          
          <div className="space-y-6">
            {blogs.map((blog) => (
              <a key={blog.id} href={blog.medium_url} target="_blank" rel="noreferrer" className="group flex flex-col md:flex-row justify-between items-start md:items-center bg-white rounded-[24px] p-6 md:p-8 border border-border hover:shadow-xl hover:border-blue-200 transition-all duration-300 gap-6 cursor-pointer">
                
                <div className="flex-1">
                  {/* Underline reveal effect for blog title */}
                  <h3 className="text-xl md:text-2xl font-bold text-textMain mb-3 inline-block bg-left-bottom bg-gradient-to-r from-blue-600 to-blue-600 bg-[length:0%_2px] bg-no-repeat group-hover:bg-[length:100%_2px] transition-all duration-500 ease-out pb-1">
                    {blog.title}
                  </h3>
                  <p className="text-textMuted text-sm md:text-base leading-relaxed line-clamp-2">{blog.excerpt}</p>
                </div>
                
                <div className="flex flex-col items-start md:items-end gap-4 shrink-0 mt-4 md:mt-0">
                   <div className="flex items-center gap-2 text-textMuted font-mono">
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                     <p className="text-xs font-semibold uppercase tracking-wider">{blog.publish_date}</p>
                   </div>
                   
                   {/* Ikon Panah Baru yang Dijamin Tidak Error */}
                   <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-bgLight border border-border group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 transition-all duration-300">
                     <svg className="w-5 h-5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 7L7 17M17 7H8M17 7v9" />
                     </svg>
                   </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-10 border-t border-border bg-bgLight text-center">
        <p className="text-sm font-bold text-textMuted">&copy; {new Date().getFullYear()} Muhammad Maulana Khanif. All rights reserved.</p>
      </footer>
    </div>
  );
}