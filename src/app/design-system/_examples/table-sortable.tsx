'use client';

import { useState } from 'react';
import { Card, SortHeader, Table } from '@/design-system';

const ROWS = [
  { company: 'Birch Energy', price: 299 },
  { company: 'Cobalt Labs', price: 99 },
  { company: 'Drift Freight', price: 29 },
];

export default function TableSortable() {
  const [ascending, setAscending] = useState(true);
  const rows = [...ROWS].sort(
    (a, b) => (a.price - b.price) * (ascending ? 1 : -1),
  );

  return (
    <Card flush className="overflow-hidden">
      <Table caption="Customers">
        <thead>
          <tr>
            <th scope="col">Company</th>
            <SortHeader
              direction={ascending ? 'ascending' : 'descending'}
              onSort={() => setAscending(!ascending)}
            >
              Monthly
            </SortHeader>
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.company}>
              <th scope="row">{row.company}</th>
              <td className="tabular-nums">${row.price}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Card>
  );
}
