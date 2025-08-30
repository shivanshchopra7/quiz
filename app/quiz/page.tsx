"use client";
import { useRouter } from "next/navigation";
import { useQuizStore } from "@/store/quizStore";
import { useEffect, useState } from "react";
import { CheckCircle, XCircle, Clock } from "lucide-react";

export default function QuizPage() {
  const { questions, current, answer, next, numQuestions } = useQuizStore();
  const router = useRouter();
  const q = questions[current];

  const [feedback, setFeedback] = useState<null | "correct" | "incorrect">(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [time, setTime] = useState(0);

  // Reset timer each time a new question loads
  useEffect(() => {
    setTime(0);
    const timer = setInterval(() => setTime((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, [current]);

  if (!q) return <p>No quiz loaded</p>;

  const handleAnswer = (optionId: string) => {
    const correctOptionId = q.questionInfo.option;
    setSelected(optionId);

    if (optionId === correctOptionId) {
      answer(true);
      setFeedback("correct");
      setTimeout(() => {
        if (current + 1 < numQuestions) {
          next();
          setFeedback(null);
          setSelected(null);
        } else {
          router.push("/result");
        }
      }, 1000);
    } else {
      answer(false);
      setFeedback("incorrect");
    }
  };

  const progressPercent = ((current + 1) / numQuestions) * 100;

 return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
    <div className="w-full max-w-2xl p-6 bg-white rounded-2xl shadow-xl">
      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex justify-between items-center text-sm font-medium text-gray-700 mb-1">
          <span>
            Question {current + 1} of {numQuestions}
          </span>
          <span>{Math.round(progressPercent)}%</span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-2 bg-indigo-500 transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>

      {/* Timer */}
      <div className="flex items-center gap-2 text-gray-600 text-sm mb-4">
        <Clock className="w-4 h-4" />
        <span>Time: {time}s</span>
      </div>

      {/* Question */}
      <h2 className="text-xl font-semibold text-gray-900 mb-4">{q.text}</h2>

      {/* Options */}
      <div className="flex flex-col gap-3">
        {q.optionOrdering.map((o) => {
          const isSelected = selected === o._id;
          const isCorrect = feedback === "correct" && isSelected;
          const isIncorrect = feedback === "incorrect" && isSelected;

          return (
            <button
              key={o._id}
              onClick={() => handleAnswer(o._id)}
              disabled={feedback === "correct"} // lock after correct
              className={`flex items-center gap-3 px-4 py-3 rounded-lg border text-left transition-all duration-200 shadow-sm
                ${
                  isCorrect
                    ? "bg-green-100 border-green-500 text-green-800"
                    : isIncorrect
                    ? "bg-red-100 border-red-500 text-red-800"
                    : "bg-white hover:bg-indigo-50 border-gray-300 text-gray-700"
                }`}
            >
              {isCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
              {isIncorrect && <XCircle className="w-5 h-5 text-red-600" />}
              <span>{o.text}</span>
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      {feedback === "correct" && (
        <p className="mt-4 text-green-700 font-semibold flex items-center gap-2">
          <CheckCircle className="w-5 h-5" /> Correct! 🎉
        </p>
      )}
      {feedback === "incorrect" && (
        <p className="mt-4 text-red-700 font-semibold flex items-center gap-2">
          <XCircle className="w-5 h-5" /> Try again!
        </p>
      )}
    </div>
  </div>
);

}
