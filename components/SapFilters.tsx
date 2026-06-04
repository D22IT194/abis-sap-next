"use client"

interface SapFiltersProps {
  vehicleNo: string
  gateslip: string
  fromDate: string
  toDate: string
  globalSearch: string


  setVehicleNo: (v: string) => void
  setGateslip: (v: string) => void
  setFromDate: (v: string) => void
  setToDate: (v: string) => void
  setGlobalSearch: (v: string) => void

  onSearch: () => void
  onClear: () => void
}



const SapFilters = ({
  vehicleNo,
  gateslip,
  fromDate,
  toDate,
  globalSearch,
  setVehicleNo,
  setGateslip,
  setFromDate,
  setToDate,
  setGlobalSearch,
  onSearch,
  onClear,
}: SapFiltersProps) => {






  return (
    <div className="bg-white p-4 rounded shadow grid grid-cols-1 md:grid-cols-6 gap-3">

      {/* Vehicle Number */}
      <input
        type="text"
        placeholder="Vehicle Number"
        value={vehicleNo}
        onChange={(e) => setVehicleNo(e.target.value)}
        className="border p-2 rounded"
      />

      {/* Gate Slip No */}
      <input
        type="text"
        placeholder="Gate Slip No"
        value={gateslip}
        onChange={(e) => setGateslip(e.target.value)}
        className="border p-2 rounded"
      />


      {/* From Date */}
      <input
        type="date"
        value={fromDate}
        onChange={(e) => setFromDate(e.target.value)}
        className="border p-2 rounded"
      />

      {/* To Date */}
      <input
        type="date"
        value={toDate}
        onChange={(e) => setToDate(e.target.value)}
        className="border p-2 rounded"
      />

      {/* Global Search */}
      <input
        type="text"
        placeholder="Global Search"
        value={globalSearch}
        onChange={(e) => setGlobalSearch(e.target.value)}
        className="border p-2 rounded"
      />

      {/* Buttons */}
      <div className="flex gap-2">
        <button
          onClick={onSearch}
          className="flex-1 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Search
        </button>

        <button
          onClick={onClear}
          className="flex-1 bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
        >
          Clear
        </button>


      </div>



    </div>


  )
}
export default SapFilters