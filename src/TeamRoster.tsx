import type { Player } from "./types";
import './App.css'
import blankPerson from './images/blank-person.png'
import { useDraggable } from "@dnd-kit/react";

interface TeamRosterProps {
    playerDetails: Player[];
    onAddPlayer?: (player: Player) => void;
}

interface PlayerRowProps {
  player: Player;
  onAddPlayer?:( player:Player) => void

}

function PlayerRow({ player, onAddPlayer}: PlayerRowProps) {
  const { ref } = useDraggable({
    id: player.fullname, // Must be unique per row
    data: { player },  
    disabled: player.isPlayerSelected,
  });
  return (
    <tr
      ref={ref}
      style={{
        backgroundColor: player.isPlayerSelected ? 'black' : undefined,
        color: player.isPlayerSelected ? 'white' : undefined,
      }}
    >
      <td>
        {player.faceimg ? (
          <img src={player.faceimg} alt={player.fullname} className="player-icon" />
        ) : (
          <img src={blankPerson} className="player-icon" />
        )}
      </td>
      <td>{player.fullname}</td>
      <td>{player.height || '-'}</td>
      <td>{player.weight || '-'}</td>
      <td>{player.jersey || '-'}</td>
      <td>{player.position || '-'}</td>
      <td>{player.ppg || '-'}</td>
      <td>{player.apg || '-'}</td>
      <td>{player.rpg || '-'}</td>
      <td>
        <button
          onClick={() => onAddPlayer?.(player)}
          disabled={player.isPlayerSelected}
        >
          {player.isPlayerSelected ? (
            <span className="material-icons delete-button">done</span>
          ) : (
            <span className="material-icons delete-button">add</span>
          )}
        </button>
      </td>
    </tr>
  );
}

export default function TeamRoster({ playerDetails, onAddPlayer }: TeamRosterProps) {
  return (
    <div >
      <table className="team-roster" >
        <thead>
          <tr>
            <th></th>
            <th>Full Name</th>
            <th>Height</th>
            <th>Weight</th>
            <th>Jersey</th>
            <th>Position</th>
            <th> PPG</th>
            <th> APG</th>
            <th> RPG</th>
            <th>Add</th>
          </tr>
        </thead>
        <tbody>
          {playerDetails.map((player) => (
            <PlayerRow
              key={player.fullname}
              player ={player}
              onAddPlayer={onAddPlayer}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}


