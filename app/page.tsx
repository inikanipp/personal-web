// // app/page.tsx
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
//     <div className="bg-darkBg text-white font-sans selection:bg-primary selection:text-black relative overflow-x-hidden">
//       <div className="cyber-grid"></div>
//       <div className="particles opacity-30"></div>
//       <div className="fixed top-[-20%] left-[-10%] w-[40%] h-[40%] bg-secondary rounded-full filter blur-[150px] opacity-20 animate-pulse-glow pointer-events-none"></div>
//       <div className="fixed bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-primary rounded-full filter blur-[150px] opacity-20 animate-pulse-glow pointer-events-none" style={{ animationDelay: '1.5s' }}></div>

//       {/* --- NAVBAR --- */}
//       <nav className="fixed top-0 w-full z-50 bg-darkBg/90 backdrop-blur-xl border-b border-primary/10 transition-all duration-300">
//         <div className="container mx-auto px-6 py-4 flex justify-between items-center max-w-6xl relative z-50">
          
//           <a href="#home" className="text-xl md:text-2xl font-extrabold tracking-tight cyber-glitch font-mono z-50">
//             Maulana<span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary"> K.</span>
//           </a>
          
//           <div className="hidden md:flex items-center space-x-8 font-semibold text-textDim text-xs uppercase tracking-[0.2em] font-mono">
//             <a href="#home" className="hover:text-primary transition-colors">Overview</a>
//             <a href="#skills" className="hover:text-primary transition-colors">Stack</a>
//             <a href="#porto" className="hover:text-primary transition-colors">Projects</a>
//           </div>

//           <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white hover:text-primary focus:outline-none z-50">
//             {isMenuOpen ? (
//               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
//             ) : (
//               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
//             )}
//           </button>
//         </div>

//         <div className={`md:hidden absolute top-full left-0 w-full bg-darkBg/95 backdrop-blur-xl border-b border-primary/10 transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
//           <div className="flex flex-col items-center space-y-6 py-8 font-mono text-lg">
//             <a href="#home" onClick={() => setIsMenuOpen(false)} className="text-textDim hover:text-primary tracking-widest uppercase transition-colors">Overview</a>
//             <a href="#skills" onClick={() => setIsMenuOpen(false)} className="text-textDim hover:text-primary tracking-widest uppercase transition-colors">Stack</a>
//             <a href="#porto" onClick={() => setIsMenuOpen(false)} className="text-textDim hover:text-primary tracking-widest uppercase transition-colors">Projects</a>
//           </div>
//         </div>
//       </nav>

//       {/* --- HERO SECTION --- */}
//       <section id="home" className="pt-28 md:pt-32 pb-16 md:pb-20 px-6 min-h-screen flex items-center relative overflow-hidden">
//         <div className="hidden md:block absolute top-40 right-[10%] w-32 h-32 border-2 border-primary/20 rounded-full animate-float-slow z-0"></div>

//         <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 relative z-10 mt-6 md:mt-0">
          
//           <div className="w-full md:w-1/2 animate__animated animate__fadeInUp md:animate__fadeInLeft text-center md:text-left relative z-10">
//             <div className="hidden md:block absolute -left-12 top-0 h-full w-[1px] bg-gradient-to-b from-primary via-secondary to-transparent opacity-50"></div>

//             <p className="text-primary font-mono font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase mb-4 text-[10px] md:text-xs flex items-center justify-center md:justify-start gap-2">
//               <span className="w-6 md:w-8 h-[1px] bg-primary hidden md:block"></span> Univ. Trunojoyo Madura
//             </p>
//             <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight cyber-glitch">
//               Muhammad <br className="hidden md:block" />
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-cyan filter drop-shadow-[0_0_15px_rgba(57,255,20,0.3)]">Maulana K.</span>
//             </h1>
//             <h2 className="text-lg md:text-2xl font-bold mt-4 text-white">Data Enthusiast & ML Student.</h2>
//             <p className="mt-4 md:mt-6 text-sm md:text-base text-textDim max-w-md mx-auto md:mx-0 leading-relaxed md:border-l-2 md:border-primary/20 md:pl-6">
//               Mahasiswa Sistem Informasi dan Data Enthusiast. Sangat antusias mengeksplorasi dunia Data Mining, Data Engineering, Visualisasi Data, dan sedang senang-senangnya belajar membangun model Machine Learning.
//             </p>
            
