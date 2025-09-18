import React, { useState } from "react";
import {
  Shield,
  AlertCircle,
  CheckCircle,
  XCircle,
  Users,
  BarChart3,
  Settings,
} from "lucide-react";

const ModeratorDashboard = ({ user, onPageChange }) => {
  const [activeTab, setActiveTab] = useState("pending");

  const tabs = [
    { id: "pending", label: "Pending Reviews", icon: AlertCircle },
    { id: "approved", label: "Approved Content", icon: CheckCircle },
    { id: "rejected", label: "Rejected Content", icon: XCircle },
    { id: "users", label: "User Management", icon: Users },
    { id: "analytics", label: "Moderation Analytics", icon: BarChart3 },
    { id: "settings", label: "Moderation Settings", icon: Settings },
  ];

  const pendingQuizzes = [
    {
      id: 1,
      title: "Advanced JavaScript Patterns",
      creator: "jsExpert42",
      submitted: "2 hours ago",
      reports: 0,
    },
    {
      id: 2,
      title: "World History: Ancient Civilizations",
      creator: "historyBuff",
      submitted: "5 hours ago",
      reports: 2,
    },
    {
      id: 3,
      title: "Pop Culture 2024",
      creator: "popFan",
      submitted: "1 day ago",
      reports: 1,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-2xl p-6 mb-8">
          <div className="flex items-center space-x-4">
            <Shield size={40} />
            <div>
              <h1 className="text-2xl font-bold">Moderation Dashboard</h1>
              <p className="opacity-90">Review and manage content</p>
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
                          ? "bg-green-100 text-green-700 font-medium"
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
            {activeTab === "pending" && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold mb-6">
                  Pending Review ({pendingQuizzes.length})
                </h2>

                <div className="space-y-4">
                  {pendingQuizzes.map((quiz) => (
                    <div
                      key={quiz.id}
                      className="border border-gray-200 rounded-xl p-6"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-bold text-lg">{quiz.title}</h3>
                          <p className="text-gray-600">
                            By {quiz.creator} • {quiz.submitted}
                          </p>
                        </div>
                        {quiz.reports > 0 && (
                          <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-medium">
                            {quiz.reports} reports
                          </span>
                        )}
                      </div>

                      <div className="flex space-x-3">
                        <button className="bg-green-100 text-green-700 px-4 py-2 rounded-lg hover:bg-green-200 transition-colors">
                          <CheckCircle size={18} className="inline mr-2" />
                          Approve
                        </button>
                        <button className="bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors">
                          <XCircle size={18} className="inline mr-2" />
                          Reject
                        </button>
                        <button className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200 transition-colors">
                          Preview
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "analytics" && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold mb-6">Moderation Analytics</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-green-50 p-6 rounded-xl">
                    <div className="text-green-600 mb-2">
                      <CheckCircle size={32} />
                    </div>
                    <h3 className="text-2xl font-bold">142</h3>
                    <p className="text-gray-600">Approved this week</p>
                  </div>
                  <div className="bg-red-50 p-6 rounded-xl">
                    <div className="text-red-600 mb-2">
                      <XCircle size={32} />
                    </div>
                    <h3 className="text-2xl font-bold">28</h3>
                    <p className="text-gray-600">Rejected this week</p>
                  </div>
                  <div className="bg-blue-50 p-6 rounded-xl">
                    <div className="text-blue-600 mb-2">
                      <Users size={32} />
                    </div>
                    <h3 className="text-2xl font-bold">5</h3>
                    <p className="text-gray-600">Users restricted</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="font-semibold mb-4">Review Activity</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Monday</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-green-200 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full"
                            style={{ width: "70%" }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">42</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Tuesday</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-green-200 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full"
                            style={{ width: "85%" }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">51</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Wednesday</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-green-200 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full"
                            style={{ width: "60%" }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">36</span>
                      </div>
                    </div>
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

export default ModeratorDashboard;
