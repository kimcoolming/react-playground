import { useState } from "react";

function Accordion({ question, children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={isOpen ? "accordion active" : "accordion"}>
      <button
        type="button"
        className="accordion-header"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        {question}
        <span>{isOpen ? "−" : "+"}</span>
      </button>

      {isOpen && (
        <div className="accordion-body">
          {children}
        </div>
      )}
    </div>
  );
}

export default Accordion;