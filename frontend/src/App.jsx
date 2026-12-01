import { useEffect, useRef, useState } from "react";
import { Sparkles, LoaderCircle, ArrowDown } from "lucide-react";

import Header from "./components/Header";
import ChatMessage from "./components/ChatMessage";
import ChatInput from "./components/ChatInput";
import SuggestedQuestions from "./components/SuggestedQuestions";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const welcomeMessage = {
  role: "assistant",
  content: `Hello! I'm Abhinash's AI portfolio assistant.

  I can help you explore his technical skills, projects, achievements, and background.

  What would you like to know?`,
};

function App() {
  const [messages, setMessages] = useState([welcomeMessage]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const messagesContainerRef = useRef(null);

  const [theme, setTheme] = useState(
    () => localStorage.getItem("foliox-theme") || "light",
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("foliox-theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((previous) => (previous === "light" ? "dark" : "light"));
  }

  useEffect(() => {
    const container = messagesContainerRef.current;

    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, loading]);

  async function sendMessage(question) {
    if (!question.trim() || loading) return;

    const history = messages
      .filter((message) => ["user", "assistant"].includes(message.role))
      .filter((message) => message !== welcomeMessage)
      .slice(-12)
      .map(({ role, content }) => ({ role, content }));

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        content: question,
      },
    ]);

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question,
          history,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));

        throw new Error(
          errorData.detail || `Request failed (${response.status})`,
        );
      }

      const data = await response.json();

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: data.answer,
        },
      ]);
    } catch (err) {
      setError(err.message || "Unable to connect to the server.");

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            "I'm sorry, I couldn't process your request. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function clearChat() {
    if (loading) return;

    setMessages([welcomeMessage]);
    setError("");
  }

  const hasConversation = messages.length > 1;

  return (
    <div className="app-container" data-theme={theme}>
      <Header onClear={clearChat} theme={theme} onToggleTheme={toggleTheme} />

      <main className="main-container">
        {!hasConversation && (
          <section className="welcome-section">
            <h1>
              Discover <span>Abhinash.</span>
              <br />
              Beyond the resume.
            </h1>

            <p className="welcome-description">
              Ask my AI assistant about my skills, projects, and experience to
              see how I can contribute to your team.
            </p>
          </section>
        )}

        <section className="chat-section">
          <div className="messages-container" ref={messagesContainerRef}>
            {messages.map((message, index) => (
              <ChatMessage key={index} message={message} />
            ))}

            {loading && (
              <div className="typing-indicator">
                <div className="avatar bot-avatar">
                  <Sparkles size={18} />
                </div>

                <div className="typing-content">
                  <span>FolioX Assistant is thinking</span>

                  <LoaderCircle size={17} className="spin-icon" />
                </div>
              </div>
            )}
          </div>

          {!hasConversation && (
            <SuggestedQuestions onSelect={sendMessage} disabled={loading} />
          )}

          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          <ChatInput onSend={sendMessage} loading={loading} />

          <p className="privacy-note">
            FolioX AI can make mistakes. Please verify important information.
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;
