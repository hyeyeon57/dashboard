import React from 'react'

function Sidebar() {
  return (
    <div id="sidebar" className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg z-50">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-800">
          <i className="fa-solid fa-chart-line text-blue-600 mr-2"></i>
          Analytics Pro
        </h1>
      </div>
      
      <nav className="mt-6">
        <div className="px-4 space-y-2">
          <a href="#" className="flex items-center px-4 py-3 text-gray-700 bg-blue-50 border-r-4 border-blue-600 rounded-l-lg">
            <i className="fa-solid fa-gauge mr-3"></i>
            대시보드
          </a>
          <a href="#" className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
            <i className="fa-solid fa-chart-bar mr-3"></i>
            분석 리포트
          </a>
          <a href="#" className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
            <i className="fa-solid fa-file-lines mr-3"></i>
            문서 관리
          </a>
          <a href="#" className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
            <i className="fa-solid fa-clock mr-3"></i>
            프로젝트 타임라인
          </a>
          <a href="#" className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
            <i className="fa-solid fa-cog mr-3"></i>
            설정
          </a>
        </div>
      </nav>
    </div>
  )
}

export default Sidebar

