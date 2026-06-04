
interface SapRow {
  id: number
  vehicle_no: string
  raw_data: string
}

interface SapResult {
  totalRecords: number
  recordsPerPage: number
  data: SapRow[]
}

export async function fetchSapData(payload: any): Promise<SapResult> {
  const res = await fetch(process.env.NEXT_PUBLIC_SAP_API_URL!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: process.env.NEXT_PUBLIC_SAP_TOKEN!,
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  })

  if (!res.ok) {
    throw new Error(`SAP API failed with status ${res.status}`)
  }

  const json = await res.json()



  return json.data
}
