import React, { useState } from "react";

const FAQPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What is epilepsy?",
      answer:
        "Epilepsy is a neurological disorder characterized by recurrent seizures caused by abnormal electrical activity in the brain. It can affect people of all ages.",
    },
    {
      question: "What causes epilepsy?",
      answer:
        "Common causes include genetic factors, brain injuries, infections, stroke, or developmental disorders. In many cases, the exact cause remains unknown.",
    },
    {
      question: "What are the symptoms of epilepsy?",
      answer:
        "Symptoms vary, but may include sudden convulsions, loss of awareness, staring spells, confusion, or unusual sensations depending on the type of seizure.",
    },
    {
      question: "How is epilepsy diagnosed?",
      answer:
        "Doctors diagnose epilepsy through medical history, neurological exams, and tests like EEG (electroencephalogram), MRI, or CT scans to detect brain abnormalities.",
    },
    {
      question: "Can epilepsy be treated or cured?",
      answer:
        "While there is no universal cure, epilepsy can often be managed effectively through medications, surgery, or lifestyle adjustments that reduce seizure frequency.",
    },
    {
      question: "Can people with epilepsy live a normal life?",
      answer:
        "Yes. With proper treatment and care, most people with epilepsy lead full and active lives. It’s important to follow medical advice and avoid known seizure triggers.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 flex flex-col items-center justify-center px-4 py-10">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-3xl">
        <h1 className="text-4xl font-extrabold text-gray-800 text-center mb-6">
          Epilepsy – Frequently Asked Questions
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Learn more about epilepsy, its symptoms, and how it can be managed.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center px-5 py-4 text-left"
              >
                <span className="font-semibold text-gray-800">{faq.question}</span>
                <span className="text-indigo-600 text-2xl font-bold">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <div className="px-5 pb-4 text-gray-600 border-t border-gray-100">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
