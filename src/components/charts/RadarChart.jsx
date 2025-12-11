import React from 'react'
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js'
import { Radar } from 'react-chartjs-2'

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
)

function RadarChart({ data }) {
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
        display: false,
      }
    },
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
        ticks: {
          stepSize: 20,
          callback: function(value) {
            return value + '%'
          }
        }
      }
    }
  }

  return (
    <div className="h-64">
      <Radar data={data} options={options} />
    </div>
  )
}

export default RadarChart

