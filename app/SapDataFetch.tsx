"use client"

import { fetchSapData } from "@/lib/sapApi"
import SapFilters from "@/components/SapFilters"
import { useEffect, useState } from "react"
import Pagination from "@/components/Pagination"
import RawDataModal from "@/components/RawDataModel"
import SearchHistory from "@/components/SearchHistory"
// import {SapRequest, SapResponse} from "@/types/sap"

// const sapData : SapRequest = {
//   // vehicle_no: 123456789,
//   location_id: "190aabfeacb7be739dbffb063f1d8264",
//   fromDate: "01-01-2024",
//   toDate: "31-12-2024",
//   request_data: "",
//   gate_slip: "",
//   iColumns: 13,
//   sColumns: ",,,,,,,,,,,",
//   iDisplayStart: 0,
//   iDisplayLength: 10,
//   sEcho: 1,
// }


function safeParse(raw: string) {
  try {
    return JSON.parse(raw)
  } catch {
    return {}
  }
}


const SapDataFetch = () => {

  const [vehicleNo, setVehicleNo] = useState("")
  const [gateslip, setGateslip] = useState("")
  const [fromDate, setFromDate] = useState("")
  const [toDate, setToDate] = useState("")
  const [globalSearch, setGlobalSearch] = useState("")


  const [records, setRecords] = useState<any[]>([])
  const [totalRecords, setTotalRecords] = useState(0)
  const [loading, setLoading] = useState(false)

  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedRawData, setSelectedRawData] = useState<any>({})


  const openRawDataModal = (raw: any) => {
    setSelectedRawData(raw)
    setIsModalOpen(true)
  }

  const closeRawDataModal = () => {
    setIsModalOpen(false)
    setSelectedRawData({})
  }





  const loadData = async (page = currentPage, size = pageSize) => {
    setLoading(true)

    const payload = {
      fromDate: FormatDate(fromDate),
      toDate: FormatDate(toDate),
      location_id: "190aabfeacb7be739dbffb063f1d8264",
      vehicle_no: vehicleNo || "",
      gate_slip: gateslip || "",
      request_data: BuildRequestData(globalSearch),

      iColumns: 13,
      sColumns: ",,,,,,,,,,,",
      iDisplayStart: (page - 1) * size,
      iDisplayLength: size,
      sEcho: page,
    }

    try {
      const res = await fetchSapData(payload)
      setRecords(res.data)
      setTotalRecords(res.totalRecords)
      setCurrentPage(page)
      setPageSize(size)
    } catch (error) {
      console.error(error)
      setRecords([])
    } finally {
      setLoading(false)
    }
  }



  useEffect(() => {
    loadData()
  }, [])




  const clearFilters = async () => {
    // 1️⃣ Reset UI state
    setVehicleNo("")
    setGateslip("")
    setFromDate("")
    setToDate("")
    setGlobalSearch("")

    // 2️⃣ Reset pagination
    setCurrentPage(1)

    // 3️⃣ Fetch unfiltered data ONCE
    setLoading(true)

    const payload = {
      fromDate: "",
      toDate: "",
      location_id: "190aabfeacb7be739dbffb063f1d8264",
      vehicle_no: "",
      gate_slip: "",
      request_data: "",
      iColumns: 13,
      sColumns: ",,,,,,,,,,,",
      iDisplayStart: 0,        // 👈 always page 1
      iDisplayLength: pageSize,
      sEcho: 1,
    }
   
    try {
      const res = await fetchSapData(payload)
      setRecords(res.data)
      setTotalRecords(res.totalRecords)
    } catch (error) {
      console.error("Error clearing filters:", error)
      setRecords([])
    } finally {
      setLoading(false)
    }
  }


  const FormatDate = (date: string) => {
    if (!date) return ""
    const [year, month, day] = date.split("-")
    return `${day}-${month}-${year}`
  }

  const BuildRequestData = (search: string) => {
    if (!search) return ""

    const value = search.trim().toUpperCase()

    if (["LOADING", "UNLOADING", "TRANSFER"].includes(value)) {
      return `"VEHTYPE":"${value}"`
    }

    return search
  }


