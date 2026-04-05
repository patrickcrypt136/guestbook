"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function GuestbookForm() {
  const [form, setForm] = useState({ name: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const router = useRouter();

  async function handleSubmit() {
    if (!form.name || !form.message) return;
    setStatus("loading");

    const { error } = await supabase.from("messages").insert([
      { name: form.name, message: form.message },
    ]);

    if (error) {
      setStatus("error");
    } else {
      setStatus("success");
      setForm({ name: "", message: "" });
      router.refresh();
    }
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col gap-4">
      <input
        type="text"
        placeholder="Your name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-gray-500"
      />
      <textarea
        placeholder="Leave a message..."
        rows={3}
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-gray-500 resize-none"
      />
      <button
        onClick={handleSubmit}
        disabled={status === "loading"}
        className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors"
      >
        {status === "loading" ? "Posting..." : "Sign Guestbook"}
      </button>
      {status === "success" && <p className="text-green-400 text-sm">Message posted!</p>}
      {status === "error" && <p className="text-red-400 text-sm">Something went wrong. Try again.</p>}
    </div>
  );
}