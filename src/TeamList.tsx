import type { Team } from './types';

interface TeamListProps {
  teamNames: Team[];
  search: string;
  getRoster: (abbre: string) => void;
}


export default function TeamList({ teamNames, search, getRoster }: TeamListProps) {

  return (

    <ul className="m-0 flex min-h-0 list-none flex-1 flex-col gap-2 overflow-y-auto p-0">
      {/* 1. Filter the list first */}
      {teamNames.filter((team) =>
        team.name.toLowerCase().includes(search.toLowerCase())
      ).length === 0 ? (
        /* 2. Show this if empty */
        <li>No teams found</li>
      ) : (
        /* 3. Otherwise, filter again and map */
        teamNames
          .filter((team) =>
            team.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((team) => (
            <li key={team.name} className="flex shrink-0 items-center gap-2">
              <img
                src={team.logo}
                alt={team.name}
                className="h-[25px] w-[25px] shrink-0 object-contain"
              />
              <button
                className="w-full rounded bg-white px-2 py-1 text-left text-lg text-gray-900 hover:bg-gray-100"
                onClick={() => getRoster(team.abbre)}
              >
                {team.name} {team.abbre}
              </button>

            </li>
          ))
      )}
    </ul>
  )

}