//             <div className="mt-8 md:mt-10 flex flex-col xl:flex-row gap-6 justify-center md:justify-start items-center">
//               <a href="#porto" className="w-[85%] sm:w-auto text-center group relative px-8 py-3.5 font-bold text-black overflow-hidden rounded-full">
//                 <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-secondary to-primary group-hover:opacity-80 transition"></span>
//                 <span className="relative flex items-center justify-center gap-2">Portofolio <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg></span>
//               </a>
              
//               <div className="flex gap-4">
//                 <a href="https://github.com/inikanipp" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-black hover:shadow-[0_0_15px_rgba(57,255,20,0.5)] transition-all">
//                   <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/></svg>
//                 </a>
//                 <a href="https://linkedin.com/in/YOUR_LINKEDIN" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-black hover:shadow-[0_0_15px_rgba(57,255,20,0.5)] transition-all">
//                   <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
//                 </a>
//                 <a href="https://instagram.com/YOUR_INSTAGRAM" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-black hover:shadow-[0_0_15px_rgba(57,255,20,0.5)] transition-all">
//                   <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
//                 </a>
//               </div>
//             </div>
//           </div>

//           <div className="hidden md:flex w-full md:w-1/2 justify-center animate__animated animate__fadeInRight relative">
//             <div className="absolute inset-0 md:translate-x-10 md:translate-y-10 bg-gradient-to-tr from-primary via-secondary to-cyan opacity-30 blur-[100px] rounded-full z-0"></div>
//             <div className="relative w-full max-w-[450px] h-[500px] z-10 mx-auto">
//               <img 
//                 src="/profile.png" 
//                 alt="Muhammad Maulana Khanif" 
//                 className="w-full h-full object-cover object-top image-fade-bottom filter drop-shadow-[0_0_20px_rgba(57,255,20,0.1)] hover:drop-shadow-[0_0_30px_rgba(0,203,169,0.3)] transition-all duration-700" 
//               />
//             </div>
//           </div>

//         </div>
//       </section>

//       {/* --- PROJECTS SECTION (MODERN CYBERPUNK - BUSIER) --- */}
//       <section id="porto" className="py-16 md:py-24 px-4 md:px-6 relative">
//         <div className="container mx-auto max-w-7xl relative z-10">
//           <div className="mb-10 md:mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-primary/10 pb-6"> 
//             <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">My <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Portfolio.</span></h2>
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
//             {projects.map((proj) => (
//               <div key={proj.id} className="group flex flex-col justify-between bg-[#070b07] rounded-[24px] p-8 transition-all duration-300 border border-white/5 hover:border-primary/40 hover:bg-[#0a110a] hover:shadow-[0_0_20px_rgba(57,255,20,0.05)]">
                
//                 <div className="mb-8">
//                   {/* Tags dengan Ikon Kecil */}
//                   <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-6">
//                     {proj.tech_stack.split(',').map((tech: string, i: number) => (
//                       <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] md:text-xs font-mono font-bold uppercase text-primary border border-primary/40 rounded-full tracking-widest bg-primary/5">
//                         <svg className="w-3 h-3 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path></svg>
//                         {tech.trim()}
//                       </span>
//                     ))}
//                   </div>
                  
//                   {/* Judul dengan Ikon Code */}
//                   <div className="flex items-start gap-3 mb-4">
//                     <svg className="w-6 h-6 text-primary shrink-0 mt-0.5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
//                     <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight group-hover:text-primary transition-colors">{proj.title}</h3>
//                   </div>
                  
//                   <p className="text-textDim text-sm leading-relaxed line-clamp-3 ml-9">{proj.description}</p>
//                 </div>

