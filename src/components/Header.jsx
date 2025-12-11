import React from 'react'

function Header() {
  return (
    <header id="header" className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">프로젝트 대시보드</h2>
          <p className="text-gray-600 text-sm mt-1">실시간 프로젝트 진행 상황 및 성과 분석</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <i className="fa-solid fa-bell text-gray-400 text-xl cursor-pointer"></i>
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
          </div>
          <img src="https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg" alt="User" className="w-10 h-10 rounded-full" />
        </div>
      </div>
    </header>
  )
}

export default Header

