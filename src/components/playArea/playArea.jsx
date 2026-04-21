import { useEffect, useState } from 'react';
import './playArea.css';

function PlayArea({isPlaying, resetTime, setResultsArray, resultsArray}) {
  const [lastCorrect, setLastCorrect] = useState(new Date());
  //reset time is in seconds
  let randomIndex = Math.floor(Math.random()*9);


  useEffect(()=>{
    if(isPlaying){
      setLastCorrect(new Date());
      randomIndex = Math.floor(Math.random()*9);
      for(let i = 0; i <= 8; i++){
        const dot = document.getElementById(`dot${i}`);
        if(i != randomIndex){
          dot.classList.remove('redDot');
        }else{
          dot.classList.add('redDot');
        }
      }
    }else{
        for(let i = 0; i <= 8; i++){
          const dot = document.getElementById(`dot${i}`);
          dot.classList.remove('redDot');
        }
    }
  },[isPlaying])

  useEffect(()=>{

    if(isPlaying){
      const interval = setInterval(()=>{
        randomIndex = Math.floor(Math.random()*9);
        for(let i = 0; i <= 8; i++){
          const dot = document.getElementById(`dot${i}`);
          if(i == randomIndex){
            dot.classList.add('redDot');
          }else{
            dot.classList.remove('redDot');
          }
        }
      },resetTime*1000);
      return () => clearInterval(interval);
    }
  },[randomIndex, isPlaying, resetTime, lastCorrect]);

  const handleRightCatch = () => {
    
    const responseTime = new Date() - lastCorrect;
    setLastCorrect(new Date());

    setResultsArray((prev)=>[
      ...prev, {reactionTime: responseTime/1000 + "s"}
    ])
  }

  useEffect(()=>{
    if(isPlaying){
      randomIndex = Math.floor(Math.random()*9);
        for(let i = 0; i <= 8; i++){
          const dot = document.getElementById(`dot${i}`);
          if(i != randomIndex){
            dot.classList.remove('redDot');
          }else{
            dot.classList.add('redDot');
          }
        }
      }
  },[lastCorrect])


  const handleCatch = (idClicked) => {
    console.log("handle catch >>>", idClicked, randomIndex);
    if(idClicked == randomIndex){
      handleRightCatch();
    }
  } 


  return (
    <div className='play-area-container'>
      <div className='play-area-heading'>Catch the box</div>
      <div>
        <div className='playarea-row'>
            <div id="dot0" className="playarea-col" onClick={()=>handleCatch(0)}></div>
            <div id="dot1" className="playarea-col" onClick={()=>handleCatch(1)}></div>
            <div id="dot2" className="playarea-col" onClick={()=>handleCatch(2)}></div> 
        </div>
        <div className='playarea-row'>
            <div id="dot3" className="playarea-col" onClick={()=>handleCatch(3)}></div>
            <div id="dot4" className="playarea-col"onClick={()=>handleCatch(4)}></div>
            <div id="dot5" className="playarea-col"onClick={()=>handleCatch(5)}></div>
        </div>
        <div className='playarea-row'>
            <div id="dot6" className="playarea-col"onClick={()=>handleCatch(6)}></div> 
            <div id="dot7" className="playarea-col" onClick={()=>handleCatch(7)}></div>
            <div id="dot8" className="playarea-col" onClick={()=>handleCatch(8)}></div>
        </div>
      </div>
    </div>
  );
}

export default PlayArea;


// need logic abou how we randomise the red bot logic 
