import React, { useState, useEffect, useRef } from "react";
import styles from "./Chatbot.module.css";

const API_URL = "https://pjsofttech.com/chatbot/api/message";
const LOGO_SRC = "/images/pj-chatbot-logo.webp";

const MAIN_MENU_OPTIONS = [
  "Software Solutions",
  "Services & Features",
  "Contact & Support",
  "Careers / Jobs",
  "FAQ's",
  "🏠 Main Menu",
  "❌ Exit",
];

const SYSTEM_OPTIONS = [
  "School Management System",
  "College Management System",
  "Academy Management System",
  "Institute / University Management System",
  "Company Management System",
  "🏠 Main Menu",
];

const SYSTEM_DESCRIPTIONS = {
  "School Management System":
    "School Management System\n\nManage academics, students, attendance, fees, communication and reports from one centralized school ERP platform.\n\nPlease choose a module to explore.\n\n💡 Tip: You can type 'Main Menu' at any time to go back.",
  "College Management System":
    "College Management System\n\nStreamline admissions, student records, examinations, fees and college administration with our integrated ERP.\n\nPlease choose a module to explore.\n\n💡 Tip: You can type 'Main Menu' at any time to go back.",
  "Academy Management System":
    "Academy Management System\n\nManage courses, batches, admissions, student progress and academic operations efficiently.\n\nPlease choose a module to explore.\n\n💡 Tip: You can type 'Main Menu' at any time to go back.",
  "Institute / University Management System":
    "Institute / University Management System\n\nCentralize departments, student records, academic operations and analytics in one integrated platform.\n\nPlease choose a module to explore.\n\n💡 Tip: You can type 'Main Menu' at any time to go back.",
  "Company Management System":
    "Company Management System\n\nImprove business productivity with CRM and ERP solutions for customers, HR, payroll, projects and operations.\n\nPlease choose a module to explore.\n\n💡 Tip: You can type 'Main Menu' at any time to go back.",
};

const SYSTEM_MODULES = [
  "Dashboard",
  "School",
  "Admissions",
  "Classrooms",
  "Attendance",
  "Fees",
  "Apps",
  "🏠 Main Menu",
  "❌ Exit",
];

