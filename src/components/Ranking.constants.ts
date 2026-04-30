import type { RankingCategory } from "@/services/fund";

export const RANKING_FILTERS = {
    onShore: [
        { value: 1 as const, text: "境內" },
        { value: 0 as const, text: "境外" },
    ],
    fundGroup: [
        { value: "", text: "全部" },
        { value: "Equity", text: "股票型" },
        { value: "Fixed Income", text: "債券型" },
        { value: "Balanced", text: "平衡型" },
    ],
    rangeType: {
        pip: ["3m", "6m", "1y", "3y", "5y"],
        normal: ["1d", "1w", "1m", "3m", "6m", "1y", "3y"],
        dividend: ["1w", "1y"],
    },
} as const;

export type RangeTypeValue =
    | (typeof RANKING_FILTERS.rangeType.pip)[number]
    | (typeof RANKING_FILTERS.rangeType.normal)[number]
    | (typeof RANKING_FILTERS.rangeType.dividend)[number];

/** 境內/境外類型 */
export type OnShoreValue = (typeof RANKING_FILTERS.onShore)[number]["value"];

/** 基金類型類型 */
export type FundGroupValue = (typeof RANKING_FILTERS.fundGroup)[number]["value"];

export interface RankingQueryParams {
    /** 排行榜類別 */
    category: RankingCategory;
    /** 時間區間類型 */
    rangeType: RangeTypeValue;
    /** 境內(1) / 境外(0) */
    onShore: OnShoreValue;
    /** 基金類型 */
    fundGroup: FundGroupValue;
}

export const DEFAULT_RANKING_PARAMS: RankingQueryParams = {
    category: "normal",
    rangeType: "1m",
    onShore: 1,
    fundGroup: "",
};
