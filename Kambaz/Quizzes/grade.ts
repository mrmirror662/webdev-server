export function isCorrect(question, answer) {
  if (answer === undefined || answer === null || answer === "") return false;
  if (question.type === "TRUE_FALSE") {
    return String(answer) === String(question.correctBoolean);
  }
  if (question.type === "FILL_IN_BLANK") {
    const given = String(answer).trim().toLowerCase();
    return (question.answers || []).some(
      (a) => String(a).trim().toLowerCase() === given,
    );
  }
  const choice = (question.choices || []).find((c) => c._id === answer);
  return !!choice && !!choice.correct;
}
export function gradeQuiz(quiz, answers) {
  let score = 0;
  const results = {};
  for (const question of quiz.questions || []) {
    const correct = isCorrect(question, answers[question._id]);
    results[question._id] = correct;
    if (correct) score += question.points || 0;
  }
  return { score, results };
}
export function totalPoints(questions) {
  return (questions || []).reduce((sum, q) => sum + (Number(q.points) || 0), 0);
}
