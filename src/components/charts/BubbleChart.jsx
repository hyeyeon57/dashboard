import React from 'react'
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bubble } from 'react-chartjs-2'

ChartJS.register(LinearScale, PointElement, Tooltip, Legend)

function BubbleChart({ data }) {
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
        position: 'bottom',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const point = context.raw
            return `${context.dataset.label}: 난이도 ${point.x}, 중요도 ${point.y}, 작업량 ${point.r}`
          }
        }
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
          text: '중요도 (1-5)'
        },
        min: 0,
        max: 6
      }
    }
  }

  return (
    <div className="h-80">
      <Bubble data={data} options={options} />
    </div>
  )
}

export default BubbleChart

