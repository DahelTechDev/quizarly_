import React, { useState } from "react";
import {
  Settings,
  Users,
  Shield,
  BarChart3,
  CreditCard,
  AlertTriangle,
  Database,
} from "lucide-react";

const AdminDashboard = ({ user, onPageChange }) => {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "System Overview", icon: BarChart3 },
    { id: "users", label: "User Management", icon: Users },
    { id: "moderators", label: "Moderator Management", icon: Shield },
    { id: "organizations", label: "Organizations", icon: Users },
    { id: "billing", label: "Billing & Payments", icon: CreditCard },
    { id: "reports", label: "System Reports", icon: AlertTriangle },
    { id: "settings", label: "System Settings", icon: Settings },
    { id: "database", label: "Database Management", icon: Database },
  ];

  const systemStats = {
    totalUsers: 15423,
    activeToday: 3245,
    totalQuizzes: 28765,
    organizations: 142,
    moderators: 28,
    revenue: 12450,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-6 mb-8">
          <div className="flex items-center space-x-4">
            <Settings size={40} />
            <div>
              <h1 className="text-2xl font-bold">Admin Dashboard</h1>
              <p className="opacity-90">System administration and management</p>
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
                          ? "bg-indigo-100 text-indigo-700 font-medium"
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
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <div className="text-indigo-600 mb-2">
                      <Users size={32} />
                    </div>
                    <h3 className="text-2xl font-bold">
                      {systemStats.totalUsers.toLocaleString()}
                    </h3>
                    <p className="text-gray-600">Total Users</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <div className="text-green-600 mb-2">
                      <Users size={32} />
                    </div>
                    <h3 className="text-2xl font-bold">
                      {systemStats.activeToday.toLocaleString()}
                    </h3>
                    <p className="text-gray-600">Active Today</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <div className="text-blue-600 mb-2">
                      <BarChart3 size={32} />
                    </div>
                    <h3 className="text-2xl font-bold">
                      {systemStats.totalQuizzes.toLocaleString()}
                    </h3>
                    <p className="text-gray-600">Total Quizzes</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <div className="text-purple-600 mb-2">
                      <Users size={32} />
                    </div>
                    <h3 className="text-2xl font-bold">
                      {systemStats.organizations}
                    </h3>
                    <p className="text-gray-600">Organizations</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <div className="text-yellow-600 mb-2">
                      <Shield size={32} />
                    </div>
                    <h3 className="text-2xl font-bold">
                      {systemStats.moderators}
                    </h3>
                    <p className="text-gray-600">Moderators</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <div className="text-green-600 mb-2">
                      <CreditCard size={32} />
                    </div>
                    <h3 className="text-2xl font-bold">
                      ${systemStats.revenue.toLocaleString()}
                    </h3>
                    <p className="text-gray-600">Monthly Revenue</p>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-bold mb-4">
                    Recent System Events
                  </h2>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="text-green-600">
                          <CheckCircle size={24} />
                        </div>
                        <div>
                          <p className="font-medium">
                            System backup completed successfully
                          </p>
                          <p className="text-sm text-gray-600">2 hours ago</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="text-blue-600">
                          <Users size={24} />
                        </div>
                        <div>
                          <p className="font-medium">
                            New organization registered: "GreenEd"
                          </p>
                          <p className="text-sm text-gray-600">5 hours ago</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="text-yellow-600">
                          <AlertTriangle size={24} />
                        </div>
                        <div>
                          <p className="font-medium">
                            API request rate limit approaching
                          </p>
                          <p className="text-sm text-gray-600">Yesterday</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "users" && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold">User Management</h2>
                  <div className="relative">
                    <Search
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                      size={20}
                    />
                    <input
                      type="text"
                      placeholder="Search users..."
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left font-medium text-gray-700">
                          User
                        </th>
                        <th className="px-4 py-3 text-left font-medium text-gray-700">
                          Email
                        </th>
                        <th className="px-4 py-3 text-left font-medium text-gray-700">
                          Role
                        </th>
                        <th className="px-4 py-3 text-left font-medium text-gray-700">
                          Joined
                        </th>
                        <th className="px-4 py-3 text-left font-medium text-gray-700">
                          Status
                        </th>
                        <th className="px-4 py-3 text-left font-medium text-gray-700">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        {
                          name: "Alice Johnson",
                          email: "alice@example.com",
                          role: "User",
                          joined: "2023-05-12",
                          status: "Active",
                        },
                        {
                          name: "Bob Smith",
                          email: "bob@techcorp.com",
                          role: "Organization",
                          joined: "2023-04-28",
                          status: "Active",
                        },
                        {
                          name: "Carol Davis",
                          email: "carol@example.com",
                          role: "Moderator",
                          joined: "2023-03-15",
                          status: "Active",
                        },
                        {
                          name: "David Wilson",
                          email: "david@example.com",
                          role: "User",
                          joined: "2023-06-22",
                          status: "Suspended",
                        },
                      ].map((user, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium">{user.name}</td>
                          <td className="px-4 py-3 text-gray-600">
                            {user.email}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                user.role === "Organization"
                                  ? "bg-blue-100 text-blue-700"
                                  : user.role === "Moderator"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {user.role}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-gray-600">
                            {user.joined}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                user.status === "Active"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-red-100 text-red-700"
                              }`}
                            >
                              {user.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">
                              Edit
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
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

export default AdminDashboard;
