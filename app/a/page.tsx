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
      router.push("/l");
    } else {
      setLoading(false);
      fetchData();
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
      showToast("Project deployed successfully!");
      setPTitle(""); setPImg(""); setPTags(""); setPDesc(""); setPLink("");
      fetchData();
    }
  };

  const deleteProject = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) alert(error.message);
    else {
      showToast("Project deleted successfully!");
      fetchData();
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
      showToast("Article broadcasted successfully!");
      setBTitle(""); setBLink(""); setBDate(""); setBDesc("");
      fetchData();
    }
  };

  const deleteBlog = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this article?")) return;
    const { error } = await supabase.from("blogs").delete().eq("id", id);
    if (error) alert(error.message);
    else {
      showToast("Article deleted successfully!");
      fetchData();
    }
  };

  if (loading) return <div className="min-h-screen bg-bgLight text-textMain flex items-center justify-center font-bold">Loading Secure Interface...</div>;

  return (
    <div className="bg-bgLight text-textMain font-sans min-h-screen flex flex-col relative overflow-x-hidden">
      
      {/* NAVBAR */}
      <nav className="w-full z-50 bg-white/80 backdrop-blur-md border-b border-border p-4 px-6 flex justify-between items-center sticky top-0 shadow-sm">
        <h1 className="text-xl font-black tracking-tight text-textMain">SYS_<span className="text-blue-600">ADMIN</span></h1>
        <div className="flex gap-4 items-center">
          <button onClick={() => router.push('/')} className="text-textMuted hover:text-blue-600 font-bold text-sm transition-colors">View Live Site</button>
          <span className="w-px h-4 bg-border"></span>
          <button onClick={handleLogout} className="text-red-500 hover:text-red-600 font-bold text-sm transition-colors">Logout</button>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-10 max-w-7xl z-10 flex-grow">
        
        {/* --- FORM SECTION --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Portfolio Form */}
          <div className="bg-white border border-border rounded-[24px] p-8 shadow-sm">
            <h3 className="text-2xl font-black text-textMain mb-6 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-600"></span>
              Deploy Portfolio
            </h3>
            <form onSubmit={submitProject} className="space-y-4">
              <input value={pTitle} onChange={e => setPTitle(e.target.value)} required placeholder="Project Title" className="w-full p-3.5 rounded-xl border border-border bg-bgLight focus:outline-none focus:border-blue-600 transition-colors" />
              <input value={pImg} onChange={e => setPImg(e.target.value)} required type="url" placeholder="Image URL (KOSONGKAN JIKA TANPA GAMBAR)" className="w-full p-3.5 rounded-xl border border-border bg-bgLight focus:outline-none focus:border-blue-600 transition-colors" />
              <input value={pTags} onChange={e => setPTags(e.target.value)} required placeholder="Tech Stack (Comma Separated)" className="w-full p-3.5 rounded-xl border border-border bg-bgLight focus:outline-none focus:border-blue-600 transition-colors" />
              <textarea value={pDesc} onChange={e => setPDesc(e.target.value)} required rows={4} placeholder="Description" className="w-full p-3.5 rounded-xl border border-border bg-bgLight focus:outline-none focus:border-blue-600 transition-colors resize-none" />
              <input value={pLink} onChange={e => setPLink(e.target.value)} required type="url" placeholder="Source Code Link" className="w-full p-3.5 rounded-xl border border-border bg-bgLight focus:outline-none focus:border-blue-600 transition-colors" />
              <button type="submit" className="w-full bg-textMain hover:bg-blue-600 text-white py-4 rounded-xl font-bold transition-colors mt-2">Initialize Deployment</button>
            </form>
          </div>

          {/* Blog Form */}
          <div className="bg-white border border-border rounded-[24px] p-8 shadow-sm">
            <h3 className="text-2xl font-black text-textMain mb-6 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-indigo-600"></span>
              Add New Article
            </h3>
            <form onSubmit={submitBlog} className="space-y-4">
              <input value={bTitle} onChange={e => setBTitle(e.target.value)} required placeholder="Article Title" className="w-full p-3.5 rounded-xl border border-border bg-bgLight focus:outline-none focus:border-indigo-600 transition-colors" />
              <input value={bLink} onChange={e => setBLink(e.target.value)} required type="url" placeholder="Medium URL" className="w-full p-3.5 rounded-xl border border-border bg-bgLight focus:outline-none focus:border-indigo-600 transition-colors" />
              {/* Note: Tidak perlu colorScheme dark lagi karena tema sudah light */}
              <input value={bDate} onChange={e => setBDate(e.target.value)} required type="date" className="w-full p-3.5 rounded-xl border border-border bg-bgLight focus:outline-none focus:border-indigo-600 transition-colors text-textMuted" />
              <textarea value={bDesc} onChange={e => setBDesc(e.target.value)} required rows={4} placeholder="Excerpt (Short Summary)" className="w-full p-3.5 rounded-xl border border-border bg-bgLight focus:outline-none focus:border-indigo-600 transition-colors resize-none" />
              <button type="submit" className="w-full bg-textMain hover:bg-indigo-600 text-white py-4 rounded-xl font-bold transition-colors mt-2">Publish Article</button>
            </form>
          </div>
        </div>

        {/* --- LIST & MANAGE SECTION --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Projects List */}
          <div className="bg-white border border-border rounded-[24px] p-8 shadow-sm">
            <h3 className="text-xl font-bold text-textMain mb-6">Manage Projects</h3>
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-3 custom-scrollbar">
              {projects.length === 0 ? (
                <p className="text-textMuted text-sm">No projects deployed yet.</p>
              ) : (
                projects.map((p) => (
                  <div key={p.id} className="flex justify-between items-center p-4 border border-border bg-bgLight/50 rounded-xl hover:bg-bgLight transition-colors">
                    <div className="overflow-hidden pr-4">
                      <h4 className="text-textMain font-bold text-base truncate">{p.title}</h4>
                      <p className="text-textMuted text-xs truncate mt-1 font-medium">{p.tech_stack}</p>
                    </div>
                    <button onClick={() => deleteProject(p.id)} className="shrink-0 text-xs font-bold text-red-600 bg-red-50 hover:bg-red-600 hover:text-white px-4 py-2 rounded-lg transition-colors">
                      Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Blogs List */}
          <div className="bg-white border border-border rounded-[24px] p-8 shadow-sm">
            <h3 className="text-xl font-bold text-textMain mb-6">Manage Articles</h3>
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-3 custom-scrollbar">
              {blogs.length === 0 ? (
                <p className="text-textMuted text-sm">No articles broadcasted yet.</p>
              ) : (
                blogs.map((b) => (
                  <div key={b.id} className="flex justify-between items-center p-4 border border-border bg-bgLight/50 rounded-xl hover:bg-bgLight transition-colors">
                    <div className="overflow-hidden pr-4">
                      <h4 className="text-textMain font-bold text-base truncate">{b.title}</h4>
                      <p className="text-textMuted text-xs truncate mt-1 font-medium">{b.publish_date}</p>
                    </div>
                    <button onClick={() => deleteBlog(b.id)} className="shrink-0 text-xs font-bold text-red-600 bg-red-50 hover:bg-red-600 hover:text-white px-4 py-2 rounded-lg transition-colors">
                      Delete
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
        <div className="fixed bottom-10 right-10 z-50 bg-white border border-blue-600 p-4 rounded-xl shadow-2xl animate__animated animate__fadeInUp">
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-6 h-6 bg-blue-100 text-blue-600 rounded-full">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
            </span>
            <p className="text-textMain font-bold text-sm">{toastMsg}</p>
          </div>
        </div>
      )}
    </div>
  );
}