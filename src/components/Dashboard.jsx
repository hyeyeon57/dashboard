import React from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import StatsCards from './StatsCards'
import BarChart from './charts/BarChart'
import PieChart from './charts/PieChart'
import ScatterChart from './charts/ScatterChart'
import HistogramChart from './charts/HistogramChart'
import BubbleChart from './charts/BubbleChart'
import StackedBarChart from './charts/StackedBarChart'
import LineChart from './charts/LineChart'
import AreaChart from './charts/AreaChart'
import GaugeChart from './charts/GaugeChart'
import RadarChart from './charts/RadarChart'
import TimelineChart from './charts/TimelineChart'
import {
  pageProgressData,
  categoryTimeData,
  difficultyTimeData,
  workTimeDistribution,
  bubbleChartData,
  issueData,
  dailyWorkTimeData,
  cumulativeWorkData,
  overallProgress,
  documentProgressData,
  timelineEvents
} from '../data/sampleData'

function Dashboard() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Sidebar />
      <div id="main-content" className="ml-64">
        <Header />
        <main id="dashboard-main" className="p-6">
          <StatsCards />

          {/* 1단: 핵심 KPI */}
          <div id="charts-row-1" className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* 전체 진행률 */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">전체 제작 진행률</h3>
              <GaugeChart 
                value={overallProgress.value} 
                expectedDate={overallProgress.expectedDate}
                status={overallProgress.status}
              />
            </div>

            {/* 문서 작성 진척도 */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">문서 작성 진척도</h3>
              <div className="h-64">
                <RadarChart data={documentProgressData} />
              </div>
            </div>
          </div>

          {/* 2단: 우선순위 판단 영역 */}
          <div id="charts-row-2" className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* 페이지별 진행도 */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">페이지별 작업 진척도</h3>
              <BarChart data={pageProgressData} />
            </div>

            {/* 작업 카테고리별 시간 비율 */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">작업 카테고리별 시간 비율</h3>
              <PieChart data={categoryTimeData} />
            </div>
          </div>

          {/* 버블 차트 - 우선순위 */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">페이지별 작업량 & 우선순위</h3>
            <BubbleChart data={bubbleChartData} />
          </div>

          {/* 3단: 리스크 & 생산성 */}
          <div id="charts-row-3" className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* 기능 난이도 vs 실제 소요 시간 */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">기능 난이도 vs 실제 소요 시간</h3>
              <ScatterChart data={difficultyTimeData} />
            </div>

            {/* 발생 이슈 vs 해결 이슈 */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">발생 이슈 vs 해결 이슈</h3>
              <StackedBarChart data={issueData} />
            </div>
          </div>

          {/* 타임라인 */}
          <div id="timeline-section" className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">프로젝트 타임라인</h3>
            <TimelineChart events={timelineEvents} />
          </div>

          {/* 4단: 작업 패턴 분석 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* 작업 시간 분포 */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">작업 시간 분포</h3>
              <HistogramChart data={workTimeDistribution} />
            </div>

            {/* 하루별 작업 시간 & 커밋 추이 */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">하루별 작업 시간 & 커밋 추이</h3>
              <LineChart data={dailyWorkTimeData} />
            </div>

            {/* 누적 작업량 변화 */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">누적 작업량 변화</h3>
              <AreaChart data={cumulativeWorkData} />
            </div>
          </div>

          {/* 누적 성과 분석 */}
          <div id="area-chart-section" className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">누적 성과 분석</h3>
            <AreaChart data={cumulativeWorkData} />
          </div>
        </main>
      </div>
    </div>
  )
}

export default Dashboard

