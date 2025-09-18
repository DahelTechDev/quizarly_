import React, { useState, useEffect } from "react";
import {
  Play,
  ArrowRight,
  CheckCircle,
  XCircle,
  Home,
  RefreshCw,
  BookOpen,
} from "lucide-react";
import { getRandomQuestions, getQuestionSets } from "../../data/mockQuestions";

const QuizTaking = ({ onFinish, onBackToDashboard }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [quizStarted, setQuizStarted] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);
  const [quizSet, setQuizSet] = useState([]);
  const [reshuffleCount, setReshuffleCount] = useState(0);
  const [questionSets, setQuestionSets] = useState([]);

  // Initialize the quiz with question sets
  useEffect(() => {
    if (questionSets.length === 0) {
      const sets = getQuestionSets(5, 10); // 5 sets of 10 questions each
      setQuestionSets(sets);
      setQuizSet(sets[0]); // Start with the first set
    }
  }, [questionSets]);

  useEffect(() => {
    let timer;
    if (quizStarted && timeLeft > 0 && !showResults) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0 && !showResults) {
      handleNextQuestion();
    }
    return () => clearTimeout(timer);
  }, [timeLeft, quizStarted, showResults]);

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setTimeLeft(30);
  };

  const handleAnswerSelect = (index) => {
    setSelectedAnswer(index);
  };

  const handleNextQuestion = () => {
    const isCorrect = selectedAnswer === quizSet[currentQuestionIndex].correct;

    if (isCorrect) {
      setScore(score + 1);
    }

    // Record the answered question
    setAnsweredQuestions([
      ...answeredQuestions,
      {
        question: quizSet[currentQuestionIndex].question,
        selectedAnswer,
        correctAnswer: quizSet[currentQuestionIndex].correct,
        isCorrect,
        explanation: quizSet[currentQuestionIndex].explanation,
      },
    ]);

    if (currentQuestionIndex + 1 < quizSet.length) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setTimeLeft(30);
    } else {
      setShowResults(true);
    }
  };

  const tryAgain = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setTimeLeft(30);
    setQuizStarted(false);
    setShowResults(false);
    setAnsweredQuestions([]);
  };

  const tryAnotherQuiz = () => {
    if (reshuffleCount < 4) {
      // 0-indexed, so 4 means 5 total sets
      const nextSetIndex = reshuffleCount + 1;
      setCurrentQuestionIndex(0);
      setSelectedAnswer(null);
      setScore(0);
      setTimeLeft(30);
      setQuizStarted(false);
      setShowResults(false);
      setAnsweredQuestions([]);
      setQuizSet(questionSets[nextSetIndex]);
      setReshuffleCount(nextSetIndex);
    }
  };

  const goHome = () => {
    onBackToDashboard();
  };

  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
          <div className="text-center">
            <div className="text-6xl mb-4">🌍</div>
            <h1 className="text-2xl font-bold mb-2">General Knowledge Quiz</h1>
            <p className="text-gray-600 mb-6">
              Test your knowledge of the world!
            </p>
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Questions:</span> 10
                </div>
                <div>
                  <span className="font-medium">Time per Q:</span> 30s
                </div>
                <div>
                  <span className="font-medium">Difficulty:</span> Mixed
                </div>
                <div>
                  <span className="font-medium">Quiz Set:</span>{" "}
                  {reshuffleCount + 1}/5
                </div>
              </div>
            </div>
            <button
              onClick={handleStartQuiz}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all flex items-center justify-center"
            >
              <Play className="mr-2" size={20} />
              Start Quiz
            </button>
            <button
              onClick={onBackToDashboard}
              className="w-full mt-3 text-gray-600 hover:text-gray-800 py-2"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showResults) {
    const percentage = Math.round((score / quizSet.length) * 100);
    const points = score * 10;

    let resultEmoji, resultMessage;
    if (percentage >= 80) {
      resultEmoji = "🎉";
      resultMessage = "Excellent job!";
    } else if (percentage >= 60) {
      resultEmoji = "👏";
      resultMessage = "Good effort!";
    } else {
      resultEmoji = "🤔";
      resultMessage = "Keep practicing!";
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8 text-center">
              <div className="text-6xl mb-4">{resultEmoji}</div>
              <h1 className="text-3xl font-bold mb-2">Quiz Complete!</h1>
              <p className="text-xl opacity-90">{resultMessage}</p>
              <p className="mt-2">Quiz Set: {reshuffleCount + 1}/5</p>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-purple-50 p-6 rounded-xl text-center">
                  <div className="text-4xl font-bold text-purple-700 mb-2">
                    {percentage}%
                  </div>
                  <p className="text-gray-700">Score</p>
                </div>
                <div className="bg-green-50 p-6 rounded-xl text-center">
                  <div className="text-4xl font-bold text-green-700 mb-2">
                    {score}/{quizSet.length}
                  </div>
                  <p className="text-gray-700">Correct Answers</p>
                </div>
                <div className="bg-blue-50 p-6 rounded-xl text-center">
                  <div className="text-4xl font-bold text-blue-700 mb-2">
                    {points}
                  </div>
                  <p className="text-gray-700">Points Earned</p>
                </div>
              </div>

              <h2 className="text-xl font-bold mb-4">Question Review</h2>
              <div className="space-y-6 mb-8">
                {answeredQuestions.map((item, index) => (
                  <div
                    key={index}
                    className={`border-l-4 ${
                      item.isCorrect ? "border-green-500" : "border-red-500"
                    } bg-gray-50 p-4 rounded-r-lg`}
                  >
                    <p className="font-medium mb-2">{item.question}</p>
                    <div className="mb-2">
                      <p
                        className={`flex items-center ${
                          item.isCorrect ? "text-green-700" : "text-red-700"
                        }`}
                      >
                        {item.isCorrect ? (
                          <CheckCircle size={16} className="mr-2" />
                        ) : (
                          <XCircle size={16} className="mr-2" />
                        )}
                        Your answer:{" "}
                        {quizSet[index].options[item.selectedAnswer]}
                        {!item.isCorrect && (
                          <span className="ml-2 text-green-700">
                            (Correct:{" "}
                            {quizSet[index].options[item.correctAnswer]})
                          </span>
                        )}
                      </p>
                    </div>
                    <p className="text-sm text-gray-600">{item.explanation}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={tryAgain}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-lg font-semibold hover:shadow-lg transition-all flex-1 flex items-center justify-center"
                >
                  <RefreshCw className="mr-2" size={20} />
                  Try Again
                </button>
                <button
                  onClick={tryAnotherQuiz}
                  disabled={reshuffleCount >= 4}
                  className={`border-2 border-purple-300 text-purple-700 py-3 px-6 rounded-lg font-semibold hover:bg-purple-50 transition-all flex-1 ${
                    reshuffleCount >= 4 ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  <BookOpen className="mr-2 inline" size={20} />
                  Try Another Quiz
                </button>
                <button
                  onClick={goHome}
                  className="bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-200 transition-all flex-1 flex items-center justify-center"
                >
                  <Home className="mr-2" size={20} />
                  Go Home
                </button>
              </div>

              {reshuffleCount < 4 ? (
                <p className="text-gray-600 text-center mt-4">
                  You can try {4 - reshuffleCount} more quiz sets.
                </p>
              ) : (
                <p className="text-gray-600 text-center mt-4">
                  You've reached the maximum number of quiz sets for now.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = quizSet[currentQuestionIndex];

  // Show loading if questions aren't ready yet
  if (!currentQ) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-600 mb-4">
            Loading questions...
          </div>
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Quiz Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBackToDashboard}
                className="text-gray-600 hover:text-gray-800 flex items-center"
              >
                ← Back
              </button>
              <h1 className="text-xl font-bold">General Knowledge Quiz</h1>
            </div>
            <div
              className={`text-2xl font-bold ${
                timeLeft <= 10
                  ? "text-red-600 animate-pulse"
                  : "text-purple-600"
              }`}
            >
              {timeLeft}s
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>
              Question {currentQuestionIndex + 1} of {quizSet.length}
            </span>
            <span>Quiz Set: {reshuffleCount + 1}/5</span>
            <span>Score: {score}</span>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
            <div
              className="bg-purple-600 h-2 rounded-full transition-all duration-300"
              style={{
                width: `${
                  ((currentQuestionIndex + 1) / quizSet.length) * 100
                }%`,
              }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-8 text-center">
            {currentQ.question}
          </h2>

          <div className="space-y-4">
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={selectedAnswer !== null}
                className={`w-full text-left p-4 md:p-6 rounded-xl border-2 transition-all ${
                  selectedAnswer === index
                    ? "border-purple-500 bg-purple-50 shadow-md"
                    : "border-gray-200 hover:border-purple-300 hover:bg-purple-25"
                } ${
                  selectedAnswer !== null && index === currentQ.correct
                    ? "bg-green-50 border-green-500"
                    : ""
                }
                ${
                  selectedAnswer !== null &&
                  selectedAnswer === index &&
                  selectedAnswer !== currentQ.correct
                    ? "bg-red-50 border-red-500"
                    : ""
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedAnswer === index
                        ? "border-purple-500 bg-purple-500 text-white"
                        : "border-gray-300"
                    } ${
                      selectedAnswer !== null && index === currentQ.correct
                        ? "border-green-500 bg-green-500"
                        : ""
                    }
                  ${
                    selectedAnswer !== null &&
                    selectedAnswer === index &&
                    selectedAnswer !== currentQ.correct
                      ? "border-red-500 bg-red-500"
                      : ""
                  }`}
                  >
                    {selectedAnswer === index && (
                      <span className="text-xs font-bold">
                        {index === currentQ.correct ? "✓" : "✗"}
                      </span>
                    )}
                    {selectedAnswer !== null &&
                      index === currentQ.correct &&
                      selectedAnswer !== index && (
                        <span className="text-xs font-bold">✓</span>
                      )}
                  </div>
                  <span className="text-lg">{option}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="flex justify-between items-center mt-8">
            <div className="text-sm text-gray-500">
              {selectedAnswer === null
                ? "Select an answer to continue"
                : "Answer selected"}
            </div>
            <button
              onClick={handleNextQuestion}
              disabled={selectedAnswer === null}
              className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center ${
                selectedAnswer !== null
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg transform hover:scale-105"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {currentQuestionIndex + 1 === quizSet.length
                ? "Finish Quiz"
                : "Next Question"}
              <ArrowRight className="ml-2" size={20} />
            </button>
          </div>
        </div>

        {/* Explanation (shown after answer selection) */}
        {selectedAnswer !== null && (
          <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">
            <h3 className="font-bold text-lg mb-2">
              {selectedAnswer === currentQ.correct ? (
                <span className="text-green-600 flex items-center">
                  <CheckCircle className="mr-2" size={20} />
                  Correct!
                </span>
              ) : (
                <span className="text-red-600 flex items-center">
                  <XCircle className="mr-2" size={20} />
                  Incorrect
                </span>
              )}
            </h3>
            <p className="text-gray-700">{currentQ.explanation}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizTaking;
