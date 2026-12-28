import { Table } from "../components/Table";
import cars from "../hard coded data/cars.json"


export const CarsPage = () => {

  const colData = [
    { field: "id", headerName: "Id", filter: true },
    { field: "brand", headerName: "Brand", filter: true },
    { field: "manufactureDate", headerName: "Manufacture Date", filter: true },
    { field: "amount", headerName: "Amount", filter: true },
  ];

  return <Table rowData={cars} colData={colData} />;
};
