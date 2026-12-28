interface SeasonStats {
  stats: string[]
}

interface StatCategory {
  name: string
  names: string[]
  statistics?: SeasonStats[]
}

interface PlayerStatsResponse {
  categories?: StatCategory[]
}

export async function getPlayerStats(athleteId: string) {
  try {
    const response = await fetch(`http://127.0.0.1:5000/api/player-stats/${athleteId}`);
    const data: PlayerStatsResponse =  await response.json();

    const averagesCategory = data.categories?.find((c: StatCategory) => c.name === "averages");
    if (!averagesCategory) return { ppg: 0, rpg: 0, apg: 0, spg: 0, bpg: 0};

    const names: string[] = averagesCategory.names;
    const seasons = averagesCategory.statistics;
    if (!seasons?.length) return { ppg: 0, rpg: 0, apg: 0, spg: 0, bpg: 0};

    // Most recent season is the last entry in the array
    const latestSeason = seasons[seasons.length - 1];
    const stats: string[] = latestSeason.stats;

    const getStat = (statName: string) => {
      const index = names.indexOf(statName);
      return index === -1 ? 0 : parseFloat(stats[index]) || 0;
    };

    return {
      ppg: getStat("avgPoints"),
      rpg: getStat("avgRebounds"),
      apg: getStat("avgAssists"),
      spg: getStat("avgSteals"),
      bpg: getStat("avgBlocks"),
    };
  } catch (error) {
    console.error('Error fetching player stats:', error);
    return { ppg: 0, rpg: 0, apg: 0, spg: 0, bpg: 0, };
  }
}