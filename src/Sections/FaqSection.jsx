import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What is BIFF?",
    a: "BIFF (Bhubaneswar International Film Festival) is a global film festival celebrating world cinema, Odia cinema, AI-driven filmmaking, cultural heritage, and creative innovation.",
  },
  {
    q: "Who can attend BIFF?",
    a: "Anyone — film lovers, students, filmmakers, industry professionals, and international visitors — can attend the festival as a registered delegate.",
  },
  {
    q: "How can I register as a delegate?",
    a: "You can register through the Delegate Registration Form on the official BIFF website.",
  },
  {
    q: "How can I submit my film?",
    a: "Films can be submitted via the BIFF Submission Form or through FilmFreeway.",
  },
  {
    q: "Where can I find the screening schedule?",
    a: "The screening schedule will be available under Program → Screening Schedule on the website before the festival begins.",
  },
  {
    q: "Do I need to register for workshops?",
    a: "Yes. Workshops have limited seats and require prior registration.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl text-amber-300 font-bold text-center mb-12">
          Frequently Asked Questions
        </h2>

        {faqs.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className="border border-white/20 rounded-xl mb-4 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full flex justify-between items-center px-6 py-4 text-left font-medium hover:bg-white/5 transition"
              >
                {item.q}
                <ChevronDown
                  className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isOpen && (
                <div className="px-6 pb-4 text-white/80">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}