const handleSearch = () => {
  // Do not save empty search
  if (
    !vehicleNo &&
    !gateslip &&
    !fromDate &&
    !toDate &&
    !globalSearch
  ) {
    loadData(1, pageSize)
    return
  }

  const newItem = {
    vehicleNo,
    gateslip,
    fromDate,
    toDate,
    globalSearch,
    timestamp: Date.now(), // ✅ fixed
  }

  const existing =
    JSON.parse(localStorage.getItem("sap_search_history") || "[]")

  // ✅ correct duplicate check
  const filtered = existing.filter((item: any) =>
    !(
      item.vehicleNo === newItem.vehicleNo &&
      item.gateslip === newItem.gateslip &&
      item.fromDate === newItem.fromDate &&
      item.toDate === newItem.toDate &&
      item.globalSearch === newItem.globalSearch
    )
  )

  // ✅ keep last 5 only
  const updated = [newItem, ...filtered].slice(0, 5)

  localStorage.setItem("sap_search_history", JSON.stringify(updated))
  window.dispatchEvent(new Event("sap_search_history_updated"))

  loadData(1, pageSize)
}


  const handlePageChange = (page: number) => {
    loadData(page, pageSize)
  }

  const handlePageSizeChange = (size: number) => {
    loadData(1, size) // reset to page 1
  }

  const applyHistory = (item: any) => {
    // 1️⃣ Restore filter values from history
    setVehicleNo(item.vehicleNo || "")
    setGateslip(item.gateslip || "")
    setFromDate(item.fromDate || "")
    setToDate(item.toDate || "")
    setGlobalSearch(item.globalSearch || "")

    // 2️⃣ Reset pagination
    setCurrentPage(1)

    // 3️⃣ Load data using restored filters
    loadData(1, pageSize)
  }


  return (
    <main className="p-6 overflow-x-auto mb-15">
      <SapFilters
        vehicleNo={vehicleNo}
        gateslip={gateslip}
        fromDate={fromDate}
        toDate={toDate}
        globalSearch={globalSearch}
        setVehicleNo={setVehicleNo}
        setGateslip={setGateslip}
        setFromDate={setFromDate}
        setToDate={setToDate}
        setGlobalSearch={setGlobalSearch}
        onSearch={handleSearch}
        onClear={clearFilters}
      />


      {/* 🔽 SEARCH HISTORY DROPDOWN */}
      <SearchHistory onSelect={applyHistory} />

      {loading ? (
        <div className="p-6 text-center">Loading...</div>
      ) : records.length === 0 ? (
        <div className="p-6 text-center">No data found</div>
      ) : (

        <table className="w-full border text-sm bg-white">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">SR.No</th>
              <th className="border p-2">Vehicle No</th>
              <th className="border p-2">Vehicle Type</th>
              <th className="border p-2">Gate Slip</th>
              <th className="border p-2">Driver Name</th>
              <th className="border p-2">Plant</th>
              <th className="border p-2">Gate Pass Count</th>
              <th className="border p-2">Entry Date & Time</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {records.map((row: any, index: number) => {
              const raw = safeParse(row.raw_data)

              return (
                <tr key={row.id ?? index} className="hover:bg-gray-50">
                  <td className="border p-2 text-center">
                    {(currentPage - 1) * pageSize + index + 1}
                  </td>
                  <td className="border p-2 text-center">{row.vehicle_no}</td>
                  <td className="border p-2 text-center">{raw.VEHTYPE ?? "-"}</td>
                  <td className="border p-2 text-center">{raw.GATESLIP ?? "-"}</td>
                  <td className="border p-2 text-center">{raw.DRIVERNAME ?? "-"}</td>
                  <td className="border p-2 text-center">{raw.PLANT ?? "-"}</td>
                  <td className="border p-2 text-center">{raw.GATEPASS_ITEM?.length ?? "-"}</td>
                  <td className="border p-2 text-center">{raw.ENTRYDATE && raw.ENTRYTIME ? `${raw.ENTRYDATE} ${raw.ENTRYTIME}` : "-"}</td>

                  <td className="border p-2 text-center">
                    <button
                      onClick={() => openRawDataModal(raw)}
                      className="px-3 py-2 text-md bg-blue-600 text-white rounded hover:bg-blue-700 "
                    >
                      View
                    </button>
                  </td>

                </tr>

              )
            })}
          </tbody>
        </table>
      )}

      <Pagination
        currentPage={currentPage}
        totalRecords={totalRecords}
        pageSize={pageSize}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
      />
      <RawDataModal
        open={isModalOpen}
        onClose={closeRawDataModal}
        rawData={selectedRawData}
      />


    </main>

  )
}

export default SapDataFetch