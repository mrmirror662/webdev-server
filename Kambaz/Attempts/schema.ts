import mongoose from "mongoose";
const attemptSchema = new mongoose.Schema({
  _id: String,
  quiz: String,
  course: String,
  user: String,
  answers: { type: mongoose.Schema.Types.Mixed, default: {} },
  results: { type: mongoose.Schema.Types.Mixed, default: {} },
  score: Number,
  total: Number,
  attemptNumber: Number,
  submittedAt: Date,
},
{ collection: "attempts", minimize: false });
export default attemptSchema;
