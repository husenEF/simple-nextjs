const TableHeader = ({ children }: { children: React.ReactNode }) => {
  return (
    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
      {children}
    </th>
  );
};

const Table = ({
  header,
  rows,
}: {
  header: string[];
  rows: { id: number; title: string; brand: string; category: string }[];
}) => {
  return (
    <table className="min-w-full divide-y divide-gray-200">
      <thead className="bg-gray-50">
        <tr>
          {header.map((h) => {
            return <TableHeader key={h}>{h}</TableHeader>;
          })}
        </tr>
      </thead>
      <tbody className="bg-white divide-y divide-gray-200">
        {rows.map((row) => {
          return (
            <tr key={row.id}>
              <td className="px-6 py-4 whitespace-nowrap">{row.title}</td>
              <td className="px-6 py-4 whitespace-nowrap">{row.brand}</td>
              <td className="px-6 py-4 whitespace-nowrap">{row.category}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default Table;
