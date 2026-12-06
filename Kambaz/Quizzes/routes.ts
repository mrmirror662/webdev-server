import QuizzesDao from "./dao";
import AttemptsDao from "../Attempts/dao";
import { gradeQuiz } from "./grade";

export default function QuizRoutes(app) {
  const dao = QuizzesDao();
  const attemptsDao = AttemptsDao();
  const findQuizzesForCourse = async (req, res) => {
    const quizzes = await dao.findQuizzesForCourse(req.params.courseId);
    res.json(quizzes);
  };
  const createQuizForCourse = async (req, res) => {
    const { courseId } = req.params;
    const quiz = await dao.createQuiz({ ...req.body, course: courseId });
    res.json(quiz);
  };
  const findQuizById = async (req, res) => {
    const quiz = await dao.findQuizById(req.params.quizId);
    if (!quiz) {
      res.status(404).json({ message: "Quiz not found" });
      return;
    }
    res.json(quiz);
  };
  const updateQuiz = async (req, res) => {
    const quiz = await dao.updateQuiz(req.params.quizId, req.body);
    res.json(quiz);
  };
  const deleteQuiz = async (req, res) => {
    const { quizId } = req.params;
    await attemptsDao.deleteAttemptsForQuiz(quizId);
    const status = await dao.deleteQuiz(quizId);
    res.json(status);
  };
  const findAttemptsSummary = async (req, res) => {
    const { quizId, userId } = req.params;
    const count = await attemptsDao.countAttempts(quizId, userId);
    const last = await attemptsDao.findLastAttempt(quizId, userId);
    res.json({ count, last });
  };
  const submitAttempt = async (req, res) => {
    const { quizId, userId } = req.params;
    const quiz = await dao.findQuizById(quizId);
    if (!quiz) {
      res.status(404).json({ message: "Quiz not found" });
      return;
    }
    const count = await attemptsDao.countAttempts(quizId, userId);
    const allowed = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
    if (count >= allowed) {
      res.status(403).json({ message: "No attempts left for this quiz" });
      return;
    }
    const answers = req.body.answers || {};
    const { score, results } = gradeQuiz(quiz, answers);
    const attempt = await attemptsDao.createAttempt({
      quiz: quizId,
      course: quiz.course,
      user: userId,
      answers,
      results,
      score,
      total: quiz.points,
      attemptNumber: count + 1,
      submittedAt: new Date(),
    });
    res.json(attempt);
  };
  const findLastAttemptsForCourse = async (req, res) => {
    const { courseId, userId } = req.params;
    res.json(await attemptsDao.findLastAttemptsForCourse(courseId, userId));
  };
  app.get("/api/courses/:courseId/quizzes", findQuizzesForCourse);
  app.post("/api/courses/:courseId/quizzes", createQuizForCourse);
  app.get("/api/courses/:courseId/quizzes/attempts/:userId", findLastAttemptsForCourse);
  app.get("/api/quizzes/:quizId", findQuizById);
  app.put("/api/quizzes/:quizId", updateQuiz);
  app.delete("/api/quizzes/:quizId", deleteQuiz);
  app.get("/api/quizzes/:quizId/attempts/:userId", findAttemptsSummary);
  app.post("/api/quizzes/:quizId/attempts/:userId", submitAttempt);
}
