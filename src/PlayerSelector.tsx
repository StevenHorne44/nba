import SearchBar from "./SearchBar";
import { useState, useEffect } from "react";
import { callEspn } from "./callEspn";
import type { Team, Player } from "./types";
import TeamList from "./TeamList";
import TeamRoster from "./TeamRoster";
import { getRoster } from "./getRoster";
import { getPlayerStats } from "./getPlayerStats";

interface PlayerSelectorProps {
    selectedPlayers: (Player | null)[];
    setSelectedPlayers: React.Dispatch<React.SetStateAction<(Player | null)[]>>;
}

export default function PlayerSelector({ selectedPlayers, setSelectedPlayers }: PlayerSelectorProps) {
    const [search, setSearch] = useState("");
    const [teamNames, setTeamNames] = useState<Team[]>([]);
    const [playerDetails, setPlayerDetails] = useState<Player[]>([]);
    const [selectedTeamAbbre, setSelectedTeamAbbre] = useState("");

    useEffect(() => {
        async function fetchTeams() {
            const teams = await callEspn();
            setTeamNames(teams);
        }
        fetchTeams();
    }, []);

    useEffect(() => {
    if (!selectedTeamAbbre) return;
    async function fetchRoster() {
        const roster = await getRoster(selectedTeamAbbre);
        const enriched = await Promise.all(
            roster.map(async (p) => {
                const stats = await getPlayerStats(p.id);
                return { ...p, ...stats };
            })
        );
        setPlayerDetails(enriched);
    }
    fetchRoster();
}, [selectedTeamAbbre]);

    function handleAddPlayer(player: Player) {
        const emptyIndex = selectedPlayers.findIndex((p) => p === null);
        if (emptyIndex === -1) return;
        const newSelected = [...selectedPlayers];
        newSelected[emptyIndex] = player;
        setSelectedPlayers(newSelected);
    }

    return (
        <section className="m-4 mt-2 grid min-h-0 flex-1 grid-cols-[minmax(10rem,1fr)_minmax(0,3fr)] gap-x-16 grid-rows-[3rem_minmax(0,1fr)] overflow-hidden rounded-xl border-[3px] border-black bg-blue-600 p-4 text-white">
            <h3 className="col-span-2 m-0 text-lg font-semibold">Player Selector</h3>
            <div className="flex min-h-0 flex-col overflow-hidden">
                <SearchBar search={search} setSearch={setSearch} />
                <h4 className="my-2">NBA Teams</h4>
                <TeamList
                    teamNames={teamNames}
                    search={search}
                    getRoster={(abbre) => setSelectedTeamAbbre(abbre)}
                />

            </div>
            <div className="min-h-0 min-w-0 overflow-hidden">
                {playerDetails.length > 0 && (
                    <TeamRoster
                        playerDetails={playerDetails.map((p) => ({
                            ...p,
                            isPlayerSelected: selectedPlayers.some((sp) => sp?.fullname === p.fullname),
                        }))}
                        onAddPlayer={handleAddPlayer}
                    />
                )}
            </div>
        </section>
    );
}
