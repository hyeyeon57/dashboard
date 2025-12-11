import React from 'react'

function StatsCards() {
  return (
    <div id="stats-cards" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">전체 프로젝트</p>
            <p className="text-2xl font-bold text-gray-800 mt-1">24</p>
            <p className="text-green-600 text-sm mt-1">
              <i className="fa-solid fa-arrow-up mr-1"></i>
              +12% 이번 달
            </p>
          </div>
          <div className="bg-blue-100 p-3 rounded-lg">
            <i className="fa-solid fa-folder text-blue-600 text-xl"></i>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">진행중 프로젝트</p>
            <p className="text-2xl font-bold text-gray-800 mt-1">12</p>
            <p className="text-orange-600 text-sm mt-1">
              <i className="fa-solid fa-clock mr-1"></i>
              평균 진행률 68%
            </p>
          </div>
          <div className="bg-orange-100 p-3 rounded-lg">
            <i className="fa-solid fa-tasks text-orange-600 text-xl"></i>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">완료된 프로젝트</p>
            <p className="text-2xl font-bold text-gray-800 mt-1">8</p>
            <p className="text-green-600 text-sm mt-1">
              <i className="fa-solid fa-check mr-1"></i>
              100% 성공률
            </p>
          </div>
          <div className="bg-green-100 p-3 rounded-lg">
            <i className="fa-solid fa-check-circle text-green-600 text-xl"></i>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">팀 생산성</p>
            <p className="text-2xl font-bold text-gray-800 mt-1">89%</p>
            <p className="text-green-600 text-sm mt-1">
              <i className="fa-solid fa-arrow-up mr-1"></i>
              +5% 지난주 대비
            </p>
          </div>
          <div className="bg-purple-100 p-3 rounded-lg">
            <i className="fa-solid fa-users text-purple-600 text-xl"></i>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StatsCards

