# Travel Guide Service

디지털 노마드를 위한 여행 가이드 서비스

## 프로젝트 개요

이 프로젝트는 **디지털 노마드를 위한 여행 가이드 서비스**로, Next.js 15와 React 19를 기반으로 구축된 현대적인 웹 애플리케이션입니다.

## 핵심 기술 스택

- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4.1.9
- **State Management**: Zustand
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React
- **Fonts**: Geist, Geist Mono

## 주요 기능

1. **도시 탐색**: 30개 도시의 상세 정보 제공
2. **대륙별 필터링**: 8개 대륙으로 도시 분류
3. **반응형 디자인**: 모바일, 태블릿, 데스크톱 지원
4. **상태 관리**: Zustand를 통한 클라이언트 상태 관리

## 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

## 프로젝트 구조

```
travel-guide-service/
├── app/                    # Next.js App Router
├── components/             # React 컴포넌트
│   ├── ui/                # shadcn/ui 컴포넌트
│   └── ...                # 페이지 및 비즈니스 컴포넌트
├── lib/                   # 유틸리티 및 데이터
├── hooks/                 # 커스텀 훅
├── public/                # 정적 파일
└── styles/                # 스타일 파일
```

## 라이선스

MIT License
