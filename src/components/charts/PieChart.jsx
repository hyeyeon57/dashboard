import React from 'react'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Pie } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

function PieChart({ data }) {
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
        position: 'bottom',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `${context.label}: ${context.parsed}%`
          }
        }
      }
    }
  }

  return (
    <div className="h-64">
      <Pie data={data} options={options} />
    </div>
  )
}

export default PieChart

