import QuizComplete from "../assets/quiz-complete.png";
import QUESTIONS from "../assets/questions.js";

export default function Summary({userAnswers}) {
    const skipped = userAnswers.filter((answer) => answer === null);
    const correct = userAnswers.filter((answer, index) => answer === QUESTIONS[index].answers[0]);
    const skippedAnswersShare = Math.round((skipped.length / userAnswers.length) * 100) ;
    const correctAnswersShare = Math.round((correct.length / userAnswers.length) * 100)  ;
    const wrongAnswersShare = 100 - skippedAnswersShare - correctAnswersShare;

    return (
        <div id="summary">
            <img src={QuizComplete} alt="Quiz Complete"/>
            <h2>Quiz Completed!</h2>
            <div id="summary-stats">
                <p>
                    <span className="number">{skippedAnswersShare}%</span>
                    <span className="text">skipped</span>
                </p>
                <p>
                    <span className="number">{correctAnswersShare}%</span>
                    <span className="text">answered correctly</span>
                </p>
                <p>
                    <span className="number">{wrongAnswersShare}%</span>
                    <span className="text">answered incorrectly</span>
                </p>
            </div>
            <ol>
                {userAnswers.map((answer, index) => {
                    const {text, answers, id} = QUESTIONS[index];

                    const cssClass =
                        answer === null
                            ? 'user-answer skipped'
                            : answer === answers[0]
                                ? 'user-answer correct'
                                : 'user-answer wrong';

                    return (
                        <li key={id ?? index}>
                            <h3>{index + 1}</h3>

                            <p className="question">
                                {text}
                            </p>

                            <p className={cssClass}>
                                {answer ?? 'skipped'}
                            </p>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}