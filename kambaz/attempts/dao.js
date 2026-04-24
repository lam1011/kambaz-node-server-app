import model from "./model.js";
import { v4 as uuidv4 } from "uuid";
export default function AttemptsDao() {
  function findAttemptsByQuizAndUser(quizId, userId) {
    return model.find({ quiz: quizId, user: userId }).sort({ completedAt: -1 });
  }

  function findAttemptsByQuiz(quizId) {
    return model.find({ quiz: quizId }).sort({ completedAt: -1 });
  }

  function createAttempt(attempt) {
    const newAttempt = { ...attempt, _id: uuidv4(), completedAt: new Date() };
    return model.create(newAttempt);
  }

  return { findAttemptsByQuizAndUser, findAttemptsByQuiz, createAttempt };
}
