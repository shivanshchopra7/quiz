"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/utils/api";
import { useQuizStore } from "@/store/quizStore";

const subjects = [
  "Class 10 - English",
  "Class 10 - Mathematics",
  "Class 10 - Science",
  "Class 10 - Social Science",
];

export default function Home() {
  const [subject, setSubject] = useState(subjects[0]);
  const [numQ, setNumQ] = useState(5);
  const router = useRouter();
  const setQuiz = useQuizStore((s) => s.setQuiz);

  const startQuiz = async () => {
    const res = await api.post("/quizDetails", {
      examSubjectName: subject,
      numberOfQuestions: numQ,
    });

    setQuiz(subject, numQ, res.data.data.questions);
    router.push("/quiz");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-indigo-50 px-6">
      {/* Card Container */}
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md text-center border border-gray-100">
        <h1 className="text-4xl font-extrabold tracking-tight text-indigo-700 mb-2">
          Start Your Quiz
        </h1>
        <p className="text-gray-600 mb-8">
          Choose your subject and number of questions to begin.
        </p>

        {/* Subject Selector */}
        <div className="flex flex-col gap-4 mb-6">
          <div className="text-left">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Subject
            </label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              {subjects.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Number Selector */}
          <div className="text-left">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Number of Questions
            </label>
            <select
              value={numQ}
              onChange={(e) => setNumQ(Number(e.target.value))}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              {[5, 10, 15].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={startQuiz}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition-all"
        >
          🚀 Start Quiz
        </button>
      </div>
    </div>
  );
}
