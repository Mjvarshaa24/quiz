import React, { useState } from 'react'
import './style.css'

const questions=[
  {
    question:"Which language is used for React?",
    options:["Java","Python","JavaScript","C++"],
    answers:"JavaScript"
  },
  {
    question:"Which hook is used to manage states?",
    options:["useState","useReducer","useEffect","useRef"],
    answers:"useState"
  },
  {
    question:"Which syntax is used to write HTML in React?",
    options:["JSON","JSX","CSS","XML"],
    answers:"JSX"
  },
  {
    question:"Which file is used as a main component?",
    options:["package.json","App.jsx","style.css","index.html"],
    answers:"App.jsx"
  },
  {
    question:"What does JSX stand for?",
    options:["JavaScript XML","JavScript Extreme","JavaScript Expressions","JavaScript extreme"],
    answers:"JavaScript XML"
  }
]

const App = () => {

  const[index,setIndex]=useState(0);
  const[selected,setSelected]=useState({});
  const[submit,setSubmit]=useState(false);

  function next(){
    if(index<questions.length-1){
      setIndex(index+1);
    }
  }

  function previous(){
    if(index>0){
      setIndex(index-1) 
    }
  }

  function submisson(){
    setSubmit(true);
  }

  function resets(){
         setIndex(0);
         setSelected({});
         setSubmit(false);
  }

  function score(){
    let score=0;
    questions.forEach((question,i)=>{
      if(selected[i]===question.answers){
        score++;
      }
    })
    return score
  }
  
  return (
    <div className="quiz">
        <h1>React Quiz</h1>
        <h2>Question {index+1} of {questions.length}</h2>
        <h3>{questions[index].question}</h3>
        
        <div className='options'>
            {questions[index].options.map((option,i)=>(
              <label className='option' key={i}>

                <input type="radio" name='answer' value={option} checked={selected[index]===option}
                onChange={(e)=>setSelected({...selected,[index]: e.target.value})}/>
                {option}
        </label>
            ))}
        </div>

        <div className='buttons'>
          <button onClick={previous} disabled={index===0}>Previous</button>
          <button onClick={next} disabled={index===questions.length-1}>Next</button>

          {index===questions.length-1 && (
          <button onClick={submisson}>Submit</button>
          )}

         
            <button onClick={resets}>Reset</button>
        
        </div>


      
        {submit && (
          <div className='result'>
                <h1>Quiz Completed</h1>
                <h2>Your Score:{score()}/{questions.length}</h2>
                
          </div>
        )}
     
      </div>
   
  )
}
export default App
