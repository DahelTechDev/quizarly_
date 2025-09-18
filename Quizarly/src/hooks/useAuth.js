import { useState, useEffect, useCallback } from "react";

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [guestQuizzesTaken, setGuestQuizzesTaken] = useState(0);

  useEffect(() => {
    const savedCount = localStorage.getItem("guestQuizzesTaken");
    if (savedCount) {
      setGuestQuizzesTaken(parseInt(savedCount, 10));
    }
  }, []);

  const login = useCallback((userData) => {
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const incrementGuestQuiz = useCallback(() => {
    const newCount = guestQuizzesTaken + 1;
    setGuestQuizzesTaken(newCount);
    localStorage.setItem("guestQuizzesTaken", newCount.toString());
    return newCount;
  }, [guestQuizzesTaken]);

  return { user, guestQuizzesTaken, login, logout, incrementGuestQuiz };
};
