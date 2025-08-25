import { useState } from "react";
import { api } from "../lib/api";

export default function ChatPanel() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([]);
  const [loading, setLoading] = useState(false);

  async function send() {
    if (!input.trim()) return;
    const userMsg = { role: "user" as const, content: input };
    setMessages(m => [...m, userMsg]);
    setInput("");
    setLoading(true);
    try {
      const { data } = await api.post("/ai/chat", { prompt: userMsg.content });
      setMessages(m => [...m, { role: "assistant", content: data.answer }]);
    } catch (e: any) {
      setMessages(m => [...m, { role: "assistant", content: "Error contacting AI." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card p-4 h-80 flex flex-col">
      <div className="text-slate-700 font-semibold mb-2">AI Assistant</div>
      <div className="flex-1 overflow-auto space-y-2">
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "text-right" : ""}>
            <span className={`inline-block px-3 py-2 rounded-xl ${m.role === "user" ? "bg-indigo-100" : "bg-slate-100"}`}>
              {m.content}
            </span>
          </div>
        ))}
        {loading && <div className="text-slate-500 text-sm">Thinking...</div>}
      </div>
      <div className="mt-3 flex gap-2">
        <input
          className="flex-1 border rounded-xl px-3 py-2 outline-none focus:ring"
          placeholder="Ask anything about your data..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
        />
        <button onClick={send} className="px-4 py-2 rounded-xl bg-indigo-600 text-white">Send</button>
      </div>
    </div>
  );
}
