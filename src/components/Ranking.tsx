import RankingClient from "./Ranking.client";
import { getCachedFundRanking } from "@/server-cache/fund-cache";
import { DEFAULT_RANKING_PARAMS } from "./Ranking.constants";

const Ranking = async () => {
  const initialData = await getCachedFundRanking(DEFAULT_RANKING_PARAMS);
  return <RankingClient initialData={initialData} />;
};

export default Ranking;