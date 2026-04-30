'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import { ReactNode } from 'react';

import queryClient from './client';

/**
 * React Query Provider 元件屬性。
 */
interface QueryProviderProps {
  /** 子元件 */
  children: ReactNode;
  /** 是否隱藏開發者工具，預設為 false */
  isHideDevtools?: boolean;
  /** React Query 預先載入的狀態資料 */
  dehydratedState?: unknown;
}

/**
 * React Query Provider 元件。
 * 提供 React Query 的 QueryClient 給整個應用程式使用。
 *
 * @param props - 元件屬性
 * @returns QueryClientProvider 包裝的子元件
 */
const QueryProvider = ({ children, isHideDevtools = false }: QueryProviderProps) => {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {!isHideDevtools && <ReactQueryDevtools initialIsOpen={false} />}
    </QueryClientProvider>
  );
};

export default QueryProvider;
