'use client';

import { createClient, Provider, debugExchange, cacheExchange, fetchExchange } from 'urql';
import { ReactNode, useMemo } from 'react';

export default function UrqlProvider({ children }: { children: ReactNode }) {
  const client = useMemo(
    () =>
      createClient({
        url: '/api/graphql', // This is your GraphQL endpoint
        exchanges: [debugExchange, cacheExchange, fetchExchange],
        fetchOptions: {
          credentials: 'same-origin', // ensures cookies are sent with requests
        },
      }),
    []
  );

  return <Provider value={client}>{children}</Provider>;
}
