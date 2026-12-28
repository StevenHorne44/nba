import { PlayerSelect } from "./PlayerSelect";
import type { Player, MadeTeam } from "./types";
import { getAllTeams, createTeam, updateTeam, deleteTeam } from "./getAllTeams";
import { useState, useEffect } from "react";
import TeamTotals from "./TeamTotals";
import { useDroppable } from "@dnd-kit/react";

interface TeamSelectionProps {
  selectedPlayers: (Player | null)[];
  setSelectedPlayers: React.Dispatch<React.SetStateAction<(Player | null)[]>>;
  removePlayer: (index: number) => void;
}

function DroppableSlot({
  index,
  children,
}: {
  index: number;
  children: React.ReactNode;
}) {
  const { ref, isDropTarget } = useDroppable({
    id: `slot-${index}`,
    data: { index },
  });

  return (
    <div
      ref={ref}
      className={`min-w-36 flex-1 rounded-lg ${isDropTarget ? "outline-4 outline-black" : ""}`}
    >
      {children}
    </div>
  );
}


export default function TeamSelection({selectedPlayers, setSelectedPlayers, removePlayer,}: TeamSelectionProps) {
  
  const [teams, setTeams] = useState<MadeTeam[]>([]);
  const [loading, setloading] = useState(true);
  const [error, setError] = useState<string | null>(null)
  const [selectedTeamName, setSelectedTeamName] = useState("");
  const [selectedTeamId, setSelectedTeamId] = useState<number | null>(null)
  const [newTeam, setNewTeam] = useState(false);
  const [newTeamName, setNewTeamName] = useState("");




  useEffect(() => {
    fetchTeamNames();
  }, []);

  const fetchTeamNames = async () => {
    try {
      setloading(true);
      const data = await getAllTeams();
      setTeams(data || []);
      setError(null)
    } catch (err) {
      console.log(err) 
      setTeams([])
    } finally {
      setloading(false)
    }
  }


  const handleTeamChange = (teamName: string) => {
    setSelectedTeamName(teamName);

    const team = teams.find((t) => t.TeamName === teamName);

    if (team) {
      setSelectedTeamId(team.Id || null)
      const players: (Player | null)[] = [...team.Players];
      while (players.length < 5) players.push(null);
      setSelectedPlayers(players);
    } else {
      setSelectedTeamId(null)
      setSelectedPlayers([null, null, null, null, null]);
    }
  };

  const handleCancelNewTeam = () => {
    setNewTeam(false);
    setSelectedTeamName("");
    setNewTeamName("");
    setSelectedPlayers([null, null, null, null, null]);
  };
  
  const handleNew = () => {
    setSelectedPlayers([null, null, null, null, null])
    setNewTeam(true)
    setSelectedTeamId(null)
    setSelectedTeamName("");
    setNewTeamName("");
  };


  const handleAddTeam = async () => {
    if (!newTeamName) return;
    try {
      await createTeam({ TeamName: newTeamName, Players: selectedPlayers as Player[] });
      await fetchTeamNames();
      handleCancelNewTeam();
    } catch (err) {
      console.log(err)
      setError("Failed to create team")
    }
  };

   const handleSaveTeam = async () => {
    if (!selectedTeamId) return;
    try {
      await updateTeam(selectedTeamId, { TeamName: selectedTeamName, Players: selectedPlayers as Player[] });
      await fetchTeamNames();
    } catch (err) {
      console.error(err);
      setError("Failed to update team");
    }
  };

  const handleDeleteTeam = async () => {
    if (!selectedTeamId) return;
    try {
      await deleteTeam(selectedTeamId);
      setSelectedTeamId(null);
      setSelectedTeamName("");
      setSelectedPlayers([null, null, null, null, null]);
      await fetchTeamNames();
    } catch (err) {
      console.error(err);
      setError("Failed to delete team");
    }
  };

  if (loading) return <p>Loading teams...</p>;
  //if (error) return <p>{error}</p>;



  return (
    <section className="m-4 mb-2 flex shrink-0 flex-col gap-3 rounded-xl border-[3px] border-black bg-red-600 p-4 text-white">
      <div className="flex flex-wrap gap-2">
        <select
          className="rounded border border-gray-300 bg-white px-3 py-2 text-gray-900"
          disabled={newTeam}
          value={selectedTeamName}
          onChange={(e) => handleTeamChange(e.target.value)}
        >
          <option value="" disabled>
            --- My saved teams ---
          </option>
          {teams.map((team) => (
            <option key={team.Id} value={team.TeamName}>
              {team.TeamName}
            </option>
          ))}
        </select>
        <button
          className="rounded bg-black px-4 py-2 font-semibold text-white enabled:hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
          onClick={handleNew}
          disabled={newTeam}
        >
          New
        </button>
      </div>

      {error && (
        <p role="alert" className="m-0 rounded bg-white p-2 text-red-700">
          {error}
        </p>
      )}

      <h3 className="m-0 text-center text-lg font-semibold">
        Team Name:{" "}
        <input
          className="max-w-full rounded border border-gray-300 bg-white px-2 py-1 font-normal text-gray-900"
          value={newTeam ? newTeamName : selectedTeamName}
          onChange={(e) =>
            newTeam ? setNewTeamName(e.target.value) : setSelectedTeamName(e.target.value)
          }
        />
      </h3>


      <div className="flex flex-wrap items-stretch gap-2">
        {selectedPlayers.map((player, idx) => (
          <DroppableSlot key={idx} index={idx }>
            <PlayerSelect key={idx} player={player} onDelete={() => removePlayer(idx)} />
          </DroppableSlot>
        ))}


        <div className="flex min-w-36 flex-col gap-3">
          <TeamTotals selectedPlayers={selectedPlayers} />
          {newTeam ? (
            <div className="flex gap-2">
              <button
                className="rounded bg-gray-200 px-3 py-2 font-semibold text-gray-900 hover:bg-gray-300"
                onClick={handleCancelNewTeam}
              >
                CANCEL
              </button>
              <button
                className="rounded bg-black px-3 py-2 font-semibold text-white enabled:hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={!newTeamName}
                onClick={handleAddTeam}
              >
                ADD
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <button
                className="rounded bg-gray-200 px-3 py-2 font-semibold text-gray-900 hover:bg-gray-300"
                onClick={handleDeleteTeam}
              >
                DELETE
              </button>
              <button
                className="rounded bg-black px-3 py-2 font-semibold text-white enabled:hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={!selectedTeamName}
                onClick={handleSaveTeam}
              >
                SAVE
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
