import React, { useState } from "react";
import { useAuth } from "./hooks/useAuth";
import ProtectedRoute from "./components/common/ProtectedRoute";
import Navigation from "./components/common/Navigation";
import LandingPage from "./components/shared/LandingPage";
import LoginPage from "./components/auth/Login";
import SignupPage from "./components/auth/Signup";
import QuizDashboard from "./components/user/Dashboard";
import OrganizationDashboard from "./components/organization/OrganizationDashboard";
import ModeratorDashboard from "./components/moderator/ModeratorDashboard";
import AdminDashboard from "./components/admin/AdminDashboard";
import QuizTaking from "./components/user/QuizTaking";
import ExplorePage from "./components/user/Explore";
import CreateQuizPage from "./components/shared/CreateQuiz";
import OrganizationsPage from "./components/shared/Organizations";
import Footer from "./components/common/Footer";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import QuizarlyPricingPage from "./components/common/PricingPage";

function AppContent() {
  const [currentPage, setCurrentPage] = useState("landing");
  const { user, guestQuizzesTaken, login, logout, incrementGuestQuiz } =
    useAuth();

  const handleLogin = (userData) => {
    login(userData);
    if (userData.type === "organization") {
      setCurrentPage("orgDashboard");
    } else if (userData.type === "moderator") {
      setCurrentPage("moderatorDashboard");
    } else if (userData.type === "admin") {
      setCurrentPage("adminDashboard");
    } else {
      setCurrentPage("dashboard");
    }
  };

  const handleLogout = () => {
    logout();
    setCurrentPage("landing");
  };

  const handleStartQuiz = () => {
    if (!user) {
      const newCount = incrementGuestQuiz();
      if (newCount >= 5) {
        if (
          window.confirm(
            "Create a free account to continue tracking your results & join leaderboards!"
          )
        ) {
          setCurrentPage("signup");
          return;
        }
      }
    }
    setCurrentPage("quiz");
  };

  const handleFinishQuiz = () => {
    if (user) {
      if (user.type === "organization") {
        setCurrentPage("orgDashboard");
      } else if (user.type === "moderator") {
        setCurrentPage("moderatorDashboard");
      } else if (user.type === "admin") {
        setCurrentPage("adminDashboard");
      } else {
        setCurrentPage("dashboard");
      }
    } else {
      setCurrentPage("landing");
    }
  };

  const handleBackToDashboard = () => {
    if (user?.type === "organization") {
      setCurrentPage("orgDashboard");
    } else if (user?.type === "moderator") {
      setCurrentPage("moderatorDashboard");
    } else if (user?.type === "admin") {
      setCurrentPage("adminDashboard");
    } else if (user) {
      setCurrentPage("dashboard");
    } else {
      setCurrentPage("landing");
    }
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "landing":
        return (
          <LandingPage
            onPageChange={setCurrentPage}
            onStartQuiz={handleStartQuiz}
          />
        );
      case "login":
        return (
          <LoginPage onLogin={handleLogin} onPageChange={setCurrentPage} />
        );
      case "signup":
        return (
          <SignupPage onPageChange={setCurrentPage} onLogin={handleLogin} />
        );
      case "dashboard":
        return (
          <ProtectedRoute user={user}>
            <QuizDashboard
              user={user}
              onPageChange={setCurrentPage}
              onStartQuiz={handleStartQuiz}
            />
          </ProtectedRoute>
        );
      case "orgDashboard":
        return (
          <ProtectedRoute user={user}>
            <OrganizationDashboard user={user} onPageChange={setCurrentPage} />
          </ProtectedRoute>
        );
      case "moderatorDashboard":
        return (
          <ProtectedRoute user={user}>
            <ModeratorDashboard user={user} onPageChange={setCurrentPage} />
          </ProtectedRoute>
        );
      case "adminDashboard":
        return (
          <ProtectedRoute user={user}>
            <AdminDashboard user={user} onPageChange={setCurrentPage} />
          </ProtectedRoute>
        );
      case "quiz":
        return (
          <QuizTaking
            onFinish={handleFinishQuiz}
            onBackToDashboard={handleBackToDashboard}
          />
        );
      case "explore":
        return (
          <ExplorePage
            onPageChange={setCurrentPage}
            onStartQuiz={handleStartQuiz}
          />
        );
      case "create":
        return (
          <ProtectedRoute user={user}>
            <CreateQuizPage onPageChange={setCurrentPage} user={user} />
          </ProtectedRoute>
        );
      case "organizations":
        return <OrganizationsPage onPageChange={setCurrentPage} />;
      default:
        return (
          <LandingPage
            onPageChange={setCurrentPage}
            onStartQuiz={handleStartQuiz}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation user={user} onLogout={handleLogout} />
      <main className="flex-grow">
        <Routes>
          <Route
            path="/"
            element={
              <LandingPage
                onPageChange={setCurrentPage}
                onStartQuiz={handleStartQuiz}
              />
            }
          />
          <Route
            path="/login"
            element={
              <LoginPage onLogin={handleLogin} onPageChange={setCurrentPage} />
            }
          />
          <Route
            path="/signup"
            element={
              <SignupPage onPageChange={setCurrentPage} onLogin={handleLogin} />
            }
          />
          <Route path="/pricing" element={<QuizarlyPricingPage />} />
          <Route
            path="/organizations"
            element={<OrganizationsPage onPageChange={setCurrentPage} />}
          />
          <Route
            path="/explore"
            element={
              <ExplorePage
                onPageChange={setCurrentPage}
                onStartQuiz={handleStartQuiz}
              />
            }
          />
          <Route
            path="/quiz"
            element={
              <QuizTaking
                onFinish={handleFinishQuiz}
                onBackToDashboard={handleBackToDashboard}
              />
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute user={user}>
                <QuizDashboard
                  user={user}
                  onPageChange={setCurrentPage}
                  onStartQuiz={handleStartQuiz}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/organization-dashboard"
            element={
              <ProtectedRoute user={user}>
                <OrganizationDashboard
                  user={user}
                  onPageChange={setCurrentPage}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/moderator-dashboard"
            element={
              <ProtectedRoute user={user}>
                <ModeratorDashboard user={user} onPageChange={setCurrentPage} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute user={user}>
                <AdminDashboard user={user} onPageChange={setCurrentPage} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/create"
            element={
              <ProtectedRoute user={user}>
                <CreateQuizPage onPageChange={setCurrentPage} user={user} />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function QuizarlyApp() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, login, logout } = useAuth();

  const handleLogin = (userData) => {
    login(userData);
    // Navigate to the correct dashboard
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const pagesWithoutLayout = ["quiz", "login", "signup"];
  const dashboardPages = [
    "dashboard",
    "orgDashboard",
    "moderatorDashboard",
    "adminDashboard",
    "create",
  ];

  const showNavAndFooter = !pagesWithoutLayout.some((page) =>
    location.pathname.includes(page)
  );
  const isDashboardPage = dashboardPages.some((page) =>
    location.pathname.includes(page)
  );

  return (
    <div className="min-h-screen flex flex-col">
      {showNavAndFooter && <Navigation user={user} onLogout={handleLogout} />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route
            path="/signup"
            element={<SignupPage onLogin={handleLogin} />}
          />
          <Route path="/pricing" element={<QuizarlyPricingPage />} />
          <Route path="/organizations" element={<OrganizationsPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/quiz" element={<QuizTaking />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute user={user}>
                <QuizDashboard user={user} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/organization-dashboard"
            element={
              <ProtectedRoute user={user}>
                <OrganizationDashboard user={user} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/moderator-dashboard"
            element={
              <ProtectedRoute user={user}>
                <ModeratorDashboard user={user} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute user={user}>
                <AdminDashboard user={user} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/create"
            element={
              <ProtectedRoute user={user}>
                <CreateQuizPage user={user} />
              </ProtectedRoute>
            }
          />
          {/* Default route */}
          <Route path="*" element={<LandingPage />} />
        </Routes>
      </main>
      {showNavAndFooter && !isDashboardPage && <Footer />}
    </div>
  );
}

export default QuizarlyApp;
