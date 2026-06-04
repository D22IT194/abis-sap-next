"use client"

interface RawDataModalProps {
  open: boolean
  onClose: () => void
  rawData: any
}

const RawDataModal = ({ open, onClose, rawData }: RawDataModalProps) => {
  if (!open) return null

  // Separate simple fields & array fields
  const simpleFields: Record<string, any> = {}
  const arrayFields: Record<string, any[]> = {}

  Object.entries(rawData || {}).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      arrayFields[key] = value
    } else {
      simpleFields[key] = value
    }
  })

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

      {/* Modal container */}
      <div className="bg-white rounded-lg shadow-lg w-full max-w-7xl max-h-[100vh] overflow-hidden">

        {/* Header */}
        <div className="flex justify-between items-center px-4 py-3 border-b">
          <h2 className="text-lg font-semibold">SAP Raw Data</h2>
          <button
            onClick={onClose}
            className="text-xl text-gray-500 hover:text-black"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto max-h-[75vh] space-y-6">

          {/* 🔹 MAIN RAW DATA TABLE */}
          <div>
            <h3 className="font-semibold mb-2">General Information</h3>
            <table className="w-full border text-sm">
              <tbody>
                {Object.entries(simpleFields).map(([key, value]) => (
                  <tr key={key}>
                    <td className="border p-2 font-medium bg-gray-50 w-1/3">
                      {key}
                    </td>
                    <td className="border p-2 break-all">
                      {String(value ?? "-")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 🔹 ARRAY TABLES (GATEPASS_ITEM etc.) */}
          {Object.entries(arrayFields).map(([arrayKey, items]) => (
            <div key={arrayKey}>
              <h3 className="font-semibold mb-2">
                {arrayKey} ({items.length})
              </h3>

              {items.length === 0 ? (
                <div className="text-gray-500 text-sm">
                  No data available
                </div>
              ) : (
                items.map((item, index) => (
                  <div
                    key={index}
                    className="mb-4 border rounded overflow-hidden"
                  >
                    <div className="bg-gray-100 px-3 py-2 text-sm font-medium">
                      {arrayKey} #{index + 1}
                    </div>

                    <table className="w-full text-sm">
                      <tbody>
                        {Object.entries(item).map(([k, v]) => (
                          <tr key={k}>
                            <td className="border p-2 font-medium bg-gray-50 w-1/3">
                              {k}
                            </td>
                            <td className="border p-2 break-all">
                              {String(v ?? "-")}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default RawDataModal
