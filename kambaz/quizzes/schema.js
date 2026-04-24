import mongoose from "mongoose";
const quizSchema = new mongoose.Schema(
  {
    _id: String,
    title: { type: String, default: "New Quiz" },
    description: { type: String, default: "" },
    course: { type: String, ref: "CourseModel" },
    quizType: { type: String, default: "GRADED_QUIZ" },
    points: { type: Number, default: 0 },
    assignmentGroup: { type: String, default: "QUIZZES" },
    shuffleAnswers: { type: Boolean, default: true },
    timeLimitEnabled: { type: Boolean, default: true },
    timeLimit: { type: Number, default: 20 },
    multipleAttempts: { type: Boolean, default: false },
    howManyAttempts: { type: Number, default: 1 },
    showCorrectAnswers: { type: String, default: "" },
    accessCode: { type: String, default: "" },
    oneQuestionAtATime: { type: Boolean, default: true },
    webcamRequired: { type: Boolean, default: false },
    lockQuestionsAfterAnswering: { type: Boolean, default: false },
    dueDate: { type: Date, default: null },
    availableDate: { type: Date, default: null },
    availableUntilDate: { type: Date, default: null },
    published: { type: Boolean, default: false },
  },
  { collection: "quizzes" }
);
export default quizSchema;
