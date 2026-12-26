// ScrollToTopButton.js
import React, { useState, useEffect } from 'react';
import ChatbotWidget from './Chatbot/Chatbot';
import './ScrollToTopButton.css'; // Import the CSS file for styling

function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // OPEN WHATSAPP CHAT
  const openWhatsApp = () => {
    window.open("https://wa.me/917020615206", "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  return (
    <>
      <ChatbotWidget />
      {isVisible && (
        <div className="scroll-to-top">
          <button
            onClick={openWhatsApp}
            className="whatsapp-btn"
            aria-label="Chat on WhatsApp"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
              alt="WhatsApp"
              width={28}
              height={28}
              loading="lazy"
              decoding="async"
              className="whatsapp-icon"
            />
          </button>

          <button
            onClick={scrollToTop}
            className="scroll-to-top-button"
            aria-label="Scroll to top"
          >
            &#8679; {/* Up arrow icon */}
          </button>
        </div>
      )}
    </>
  );
}
export default ScrollToTopButton;
