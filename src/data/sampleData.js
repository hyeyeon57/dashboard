// 샘플 데이터

export const pageProgressData = {
  labels: ['홈', '프로젝트 리스트', '프로젝트 상세', '대시보드', 'Admin'],
  datasets: [{
    label: '완료율 (%)',
    data: [100, 100, 80, 70, 30],
    backgroundColor: [
      'rgba(14, 165, 233, 0.9)',  // 완료 (90-100%) - 파란색
      'rgba(14, 165, 233, 0.9)',  // 완료 (90-100%) - 파란색
      'rgba(14, 165, 233, 0.7)',  // 진행중 (70-89%) - 파란색
      'rgba(251, 146, 60, 0.8)',  // 진행중 (40-69%) - 주황색
      'rgba(239, 68, 68, 0.9)',   // 지연 (0-39%) - 빨간색
    ],
    borderColor: [
      'rgba(14, 165, 233, 1)',
      'rgba(14, 165, 233, 1)',
      'rgba(14, 165, 233, 1)',
      'rgba(251, 146, 60, 1)',
      'rgba(239, 68, 68, 1)',
    ],
    borderWidth: 2
  }]
}

export const categoryTimeData = {
  labels: ['화면설계', '디자인', '개발', '문서 작업'],
  datasets: [{
    data: [30, 20, 40, 10],
    backgroundColor: [
      'rgba(14, 165, 233, 0.9)',   // 진한 파랑
      'rgba(14, 165, 233, 0.7)',   // 중간 파랑
      'rgba(14, 165, 233, 0.5)',   // 연한 파랑
      'rgba(14, 165, 233, 0.3)',   // 매우 연한 파랑
    ],
    borderColor: [
      'rgba(14, 165, 233, 1)',
      'rgba(14, 165, 233, 1)',
      'rgba(14, 165, 233, 1)',
      'rgba(14, 165, 233, 1)',
    ],
    borderWidth: 2
  }]
}

export const difficultyTimeData = {
  datasets: [{
    label: '기능별 난이도 vs 소요시간',
    data: [
      { x: 1, y: 2 },
      { x: 2, y: 3 },
      { x: 2, y: 4 },
      { x: 3, y: 5 },
      { x: 3, y: 6 },
      { x: 4, y: 8 },
      { x: 4, y: 10 },
      { x: 5, y: 12 },
      { x: 5, y: 15 },
    ],
    backgroundColor: 'rgba(14, 165, 233, 0.6)',
    borderColor: 'rgba(14, 165, 233, 1)',
    borderWidth: 2
  }]
}

export const workTimeDistribution = {
  labels: ['1시간', '2시간', '3시간', '4시간', '5시간', '6시간+'],
  datasets: [{
    label: '작업 일수',
    data: [3, 5, 4, 2, 1, 1],
    backgroundColor: 'rgba(14, 165, 233, 0.6)',
    borderColor: 'rgba(14, 165, 233, 1)',
    borderWidth: 2
  }]
}

export const bubbleChartData = {
  datasets: [
    {
      label: '홈',
      data: [{ x: 2, y: 5, r: 15 }], // x=난이도(1-5), y=중요도(1-5), r=작업량
      backgroundColor: 'rgba(14, 165, 233, 0.8)',
      borderColor: 'rgba(14, 165, 233, 1)',
    },
    {
      label: '프로젝트 리스트',
      data: [{ x: 2, y: 4, r: 12 }],
      backgroundColor: 'rgba(14, 165, 233, 0.8)',
      borderColor: 'rgba(14, 165, 233, 1)',
    },
    {
      label: '프로젝트 상세',
      data: [{ x: 4, y: 5, r: 20 }], // 높은 난이도, 높은 중요도, 큰 작업량
      backgroundColor: 'rgba(251, 146, 60, 0.8)',
      borderColor: 'rgba(251, 146, 60, 1)',
    },
    {
      label: '대시보드',
      data: [{ x: 3, y: 4, r: 18 }],
      backgroundColor: 'rgba(14, 165, 233, 0.6)',
      borderColor: 'rgba(14, 165, 233, 1)',
    },
    {
      label: 'Admin',
      data: [{ x: 5, y: 3, r: 25 }], // 매우 높은 난이도, 큰 작업량
      backgroundColor: 'rgba(239, 68, 68, 0.8)',
      borderColor: 'rgba(239, 68, 68, 1)',
    },
  ]
}

