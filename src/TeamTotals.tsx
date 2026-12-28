import type { Player } from "./types";

interface TeamTotalsProps {
    selectedPlayers: (Player | null)[];
}

export default function TeamTotals({ selectedPlayers }: TeamTotalsProps) {
  const active = selectedPlayers.filter((p): p is Player => p !== null);

  const totals = active.reduce(
    (acc, p) => ({
      ppg: acc.ppg + (p.ppg ?? 0),
      rpg: acc.rpg + (p.rpg ?? 0),
      apg: acc.apg + (p.apg ?? 0),
      spg: acc.spg + (p.spg ?? 0),
      bpg: acc.bpg + (p.bpg ?? 0),
    }),
    { ppg: 0, rpg: 0, apg: 0, spg: 0, bpg: 0}
  );

    return (    
        <div className="min-w-28 rounded-lg bg-white p-3 text-gray-900">
            <h4 className="m-0 mb-2 font-bold">Team Totals</h4>
            <p className="my-1">PPG: {totals.ppg.toFixed(1)}</p>
            <p className="my-1">RPG: {totals.rpg.toFixed(1)}</p>
            <p className="my-1">APG: {totals.apg.toFixed(1)}</p>
            <p className="my-1">SPG: {totals.spg.toFixed(1)}</p>
            <p className="my-1">BPG: {totals.bpg.toFixed(1)}</p>
        </div>
    );
}