interface EspnTeamEntry {
  team: {
    displayName: string;
    abbreviation: string;
    logos?: Array<{
      href: string;
    }>;
  };
}

interface EspnTeamsResponse {
  sports?: Array<{
    leagues?: Array<{
      teams?: EspnTeamEntry[];
    }>;
  }>;
}

export async function callEspn() {
  try {
    const response = await fetch('http://127.0.0.1:5000/api/espn-teams/');
    const data: EspnTeamsResponse = await response.json();
    console.log('ESPN raw response:', data);   // <-- add this

    const teams = data.sports?.[0]?.leagues?.[0]?.teams?.map((teamObj: EspnTeamEntry) => ({
      name: teamObj.team.displayName,
      logo: teamObj.team.logos?.[0]?.href || "",
      abbre: teamObj.team.abbreviation,
    })) || [];

    console.log('Mapped teams:', teams);        // <-- and this
    return teams;
  } catch (error) {
    console.error('Error fetching NBA teams:', error);
    return [];
  }
}