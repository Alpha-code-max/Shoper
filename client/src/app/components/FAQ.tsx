"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "Can I start with the Free plan and upgrade later?",
    answer:
      "Absolutely! Start free to explore all the essential features, and upgrade anytime to access Pro or Premium plans for advanced functionality.",
  },
  {
    question: "Is my data safe and private?",
    answer:
      "Yes! All data is encrypted in transit and at rest. You have full ownership and control, plus optional cloud backup with Pro & Premium plans.",
  },
  {
    question: "Can I use this app on multiple devices?",
    answer:
      "Multi-device sync is available with the Premium plan. The Free plan is device-local only, while Pro offers cloud backup for smooth migration.",
  },
  {
    question: "Do I need any technical knowledge to start?",
    answer:
      "Not at all! Our platform is designed for entrepreneurs of all levels. The intuitive interface requires zero coding or IT experience.",
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer:
      "Yes, you can cancel anytime without penalty. Your data remains secure, and you can export it at any time.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="max-w-5xl mx-auto py-5 sm:py-32 px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl sm:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          Everything you need to know about our platform, plans, and features.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div
            key={i}
            className="bg-white/80 dark:bg-zinc-800/80 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-700 shadow-sm transition-all duration-300 hover:shadow-lg"
          >
            <button
              className="flex justify-between w-full text-left font-semibold text-zinc-900 dark:text-white text-lg"
              onClick={() => toggleIndex(i)}
            >
              {faq.question}
              {openIndex === i ? (
                <ChevronUp className="w-5 h-5" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )}
            </button>
            {openIndex === i && (
              <p className="mt-4 text-zinc-600 dark:text-zinc-300">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
