import React, { useState } from "react";
import { PlusCircle, Brain, Zap } from "lucide-react";

const CreateQuizPage = ({ onPageChange, user }) => {
  const [quizData, setQuizData] = useState({
    title: "",
    description: "",
    category: "Tech",
    difficulty: "Medium",
    visibility: "Public",
    reward: "",
    questions: [
      {
        question: "",
        options: ["", "", "", ""],
        correct: 0,
        type: "multiple-choice",
      },
    ],
  });

  const [showAIAssist, setShowAIAssist] = useState(false);

  const handleAddQuestion = () => {
    setQuizData({
      ...quizData,
      questions: [
        ...quizData.questions,
        {
          question: "",
          options: ["", "", "", ""],
          correct: 0,
          type: "multiple-choice",
        },
      ],
    });
  };

  const handleQuestionChange = (index, field, value) => {
    const updatedQuestions = [...quizData.questions];
    updatedQuestions[index] = { ...updatedQuestions[index], [field]: value };
    setQuizData({ ...quizData, questions: updatedQuestions });
  };

  const handleOptionChange = (questionIndex, optionIndex, value) => {
    const updatedQuestions = [...quizData.questions];
    updatedQuestions[questionIndex].options[optionIndex] = value;
    setQuizData({ ...quizData, questions: updatedQuestions });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      "Quiz created successfully! (In a real app, this would save to the database)"
    );
    if (user?.type === "organization") {
      onPageChange("orgDashboard");
    } else {
      onPageChange("dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-2xl p-6 mb-8">
          <h1 className="text-2xl font-bold mb-2">📝 Create New Quiz</h1>
          <p className="opacity-90">Build an engaging quiz for your audience</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">Quiz Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quiz Title
                </label>
                <input
                  type="text"
                  value={quizData.title}
                  onChange={(e) =>
                    setQuizData({ ...quizData, title: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Enter quiz title"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={quizData.category}
                  onChange={(e) =>
                    setQuizData({ ...quizData, category: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="Tech">Tech</option>
                  <option value="Science">Science</option>
                  <option value="History">History</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Business">Business</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Difficulty
                </label>
                <select
                  value={quizData.difficulty}
                  onChange={(e) =>
                    setQuizData({ ...quizData, difficulty: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Visibility
                </label>
                <select
                  value={quizData.visibility}
                  onChange={(e) =>
                    setQuizData({ ...quizData, visibility: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="Public">Public</option>
                  <option value="Organization Only">Organization Only</option>
                  <option value="Invite Only">Invite Only</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={quizData.description}
                  onChange={(e) =>
                    setQuizData({ ...quizData, description: e.target.value })
                  }
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Describe what this quiz is about..."
                />
              </div>

              {user?.type === "organization" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reward (Optional)
                  </label>
                  <input
                    type="text"
                    value={quizData.reward}
                    onChange={(e) =>
                      setQuizData({ ...quizData, reward: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="e.g., $10 gift card, Badge, etc."
                  />
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">🤖 AI Assistant</h2>
              <button
                type="button"
                onClick={() => setShowAIAssist(!showAIAssist)}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all"
              >
                {showAIAssist ? "Hide" : "Show"} AI Tools
              </button>
            </div>

            {showAIAssist && (
              <div className="space-y-4 p-4 bg-purple-50 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    type="button"
                    className="flex items-center justify-center space-x-2 p-4 bg-white border-2 border-purple-300 rounded-lg hover:bg-purple-50 transition-colors"
                  >
                    <Brain size={24} />
                    <span>Generate Questions from Text</span>
                  </button>

                  <button
                    type="button"
                    className="flex items-center justify-center space-x-2 p-4 bg-white border-2 border-blue-300 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    <Zap size={24} />
                    <span>Structure Raw Questions</span>
                  </button>
                </div>

                <textarea
                  placeholder="Paste your text here and AI will generate questions..."
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />

                <p className="text-sm text-gray-600">
                  💰 AI features are paid services that will be deducted from
                  your organization wallet
                </p>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">
                Questions ({quizData.questions.length})
              </h2>
              <button
                type="button"
                onClick={handleAddQuestion}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
              >
                <PlusCircle size={20} />
                <span>Add Question</span>
              </button>
            </div>

            <div className="space-y-6">
              {quizData.questions.map((question, qIndex) => (
                <div
                  key={qIndex}
                  className="border border-gray-200 rounded-lg p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium">Question {qIndex + 1}</h3>
                    {qIndex > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          const updatedQuestions = quizData.questions.filter(
                            (_, index) => index !== qIndex
                          );
                          setQuizData({
                            ...quizData,
                            questions: updatedQuestions,
                          });
                        }}
                        className="text-red-600 hover:text-red-700"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Question
                      </label>
                      <textarea
                        value={question.question}
                        onChange={(e) =>
                          handleQuestionChange(
                            qIndex,
                            "question",
                            e.target.value
                          )
                        }
                        rows="2"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Enter your question..."
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Answer Options
                      </label>
                      <div className="space-y-2">
                        {question.options.map((option, oIndex) => (
                          <div
                            key={oIndex}
                            className="flex items-center space-x-3"
                          >
                            <input
                              type="radio"
                              name={`correct-${qIndex}`}
                              checked={question.correct === oIndex}
                              onChange={() =>
                                handleQuestionChange(qIndex, "correct", oIndex)
                              }
                              className="text-green-600 focus:ring-green-500"
                            />
                            <input
                              type="text"
                              value={option}
                              onChange={(e) =>
                                handleOptionChange(
                                  qIndex,
                                  oIndex,
                                  e.target.value
                                )
                              }
                              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                              placeholder={`Option ${String.fromCharCode(
                                65 + oIndex
                              )}`}
                              required
                            />
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        Select the radio button next to the correct answer
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => {
                if (user?.type === "organization") {
                  onPageChange("orgDashboard");
                } else {
                  onPageChange("dashboard");
                }
              }}
              className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 px-8 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
            >
              Publish Quiz
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateQuizPage;
