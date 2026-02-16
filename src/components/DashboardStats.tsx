'use client'

import { CaseType } from '@/lib/utils'
import { Layers, TrendingUp, Clock, CheckCircle, ArrowRight } from 'lucide-react'

interface ConversionItem {
  id: string
  caseType: CaseType
  timestamp: string
}

interface DashboardStatsProps {
  items: ConversionItem[]
  onExport: () => void
}

export function DashboardStats({ items, onExport }: DashboardStatsProps) {
  const totalConversions = items.length
  const todayConversions = items.filter(item => {
    const itemDate = new Date(item.timestamp).toDateString()
    const today = new Date().toDateString()
    return itemDate === today
  }).length
  
  const caseTypeCounts = items.reduce((acc, item) => {
    acc[item.caseType] = (acc[item.caseType] || 0) + 1
    return acc
  }, {} as Record<string, number>)
  
  const mostUsedCase = Object.entries(caseTypeCounts)
    .sort((a, b) => b[1] - a[1])[0]?.[0] || 'None'
  
  const recentItems = [...items]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 5)

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white border-4 border-black rounded-lg p-6 shadow-[8px_8px_0_0_#000]">
          <div className="flex items-center justify-between mb-2">
            <Layers className="w-6 h-6 text-[#FF6B6B]" />
            <span className="text-2xl font-bold text-black">{totalConversions}</span>
          </div>
          <p className="text-sm font-medium text-gray-600 uppercase tracking-wider">Total Conversions</p>
        </div>

        <div className="bg-white border-4 border-black rounded-lg p-6 shadow-[8px_8px_0_0_#000]">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-6 h-6 text-[#30a46c]" />
            <span className="text-2xl font-bold text-black">{mostUsedCase}</span>
          </div>
          <p className="text-sm font-medium text-gray-600 uppercase tracking-wider">Favorite Case</p>
        </div>

        <div className="bg-white border-4 border-black rounded-lg p-6 shadow-[8px_8px_0_0_#000]">
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-6 h-6 text-[#f0a000]" />
            <span className="text-2xl font-bold text-black">{todayConversions}</span>
          </div>
          <p className="text-sm font-medium text-gray-600 uppercase tracking-wider">Today</p>
        </div>

        <div className="bg-white border-4 border-black rounded-lg p-6 shadow-[8px_8px_0_0_#000]">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-6 h-6 text-[#30a46c]" />
            <span className="text-2xl font-bold text-black">100%</span>
          </div>
          <p className="text-sm font-medium text-gray-600 uppercase tracking-wider">Success Rate</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border-4 border-black rounded-lg p-6 shadow-[8px_8px_0_0_#000]">
          <h3 className="text-lg font-bold text-black mb-4 uppercase tracking-tight">Recent Activity</h3>
          {recentItems.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No recent conversions</p>
          ) : (
            <div className="space-y-3">
              {recentItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded border-2 border-gray-200">
                  <span className="font-mono text-sm text-black">{item.caseType}</span>
                  <span className="text-xs text-gray-500">
                    {new Date(item.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white border-4 border-black rounded-lg p-6 shadow-[8px_8px_0_0_#000]">
          <h3 className="text-lg font-bold text-black mb-4 uppercase tracking-tight">Case Distribution</h3>
          <div className="space-y-3">
            {Object.entries(caseTypeCounts)
              .sort((a, b) => b[1] - a[1])
              .map(([caseType, count]) => (
                <div key={caseType} className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-black">{caseType}</span>
                      <span className="text-sm text-gray-600">{count}</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#FF6B6B] border-r-2 border-black"
                        style={{ width: `${(count / totalConversions) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
          </div>
          
          <button
            onClick={onExport}
            className="mt-6 w-full bg-[#FF6B6B] border-4 border-black font-bold uppercase shadow-[4px_4px_0_0_#000] hover:translate-x-1 hover:-translate-y-1 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all px-6 py-3 rounded-lg flex items-center justify-center gap-2"
          >
            Export Data
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}