// app/admin/page.tsx
"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function Admin() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [toastMsg, setToastMsg] = useState("");

  // Data States
  const [projects, setProjects] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<any[]>([]);

  // Form States Portfolio
  const [pTitle, setPTitle] = useState("");
  const [pImg, setPImg] = useState("");
  const [pTags, setPTags] = useState("");
  const [pDesc, setPDesc] = useState("");
  const [pLink, setPLink] = useState("");

  // Form States Blog
  const [bTitle, setBTitle] = useState("");
  const [bLink, setBLink] = useState("");
  const [bDate, setBDate] = useState("");
  const [bDesc, setBDesc] = useState("");

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      router.push("/login");
    } else {
      setLoading(false);
      fetchData(); // Fetch data jika sudah login
    }
  };

  const fetchData = async () => {
    const { data: projData } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
    const { data: blogData } = await supabase.from('blogs').select('*').order('created_at', { ascending: false });
    
    if (projData) setProjects(projData);
    if (blogData) setBlogs(blogData);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3000);
  };

  // --- ACTIONS PROJECT ---
  const submitProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("projects").insert([
      { title: pTitle, image_url: pImg, tech_stack: pTags, description: pDesc, source_link: pLink }
    ]);
    if (error) alert(error.message);
    else {
      showToast("Portfolio sequence initialized!");
      setPTitle(""); setPImg(""); setPTags(""); setPDesc(""); setPLink("");
      fetchData(); // Refresh list setelah insert
    }
  };

  const deleteProject = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) alert(error.message);
    else {
      showToast("Project deleted successfully!");
      fetchData(); // Refresh list setelah delete
    }
  };

  // --- ACTIONS BLOG ---
  const submitBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("blogs").insert([
      { title: bTitle, medium_url: bLink, publish_date: bDate, excerpt: bDesc }
    ]);
    if (error) alert(error.message);
    else {
      showToast("Knowledge transmission broadcasted!");
      setBTitle(""); setBLink(""); setBDate(""); setBDesc("");
      fetchData(); // Refresh list setelah insert
    }
  };

  const deleteBlog = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this transmission?")) return;
    const { error } = await supabase.from("blogs").delete().eq("id", id);
    if (error) alert(error.message);
    else {
      showToast("Transmission deleted successfully!");
      fetchData(); // Refresh list setelah delete
    }
  };

  if (loading) return <div className="min-h-screen bg-darkBg text-white flex items-center justify-center">Loading Secure Interface...</div>;

  return (
    <div className="bg-darkBg text-white font-sans min-h-screen flex flex-col relative overflow-x-hidden">
      <div className="cyber-grid"></div>
      
      <nav className="w-full z-50 bg-darkBg/80 backdrop-blur-xl border-b border-primary/20 p-4 flex justify-between">
        <h1 className="text-xl font-bold font-mono">SYS_ADMIN <span className="text-primary">TERMINAL</span></h1>
        <div className="flex gap-4">
          <button onClick={() => router.push('/')} className="text-textDim hover:text-primary font-mono text-xs uppercase transition">Return Main</button>
          <button onClick={handleLogout} className="text-red-500 hover:text-red-400 font-mono text-xs uppercase transition">Logout</button>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-12 max-w-7xl z-10 flex-grow">
        
        {/* --- FORM SECTION --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Portfolio Form */}
          <div className="bg-cardBg border border-primary/20 rounded-3xl p-6">
            <h3 className="text-xl font-bold font-mono text-primary mb-6">Deploy Portfolio</h3>
            <form onSubmit={submitProject} className="space-y-4">
              <input value={pTitle} onChange={e => setPTitle(e.target.value)} required placeholder="Project Title" className="cyber-input w-full p-3 rounded" />
              <input value={pImg} onChange={e => setPImg(e.target.value)} required type="url" placeholder="Image URL (KOSONGKAN JIKA TANPA GAMBAR)" className="cyber-input w-full p-3 rounded" />
              <input value={pTags} onChange={e => setPTags(e.target.value)} required placeholder="Tech Stack (Comma Separated)" className="cyber-input w-full p-3 rounded" />
              <textarea value={pDesc} onChange={e => setPDesc(e.target.value)} required rows={4} placeholder="Description" className="cyber-input w-full p-3 rounded resize-none" />
              <input value={pLink} onChange={e => setPLink(e.target.value)} required type="url" placeholder="Source Code Link" className="cyber-input w-full p-3 rounded" />
              <button type="submit" className="w-full bg-primary/10 hover:bg-primary text-primary hover:text-black border border-primary py-3 rounded uppercase font-bold transition">Initialize Deployment</button>
            </form>
          </div>

          {/* Blog Form */}
          <div className="bg-cardBg border border-secondary/20 rounded-3xl p-6">
            <h3 className="text-xl font-bold font-mono text-secondary mb-6">Transmit Knowledge</h3>
            <form onSubmit={submitBlog} className="space-y-4">
              <input value={bTitle} onChange={e => setBTitle(e.target.value)} required placeholder="Article Title" className="cyber-input cyber-input-secondary w-full p-3 rounded" />
              <input value={bLink} onChange={e => setBLink(e.target.value)} required type="url" placeholder="Medium URL" className="cyber-input cyber-input-secondary w-full p-3 rounded" />
              <input value={bDate} onChange={e => setBDate(e.target.value)} required type="date" className="cyber-input cyber-input-secondary w-full p-3 rounded" style={{ colorScheme: 'dark' }} />
              <textarea value={bDesc} onChange={e => setBDesc(e.target.value)} required rows={4} placeholder="Excerpt" className="cyber-input cyber-input-secondary w-full p-3 rounded resize-none" />
              <button type="submit" className="w-full bg-secondary/10 hover:bg-secondary text-secondary hover:text-black border border-secondary py-3 rounded uppercase font-bold transition">Broadcast Article</button>
            </form>
          </div>
        </div>

        {/* --- LIST & MANAGE SECTION --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Projects List */}
          <div className="bg-cardBg border border-primary/20 rounded-3xl p-6">
            <h3 className="text-xl font-bold font-mono text-primary mb-6">Manage Projects</h3>
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2" style={{ scrollbarWidth: 'thin', scrollbarColor: '#39ff14 transparent' }}>
              {projects.length === 0 ? (
                <p className="text-textDim text-sm font-mono">No projects deployed yet.</p>
              ) : (
                projects.map((p) => (
                  <div key={p.id} className="flex justify-between items-center p-4 border border-primary/10 bg-darkBg/50 rounded-lg hover:border-primary/30 transition">
                    <div className="overflow-hidden pr-4">
                      <h4 className="text-white font-bold text-sm truncate">{p.title}</h4>
                      <p className="text-textDim text-xs truncate font-mono mt-1">{p.tech_stack}</p>
                    </div>
                    <button onClick={() => deleteProject(p.id)} className="shrink-0 text-[10px] font-mono font-bold text-red-500 border border-red-500/30 hover:bg-red-500 hover:text-white px-3 py-1.5 rounded transition">
                      DELETE
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Blogs List */}
          <div className="bg-cardBg border border-secondary/20 rounded-3xl p-6">
            <h3 className="text-xl font-bold font-mono text-secondary mb-6">Manage Transmissions</h3>
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2" style={{ scrollbarWidth: 'thin', scrollbarColor: '#00cba9 transparent' }}>
              {blogs.length === 0 ? (
                <p className="text-textDim text-sm font-mono">No transmissions broadcasted yet.</p>
              ) : (
                blogs.map((b) => (
                  <div key={b.id} className="flex justify-between items-center p-4 border border-secondary/10 bg-darkBg/50 rounded-lg hover:border-secondary/30 transition">
                    <div className="overflow-hidden pr-4">
                      <h4 className="text-white font-bold text-sm truncate">{b.title}</h4>
                      <p className="text-textDim text-xs truncate font-mono mt-1">{b.publish_date}</p>
                    </div>
                    <button onClick={() => deleteBlog(b.id)} className="shrink-0 text-[10px] font-mono font-bold text-red-500 border border-red-500/30 hover:bg-red-500 hover:text-white px-3 py-1.5 rounded transition">
                      DELETE
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

      </main>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-10 right-10 z-50 bg-black border-l-4 border-primary p-4 rounded-lg shadow-[0_0_20px_rgba(57,255,20,0.2)]">
          <p className="text-white font-mono text-sm">{toastMsg}</p>
        </div>
      )}
    </div>
  );
}