import React from 'react'
import { format } from 'date-fns'

function TimelineChart({ events }) {
  return (
    <div className="relative">
      {/* 타임라인 라인 */}
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-300"></div>
      
      <div className="space-y-3">
        {events.map((event, index) => (
          <div key={index} className="relative flex items-start">
            {/* 타임라인 포인트 */}
            <div className={`absolute left-3 w-2 h-2 rounded-full border-2 border-white z-10 ${
              event.status === 'completed' 
                ? 'bg-sky-500' 
                : 'bg-sky-300'
            }`}></div>
            
            {/* 이벤트 내용 */}
            <div className="ml-6 flex-1">
              <div className="bg-gray-50 rounded p-2 shadow-sm">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-sm font-medium text-gray-800">{event.event}</h3>
                  <span className="text-xs text-gray-500">
                    {format(new Date(event.date), 'yyyy-MM-dd')}
                  </span>
                </div>
                <div className={`inline-block px-1.5 py-0.5 rounded text-xs font-medium ${
                  event.status === 'completed'
                    ? 'bg-sky-100 text-sky-800'
                    : 'bg-sky-50 text-sky-600'
                }`}>
                  {event.status === 'completed' ? '완료' : '진행중'}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TimelineChart

