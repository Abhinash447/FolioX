import { useState } from "react";
import { Send } from "lucide-react";

export default function ChatInput({ onSend, loading }) {
  const [value, setValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const message = value.trim();

    if (!message || loading) return;

    onSend(message);
    setValue("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  }

  return (
    <form className="chat-input-wrapper" onSubmit={handleSubmit}>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask anything about Abhinash..."
        rows={1}
        disabled={loading}
        aria-label="Your message"
      />

      <button
        type="submit"
        disabled={!value.trim() || loading}
        aria-label="Send message"
        className="send-button"
      >
        <Send size={18} />
      </button>
    </form>
  );
}
