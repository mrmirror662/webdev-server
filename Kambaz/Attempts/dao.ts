import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function AttemptsDao() {
  function createAttempt(attempt) {
    return model.create({ ...attempt, _id: uuidv4() });
  }
  function countAttempts(quiz, user) {
    return model.countDocuments({ quiz, user });
  }
  function findLastAttempt(quiz, user) {
    return model.findOne({ quiz, user }).sort({ submittedAt: -1 });
  }
  async function findLastAttemptsForCourse(course, user) {
    const attempts = await model.find({ course, user }).sort({ submittedAt: -1 });
    const last = {};
    for (const attempt of attempts) {
      if (!last[attempt.quiz]) last[attempt.quiz] = attempt;
    }
    return Object.values(last);
  }
  function deleteAttemptsForQuiz(quiz) {
    return model.deleteMany({ quiz });
  }
  return {
    createAttempt, countAttempts, findLastAttempt,
    findLastAttemptsForCourse, deleteAttemptsForQuiz,
  };
}
