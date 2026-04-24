import QuestionsDao from "./dao.js";
export default function QuestionRoutes(app) {
  const dao = QuestionsDao();

  const findQuestionsForQuiz = async (req, res) => {
    const { quizId } = req.params;
    const questions = await dao.findQuestionsForQuiz(quizId);
    res.json(questions);
  };

  const createQuestion = async (req, res) => {
    const { quizId } = req.params;
    const question = { ...req.body, quiz: quizId };
    const newQuestion = await dao.createQuestion(question);
    res.json(newQuestion);
  };

  const deleteQuestion = async (req, res) => {
    const { questionId } = req.params;
    const status = await dao.deleteQuestion(questionId);
    res.json(status);
  };

  const updateQuestion = async (req, res) => {
    const { questionId } = req.params;
    const updates = req.body;
    await dao.updateQuestion(questionId, updates);
    const questions = await dao.findQuestionsForQuiz(req.body.quiz);
    res.json(questions.find((q) => String(q._id) === questionId) || updates);
  };

  app.get("/api/quizzes/:quizId/questions", findQuestionsForQuiz);
  app.post("/api/quizzes/:quizId/questions", createQuestion);
  app.delete("/api/questions/:questionId", deleteQuestion);
  app.put("/api/questions/:questionId", updateQuestion);
}
