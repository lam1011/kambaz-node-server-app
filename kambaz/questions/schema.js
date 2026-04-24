import mongoose from "mongoose";
const questionSchema = new mongoose.Schema(
  {
    _id: String,
    quiz: { type: String, ref: "QuizModel" },
    title: { type: String, default: "New Question" },
    questionType: { type: String, default: "MULTIPLE_CHOICE" },
    points: { type: Number, default: 1 },
    question: { type: String, default: "" },
    choices: { type: mongoose.Schema.Types.Mixed, default: [] },
    correctAnswer: { type: Boolean, default: true },
    possibleAnswers: { type: [String], default: [] },
  },
  { collection: "questions" }
);
export default questionSchema;
