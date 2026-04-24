import mongoose from "mongoose";
const attemptSchema = new mongoose.Schema(
  {
    _id: String,
    quiz: { type: String, ref: "QuizModel" },
    user: { type: String, ref: "UserModel" },
    answers: { type: mongoose.Schema.Types.Mixed, default: [] },
    score: { type: Number, default: 0 },
    completedAt: { type: Date, default: Date.now },
    attemptNumber: { type: Number, default: 1 },
  },
  { collection: "attempts" }
);
export default attemptSchema;
