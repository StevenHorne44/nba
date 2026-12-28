import type { Player } from "./types";

interface EspnAthlete {
  id: string;
  displayName: string;
  headshot?: {
    href: string;
  };
  displayHeight?: string;
  displayWeight?: string;
  jersey?: string;
  position?: {
    abbreviation: string;
  };
}

interface EspnRosterResponse {
  athletes?: EspnAthlete[];
}

export async function getRoster(abbre: string) {
    
    const apiteam = `http://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/${abbre}/roster`
    try {
      const response = await fetch(apiteam);
      const data: EspnRosterResponse = await response.json();
      // Extract Player details 
      const players : Player[] = data.athletes?.map((athlete: EspnAthlete) => ({
        id: athlete.id,
        fullname: athlete.displayName,
        faceimg: athlete.headshot?.href || "", 
        height: athlete.displayHeight || "",
        weight: athlete.displayWeight || "",
        jersey: athlete.jersey || "",
        position: athlete.position?.abbreviation || "",
        isPlayerSelected: false,
        ppg: 0,
        rpg: 0,
        apg: 0,
        spg: 0,
        bpg: 0,
      })) || [];
      return players;
  } catch (error) {
    console.error('Error fetching NBA Roster', error);
    return [];
    }
  }
