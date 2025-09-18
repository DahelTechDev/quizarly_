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
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

function QuizarlyApp() {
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
    <div className="min-h-screen">
      {!["quiz", "login", "signup"].includes(currentPage) && (
        <Navigation
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          user={user}
          onLogout={handleLogout}
        />
      )}
      {renderCurrentPage()}
    </div>
  );
}

export default QuizarlyApp;
