import { Code2, FolderGit2, Trophy, Mail, ArrowUpRight } from "lucide-react";

const questions = [
  {
    icon: Code2,
    title: "Technical skills",
    description: "Explore my technical expertise",
    question: "What are Abhinash's technical skills?",
  },
  {
    icon: FolderGit2,
    title: "Projects",
    description: "Explore my projects and work",
    question: "Tell me about Abhinash's projects.",
  },
  {
    icon: Trophy,
    title: "Achievements",
    description: "Explore my accomplishments",
    question: "What are Abhinash's major achievements?",
  },
  {
    icon: Mail,
    title: "Contact",
    description: "Get in touch with me",
    question: "How can I contact Abhinash?",
  },
];

export default function SuggestedQuestions({ onSelect, disabled }) {
  return (
    <div className="suggestions-section">
      <div className="section-heading">
        <span>EXPLORE MY PORTFOLIO</span>
        <span className="suggestion-count">04 QUESTIONS</span>
      </div>

      <div className="suggestion-grid">
        {questions.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              className="suggestion-card"
              onClick={() => onSelect(item.question)}
              disabled={disabled}
            >
              <div className="suggestion-icon">
                <Icon size={19} />
              </div>

              <div className="suggestion-info">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <ArrowUpRight className="suggestion-arrow" size={17} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
