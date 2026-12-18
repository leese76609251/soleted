# Soleted

일정과 노트를 간단하게 관리하는 서비스. 디자인 원본은 Figma 'soleted' 페이지입니다.

## 스크립트

| 명령 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 (http://localhost:3000) |
| `npm run lint` / `npm run typecheck` | ESLint / 타입 검사 |
| `npm run build` | Next.js 프로덕션 빌드 |
| `npm run preview` | Cloudflare Workers 환경으로 빌드 후 로컬 미리보기 |
| `npm run deploy` | Cloudflare Workers 배포 (wrangler 로그인 필요) |
| `npm run cf-typegen` | `wrangler.jsonc` 바인딩 타입(`cloudflare-env.d.ts`) 재생성 |

> OpenNext는 Windows에서 동작은 하지만 공식 권장 환경은 WSL/Linux입니다. 배포는 WSL이나 CI에서 실행하는 것을 권장합니다.

## 구조

```
src/
├─ app/
│  ├─ layout.tsx          # 루트 레이아웃 (Noto Sans KR, lang="ko")
│  ├─ globals.css         # Tailwind v4 + Figma 디자인 토큰
│  ├─ (user)/             # 사용자 화면 (URL에 그룹명 미포함)
│  │  ├─ calendar/        # /calendar  월간 캘린더 (첫 화면)
│  │  ├─ board/           # /board     상태별 보드
│  │  ├─ schedules/[id]/  # 일정 상세
│  │  └─ notes/[id]/      # 노트 상세
│  └─ admin/              # 관리자 화면 (/admin, 검색 노출 차단)
├─ components/
│  ├─ icons/              # Material Icons(Filled) SVG — <Icon name="..." />
│  ├─ user/               # 사용자 화면 전용 컴포넌트
│  └─ admin/              # 관리자 화면 전용 컴포넌트
├─ lib/                   # 유틸리티·데이터 접근
└─ types/                 # 도메인 타입 (문서·상태·프로필)
```

## 디자인 토큰

Figma 변수 이름을 그대로 Tailwind 유틸리티로 씁니다.

- 색상: `bg-bg-default`, `bg-bg-muted`, `text-text-secondary`, `border-border-default`, `text-icon-muted` …
- 간격·모서리·글자 크기: Tailwind 기본 스케일 (`p-4`, `rounded-md`, `text-sm`)
- 그림자: `shadow-xs`, `shadow-lg`, `shadow-side-peek`, `shadow-bottom-sheet`, `shadow-drawer`
