import type { Player } from "./types";
import blankPerson from './images/blank-person.png'
import { useDraggable } from "@dnd-kit/react";
import { useState } from "react"

interface TeamRosterProps {
  playerDetails: Player[];
  onAddPlayer?: (player: Player) => void;
}

interface PlayerRowProps {
  player: Player;
  onAddPlayer?: (player: Player) => void

}

type SortKey =
  | "fullname"
  | "height"
  | "weight"
  | "jersey"
  | "position"
  | "ppg"
  | "apg"
  | "rpg"
  | "spg"
  | "bpg"

const sortableColumns: { key: SortKey; label: string }[] = [
  { key: "fullname", label: "Full Name" },
  { key: "height", label: "Height" },
  { key: "weight", label: "Weight" },
  { key: "jersey", label: "Jersey" },
  { key: "position", label: "Position" },
  { key: "ppg", label: "PPG" },
  { key: "rpg", label: "RPG" },
  { key: "apg", label: "APG" },
  { key: "spg", label: "SPG" },
  { key: "bpg", label: "BPG" },
];

function PlayerRow({ player, onAddPlayer }: PlayerRowProps) {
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
      <td>{player.rpg || '-'}</td>
      <td>{player.apg || '-'}</td>
      <td>{player.spg || '-'}</td>
      <td>{player.bpg || '-'}</td>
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
  const [sortKey, setSortKey] = useState<SortKey>("fullname");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  function handleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDirection((direction) => direction === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDirection("desc");
    }
  }

  const sortedPlayerDetails = [...playerDetails].sort((a, b) => {
    const aValue = a[sortKey];
    const bValue = b[sortKey];

    const comparison =
      typeof aValue === "number" && typeof bValue === "number"
        ? aValue - bValue
        : String(aValue ?? "").localeCompare(String(bValue ?? ""), undefined, {
          numeric: true,
          sensitivity: "base",
        });

    return sortDirection === "asc" ? comparison : -comparison;
  });


  return (
    <div className="h-full w-full overflow-auto">
      <table className="min-w-[720px] w-full table-fixed border-collapse text-center text-sm">
        <thead className="sticky top-0 bg-blue-600 text-white">
          <tr>
            <th className="p-1"></th>

            {sortableColumns.map(({ key, label }) => (
              <th
                key={key}
                className="p-2"
                aria-sort={
                  sortKey === key
                    ? sortDirection === "asc" ? "ascending" : "descending"
                    : "none"
                }
              >
                <button
                  type="button"
                  className="inline-flex items-center gap-1 hover:underline"
                  onClick={() => handleSort(key)}
                >
                  {label}
                  <span aria-hidden="true">
                    {sortKey === key ? (sortDirection === "asc" ? "▲" : "▼") : "↕"}
                  </span>
                </button>
              </th>
            ))}

            <th className="p-2">Add</th>
          </tr>
        </thead>
        <tbody>
          {sortedPlayerDetails.map((player) => (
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


