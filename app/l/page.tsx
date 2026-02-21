// app/login/page.tsx
"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    
    if (error) {
      alert("Login Gagal: " + error.message);
    } else {
      router.push("/a");
    }
  };

  return (
    <div className="min-h-screen bg-bgLight text-textMain flex items-center justify-center relative p-6">
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-blue-50/50 to-transparent -z-10"></div>
      
      <form onSubmit={handleLogin} className="bg-white p-8 md:p-10 rounded-[32px] border border-border shadow-2xl z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-textMain mb-2">Welcome Back</h2>
          <p className="text-textMuted text-sm">Please enter your credentials to access the admin dashboard.</p>
        </div>
        
        <div className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-textMuted uppercase tracking-wider mb-2 ml-1">Email Address</label>
            <input 
              type="email" required placeholder="admin@example.com"
              className="w-full p-4 rounded-xl border border-border bg-bgLight text-textMain focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-textMuted uppercase tracking-wider mb-2 ml-1">Password</label>
            <input 
              type="password" required placeholder="••••••••"
              className="w-full p-4 rounded-xl border border-border bg-bgLight text-textMain focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="w-full bg-textMain hover:bg-blue-600 text-white font-bold py-4 rounded-xl mt-4 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5">
            AUTHENTICATE
          </button>
        </div>
      </form>
    </div>
  );
}