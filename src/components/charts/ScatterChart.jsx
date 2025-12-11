import React from 'react'
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Scatter } from 'react-chartjs-2'

ChartJS.register(LinearScale, PointElement, LineElement, Tooltip, Legend)

function ScatterChart({ data }) {
  const options = {
    responsive: true,
    maintainAspectRatio: true,
    layout: {
      padding: {
        bottom: 0
      }
    },
    plugins: {
      legend: {
        display: true,
        position: 'top',
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: '난이도 (1-5)'
        },
        min: 0,
        max: 6
      },
      y: {
        title: {
          display: true,
          text: '실제 소요 시간 (시간)'
        },
        beginAtZero: true
      }
    }
  }

  return (
    <div className="h-64">
      <Scatter data={data} options={options} />
    </div>
  )
}

export default ScatterChart

