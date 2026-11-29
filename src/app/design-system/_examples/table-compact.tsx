import { Table } from '@/design-system';

export default function TableCompact() {
  return (
    <Table caption="Revenue by month" compact>
      <thead>
        <tr>
          <th scope="col">Month</th>
          <th scope="col">Revenue</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>October</td>
          <td>$20,120</td>
        </tr>
        <tr>
          <td>November</td>
          <td>$20,834</td>
        </tr>
      </tbody>
    </Table>
  );
}
