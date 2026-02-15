import React, { useState } from 'react'

function Player({ name,onNameChange, symbol, isActive }) {
  const [playerName, setPlayerName] = useState(name);
  const [isEditing, setIsEditing] = useState(false);

  function handlePlayerName() {
    setIsEditing(prev => !prev);
  }

  function handleInputChange(e) {
    setPlayerName(e.target.value)
    onNameChange(e)
  }

  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player">
        {!isEditing ?
          <span className="player-name">{playerName}</span> :
          <input type="text" value={playerName} onChange={handleInputChange} />
        }
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handlePlayerName}>{isEditing ? "Save" : "Edit"}</button>
    </li>
  )
}

export default Player