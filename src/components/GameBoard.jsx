import React, { useState } from 'react'


  
function GameBoard({onSelectSquare,gameBoard}) {


    // const gameBoard = [...intialGameBoard];

    // for(const turn of turns){
    //     let {player,square} = turn;
    //     let {row,col} = square;
    //     gameBoard[row][col] = player;
    // }
   
    return (
        <ol id='game-board'>
            {gameBoard.map((row, rowIndex) => (
                <li key={rowIndex}>
                    <ol>
                        {row.map((playerSymbol, colIndex) => (
                            <li key={colIndex}>
                                <button onClick={() => onSelectSquare(rowIndex,colIndex)} disabled={playerSymbol!=null}>{playerSymbol}</button>
                            </li>
                        )
                        )}
                    </ol>
                </li>
            ))}
        </ol>
    )
}

export default GameBoard