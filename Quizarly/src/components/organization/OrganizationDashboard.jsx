import React, { useState } from "react";
import {
  BookOpen,
  Users,
  Play,
  Trophy,
  BarChart3,
  Shield,
  Star,
  Wallet,
} from "lucide-react";

const OrganizationDashboard = ({ user, onPageChange }) => {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Dashboard", icon: BarChart3 },
    { id: "quizzes", label: "Quizzes", icon: BookOpen },
    { id: "participants", label: "Participants", icon: Users },
    { id: "moderators", label: "Moderators", icon: Shield },
    { id: "branding", label: "Branding", icon: Star },
    { id: "wallet", label: "Wallet & Payments", icon: Wallet },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-6 mb-8">
          <div className="flex items-center space-x-4">
            <div className="text-4xl">🏢</div>
            <div>
              <h1 className="text-2xl font-bold">{user?.name || "TechCorp"}</h1>
              <p className="opacity-90">Organization Dashboard</p>
            </div>
          </div>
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
                          ? "bg-blue-100 text-blue-700 font-medium"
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
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <div className="text-blue-600 mb-2">
                      <BookOpen size={32} />
                    </div>
                    <h3 className="text-2xl font-bold">24</h3>
                    <p className="text-gray-600">Total Quizzes</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <div className="text-green-600 mb-2">
                      <Users size={32} />
                    </div>
                    <h3 className="text-2xl font-bold">1,245</h3>
                    <p className="text-gray-600">Participants</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <div className="text-purple-600 mb-2">
                      <Play size={32} />
                    </div>
                    <h3 className="text-2xl font-bold">8,932</h3>
                    <p className="text-gray-600">Quiz Plays</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <div className="text-yellow-600 mb-2">
                      <Trophy size={32} />
                    </div>
                    <h3 className="text-2xl font-bold">85%</h3>
                    <p className="text-gray-600">Avg. Score</p>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="text-green-600">
                          <PlusCircle size={24} />
                        </div>
                        <div>
                          <p className="font-medium">
                            New quiz published: "React Hooks Deep Dive"
                          </p>
                          <p className="text-sm text-gray-600">2 hours ago</p>
                        </div>
                      </div>
                      <div className="text-green-600 font-medium">
                        +127 plays
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="text-blue-600">
                          <Users size={24} />
                        </div>
                        <div>
                          <p className="font-medium">15 new employees joined</p>
                          <p className="text-sm text-gray-600">Yesterday</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "quizzes" && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold">Manage Quizzes</h2>
                    <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all">
                      <PlusCircle className="inline mr-2" size={20} />
                      Create New Quiz
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      {
                        title: "JavaScript Fundamentals",
                        plays: 1234,
                        status: "Published",
                        difficulty: "Medium",
                      },
                      {
                        title: "React Hooks Deep Dive",
                        plays: 567,
                        status: "Published",
                        difficulty: "Hard",
                      },
                      {
                        title: "Database Design Basics",
                        plays: 89,
                        status: "Draft",
                        difficulty: "Easy",
                      },
                      {
                        title: "API Integration Guide",
                        plays: 0,
                        status: "Draft",
                        difficulty: "Medium",
                      },
                    ].map((quiz, index) => (
                      <div
                        key={index}
                        className="border border-gray-200 rounded-xl p-6"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <h3 className="font-bold text-lg">{quiz.title}</h3>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              quiz.status === "Published"
                                ? "bg-green-100 text-green-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {quiz.status}
                          </span>
                        </div>

                        <div className="flex justify-between text-sm text-gray-600 mb-4">
                          <span>🏆 {quiz.plays} plays</span>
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
                        </div>

                        <div className="flex space-x-2">
                          <button className="flex-1 bg-blue-100 text-blue-700 py-2 px-4 rounded-lg hover:bg-blue-200 transition-colors">
                            Edit
                          </button>
                          <button className="flex-1 bg-purple-100 text-purple-700 py-2 px-4 rounded-lg hover:bg-purple-200 transition-colors">
                            Analytics
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Other tabs would be implemented similarly */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizationDashboard;
