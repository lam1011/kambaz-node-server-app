import AttemptsDao from "./dao.js";
import QuestionsDao from "../questions/dao.js";
export default function AttemptRoutes(app) {
  const attemptsDao = AttemptsDao();
  const questionsDao = QuestionsDao();

  const getMyAttempts = async (req, res) => {
    const { quizId } = req.params;
    const currentUser = req.session["currentUser"];
    if (!currentUser) { res.sendStatus(401); return; }
    const attempts = await attemptsDao.findAttemptsByQuizAndUser(quizId, currentUser._id);
    res.json(attempts);
  };

  const submitAttempt = async (req, res) => {
    const { quizId } = req.params;
    const currentUser = req.session["currentUser"];
    if (!currentUser) { res.sendStatus(401); return; }

    const questions = await questionsDao.findQuestionsForQuiz(quizId);
    const { answers } = req.body;

    let score = 0;
    answers.forEach((ans) => {
      const q = questions.find((q) => q._id === ans.questionId);
      if (!q) return;
      if (q.questionType === "MULTIPLE_CHOICE") {
        const correct = (q.choices || []).find((c) => c.isCorrect);
        if (correct && correct._id === ans.answer) score += q.points;
      } else if (q.questionType === "TRUE_FALSE") {
        if (String(ans.answer) === String(q.correctAnswer)) score += q.points;
      } else if (q.questionType === "FILL_IN_BLANK") {
        const normalized = String(ans.answer).trim().toLowerCase();
        const match = (q.possibleAnswers || []).some(
          (a) => a.trim().toLowerCase() === normalized
        );
        if (match) score += q.points;
      }
    });

    const prevAttempts = await attemptsDao.findAttemptsByQuizAndUser(quizId, currentUser._id);
    const attemptNumber = prevAttempts.length + 1;

    const attempt = {
      ...req.body,
      quiz: quizId,
      user: currentUser._id,
      score,
      attemptNumber,
    };
    const newAttempt = await attemptsDao.createAttempt(attempt);
    res.json(newAttempt);
  };

  const getAllAttemptsForQuiz = async (req, res) => {
    const { quizId } = req.params;
    const attempts = await attemptsDao.findAttemptsByQuiz(quizId);
    res.json(attempts);
  };

  app.get("/api/quizzes/:quizId/attempts/my", getMyAttempts);
  app.post("/api/quizzes/:quizId/attempts", submitAttempt);
  app.get("/api/quizzes/:quizId/attempts", getAllAttemptsForQuiz);
}
