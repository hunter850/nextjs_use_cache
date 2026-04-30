"use client";

import type { FundRankingResponse } from "@/services/fund";
import { useQuery } from "@tanstack/react-query";
import { GETv1FundRanking } from "@/services/fund";
import { DEFAULT_RANKING_PARAMS } from "./Ranking.constants";

interface RankingClientProps {
    initialData: FundRankingResponse;
}

const RankingClient = ({ initialData }: RankingClientProps) => {
    const { data, refetch, isFetching } = useQuery({
        queryKey: ["ranking"],
        initialData,
        queryFn: () =>
            GETv1FundRanking(DEFAULT_RANKING_PARAMS.category, {
                rangeType: DEFAULT_RANKING_PARAMS.rangeType,
                onShore: DEFAULT_RANKING_PARAMS.onShore,
                fundGroup: DEFAULT_RANKING_PARAMS.fundGroup,
            }),
    });

    const rankingItems = data?.items?.data || [];

    return (
        <div className="w-full max-w-5xl mx-auto p-4 md:p-8">
            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-all duration-300">
                {/* Header Section */}
                <div className="p-6 md:p-8 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-linear-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-950">
                    <div>
                        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
                            <span className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-xl shadow-lg shadow-blue-500/20">
                                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                </svg>
                            </span>
                            基金排行
                        </h2>
                        <p className="mt-2 text-slate-500 dark:text-slate-400 font-medium">
                            即時追蹤市場表現最優異的基金
                        </p>
                    </div>
                    <button
                        onClick={() => refetch()}
                        disabled={isFetching}
                        className="group relative flex items-center justify-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-3 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 overflow-hidden cursor-pointer"
                    >
                        <div className={`transition-transform duration-700 ${isFetching ? 'animate-spin' : 'group-hover:rotate-180'}`}>
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                        </div>
                        <span className="relative z-10">{isFetching ? "更新數據中..." : "重新整理"}</span>
                    </button>
                </div>

                {/* Table Section */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead>
                            <tr className="bg-slate-50/50 dark:bg-slate-950/50">
                                <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-center w-20">排名</th>
                                <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">基金名稱</th>
                                <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">績效表現</th>
                                <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">當前淨值</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {rankingItems.map((item, index) => {
                                const isPositive = item.performance > 0;
                                const isNegative = item.performance < 0;
                                const rank = index + 1;

                                return (
                                    <tr key={item.cnyesId} className="group hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-colors">
                                        <td className="px-6 py-6 text-center">
                                            <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl font-black text-sm shadow-sm ${
                                                rank === 1 ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400 ring-2 ring-amber-200 dark:ring-amber-800' :
                                                rank === 2 ? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 ring-2 ring-slate-200 dark:ring-slate-700' :
                                                rank === 3 ? 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400 ring-2 ring-orange-200 dark:ring-orange-800' :
                                                'bg-transparent text-slate-400'
                                            }`}>
                                                {rank}
                                            </div>
                                        </td>
                                        <td className="px-6 py-6">
                                            <div className="flex flex-col gap-1">
                                                <a 
                                                    href={item.forSaleUrl} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer"
                                                    className="text-base font-bold text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-2 group/link"
                                                >
                                                    {item.displayNameLocal}
                                                    <svg className="w-4 h-4 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                    </svg>
                                                </a>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-xs font-mono px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-md">
                                                        {item.cnyesId}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-6 text-right">
                                            <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-black shadow-sm ${
                                                isPositive ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400' :
                                                isNegative ? 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400' :
                                                'bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                                            }`}>
                                                {isPositive && (
                                                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 15l7-7 7 7" />
                                                    </svg>
                                                )}
                                                {isNegative && (
                                                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                )}
                                                {isPositive ? `+${item.performance.toFixed(2)}` : item.performance.toFixed(2)}%
                                            </div>
                                        </td>
                                        <td className="px-6 py-6 text-right">
                                            <div className="text-base font-bold text-slate-900 dark:text-white tabular-nums">
                                                {item.nav.toFixed(4)}
                                            </div>
                                            <div className="text-[11px] font-medium text-slate-400 mt-1 uppercase tracking-tighter">
                                                更新: {(() => {
                                                    const d = new Date(item.lastUpdate * 1000);
                                                    return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}`;
                                                })()}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Empty State */}
                {rankingItems.length === 0 && (
                    <div className="p-20 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl mb-4">
                            <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">暫無資料</h3>
                        <p className="text-slate-500 dark:text-slate-400">目前沒有可顯示的基金排行數據</p>
                    </div>
                )}

                {/* Footer */}
                <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex justify-center">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                        Data provided by CNYES • Total {data?.items?.total || 0} items
                    </span>
                </div>
            </div>
        </div>
    );
};

export default RankingClient;
