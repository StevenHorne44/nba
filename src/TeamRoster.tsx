import type { Player } from "./types";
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
      className={player.isPlayerSelected ? "bg-black text-white" : ""}
    >
      <td>
        {player.faceimg ? (
          <img src={player.faceimg} alt={player.fullname} className="h-10 w-10 rounded-full object-cover" />
        ) : (
          <img src={blankPerson} alt="" className="h-10 w-10 rounded-full object-cover" />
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
          className="rounded px-2 py-1 text-gray-900 hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
          onClick={() => onAddPlayer?.(player)}
          disabled={player.isPlayerSelected}
        >
          {player.isPlayerSelected ? (
            <span className="material-icons">done</span>
          ) : (
            <span className="material-icons">add</span>
          )}
        </button>
      </td>
    </tr>
  );
}

export default function TeamRoster({ playerDetails, onAddPlayer }: TeamRosterProps) {
  return (
    <div className="h-full w-full overflow-auto">
      <table className="min-w-[720px] w-full table-fixed border-collapse text-center text-sm">
        <thead className="sticky top-0 bg-blue-600 text-white">
          <tr>
            <th className="p-2"></th>
            <th className="p-2">Full Name</th>
            <th className="p-2">Height</th>
            <th className="p-2">Weight</th>
            <th className="p-2">Jersey</th>
            <th className="p-2">Position</th>
            <th className="p-2">PPG</th>
            <th className="p-2">APG</th>
            <th className="p-2">RPG</th>
            <th className="p-2">Add</th>
          </tr>
        </thead>
        <tbody>
          {playerDetails.map((player) => (
            <PlayerRow
              key={player.fullname}
              player={player}
              onAddPlayer={onAddPlayer}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}


