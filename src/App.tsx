import { IntiliGrid } from "./components/IntiliGrid";
import type { GridColumn } from "./components/IntiliGrid";
interface Customer {
  id: number;
  name: string;
  email: string;
  country: string;
}
/*const rows = Array.from({ length: 100000 }, (_, i) => ({
  id: i + 1,
  name: `Customer ${i + 1}`,
  email: `customer${i + 1}@example.com`,
  country: "India",
}));
 const rows: Customer[] = [
  {
    id: 1,
    name: "John",
    email: "john@test.com",
    country: "USA",
  },
  {
    id: 2,
    name: "Emma",
    email: "emma@test.com",
    country: "UK",
  },
]; */
const rows: Customer[] = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    name: `Customer ${i + 1}`,
    email: `customer${i + 1}@gmail.com`,
    country: "India",
}));

const columns: GridColumn<Customer>[] = [
  {
    field: "name",
    headerName: "Customer",
    width: 220,
  },
  {
    field: "email",
    headerName: "Email",
    width: 280,
  },
  {
    field: "country",
    headerName: "Country",
    width: 160,
  },
];

export default function App() {
  return (
    <div style={{ padding: 24 }}>
      <IntiliGrid
        rows={rows}
        columns={columns}
        onRowClick={(row) => console.log(row)}
      />
    </div>
  );
}