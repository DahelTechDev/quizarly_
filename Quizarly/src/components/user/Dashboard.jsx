import React, { useState } from "react";
import {
  Play,
  Users,
  PlusCircle,
  Home,
  Compass,
  BookOpen,
  Trophy,
  Wallet,
  Settings,
} from "lucide-react";

const QuizDashboard = ({ user, onPageChange, onStartQuiz }) => {
  const [activeTab, setActiveTab] = useState("home");

  const tabs = [
    { id: "home", label: "Home", icon: Home },
    { id: "explore", label: "Explore", icon: Compass },
    { id: "myquizzes", label: "My Quizzes", icon: BookOpen },
    { id: "leaderboard", label: "Leaderboard", icon: Trophy },
    { id: "rewards", label: "Rewards & Wallet", icon: Wallet },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl p-6 mb-8">
          <h1 className="text-2xl font-bold mb-2">
            Welcome back, {user?.name || "Player"}! 🎯
          </h1>
          <p className="opacity-90">Ready to challenge your mind today?</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                        activeTab === tab.id
                          ? "bg-purple-100 text-purple-700 font-medium"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      <Icon size={20} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          <div className="lg:col-span-3">
            {activeTab === "home" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <button
                    onClick={onStartQuiz}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 rounded-2xl hover:shadow-xl transform hover:scale-105 transition-all"
                  >
                    <Play className="mb-4" size={32} />
                    <h3 className="text-xl font-bold mb-2">
                      Start Random Quiz
                    </h3>
                    <p className="opacity-90">
                      Jump into a surprise challenge!
                    </p>
                  </button>

                  <button className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all border-2 border-blue-200">
                    <Users className="mb-4 text-blue-600" size={32} />
                    <h3 className="text-xl font-bold mb-2 text-blue-700">
                      Join Friend's Quiz
                    </h3>
                    <p className="text-gray-600">
                      Enter code or link to play together
                    </p>
                  </button>

                  <button
                    onClick={() => onPageChange("create")}
                    className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all border-2 border-green-200"
                  >
                    <PlusCircle className="mb-4 text-green-600" size={32} />
                    <h3 className="text-xl font-bold mb-2 text-green-700">
                      Create Quiz
                    </h3>
                    <p className="text-gray-600">
                      Manual or AI-assisted creation
                    </p>
                  </button>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-bold mb-4">
                    Your Recent Activity
                  </h2>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">🧠</div>
                        <div>
                          <p className="font-medium">JavaScript Fundamentals</p>
                          <p className="text-sm text-gray-600">
                            Score: 85% • 2 hours ago
                          </p>
                        </div>
                      </div>
                      <div className="text-green-600 font-bold">+120 pts</div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">🏛️</div>
                        <div>
                          <p className="font-medium">World History Timeline</p>
                          <p className="text-sm text-gray-600">
                            Score: 72% • Yesterday
                          </p>
                        </div>
                      </div>
                      <div className="text-green-600 font-bold">+95 pts</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Other tabs would be implemented here */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizDashboard;
