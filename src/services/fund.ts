export interface RankingParams {
    /** 時間區間類型（如 '1d', '1m', '3m', '6m', '1y', '3y', '5y'） */
    rangeType?: string;
    /** 境內(1) / 境外(0) */
    onShore?: 0 | 1;
    /** 基金類型（'' | 'Equity' | 'Fixed Income' | 'Balanced'） */
    fundGroup?: string;
}

export type PageData<T> = {
    data: T;
    total: number;
    per_page: number;
    current_page: number;
    last_page: number;
    next_page_url: string | null;
    prev_page_url: string | null;
    from: number;
    to: number;
};

export type Response<T extends Record<string, unknown>> = {
    message: string;
    statusCode: number;
} & T;

export type RankingCategory = "pip" | "normal" | "dividend";

export interface FundRankingItem {
    /** 基金唯一識別碼 */
    cnyesId: string;
    /** 淨值 */
    nav: number;
    /** 基金本地化顯示名稱 */
    displayNameLocal: string;
    /** 是否可銷售（1: 是, 0: 否） */
    forSale: 0 | 1;
    /** 最後更新時間（Unix timestamp） */
    lastUpdate: number;
    /** FundYes ID */
    fundYesId: string | null;
    /** 銷售狀態 */
    saleStatus: 0 | 1;
    /** 銷售連結 */
    forSaleUrl: string;
    /** 績效表現（百分比） */
    performance: number;
}

export type FundRankingResponse = Response<{
    items: PageData<FundRankingItem[]>;
}>;

const removeNullishParams = <T extends Record<string, unknown>>(object: T) => {
    const newObject: Partial<T> = {};

    for (const key of Object.keys(object)) {
        if (object[key] !== undefined && object[key] !== null) newObject[key as keyof T] = object[key as keyof T];
    }

    return newObject;
};

export const GETv1FundRanking = async (
    type: RankingCategory,
    { rangeType, onShore, fundGroup }: RankingParams = {},
): Promise<FundRankingResponse> => {
    console.log("fetch api")
    const apiURL = `https://fund.api.cnyes.com/fund/api/v1/funds/performance/ranking/${type}`;
    const params = removeNullishParams({ rangeType, onShore, fundGroup });
    const urlSearchParams = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
        if (value !== undefined) {
            urlSearchParams.append(key, value as string);
        }
    }
    const response = await fetch(apiURL + "?" + urlSearchParams.toString(), {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) throw new Error("Failed to fetch data");
    return response.json();
};

