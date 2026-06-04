"use client"

interface PaginationProps {
  currentPage: number
  totalRecords: number
  pageSize: number
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
}

const PAGE_SIZES = [10, 20, 50, 100]
const MAX_VISIBLE_PAGES = 5

const Pagination = ({
  currentPage,
  totalRecords,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: PaginationProps) => {
  const totalPages = Math.ceil(totalRecords / pageSize)

  if (totalPages <= 1) return null

  const getVisiblePages = () => {
    const pages: number[] = []

    let start = Math.max(1, currentPage - Math.floor(MAX_VISIBLE_PAGES / 2))
    let end = start + MAX_VISIBLE_PAGES - 1

    if (end > totalPages) {
      end = totalPages
      start = Math.max(1, end - MAX_VISIBLE_PAGES + 1)
    }

    for (let i = start; i <= end; i++) {
      pages.push(i)
    }

    return pages
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 border-t bg-white">

      {/* LEFT: Page info */}
      <div className="text-sm text-gray-600">
        Page <b>{currentPage}</b> of <b>{totalPages}</b> | Total:{" "}
        <b>{totalRecords}</b>
      </div>

      {/* CENTER: Page numbers */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="px-2 py-1 border rounded disabled:opacity-50"
        >
          «
        </button>

        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-2 py-1 border rounded disabled:opacity-50"
        >
          ‹
        </button>

        {getVisiblePages().map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`px-3 py-1 border rounded ${page === currentPage
                ? "bg-blue-600 text-white"
                : "hover:bg-gray-100"
              }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-2 py-1 border rounded disabled:opacity-50"
        >
          ›
        </button>

        <button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="px-2 py-1 border rounded disabled:opacity-50"
        >
          »
        </button>
      </div>

      {/* RIGHT: Page size selector */}
      <div className="flex items-center gap-2 text-sm">
        <span>Rows per page:</span>
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="border rounded px-2 py-1"
        >
          {PAGE_SIZES.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default Pagination
