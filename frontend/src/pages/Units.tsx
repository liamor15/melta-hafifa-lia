import { Table } from "../components/Table"
import units from "../hard coded data/units.json"

export const UnitsPage = () => {
    const colData = [
    { field: "id", headerName: "Id", filter: true },
    { field: "name", headerName: "Name", filter: true },
    { field: "corp", headerName: "Corp", filter: true },
    { field: "soldierCount", headerName: "Soldier Count", filter: true },
    { field: "establishedAt", headerName: "Established At", filter: true }]

    return (
        <Table rowData={units} colData={colData}/>
    )
}
