import React, { useState, useRef } from 'react';
import './Quiz.css';
import { data } from '../../assets/Data';

const Quiz = () => {
  const [index, setIndex] = useState(0);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(false);

  const Option1 = useRef(null);
  const Option2 = useRef(null);
  const Option3 = useRef(null);
  const Option4 = useRef(null);

  const optionArray = [Option1, Option2, Option3, Option4];

  const question = data[index]; // Compute question dynamically from index

  // Check answer
  const checkAns = (e, ans) => {
    if (lock) return; // prevent multiple clicks

    if (question.ans === ans) {
      e.target.classList.add('correct');
      setScore(prev => prev + 1);
    } else {
      e.target.classList.add('wrong');
      optionArray[question.ans - 1].current.classList.add('correct');
    }
    setLock(true);
  };

  // Go to next question
  const next = () => {
    if (!lock) return; // prevent skipping without selecting

    if (index === data.length - 1) {
      setResult(true);
      return;
    }

    setIndex(prev => prev + 1);
    setLock(false);

    // Remove previous classes
    optionArray.forEach(option => {
      option.current.classList.remove('wrong');
      option.current.classList.remove('correct');
    });
  };

  // Reset quiz
  const reset = () => {
    setIndex(0);
    setScore(0);
    setLock(false);
    setResult(false);

    optionArray.forEach(option => {
      option.current.classList.remove('wrong');
      option.current.classList.remove('correct');
    });
  };

  return (
    <div className="container">
      <h1>Quiz App</h1>
      <hr />

      {!result ? (
        <>
          <h2>
            {index + 1}. {question.question}
          </h2>

          <ul>
            <li ref={Option1} onClick={e => checkAns(e, 1)}>
              {question.option1}
            </li>
            <li ref={Option2} onClick={e => checkAns(e, 2)}>
              {question.option2}
            </li>
            <li ref={Option3} onClick={e => checkAns(e, 3)}>
              {question.option3}
            </li>
            <li ref={Option4} onClick={e => checkAns(e, 4)}>
              {question.option4}
            </li>
          </ul>

          <button onClick={next}>Next</button>

          <div className="index">
            {index + 1} of {data.length} questions
          </div>
        </>
      ) : (
        <>
          <h2>
            You scored {score} out of {data.length}
          </h2>
          <button onClick={reset}>Reset</button>
        </>
      )}
    </div>
  );
};

export default Quiz;