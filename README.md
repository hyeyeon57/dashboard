# 📊 포트폴리오 제작 대시보드

포트폴리오 제작 진행 상황을 시각화하는 대시보드 웹사이트입니다.

## 🎯 기능

11가지 차트를 통해 포트폴리오 제작 과정을 다양한 관점에서 분석할 수 있습니다:

1. **막대 차트** - 페이지별 작업 진척도 비교
2. **원형/도넛 차트** - 작업 카테고리별 시간 비율
3. **산점도** - 기능 난이도 vs 실제 소요 시간 분석
4. **히스토그램** - 작업 시간 분포
5. **버블 차트** - 페이지별 작업량 & 우선순위
6. **누적 막대 차트** - 발견 이슈 vs 해결 이슈
7. **라인 차트** - 하루별 작업 시간 & 커밋 추이
8. **에어리어 차트** - 누적 작업량 변화
9. **게이지 차트** - 전체 제작 진행률
10. **레이더 차트** - 문서 작성 진척도
11. **타임라인** - 제작 과정 주요 이벤트

## 🚀 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`을 열어 대시보드를 확인하세요.

### 빌드

```bash
npm run build
```

## 🛠️ 기술 스택

- **React** - UI 라이브러리
- **Vite** - 빌드 도구
- **Chart.js** - 차트 라이브러리
- **Tailwind CSS** - 스타일링
- **date-fns** - 날짜 포맷팅

## 📁 프로젝트 구조

```
dash/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx          # 메인 대시보드 컴포넌트
│   │   └── charts/                # 차트 컴포넌트들
│   │       ├── BarChart.jsx
│   │       ├── PieChart.jsx
│   │       ├── ScatterChart.jsx
│   │       ├── HistogramChart.jsx
│   │       ├── BubbleChart.jsx
│   │       ├── StackedBarChart.jsx
│   │       ├── LineChart.jsx
│   │       ├── AreaChart.jsx
│   │       ├── GaugeChart.jsx
│   │       ├── RadarChart.jsx
│   │       └── TimelineChart.jsx
│   ├── data/
│   │   └── sampleData.js          # 샘플 데이터
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

## 🎨 커스터마이징

샘플 데이터는 `src/data/sampleData.js` 파일에서 수정할 수 있습니다.
각 차트의 스타일과 옵션은 각 차트 컴포넌트 파일에서 조정할 수 있습니다.

## 📝 라이선스

MIT

