import React from 'react'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

function GaugeChart({ value, expectedDate, status }) {
  const progressValue = typeof value === 'object' ? value.value : value
  const data = {
    datasets: [{
      data: [progressValue, 100 - progressValue],
      backgroundColor: [
        progressValue >= 80 ? 'rgba(14, 165, 233, 0.9)' : 
        progressValue >= 60 ? 'rgba(14, 165, 233, 0.7)' : 
        'rgba(14, 165, 233, 0.5)',
        'rgba(229, 231, 235, 0.3)',
      ],
      borderWidth: 0,
      circumference: 180,
      rotation: 270,
    }]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    layout: {
      padding: {
        bottom: 0
      }
    },
    cutout: '75%',
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: false,
      }
    }
  }

  const statusColor = status === 'On Track' ? 'text-green-600' : 'text-red-600'
  const statusBg = status === 'On Track' ? 'bg-green-100' : 'bg-red-100'

  return (
    <div className="relative h-48 flex items-center justify-center">
      <Doughnut data={data} options={options} />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-5xl font-bold text-gray-800">{progressValue}%</div>
        <div className="text-sm text-gray-600 mt-1">전체 진행률</div>
        {expectedDate && (
          <>
            <div className="text-xs text-gray-500 mt-2">예상 완료일: {expectedDate}</div>
            {status && (
              <div className={`text-xs px-2 py-1 rounded mt-1 ${statusBg} ${statusColor} font-medium`}>
                {status}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default GaugeChart

