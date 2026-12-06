import mongoose from "mongoose";
const choiceSchema = new mongoose.Schema({
  _id: String,
  text: String,
  correct: { type: Boolean, default: false },
});
const questionSchema = new mongoose.Schema({
  _id: String,
  type: {
    type: String,
    enum: ["MULTIPLE_CHOICE", "TRUE_FALSE", "FILL_IN_BLANK"],
    default: "MULTIPLE_CHOICE",
  },
  title: String,
  points: { type: Number, default: 0 },
  question: String,
  choices: [choiceSchema],
  correctBoolean: { type: Boolean, default: true },
  answers: [String],
});
const quizSchema = new mongoose.Schema({
  _id: String,
  course: String,
  title: { type: String, default: "Unnamed Quiz" },
  description: { type: String, default: "" },
  quizType: { type: String, default: "Graded Quiz" },
  points: { type: Number, default: 0 },
  assignmentGroup: { type: String, default: "Quizzes" },
  shuffleAnswers: { type: Boolean, default: true },
  timeLimit: { type: Number, default: 20 },
  multipleAttempts: { type: Boolean, default: false },
  howManyAttempts: { type: Number, default: 1 },
  showCorrectAnswers: { type: String, default: "Immediately" },
  accessCode: { type: String, default: "" },
  oneQuestionAtATime: { type: Boolean, default: true },
  webcamRequired: { type: Boolean, default: false },
  lockQuestionsAfterAnswering: { type: Boolean, default: false },
  dueDate: { type: String, default: "" },
  availableDate: { type: String, default: "" },
  untilDate: { type: String, default: "" },
  published: { type: Boolean, default: false },
  questions: [questionSchema],
},
{ collection: "quizzes" });
export default quizSchema;
