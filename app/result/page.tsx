"use client";
import { useQuizStore } from "@/store/quizStore";
import { useRouter } from "next/navigation";
import { Trophy, RotateCcw, XCircle } from "lucide-react";

export default function ResultPage() {
  const { score, numQuestions, incorrectAttempts, reset } = useQuizStore();
  const router = useRouter();

  const handleRetry = () => {
    reset();
    router.push("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 via-pink-400 to-red-400 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md text-center space-y-6">
        {/* Header */}
        <div className="flex flex-col items-center gap-2">
          <Trophy className="w-16 h-16 text-yellow-500" />
          <h1 className="text-3xl font-extrabold text-gray-800">
            Quiz Completed 🎉
          </h1>
        </div>

        {/* Score Section */}
        <div className="bg-gray-100 p-6 rounded-xl">
          <p className="text-2xl font-semibold text-gray-700">
            Final Score:{" "}
            <span className="text-purple-600">
              {score} / {numQuestions}
            </span>
          </p>
          <p className="mt-2 flex items-center justify-center gap-2 text-red-500 font-medium">
            <XCircle className="w-5 h-5" />
            Incorrect Attempts: {incorrectAttempts}
          </p>
        </div>

        {/* Actions */}
        <div className="flex justify-center">
          <button
            onClick={handleRetry}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700 transition shadow-md"
          >
            <RotateCcw className="w-5 h-5" />
            Retry Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
