import React, { useState } from "react";
import { Search,  } from "lucide-react";
import { mockQuizzes, categories } from "../../data/mockData";

const ExplorePage = ({ onPageChange, onStartQuiz }) => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl p-8 mb-8">
          <h1 className="text-3xl font-bold mb-2">🔍 Explore Quizzes</h1>
          <p className="text-xl opacity-90">
            Discover knowledge across all categories
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div className="relative flex-1 max-w-md mb-4 md:mb-0">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search quizzes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-3">Categories</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-4 py-2 rounded-full transition-colors ${
                  selectedCategory === "all"
                    ? "bg-purple-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                All Categories
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full transition-colors ${
                    selectedCategory === category
                      ? "bg-purple-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">🔥 Trending Now</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mockQuizzes.slice(0, 3).map((quiz) => (
                <div
                  key={quiz.id}
                  className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow bg-gradient-to-br from-purple-50 to-pink-50"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="text-3xl">{quiz.logo}</div>
                      <div>
                        <h4 className="font-bold text-lg">{quiz.title}</h4>
                        <p className="text-sm text-gray-600">{quiz.creator}</p>
                      </div>
                    </div>
                    <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold animate-pulse">
                      HOT
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <span>{quiz.questions} questions</span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        quiz.difficulty === "Easy"
                          ? "bg-green-100 text-green-700"
                          : quiz.difficulty === "Medium"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {quiz.difficulty}
                    </span>
                    <span>🏆 {quiz.plays.toLocaleString()}</span>
                  </div>

                  <button
                    onClick={onStartQuiz}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-4 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all font-semibold"
                  >
                    Play Now
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">All Quizzes</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockQuizzes.map((quiz) => (
                <div
                  key={quiz.id}
                  className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{quiz.logo}</div>
                      <div>
                        <h4 className="font-bold text-lg">{quiz.title}</h4>
                        <p className="text-sm text-gray-600">{quiz.creator}</p>
                      </div>
                    </div>
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                      {quiz.category}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <span>{quiz.questions} questions</span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        quiz.difficulty === "Easy"
                          ? "bg-green-100 text-green-700"
                          : quiz.difficulty === "Medium"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {quiz.difficulty}
                    </span>
                    <span>🏆 {quiz.plays.toLocaleString()}</span>
                  </div>

                  <button
                    onClick={onStartQuiz}
                    className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Play Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExplorePage;
