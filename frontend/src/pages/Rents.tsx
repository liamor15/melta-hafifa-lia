import { Table } from "../components/Table";
import rents from "../hard coded data/rents.json";

export const RentsPage = () => {
  const colData = [
    { field: "id", headerName: "Order Id", filter: true },
    { field: "rentingUnit", headerName: "Renting Unit", filter: true },
    { field: "cost", headerName: "Cost", filter: true },
    {field: "dateOfRent", headerName: "Date Of Rent", filter: true},
  ];

  return <Table rowData={rents} colData={colData} />;
};
