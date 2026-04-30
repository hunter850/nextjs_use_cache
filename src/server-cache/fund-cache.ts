

import { cacheLife } from "next/cache";
import { type RankingCategory, GETv1FundRanking, type RankingParams } from "@/services/fund";

type RankingArgs = {
    category: RankingCategory;
} & RankingParams;

export const getCachedFundRanking = async ({ category, rangeType, onShore, fundGroup }: RankingArgs) => {
    "use cache";
    cacheLife("days");

    return GETv1FundRanking(category, { rangeType, onShore, fundGroup });
};
