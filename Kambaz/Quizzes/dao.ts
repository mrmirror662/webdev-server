import model from "./model";
import { v4 as uuidv4 } from "uuid";
import { totalPoints } from "./grade";

export default function QuizzesDao() {
  function findQuizzesForCourse(courseId) {
    return model.find({ course: courseId });
  }
  function findQuizById(quizId) {
    return model.findById(quizId);
  }
  function createQuiz(quiz) {
    const newQuiz = { ...quiz, _id: uuidv4() };
    return model.create(newQuiz);
  }
  async function updateQuiz(quizId, quizUpdates) {
    const updates = { ...quizUpdates };
    delete updates._id;
    if (updates.questions) {
      updates.questions = updates.questions.map((q) => ({
        ...q,
        _id: q._id || uuidv4(),
        choices: (q.choices || []).map((c) => ({ ...c, _id: c._id || uuidv4() })),
      }));
      updates.points = totalPoints(updates.questions);
    }
    await model.updateOne({ _id: quizId }, { $set: updates });
    return model.findById(quizId);
  }
  function deleteQuiz(quizId) {
    return model.deleteOne({ _id: quizId });
  }
  return {
    findQuizzesForCourse, findQuizById,
    createQuiz, updateQuiz, deleteQuiz,
  };
}
