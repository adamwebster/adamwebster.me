'use client';

import { useState } from 'react';
import { Pagination } from '@/design-system';

export default function PaginationBasic() {
  const [page, setPage] = useState(0);

  return <Pagination page={page} pageSize={10} total={42} onChange={setPage} />;
}
