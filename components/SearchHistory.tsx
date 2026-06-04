"use client"

import { useEffect, useState } from "react"

export interface SearchHistoryItem {
    vehicleNo: string
    gateslip: string
    fromDate: string
    toDate: string
    globalSearch: string
    timestamp: number
}

interface SearchHistoryProps {
    onSelect: (item: SearchHistoryItem) => void
}

const STORAGE_KEY = "sap_search_history"

const SearchHistory = ({ onSelect }: SearchHistoryProps) => {
    const [history, setHistory] = useState<SearchHistoryItem[]>([])
    // 🔽 Added state for visibility
    const [isVisible, setIsVisible] = useState(true)

    const loadHistory = () => {
        const saved = localStorage.getItem(STORAGE_KEY)
        setHistory(saved ? JSON.parse(saved) : [])
    }

    useEffect(() => {
        loadHistory()
        window.addEventListener("sap_search_history_updated", loadHistory)
        return () => window.removeEventListener("sap_search_history_updated", loadHistory)
    }, [])

    const removeItem = (index: number) => {
        const updated = history.filter((_, i) => i !== index)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
        setHistory(updated)
        window.dispatchEvent(new Event("sap_search_history_updated"))
    }

    const clearAll = () => {
        localStorage.removeItem(STORAGE_KEY)
        setHistory([])
        window.dispatchEvent(new Event("sap_search_history_updated"))
    }

    if (history.length === 0) return null

    return (
        <div className="mt-4 mb-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-2 px-1">
                <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Recent Searches
                    </span>
                    {/* 🔽 Toggle Button */}
                    <button
                        onClick={() => setIsVisible(!isVisible)}
                        className="flex items-center gap-2 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-full transition-all active:scale-95"
                    >
                        <span className={`transition-transform duration-200 ${isVisible ? 'rotate-180' : ''}`}>
                            {isVisible ? '▲' : '▼'}
                        </span>
                        {isVisible ? "Hide History" : "Show History"}
                    </button>

                </div>

                {isVisible && (
                    <button
                        onClick={clearAll}
                        className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-red-500 hover:text-white hover:bg-red-500 border border-red-200 hover:border-red-500 rounded-lg transition-all active:scale-95"
                    >
                        Clear All
                    </button>

                )}
            </div>

            {/* 🔽 Conditional Rendering for Horizontal Cards */}
            {isVisible && (
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide animate-in fade-in slide-in-from-top-1 duration-200">
                    {history.map((item, index) => (
                        <div
                            key={`${item.timestamp}-${index}`}
                            onClick={() => onSelect(item)}
                            className="relative group flex-shrink-0 flex items-center gap-3 p-2.5 pr-8 bg-white border border-slate-200 rounded-lg hover:border-blue-400 hover:shadow-sm cursor-pointer transition-all min-w-[180px]"
                        >
                            <div className="bg-blue-50 p-1.5 rounded-md text-sm">🚚</div>

                            <div className="flex flex-col min-w-0">
                                <span className="text-xs font-bold text-slate-700 truncate">
                                    {item.vehicleNo || item.gateslip || "Search Record"}
                                </span>
                                <span className="text-[10px] text-slate-400 truncate">
                                    {item.globalSearch
                                        ? `🔍 ${item.globalSearch}`
                                        : item.fromDate || "No Date"}
                                </span>
                            </div>

                            <button
                                onClick={(e) => {
                                    e.stopPropagation()
                                    removeItem(index)
                                }}
                                className="absolute -top-2 -right-2 w-6 h-6 flex items-center justify-center bg-white border border-slate-200 text-slate-400 hover:text-red-500 hover:border-red-200 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-all z-10"
                                title="Remove"
                            >
                                <span className="text-[12px] font-bold">✕</span>
                            </button>

                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default SearchHistory