//                 <div className="mt-auto pt-5 border-t border-white/5 group-hover:border-primary/10 transition-colors ml-9">
//                   <a href={proj.source_link} target="_blank" className="inline-flex items-center gap-2 text-primary text-sm font-bold group-hover:text-white transition-colors">
//                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
//                     Source Code
//                   </a>
//                 </div>
                
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* --- BLOG SECTION (MODERN CYBERPUNK - BUSIER) --- */}
//       <section id="blog" className="py-16 md:py-24 px-4 md:px-6 relative overflow-hidden">
//         <div className="container mx-auto max-w-4xl relative z-10">
//           <div className="mb-10 md:mb-16 text-center">
//             <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Transmission.</span></h2>
//           </div>
          
//           <div className="space-y-4 md:space-y-6">
//             {blogs.map((blog) => (
//               <a key={blog.id} href={blog.medium_url} target="_blank" className="group flex flex-col justify-between bg-[#070b07] rounded-[24px] p-6 md:p-8 transition-all duration-300 border border-white/5 hover:border-secondary/40 hover:bg-[#0a110a] hover:-translate-x-2 hover:shadow-[0_0_20px_rgba(0,203,169,0.05)]">
                
//                 <div className="mb-6">
//                   {/* Judul dengan Ikon Dokumen */}
//                   <div className="flex items-start gap-4 mb-3">
//                     <svg className="w-7 h-7 text-secondary shrink-0 mt-0.5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg>
//                     <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight group-hover:text-secondary transition-colors">{blog.title}</h3>
//                   </div>
                  
//                   <p className="text-textDim text-sm md:text-base leading-relaxed line-clamp-2 ml-11">{blog.excerpt}</p>
//                 </div>
                
//                 <div className="flex justify-between items-center mt-auto pt-4 border-t border-white/5 group-hover:border-secondary/10 transition-colors ml-11">
//                    {/* Tanggal dengan Ikon Kalender */}
//                    <div className="flex items-center gap-2 text-secondary/60">
//                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
//                      <p className="text-xs font-mono uppercase tracking-widest">{blog.publish_date}</p>
//                    </div>

//                    <span className="inline-flex items-center gap-2 text-secondary text-sm font-bold group-hover:text-white transition-colors">
//                      Read Article
//                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
//                    </span>
//                 </div>
                
//               </a>
//             ))}
//           </div>
//         </div>
//       </section>

//       <footer className="py-10 border-t border-primary/10 text-center bg-black">
//         <p className="text-xs text-textDim">&copy; 2024 Muhammad Maulana Khanif.</p>
//       </footer>
//     </div>
//   );
// }



