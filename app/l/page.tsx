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
      router.push("/admin");
    }
  };

  return (
    <div className="min-h-screen bg-darkBg text-white flex items-center justify-center relative">
      <div className="cyber-grid"></div>
      <form onSubmit={handleLogin} className="bg-cardBg p-8 rounded-2xl border border-primary/20 z-10 w-full max-w-md">
        <h2 className="text-2xl font-mono font-bold text-primary mb-6 text-center">SYS_ADMIN LOGIN</h2>
        <div className="space-y-4">
          <input 
            type="email" required placeholder="Email"
            className="cyber-input w-full p-3 rounded"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input 
            type="password" required placeholder="Password"
            className="cyber-input w-full p-3 rounded"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="w-full bg-primary/20 hover:bg-primary text-primary hover:text-black border border-primary font-mono py-3 rounded mt-4 transition-all">
            AUTHENTICATE
          </button>
        </div>
      </form>
    </div>
  );
}