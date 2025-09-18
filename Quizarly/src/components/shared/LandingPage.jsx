import React from "react";
import {
  Play,
  Users,
  Building2,
  Trophy,
  Star,
  Zap,
  Brain,
  Globe,
  ArrowRight,
  Compass,
} from "lucide-react";

const LandingPage = ({ onPageChange, onStartQuiz }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              For tests, for fun,{" "}
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                for life
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-4">
              Ask anything, answer everyone.
            </p>
            <p className="text-lg text-gray-500 mb-12">
              Universal knowledge playground
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button
                onClick={onStartQuiz}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all flex items-center justify-center"
              >
                <Play className="mr-2" size={24} />
                Start Playing Now
              </button>
              <button
                onClick={() => onPageChange("explore")}
                className="border-2 border-purple-300 text-purple-700 px-8 py-4 rounded-full text-lg font-semibold hover:bg-purple-50 transform hover:scale-105 transition-all flex items-center justify-center"
              >
                <Compass className="mr-2" size={24} />
                Explore Mode
              </button>
            </div>
          </div>
        </div>

        <div className="absolute top-20 left-10 text-4xl animate-bounce delay-100">
          🧠
        </div>
        <div className="absolute top-32 right-16 text-3xl animate-bounce delay-300">
          💡
        </div>
        <div className="absolute bottom-20 left-20 text-3xl animate-bounce delay-500">
          🎯
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
            <div className="text-purple-600 mb-4">
              <Brain size={40} />
            </div>
            <h3 className="text-xl font-bold mb-2">
              Create or Answer Questions Anytime
            </h3>
            <p className="text-gray-600">
              Build your own quizzes or dive into thousands created by others.
              Knowledge never sleeps!
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
            <div className="text-pink-600 mb-4">
              <Users size={40} />
            </div>
            <h3 className="text-xl font-bold mb-2">
              Play with Friends & Organizations
            </h3>
            <p className="text-gray-600">
              Challenge friends, join company quizzes, or test yourself against
              random players worldwide.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
            <div className="text-blue-600 mb-4">
              <Building2 size={40} />
            </div>
            <h3 className="text-xl font-bold mb-2">
              Companies & Schools Welcome
            </h3>
            <p className="text-gray-600">
              Upload branded quizzes with moderators. Perfect for training,
              education, and team building.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
            <div className="text-green-600 mb-4">
              <Zap size={40} />
            </div>
            <h3 className="text-xl font-bold mb-2">
              AI-Powered Quiz Generation
            </h3>
            <p className="text-gray-600">
              Use AI to structure content or generate quizzes from your
              documents. Smart learning made simple.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
            <div className="text-yellow-600 mb-4">
              <Trophy size={40} />
            </div>
            <h3 className="text-xl font-bold mb-2">
              Earn Rewards & Recognition
            </h3>
            <p className="text-gray-600">
              Climb leaderboards, earn badges, and win real rewards from
              organizations. Knowledge pays!
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
            <div className="text-red-600 mb-4">
              <Globe size={40} />
            </div>
            <h3 className="text-xl font-bold mb-2">
              Global Knowledge Community
            </h3>
            <p className="text-gray-600">
              Join millions of learners, teachers, and knowledge seekers from
              around the world.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to test your knowledge?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Jump in now and discover what you know!
          </p>
          <button
            onClick={onStartQuiz}
            className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all flex items-center mx-auto"
          >
            Start Your First Quiz
            <ArrowRight className="ml-2" size={24} />
          </button>
        </div>
      </div>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">🎯 Quizarly</h3>
              <p className="text-gray-400">
                Universal knowledge playground for everyone.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-gray-400">
                <button className="block hover:text-white">About</button>
                <button className="block hover:text-white">Careers</button>
                <button className="block hover:text-white">Privacy</button>
                <button className="block hover:text-white">Terms</button>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <div className="space-y-2 text-gray-400">
                <button className="block hover:text-white">Help Center</button>
                <button className="block hover:text-white">Contact Us</button>
                <button className="block hover:text-white">Community</button>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <button className="text-gray-400 hover:text-white">
                  LinkedIn
                </button>
                <button className="text-gray-400 hover:text-white">
                  Twitter
                </button>
                <button className="text-gray-400 hover:text-white">
                  Instagram
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Quizarly. All rights reserved. Built by Dahel Technologies</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