// app/page.tsx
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
    <div className="bg-darkBg text-white font-sans selection:bg-primary selection:text-black relative overflow-x-hidden">
      <div className="cyber-grid"></div>
      <div className="particles opacity-30"></div>
      <div className="fixed top-[-20%] left-[-10%] w-[40%] h-[40%] bg-secondary rounded-full filter blur-[150px] opacity-20 animate-pulse-glow pointer-events-none"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-primary rounded-full filter blur-[150px] opacity-20 animate-pulse-glow pointer-events-none" style={{ animationDelay: '1.5s' }}></div>

      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 w-full z-50 bg-darkBg/90 backdrop-blur-xl border-b border-primary/10 transition-all duration-300">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center max-w-6xl relative z-50">
          
          <a href="#home" className="text-xl md:text-2xl font-extrabold tracking-tight cyber-glitch font-mono z-50">
            Maulana<span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary"> K.</span>
          </a>
          
          <div className="hidden md:flex items-center space-x-8 font-semibold text-textDim text-xs uppercase tracking-[0.2em] font-mono">
            <a href="#home" className="hover:text-primary transition-colors">Overview</a>
            <a href="#skills" className="hover:text-primary transition-colors">Stack</a>
            <a href="#porto" className="hover:text-primary transition-colors">Projects</a>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white hover:text-primary focus:outline-none z-50">
            {isMenuOpen ? (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            ) : (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
            )}
          </button>
        </div>

        <div className={`md:hidden absolute top-full left-0 w-full bg-darkBg/95 backdrop-blur-xl border-b border-primary/10 transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-col items-center space-y-6 py-8 font-mono text-lg">
            <a href="#home" onClick={() => setIsMenuOpen(false)} className="text-textDim hover:text-primary tracking-widest uppercase transition-colors">Overview</a>
            <a href="#skills" onClick={() => setIsMenuOpen(false)} className="text-textDim hover:text-primary tracking-widest uppercase transition-colors">Stack</a>
            <a href="#porto" onClick={() => setIsMenuOpen(false)} className="text-textDim hover:text-primary tracking-widest uppercase transition-colors">Projects</a>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="pt-28 md:pt-32 pb-16 md:pb-20 px-6 min-h-screen flex items-center relative overflow-hidden">
        <div className="hidden md:block absolute top-40 right-[10%] w-32 h-32 border-2 border-primary/20 rounded-full animate-float-slow z-0"></div>

        <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 relative z-10 mt-6 md:mt-0">
          
          <div className="w-full md:w-1/2 animate__animated animate__fadeInUp md:animate__fadeInLeft text-center md:text-left relative z-10">
            <div className="hidden md:block absolute -left-12 top-0 h-full w-[1px] bg-gradient-to-b from-primary via-secondary to-transparent opacity-50"></div>

            <p className="text-primary font-mono font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase mb-4 text-[10px] md:text-xs flex items-center justify-center md:justify-start gap-2">
              <span className="w-6 md:w-8 h-[1px] bg-primary hidden md:block"></span> Univ. Trunojoyo Madura
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight cyber-glitch">
              Muhammad <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-cyan filter drop-shadow-[0_0_15px_rgba(57,255,20,0.3)]">Maulana K.</span>
            </h1>
            <h2 className="text-lg md:text-2xl font-bold mt-4 text-white">Data Enthusiast & ML Student.</h2>
            <p className="mt-4 md:mt-6 text-sm md:text-base text-textDim max-w-md mx-auto md:mx-0 leading-relaxed md:border-l-2 md:border-primary/20 md:pl-6">
              Mahasiswa Sistem Informasi dan Data Enthusiast. Sangat antusias mengeksplorasi dunia Data Mining, Data Engineering, Visualisasi Data, dan sedang senang-senangnya belajar membangun model Machine Learning.
            </p>
            
            <div className="mt-8 md:mt-10 flex flex-col xl:flex-row gap-6 justify-center md:justify-start items-center">
              <a href="#porto" className="w-[85%] sm:w-auto text-center group relative px-8 py-3.5 font-bold text-black overflow-hidden rounded-full">
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-secondary to-primary group-hover:opacity-80 transition"></span>
                <span className="relative flex items-center justify-center gap-2">
                  View Projects 
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </span>
              </a>
              
              <div className="flex gap-4">
                <a href="https://github.com/inikanipp" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-black hover:shadow-[0_0_15px_rgba(57,255,20,0.5)] transition-all">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/></svg>
                </a>
                <a href="https://linkedin.com/in/YOUR_LINKEDIN" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-black hover:shadow-[0_0_15px_rgba(57,255,20,0.5)] transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="https://instagram.com/YOUR_INSTAGRAM" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-black hover:shadow-[0_0_15px_rgba(57,255,20,0.5)] transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </div>
            </div>
          </div>

          <div className="hidden md:flex w-full md:w-1/2 justify-center animate__animated animate__fadeInRight relative">
            <div className="absolute inset-0 md:translate-x-10 md:translate-y-10 bg-gradient-to-tr from-primary via-secondary to-cyan opacity-30 blur-[100px] rounded-full z-0"></div>
            <div className="relative w-full max-w-[450px] h-[500px] z-10 mx-auto">
              <img 
                src="/profile.png" 
                alt="Muhammad Maulana Khanif" 
                className="w-full h-full object-cover object-top image-fade-bottom filter drop-shadow-[0_0_20px_rgba(57,255,20,0.1)] hover:drop-shadow-[0_0_30px_rgba(0,203,169,0.3)] transition-all duration-700" 
              />
            </div>
          </div>

        </div>
      </section>

      {/* --- SKILLS / STACK SECTION --- */}
      <section id="skills" className="py-16 md:py-20 relative overflow-hidden border-y border-white/5 bg-[#0a110a]/80 backdrop-blur-md">
        <div className="container mx-auto max-w-5xl px-4 md:px-6 text-center relative z-10">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-8 md:mb-12 tracking-tight">
            Languages & Tools I Have <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Placed My Hands On</span>
          </h2>
          
          {/* Di sini kita gunakan font-poppins, font-semibold, dan tracking yang pas */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 font-poppins font-semibold tracking-wide text-xs md:text-sm">
            <span className="px-5 py-2.5 border border-primary/40 bg-primary/10 text-primary rounded-full hover:bg-primary hover:text-black hover:shadow-[0_0_20px_rgba(57,255,20,0.4)] cursor-crosshair transition-all duration-300">Python</span>
            <span className="px-5 py-2.5 border border-secondary/40 bg-secondary/10 text-secondary rounded-full hover:bg-secondary hover:text-black hover:shadow-[0_0_20px_rgba(0,203,169,0.4)] cursor-crosshair transition-all duration-300">Pandas</span>
            <span className="px-5 py-2.5 border border-cyan/40 bg-cyan/10 text-cyan rounded-full hover:bg-cyan hover:text-black hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] cursor-crosshair transition-all duration-300">Numpy</span>
            <span className="px-5 py-2.5 border border-orange-500/40 bg-orange-500/10 text-orange-400 rounded-full hover:bg-orange-500 hover:text-black hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] cursor-crosshair transition-all duration-300">Matplotlib</span>
            <span className="px-5 py-2.5 border border-yellow-500/40 bg-yellow-500/10 text-yellow-400 rounded-full hover:bg-yellow-500 hover:text-black hover:shadow-[0_0_20px_rgba(234,179,8,0.4)] cursor-crosshair transition-all duration-300">Scikit-Learn</span>
            <span className="px-5 py-2.5 border border-blue-400/40 bg-blue-400/10 text-blue-400 rounded-full hover:bg-blue-400 hover:text-black hover:shadow-[0_0_20px_rgba(96,165,250,0.4)] cursor-crosshair transition-all duration-300">Polars</span>
            <span className="px-5 py-2.5 border border-teal-500/40 bg-teal-500/10 text-teal-400 rounded-full hover:bg-teal-500 hover:text-black hover:shadow-[0_0_20px_rgba(20,184,166,0.4)] cursor-crosshair transition-all duration-300">FastAPI</span>
            <span className="px-5 py-2.5 border border-indigo-500/40 bg-indigo-500/10 text-indigo-400 rounded-full hover:bg-indigo-500 hover:text-white hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] cursor-crosshair transition-all duration-300">PostgreSQL</span>
            <span className="px-5 py-2.5 border border-blue-600/40 bg-blue-600/10 text-blue-500 rounded-full hover:bg-blue-600 hover:text-white hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] cursor-crosshair transition-all duration-300">MySQL</span>
            <span className="px-5 py-2.5 border border-orange-600/40 bg-orange-600/10 text-orange-500 rounded-full hover:bg-orange-600 hover:text-white hover:shadow-[0_0_20px_rgba(234,88,12,0.4)] cursor-crosshair transition-all duration-300">HTML5 & CSS3</span>
            <span className="px-5 py-2.5 border border-cyan-400/40 bg-cyan-400/10 text-cyan-300 rounded-full hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] cursor-crosshair transition-all duration-300">TailwindCSS</span>
            <span className="px-5 py-2.5 border border-pink-500/40 bg-pink-500/10 text-pink-400 rounded-full hover:bg-pink-500 hover:text-white hover:shadow-[0_0_20px_rgba(236,72,153,0.4)] cursor-crosshair transition-all duration-300">Figma</span>
            <span className="px-5 py-2.5 border border-orange-600/40 bg-orange-600/10 text-orange-500 rounded-full hover:bg-orange-600 hover:text-white hover:shadow-[0_0_20px_rgba(234,88,12,0.4)] cursor-crosshair transition-all duration-300">Blender</span>
          </div>
        </div>
      </section>

      {/* --- PROJECTS SECTION (MODERN CYBERPUNK - BUSIER) --- */}
      <section id="porto" className="py-16 md:py-24 px-4 md:px-6 relative">
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="mb-10 md:mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-primary/10 pb-6"> 
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">My <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Portfolio.</span></h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {projects.map((proj) => (
              <div key={proj.id} className="group flex flex-col justify-between bg-[#070b07] rounded-[24px] p-8 transition-all duration-300 border border-white/5 hover:border-primary/40 hover:bg-[#0a110a] hover:shadow-[0_0_20px_rgba(57,255,20,0.05)]">
                
                <div className="mb-8">
                  {/* Tags dengan Ikon Kecil */}
                  <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-6">
                    {proj.tech_stack.split(',').map((tech: string, i: number) => (
                      <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] md:text-xs font-mono font-bold uppercase text-primary border border-primary/40 rounded-full tracking-widest bg-primary/5">
                        <svg className="w-3 h-3 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path></svg>
                        {tech.trim()}
                      </span>
                    ))}
                  </div>
                  
                  {/* Judul dengan Ikon Code */}
                  <div className="flex items-start gap-3 mb-4">
                    <svg className="w-6 h-6 text-primary shrink-0 mt-0.5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                    <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight group-hover:text-primary transition-colors">{proj.title}</h3>
                  </div>
                  
                  <p className="text-textDim text-sm leading-relaxed line-clamp-3 ml-9">{proj.description}</p>
                </div>

                <div className="mt-auto pt-5 border-t border-white/5 group-hover:border-primary/10 transition-colors ml-9">
                  <a href={proj.source_link} target="_blank" className="inline-flex items-center gap-2 text-primary text-sm font-bold group-hover:text-white transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                    Source Code
                  </a>
                </div>
                
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- BLOG SECTION (MODERN CYBERPUNK - BUSIER) --- */}
      <section id="blog" className="py-16 md:py-24 px-4 md:px-6 relative overflow-hidden">
        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="mb-10 md:mb-16 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Transmission.</span></h2>
          </div>
          
          <div className="space-y-4 md:space-y-6">
            {blogs.map((blog) => (
              <a key={blog.id} href={blog.medium_url} target="_blank" className="group flex flex-col justify-between bg-[#070b07] rounded-[24px] p-6 md:p-8 transition-all duration-300 border border-white/5 hover:border-secondary/40 hover:bg-[#0a110a] hover:-translate-x-2 hover:shadow-[0_0_20px_rgba(0,203,169,0.05)]">
                
                <div className="mb-6">
                  {/* Judul dengan Ikon Dokumen */}
                  <div className="flex items-start gap-4 mb-3">
                    <svg className="w-7 h-7 text-secondary shrink-0 mt-0.5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg>
                    <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight group-hover:text-secondary transition-colors">{blog.title}</h3>
                  </div>
                  
                  <p className="text-textDim text-sm md:text-base leading-relaxed line-clamp-2 ml-11">{blog.excerpt}</p>
                </div>
                
                <div className="flex justify-between items-center mt-auto pt-4 border-t border-white/5 group-hover:border-secondary/10 transition-colors ml-11">
                   {/* Tanggal dengan Ikon Kalender */}
                   <div className="flex items-center gap-2 text-secondary/60">
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                     <p className="text-xs font-mono uppercase tracking-widest">{blog.publish_date}</p>
                   </div>

                   <span className="inline-flex items-center gap-2 text-secondary text-sm font-bold group-hover:text-white transition-colors">
                     Read Article
                     <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                   </span>
                </div>
                
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-10 border-t border-primary/10 text-center bg-black">
        <p className="text-xs text-textDim">&copy; 2024 Muhammad Maulana Khanif.</p>
      </footer>
    </div>
  );
}