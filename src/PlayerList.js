
import React from 'react';
import Player from './Player';
import players from './players';
import playerList from './playerList.css';

const PlayersList = () => {
  return (
    <div className={playerList.container}>
      {players.map((player, index) => (
        <Player key={index} {...player} />
      ))}
    </div>
  );
};

export default PlayersList;
