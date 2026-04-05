import { supabase } from "@/lib/supabase";
import GuestbookForm from "./components/GuestbookForm";

type Message = {
  id: string;
  name: string;
  message: string;
  created_at: string;
};

async function getMessages(): Promise<Message[]> {
  const { data } = await supabase
    .from("messages")
    .select("*")
    .order("created_at", { ascending: false });

  return data || [];
}

export default async function Home() {
  const messages = await getMessages();

  return (
    <main className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-2xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-2">Guestbook</h1>
          <p className="text-gray-400">Leave a message for Patrick and the world to see.</p>
        </div>

        {/* Form */}
        <GuestbookForm />

        {/* Messages */}
        <ul className="mt-12 space-y-4">
          {messages.length === 0 && (
            <p className="text-gray-500 text-sm">No messages yet. Be the first!</p>
          )}
          {messages.map((msg) => (
            <li key={msg.id} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <p className="text-sm font-semibold text-white mb-1">{msg.name}</p>
              <p className="text-gray-300 text-sm leading-relaxed">{msg.message}</p>
              <p className="text-xs text-gray-600 mt-3">
                {new Date(msg.created_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}