export const issueData = {
  labels: ['1주차', '2주차', '3주차', '4주차'],
  datasets: [
    {
      label: '해결 이슈',
      data: [2, 3, 4, 1],
      backgroundColor: 'rgba(14, 165, 233, 0.8)',
      borderColor: 'rgba(14, 165, 233, 1)',
      borderWidth: 2
    },
    {
      label: '미해결 이슈',
      data: [3, 0, 0, 0], // 발견 - 해결 = 미해결
      backgroundColor: 'rgba(239, 68, 68, 0.9)',
      borderColor: 'rgba(239, 68, 68, 1)',
      borderWidth: 2
    }
  ]
}

export const dailyWorkTimeData = {
  labels: ['12/1', '12/2', '12/3', '12/4', '12/5', '12/6', '12/7', '12/8', '12/9', '12/10'],
  datasets: [
    {
      label: '작업 시간 (시간)',
      data: [2, 3, 1, 4, 5, 2, 3, 4, 3, 5],
      borderColor: 'rgba(14, 165, 233, 1)',
      backgroundColor: 'rgba(14, 165, 233, 0.1)',
      tension: 0.4,
      fill: true
    },
    {
      label: '커밋 수',
      data: [3, 5, 2, 6, 8, 3, 5, 7, 4, 9],
      borderColor: 'rgba(14, 165, 233, 0.6)',
      backgroundColor: 'rgba(14, 165, 233, 0.05)',
      tension: 0.4,
      fill: true,
      yAxisID: 'y1'
    }
  ]
}

export const cumulativeWorkData = {
  labels: ['12/1', '12/2', '12/3', '12/4', '12/5', '12/6', '12/7', '12/8', '12/9', '12/10'],
  datasets: [{
    label: '누적 작업 시간 (시간)',
    data: [2, 5, 6, 10, 15, 17, 20, 24, 27, 32],
    borderColor: 'rgba(14, 165, 233, 1)',
    backgroundColor: 'rgba(14, 165, 233, 0.2)',
    tension: 0.4,
    fill: true
  }]
}

export const overallProgress = {
  value: 75, // 전체 진행률 (%)
  expectedDate: '2024-12-18',
  status: 'On Track' // On Track / Delayed
}

export const documentProgressData = {
  labels: ['IA', '요구사항', 'FD', '와이어프레임', 'TC'],
  datasets: [{
    label: '진척도 (%)',
    data: [100, 90, 80, 70, 60],
    backgroundColor: [
      'rgba(14, 165, 233, 0.3)',  // IA - 중요
      'rgba(14, 165, 233, 0.25)',  // 요구사항 - 중요
      'rgba(14, 165, 233, 0.4)',  // FD - 매우 중요 (강조)
      'rgba(14, 165, 233, 0.2)',   // 와이어프레임
      'rgba(14, 165, 233, 0.15)',  // TC
    ],
    borderColor: [
      'rgba(14, 165, 233, 1)',
      'rgba(14, 165, 233, 1)',
      'rgba(14, 165, 233, 1)',     // FD 강조
      'rgba(14, 165, 233, 0.7)',
      'rgba(14, 165, 233, 0.5)',
    ],
    borderWidth: [2, 2, 3, 1.5, 1.5], // FD 두껍게
    pointBackgroundColor: [
      'rgba(14, 165, 233, 1)',
      'rgba(14, 165, 233, 1)',
      'rgba(14, 165, 233, 1)',     // FD 강조
      'rgba(14, 165, 233, 0.7)',
      'rgba(14, 165, 233, 0.5)',
    ],
    pointBorderColor: '#fff',
    pointHoverBackgroundColor: '#fff',
    pointHoverBorderColor: 'rgba(14, 165, 233, 1)'
  }]
}

export const timelineEvents = [
  { date: '2024-12-01', event: '프로젝트 시작', status: 'completed' },
  { date: '2024-12-03', event: '화면설계 완료', status: 'completed' },
  { date: '2024-12-05', event: '디자인 완료', status: 'completed' },
  { date: '2024-12-07', event: '개발 시작', status: 'completed' },
  { date: '2024-12-10', event: '배포 성공', status: 'completed' },
  { date: '2024-12-15', event: '최종 테스트', status: 'pending' },
]

