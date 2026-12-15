'use client';

import dynamic from 'next/dynamic';
import RouteIslandSkeleton from '../../components/RouteIslandSkeleton';

const PayoutReversalsClient = dynamic(() => import('./PayoutReversalsClient'), {
  ssr: false,
  loading: () => <RouteIslandSkeleton />,
});

export default function PayoutReversalsIsland() {
  return <PayoutReversalsClient />;
}
