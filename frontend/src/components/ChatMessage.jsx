import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Bot, User } from "lucide-react";

export default function ChatMessage({ message }) {
  const isAssistant = message.role === "assistant";

  return (
    <div
      className={`message-row ${isAssistant ? "assistant-row" : "user-row"}`}
    >
      <div className={`avatar ${isAssistant ? "bot-avatar" : "user-avatar"}`}>
        {isAssistant ? <Bot size={19} /> : <User size={19} />}
      </div>

      <div className="message-content">
        <span className="message-author">
          {isAssistant ? "FolioX Assistant" : "You"}
        </span>

        <div
          className={`message-bubble ${
            isAssistant ? "assistant-bubble" : "user-bubble"
          }`}
        >
          {isAssistant ? (
            <div className="markdown-content">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.content}
              </ReactMarkdown>
            </div>
          ) : (
            <p>{message.content}</p>
          )}
        </div>
      </div>
    </div>
  );
}
