import './Header.css';
import { useState } from 'react';

function Header({resetTime, setResetTime, handleStart, handlePause, handleReset}) {
   
    const buttons = [
        {
            label: "Start",
            Onclick: () => {handleStart()}
        },
        {
            label: "Pause",
            Onclick: () => {handlePause()}
        },
        {
            label: "Reset",
            Onclick: () => {handleReset()}
        }
    ]
  return (
    <div className='header-container'>
        <h2 className="header-heading">Welcome to box hunt</h2>
        <p>A game of catching the colored box</p>
        <div>
            <div className='buttons-container'>
            {buttons.map((item, idx)=>{
                return (
                    <button key={idx} onClick={item.Onclick} >{item.label}</button>
                )
            })}
            </div>
            <form id="reset-input" className='header-form-reset-time'
            onSubmit={(e)=>{
                e.preventDefault();
                handleStart();
            }}
            >
                <label style={{marginRight: "10px"}}>Reset time in seconds</label>
                <input type="number" value={resetTime} onChange={(e)=>setResetTime(e.target.value)} min={1} />
            </form>
        </div>
    </div>
  );
}

export default Header;
