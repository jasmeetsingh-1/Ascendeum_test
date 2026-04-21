import { useState } from 'react';
import './App.css';
import Header from './components/header/Header';
import PlayArea from './components/playArea/playArea';
import ResultsTable from './components/resultsTable/resultsTable';


function App() {
  const [resetTime, setResetTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [resultsArray, setResultsArray] = useState([]);

  const handleStart = () =>{
    setIsPlaying(true);
  }

  const handlePause = () => {
    setIsPlaying(false);
  }

  const handleReset = () => {
    setResultsArray([]);
    setResetTime(0);
    setIsPlaying(false)
  }

  return (
    <div className='app-holder'>
      <div className='app'>
        <Header resetTime={resetTime} setResetTime={setResetTime} handleStart={handleStart} handlePause={handlePause} handleReset={handleReset}/>
        <PlayArea isPlaying={isPlaying} resetTime={resetTime} setResultsArray={setResultsArray} resultsArray={resultsArray}/>
        <ResultsTable resultsArray={resultsArray}/>
      </div>
    </div>
  );
}

export default App;
