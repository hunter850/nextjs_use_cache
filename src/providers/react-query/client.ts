import { QueryClient } from '@tanstack/react-query';

/** 查詢失敗時的最大重試次數。 */
const MAX_RETRIES = 1;

/**
 * React Query 客戶端實例。
 * 配置全域查詢行為，包含快取時間、重試策略等。
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 視窗重新聚焦時不自動重新請求資料
      refetchOnWindowFocus: false,
      // 網路重新連線時不自動重新請求資料
      refetchOnReconnect: false,
      // 資料過期時間（毫秒），超過此時間視為過期資料
      staleTime: 60 * 1000,
      // 快取保留時間（毫秒），超過此時間會被垃圾回收
      gcTime: 60 * 1000,
      // 查詢失敗時的重試次數
      retry: MAX_RETRIES
    }
  }
});

export default queryClient;
