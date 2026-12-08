"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPeserta() {
  const router = useRouter();
  const [selectedTeam, setSelectedTeam] = useState("1");

  const handleLogin = () => {
    // Simpan ID Kelompok ke Local Storage browser
    localStorage.setItem("activeTeamId", selectedTeam);
    
    // Arahkan ke halaman peserta
    router.push("/peserta");
  };

  return (
    <div className="fixed inset-0 bg-[#0b1120] flex items-center justify-center p-4">
      <div className="bg-slate-800 w-full max-w-sm rounded-3xl border border-slate-600 p-8 shadow-2xl">
        <h1 className="text-2xl font-extrabold text-white text-center mb-6">Pilih Kelompok</h1>
        
        <select 
          value={selectedTeam}
          onChange={(e) => setSelectedTeam(e.target.value)}
          className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl p-4 mb-6 outline-none focus:border-green-500 font-bold"
        >
          <option value="1">Kelompok 1 - Jahe</option>
          <option value="2">Kelompok 2 - Kunyit</option>
          <option value="3">Kelompok 3 - Temulawak</option>
          <option value="4">Kelompok 4 - Kencur</option>
        </select>

        <button 
          onClick={handleLogin}
          className="w-full bg-green-600 hover:bg-green-500 border-b-4 border-green-800 active:border-b-0 active:translate-y-1 text-white font-bold py-4 rounded-xl transition-all"
        >
          🚀 MASUK
        </button>
      </div>
    </div>
  );
}
