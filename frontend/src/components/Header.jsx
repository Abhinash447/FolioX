import { Layers, Moon, Sun, RotateCcw } from "lucide-react";

export default function Header({ onClear, theme, onToggleTheme }) {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-icon">
          <img src="/portfolio.png" alt="FolioX Logo" />
        </div>

        <div>
          <h1>FolioX</h1>
          <p>AI Portfolio Assistant</p>
        </div>
      </div>

      <div className="header-actions">
        <div className="online-status">
          <span className="status-dot" />
          <span>AI Online</span>
        </div>

        {/* Theme Toggle */}
        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          title={
            theme === "light" ? "Switch to dark mode" : "Switch to light mode"
          }
          aria-label="Toggle theme"
        >
          {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
        </button>

        {/* New Chat */}
        <button
          className="clear-button"
          onClick={onClear}
          title="Start a new conversation"
          aria-label="Clear conversation"
        >
          <RotateCcw size={17} />
          <span>New chat</span>
        </button>
      </div>
    </header>
  );
}
