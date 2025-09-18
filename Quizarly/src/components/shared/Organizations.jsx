import React from "react";

const OrganizationsPage = ({ onPageChange }) => {
  const mockOrganizations = [
    {
      id: 1,
      name: "TechCorp",
      logo: "🏢",
      industry: "Technology",
      verified: true,
      quizzes: 24,
      description: "Leading tech company with comprehensive training programs",
    },
    {
      id: 2,
      name: "EduCenter",
      logo: "🎓",
      industry: "Education",
      verified: true,
      quizzes: 156,
      description: "Educational institution focused on interactive learning",
    },
    {
      id: 3,
      name: "MediLearn",
      logo: "🏥",
      industry: "Healthcare",
      verified: true,
      quizzes: 89,
      description: "Medical training and certification programs",
    },
    {
      id: 4,
      name: "GreenEd",
      logo: "🌱",
      industry: "Environment",
      verified: false,
      quizzes: 12,
      description: "Environmental awareness and sustainability education",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-8 mb-8">
          <h1 className="text-3xl font-bold mb-2">🏢 Organizations</h1>
          <p className="text-xl opacity-90">
            Discover quizzes from companies and institutions worldwide
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <h2 className="text-xl font-bold mb-4 md:mb-0">
              Featured Organizations
            </h2>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all">
              Join as Organization
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockOrganizations.map((org) => (
              <div
                key={org.id}
                className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">{org.logo}</div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-bold text-lg">{org.name}</h3>
                        {org.verified && (
                          <div
                            className="text-blue-500"
                            title="Verified Organization"
                          >
                            ✓
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{org.industry}</p>
                    </div>
                  </div>
                </div>

                <p className="text-gray-700 mb-4 text-sm">{org.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">{org.quizzes}</span> quizzes
                    available
                  </div>
                  {org.verified && (
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                      Verified
                    </span>
                  )}
                </div>

                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                  View Quizzes
                </button>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button className="bg-purple-100 text-purple-700 px-6 py-3 rounded-lg hover:bg-purple-200 transition-colors font-medium">
              Load More Organizations
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-2xl p-8 mt-8 text-center">
          <h2 className="text-2xl font-bold mb-4">
            Is your organization ready to engage?
          </h2>
          <p className="text-lg opacity-90 mb-6">
            Join thousands of companies using Quizarly for training, assessment,
            and team building
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onPageChange("signup")}
              className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
            >
              Get Started
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-all">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizationsPage;
