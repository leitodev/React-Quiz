import {useState, useCallback} from "react";
import QUESTIONS from "../assets/questions.js";
import QuestionTimer from "./QuestionTimer.jsx";
import Summary from "./Summary.jsx";

export default function Quiz() {
    const [userAnswers, setUserAnswers] = useState([]);
    const activeQuestionIndex = userAnswers.length;
    const isQuizComplete = QUESTIONS.length === activeQuestionIndex;

    const handleSelectAnswer = useCallback(function handleSelectAnswer(selectedAnswer) {
        setUserAnswers(prev => ([ ...prev, selectedAnswer ]));
    }, []);

    const timeExpired = useCallback(function timeExpired() {
        handleSelectAnswer(null);
    }, [handleSelectAnswer]);


    if (isQuizComplete) {
        return (
            <Summary userAnswers={userAnswers} />
        )
    }

    const shuffledAnswers = [...QUESTIONS[activeQuestionIndex].answers];
    shuffledAnswers.sort(() => Math.random() - 0.5);

    return (
        <div id='quiz'>
            <div id='question'>
                <QuestionTimer  timeout={15000} onTimeout={timeExpired} key={activeQuestionIndex}/>
                <h2>{QUESTIONS[activeQuestionIndex].text}</h2>
                <ul id='answers'>
                    {shuffledAnswers.map((answer) => (
                        <li key={answer} className='answer'>
                            <button onClick={() => handleSelectAnswer(answer)}>{answer}</button>
                        </li>
                    ))}

                    <li key='skipped' className='answer'>
                        <button onClick={() => handleSelectAnswer(null)}> skip :'( </button>
                    </li>
                </ul>
            </div>
        </div>
    )
}