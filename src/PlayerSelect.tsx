import type { Player } from "./types";
import blankPerson from "./images/blank-person.png";


interface PlayerSelectProps {
  player: Player | null;
  onDelete?: () => void;
}

export function PlayerSelect({ player, onDelete }: PlayerSelectProps) {
  if (!player) {
    return (
      <div className="m-2 min-w-36 flex-1 rounded-lg border border-gray-300 bg-white p-4 text-gray-900 shadow-sm">
        <div className="mb-3 h-6 overflow-hidden font-bold">Pick Team Member</div>

        <div className="mb-3 flex items-start gap-3">
          <img className="h-[60px] w-[60px] rounded-full border-2 border-gray-200 object-cover" src={blankPerson} alt="" />
          <div>
            <h4 className="m-0 text-lg text-blue-600">#</h4>
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2 border-b border-gray-100 py-1 last:border-0">
            <span className="text-sm font-semibold text-gray-600">Position:</span>
            <span className="text-sm"> - </span>
          </div>
          <div className="flex items-center justify-between gap-2 border-b border-gray-100 py-1 last:border-0">
            <span className="text-sm font-semibold text-gray-600">Height:</span>
            <span className="text-sm">---</span>
            <span className="text-sm font-semibold text-gray-600">Weight:</span>
            <span className="text-sm">---</span>
          </div>
          <div className="flex items-center justify-between gap-2 border-b border-gray-100 py-1 last:border-0">
            <span className="text-sm font-semibold text-gray-600">PPG:</span>
            <span className="text-sm">---</span>
            <span className="text-sm font-semibold text-gray-600">RPG:</span>
            <span className="text-sm">---</span>
            <span className="text-sm font-semibold text-gray-600">APG:</span>
            <span className="text-sm">---</span>
          </div>
          <div className="flex items-center justify-between gap-2 border-b border-gray-100 py-1 last:border-0">
            <span className="text-sm font-semibold text-gray-600">SPG:</span>
            <span className="text-sm">---</span>
            <span className="text-sm font-semibold text-gray-600">BPG:</span>
            <span className="text-sm">---</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="m-2 min-w-36 flex-1 rounded-lg border border-gray-300 bg-white p-4 text-gray-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-3 flex h-6 items-center justify-between gap-2 overflow-hidden">
        <div className="truncate font-bold">{player.fullname}</div>
        <button
          onClick={onDelete}
          className="shrink-0 rounded px-1 text-gray-700 hover:bg-gray-100"
          aria-label={`Remove ${player.fullname}`}
        >
          <span className="material-icons">delete</span>
        </button>
      </div>
      <div className="mb-3 flex items-start gap-3">
        <img
          src={player.faceimg || blankPerson}
          alt={`${player.fullname} headshot`}
          className="h-[60px] w-[60px] rounded-full border-2 border-gray-200 object-cover"
          onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />

        <div>
          <h4 className="m-0 text-lg text-blue-600">#{player.jersey}</h4>
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2 border-b border-gray-100 py-1 last:border-0">
          <span className="text-sm font-semibold text-gray-600">Position:</span>
          <span className="text-sm">{player.position}</span>
        </div>
        <div className="flex items-center justify-between gap-2 border-b border-gray-100 py-1 last:border-0">
          <span className="text-sm font-semibold text-gray-600">Height:</span>
          <span className="text-sm">{player.height}</span>
          <span className="text-sm font-semibold text-gray-600">Weight:</span>
          <span className="text-sm">{player.weight}</span>
        </div>
        
        <div className="flex items-center justify-between gap-2 border-b border-gray-100 py-1 last:border-0">
          <span className="text-sm font-semibold text-gray-600">PPG:</span>
          <span className="text-sm">{player.ppg}</span>
          <span className="text-sm font-semibold text-gray-600">RPG:</span>
          <span className="text-sm">{player.rpg}</span>
          <span className="text-sm font-semibold text-gray-600">APG:</span>
          <span className="text-sm">{player.apg}</span>
        </div>
        <div className="flex items-center justify-between gap-2 border-b border-gray-100 py-1 last:border-0">
          <span className="text-sm font-semibold text-gray-600">SPG:</span>
          <span className="text-sm">{player.spg}</span>
          <span className="text-sm font-semibold text-gray-600">BPG:</span>
          <span className="text-sm">{player.bpg}</span>
        </div>
      </div>
    </div>
  );
}
