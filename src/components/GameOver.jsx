import React from 'react'

function GameOver({ winner, handleRematch }) {
    return (
        <div id='game-over'>
            <h2>Game Over</h2>
            <p>{winner == 'Draw' ? "Draw" : `${winner} won`}</p>
            <button onClick={handleRematch} >Rematch</button>
        </div>
    )
}

export default GameOver