/** Local fallback matching pjsofttech.com/chatbot when the remote API is unreachable. */
function getFallbackReply(text, prevState) {
  const lower = text.trim().toLowerCase();

  if (lower === "hi" || lower === "hello" || lower.includes("main menu")) {
    return {
      message:
        "Hi 👋 Welcome to PJSoftTech Pvt. Ltd.\n\nI'm PJBot, your virtual assistant. I can help you with:\n💻 Software Solutions\n⚙️ Services & Features\n📞 Contact & Support\n💼 Careers\n❓ Frequently Asked Questions\nPlease choose an option to continue.",
      options: MAIN_MENU_OPTIONS,
      state: { ...prevState, current_step: "MAIN_MENU" },
    };
  }

  if (lower.includes("exit") || text === "❌ Exit") {
    return {
      message: "Thank you for visiting PJSoftTech! Say 'hi' anytime to start again.",
      options: [],
      state: {},
    };
  }

  if (text === "Software Solutions" || text === "Services & Features") {
    return {
      message: "Please select the software solution you want to explore.",
      options: SYSTEM_OPTIONS,
      state: { ...prevState, current_step: "SYSTEM_SELECTION" },
    };
  }

  if (SYSTEM_DESCRIPTIONS[text]) {
    return {
      message: SYSTEM_DESCRIPTIONS[text],
      options: SYSTEM_MODULES,
      state: { ...prevState, current_step: "CATEGORY_SELECTION", selected_system: text },
    };
  }

  if (text === "Contact & Support" || lower.includes("contact") || lower.includes("support")) {
    return {
      message:
        "Contact & Support\n\n📧 Email: support@pjsofttech.com\n📞 Phone: (+91) 99235 70901 / 70206 15206\n🌐 Website: https://www.pjsofttech.com/contact-us",
      options: ["🏠 Main Menu", "❌ Exit"],
      state: { ...prevState, current_step: "CONTACT" },
    };
  }

  if (text === "Careers / Jobs" || lower.includes("career") || lower.includes("job")) {
    return {
      message:
        "Careers / Jobs\n\nExplore current openings and internship opportunities on our Careers page: /Career",
      options: ["🏠 Main Menu", "❌ Exit"],
      state: { ...prevState, current_step: "CAREERS" },
    };
  }

  if (text === "FAQ's" || lower.includes("faq")) {
    return {
      message:
        "Frequently Asked Questions\n\nPJSoftTech provides cloud & on-premise ERP and CRM platforms for Schools, Colleges, Academies, Universities and Companies.",
      options: ["Software Solutions", "Contact & Support", "🏠 Main Menu"],
      state: { ...prevState, current_step: "FAQ" },
    };
  }

  if (prevState?.current_step === "SYSTEM_SELECTION") {
    return {
      message: "Please select one of the options below. Otherwise go back to the main menu",
      options: SYSTEM_OPTIONS,
      state: prevState,
    };
  }

  return {
    message:
      "I'm PJSoftTech AI Assistant.\nSay 'hi' to proceed or choose an option below.",
    options: MAIN_MENU_OPTIONS,
    state: prevState,
  };
}

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "I'm PJSoftTech AI Assistant.\nSay 'hi' to proceed.",
    },
  ]);
  const [options, setOptions] = useState([]);
  const [chatState, setChatState] = useState({});
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const messagesRef = useRef(null);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  const sendMessage = async (overrideText) => {
    const text = (typeof overrideText === "string" ? overrideText : input).trim();
    if (!text || typing) return;

    setMessages((prev) => [...prev, { sender: "user", text }]);
    if (typeof overrideText !== "string") {
      setInput("");
    }
    setOptions([]);
    setTyping(true);

    let reply;
    try {
      const [res] = await Promise.all([
        fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text, state: chatState }),
        }),
        new Promise((resolve) => setTimeout(resolve, 1000)),
      ]);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      reply = await res.json();
    } catch {
      reply = getFallbackReply(text, chatState);
    }

    setTyping(false);
    setMessages((prev) => [
      ...prev,
      { sender: "bot", text: reply.message || "⚠️ Backend not reachable." },
    ]);
    setChatState(reply.state || {});
    setOptions(Array.isArray(reply.options) ? reply.options : []);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <>
      {!open && (
        <button
          id="chatLauncher"
          type="button"
          className={styles.chatLauncher}
          onClick={() => setOpen(true)}
          aria-label="Open PJSoftTech AI Assistant"
        >
          <img
            src={LOGO_SRC}
            alt="PJSoftTech AI Assistant"
            width={60}
            height={60}
            loading="lazy"
            decoding="async"
          />
        </button>
      )}

      {open && (
        <div id="chatbot" className={styles.chatbot}>
          <div className={styles.header}>
            <div className={styles.headerLogo}>
              <img
                width={30}
                height={30}
                loading="lazy"
                decoding="async"
                src={LOGO_SRC}
                alt="PJSoftTech AI Assistant"
              />
              <span>PJSoftTech AI Assistant</span>
            </div>
            <button
              id="minimizeBtn"
              type="button"
              className={styles.minimizeBtn}
              onClick={() => setOpen(false)}
              aria-label="Minimize PJSoftTech AI Assistant"
            >
              −
            </button>
          </div>

          <div id="messages" ref={messagesRef} className={styles.messages}>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={msg.sender === "user" ? styles.user : styles.bot}
              >
                {msg.text}
              </div>
            ))}
            {typing && (
              <div className={styles.typing} aria-label="Typing">
                <span />
                <span />
                <span />
              </div>
            )}
          </div>

          <div id="options" className={styles.options}>
            {options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => sendMessage(opt)}
              >
                {opt}
              </button>
            ))}
          </div>

          <div className={styles.inputArea}>
            <input
              id="userInput"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
            />
            <button
              type="button"
              className={styles.askBtn}
              onClick={() => sendMessage()}
            >
              Ask
            </button>
          </div>
        </div>
      )}
    </>
  );
}
