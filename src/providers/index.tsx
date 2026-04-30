import { ReactNode } from 'react';

import { QueryProvider } from './react-query';

interface ProvidersProps {
  /** 子元件 */
  children: ReactNode;
}

const Providers = ({ children }: ProvidersProps) => {
  return (
    <QueryProvider>
      {children}
    </QueryProvider>
  );
};

export default Providers;
