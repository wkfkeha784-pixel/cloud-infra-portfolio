# jaradom 웹 포트폴리오 — 현재 작업 체크포인트

## 재개 방법
- 저장소: wkfkeha784-pixel/cloud-infra-portfolio
- 작업 PR: #43 / design/jaradom-minimal-home-v1. 시작 시 실제 head/main/CI를 재조회하고 이 문서의 과거 상태를 최신 상태로 오인하지 않는다.
- 상세 이력: docs/JARADOM_MINIMAL_REDESIGN_2026-12-03.md
- 통합 기록: wkfkeha784-pixel/wkfkeha784-pixel의 docs/JARADOM_PROFILE_BRAND_2026-12-03.md
- 동시 작업 PR #38의 변경 파일 목록을 재조회하고 충돌 없이 작업. 사용자 승인 전 병합·운영 배포하지 않는다.

## 확정 원칙
- 홈은 개인 역량과 결과를 빠르게 파악하도록 간결하게 유지. 상세는 팀 발표자료 기반의 기술 사례집(목적→기능→아키텍처→구현→개인 기여→검증→회고). 기존 PDF/PPTX와 공개 URL 보존.
- 팀 설계/구현/시험 및 개인 기여 구분. 발표자료와 실제 검증 기록 상충 시 실제 증빙 우선. 미검증 수치, 예상 사업 효과, 제안 아키텍처를 실제 성과로 표현하지 않는다.
- 기술 블로그와 통일된 미니멀 UI, 라이트/다크, 큰 증빙 이미지와 완결된 패널. 원본 해상도 이상 확대, 합성, 가짜 캡처 금지. 기존 공개 원본 유지. 비공개 자료는 식별정보 및 공개 권한 확인 전 게시하지 않는다. 독립적인 '다음 검증 과제' 대신 회고로 끝내되 시험 범위는 관련 결과 옆에 보존.

## 완료 게이트
| 게이트 | 현재 체크포인트 | 통과 조건 |
|---|---|---|
| A 브랜드·레이아웃·테마 | 구현 완료, 최신 회귀 필요 | 홈+4 상세 320/390/768/1440px 검사, 테마 전환 및 저장, 원래 경로·접근성 유지 |
| B 발표 원본 대조 | 4/4 원본 대조 및 초안 반영: Durian 18쪽, Bluebell 22쪽, OneReport 14쪽, Labbit 32쪽 | 완료; 최종 콘텐츠 사실 검증은 D에서 실시 |
| C 증빙 | 6b0f641f 실제 PC/390px figure 각 6장 확인; 4개 선택 패널 경계 양호. 선택 영역 확대 링크 구현·재검증 필요. 저해상도 240×114 보류 | 실제 렌더에서 패널 제목·축·범례·수치 경계 확인, 캡션/원본 링크 정확, 저해상도 대체는 동일 시험 및 공개 검토 통과 시만 |
| D 콘텐츠 최종 감사 | 주제별 정보 계층 및 관계도 6개 구현; 최종 감사 남음 | 팀/개인 귀속, 제안/구현, 날짜·수치·용어·원본 출처 확인, 중복 문장 줄이기, 회고 자연스럽게 종료 |
| E 최종 시각 및 CI | 최신 검사 필요 | 최신 head의 Web CI/Browser QA 성공, PC·모바일 전체 캡처 양 테마 시각 비교, 링크·OG·이미지 검증, 기존 회귀 실패 원인 수정 |
| F Preview 및 릴리스 | 미실시 | 최신 Preview 사용자 확인 및 명시적 병합 승인, #38 중복/기준 main 재조회, 운영 배포·HTTP/화면 확인, 기록 갱신 |

## 다음 작업 단위
1. 최신 PR #43 HEAD의 CI/Browser QA 확인. 이전 커밋의 취소·성공을 최신 결과와 혼동하지 않는다. 실패 시 로그 기반 수정. PR #38 변경 경로와 main 기준 재조회.
2. 새 SVG 선택 영역 4개의 실제 브라우저 이미지 검토. 핵심 패널 제목·축·범례·수치가 잘리지 않는지 원본과 대조한다. 특히 240×114 Bluebell 교체 노드는 동등한 시험 원본 미확인. Labbit 시연영상/작업일지와 기존 공개 증빙 후보는 필요한 범위에서 조사하되 공개 가능 자료만 채택.
3. 전체 네 프로젝트의 콘텐츠 및 시각 감사: 팀/개인 귀속, 구현/제안/실측 구분, 정보 계층과 중복 및 긴 본문 탐색성, 라이트·다크 PC/모바일 화면. Labbit 원본은 Drive 수료 백업/06_프로젝트 자료/04_Labbit (3차)/Labbit_발표자료.pdf (ID 1OXbBF1a8WSaLXR1ZSssP_pX_gOkCAy3s), 32쪽 전체 열람 완료. 원본 발표자료의 수치·절대적 표현을 실제 증빙 없이 새 성과로 전환하지 않는다.
4. 최종 Preview 및 명시적 승인 후 운영 검증. 모든 단계에서 변경 파일·head·CI ID·검증 결과·남은 제한을 이력 및 통합 기록에 갱신. 대규모 CSS 통합이나 Username 전환은 릴리스 범위 밖.

## 최근 회귀 검사 주의
- fd49e7cb Browser QA 47128279378: 108 PASS / 4 FAIL (Durian 4폭의 QueuePilot 금지 명칭 회귀). 원인 확인 후 캡션 수정, 기존 테스트 유지. 최신 HEAD의 결과를 다시 확인한다.

- 11차 시각 개선: 신규 ProjectVisual.tsx 및 주제별 팀 구현 섹션, 4폭/양 테마 자동 검사 추가. 다음 재개 시 최신 결과와 실제 화면(특히 긴 Labbit 및 기존 크롭 4개)을 확인한다. 새 설명 추가보다 읽기 흐름·정확성·시각 검증 우선.

- 6b0f641f Web CI/Browser QA 모두 success, artifact 15735058708 실제 확인. 현재 최신 관계도 추가 커밋에 대한 양 테마·4폭 검사 및 개별 캡처, 라이트 전체 캡처 필요. 이전 PASS를 최신 PASS로 취급하지 않는다.

- 12차: 390px 증빙 실측 화면 확인, 선택 패널 확대 링크/기존 원본 링크 분리, 12개 팀 구현 주제 바로가기 및 키보드/새로고침 검사 추가. 신규 관계도 실제 캡처 및 최신 누적 CI 완료 전 다음 기능 추가를 지양하고 검증에 집중한다.

- 13차 사용자 화면 피드백 반영: 중복 30초 소개 제거, 홈 데스크톱 sticky 목차, hero 링크 세로 정렬, programmatic anchor instant 이동. 기존 08b544d0 QA 137 pass/1 fail (OneReport 320px 재클릭 위치); 최신 CI에서 수정 검증 필요. 관계도 캡처 시 고정 UI를 isolated figure에서만 숨기고 실제 앵커 가림 검사는 유지. Labbit #38 보호를 위해 ProjectQuickRead 임시 null 호환; 조율 후 제거. 새 기능 확대보다 최종 검증 우선.

## WP-UI-02A — 2026-12-07: 홈 링크 정렬 회귀 안정화
- 기준 PR #43 HEAD `b0b04a79c7a2981923ee6551b6515dacbc847f36`, main `c81ff14273c44e317ec091987959214302562202`. 실제 Browser QA run 47135855340 / job 144357630614: 129 PASS / 9 FAIL. 홈 4폭 × desktop/mobile 8건은 computed display flex vs inline-flex 단일 판정 오류. Labbit 1440px next-project focus 실패 1건은 별도 WP-UI-02B로 보류.
- Home.tsx의 4개 링크와 CSS 관련 규칙을 대조. 실제 Chromium 격리 HTML/CSS 재현에서 flex item blockification 확인; CSS에 지정된 inline-flex가 computed flex로 반환됨. 320/390px에서 모바일 목표 44px가 기존 .button/.text-link 선택자 우선순위에 밀려 36px로 남는 별도 결함도 재현. 모바일 media query의 해당 두 선택자만 맞춰 44px 복원. 제품의 다른 CSS 및 TSX 미변경.
- tests/brand-minimal-home.spec.mjs: 기존 브랜딩, 목차, 카드 4개, overflow 및 정렬 검사 유지. 4개 링크 visibility/count, flex formatting, center/justify, line-height, 실제 높이(36/44px), 같은 줄 상하 정렬, 수평 18px/수직 8px 간격(1px 허용), 부모 범위 검증. 문자열 비교만 완화하고 geometry 검사를 강화.
- 제한적 검증: 실제 로컬 Chromium의 관련 마크업/CSS 발췌 fixture(전체 React/Vite 앱 아님) desktop/mobile context × 1440/768/390/320 = 8/8 통과. 높이 축소, 수평 간격 제거, 세로 위치 이동, 내부 정렬 변경, non-flex, 수직 간격 제거의 6개 의도적 결함을 모두 탐지. 이 결과는 실제 전체 Playwright suite PASS가 아님. PR 업데이트 후 자동 CI/Preview 상태는 별도 실제 조회하며 이전 성공으로 대체하지 않음.
- 다음 WP-UI-02B: Labbit 포커스 경합의 재현·원인 확정 및 최소 수정. #38 변경 6개 경로 보호, App/기존 Labbit 테스트는 이번 단계 미변경. WP-UI-03 통합 CI, WP-UI-04 콘텐츠/양 테마 시각 QA, WP-UI-05 Preview 승인, WP-UI-06 운영 반영. 사용자 승인 전 병합·운영 배포 금지. 다른 신규 기능 추가 금지. 기존 A~F 게이트 유지.

## WP-UI-02B — 2026-12-07: Labbit 키보드 포커스 회귀 안정화
- 기준 PR #43 HEAD `1d39fab7a06459aa1799bcc6127301f38d58f8e8`, main `c81ff14273c44e317ec091987959214302562202`. WP-UI-02A의 Web CI 47788599844 success, Browser QA 47788599708 in_progress(조회 시). 기존 47135855340 / 144357630614 로그에서 Labbit 1440px tests/labbit-responsive.spec.mjs:132 next-project focus 실패 확인. 최신 CI 결과와 이전 실패를 혼동하지 않는다.
- App.tsx의 route effect는 pathname/hash 변경 후 rAF로 스크롤 및 h1/section focus를 예약한다. 다음 링크가 먼저 focus되면 지연된 콜백이 이를 빼앗을 수 있다. 실제 Chromium 144.0.7559.96, 1440×1000 격리 HTML fixture에서 기존 콜백이 next-project 링크의 포커스를 h1으로 돌리는 메커니즘을 재현. 원래 React/Vite CI 실패 trace 내부의 실행 순서까지 확정한 것은 아니다.
- 최소 변경: route effect만 useLayoutEffect로 전환하여 commit 시점에 activeElement를 캡처하고 rAF 시점에 바뀌었으면 뒤늦은 스크롤·포커스를 중단. 기존 instant 스크롤, tabindex=-1, preventScroll, effect cleanup cancelAnimationFrame, 같은 해시 재클릭 처리/중복 history 방지, 라우트와 링크는 보존. 같은 해시 처리기는 변경하지 않음. #38 소유 LabbitDetail 및 labbit-responsive 등 6개 파일과 기존 테스트 모두 미변경.
- 제한적 실제 Chromium fixture 검증 6/6: 기존 경합 재현, 수정 경합에서 링크 유지, 기본 h1 focus, hash section focus 및 scroll-margin 위치(약 87.8px), hash 중 새 링크 focus 보존, 예약 콜백 취소. 이 중 기존 재현 1건, 수정 동작 5건. fixture는 브라우저 콜백 메커니즘만 검증하며 React 실제 route lifecycle/뒤로가기/동일 해시/전체 앱 통과를 의미하지 않는다. useLayoutEffect 및 기존 히스토리 계약의 실제 통합 검증은 WP-UI-03에서 실시.
- 다음 WP-UI-03: 최신 HEAD의 자동 CI 및 Browser QA 결과를 조회하고, 02A의 홈 8개와 02B Labbit 1440px, 기존 G28/OneReport 동일 앵커·키보드·history 검사 및 잔여 FAIL을 대조. 실패하면 최소 수정 단위로 분리. 신규 기능 추가 금지. 이번 단계에서 통합 QA 직접 실행, PR 병합, 운영 배포는 하지 않는다. PR 업데이트에 의한 자동 CI/Preview는 별도 상태로 구분. 기존 A~F 게이트 및 원본 보존.

## WP-UI-04C — 2026-12-07: 검증 범위와 문구 최소 보완
- 기준 PR #43 `b16c7245c4d7f6e75a17fb3d2bb220a06f0927cb`, main `c81ff14273c44e317ec091987959214302562202`. WP-UI-03A 실제 run 47789421226 / job 146527667829 138/138 PASS, Web CI 47789421211 success. 04A artifact 16046541774 시각 조건부 PASS, 04B 발표자료 4종 및 원본 기록 대조 조건부 PASS. 수정 전 후보 증거로 보존.
- CNT-01: KT-cloud-study main 0810_05 외부 HTTP 부하 KEDA 1→4→1 §4/5/8 대조. 4→1 자동축소와 4 Replica 확인 뒤 Baseline 복원 및 Pause 해제가 모두 기록됨. 정확한 실행 순서의 독립 원시 trace는 없음. 기존 팀 PASS·300/300 수락·4→1·DB Commit/P95 경계를 보존하고 Durian 사례에 두 기록 및 무개입 일반화 금지를 명시.
- CNT-02/03: Bluebell 20260713 최종검증반영 핵심기술 설명자료 §12–13, §19 및 발표 기록 기준. Web–WAS 카드 7/14는 발표자료 기준, Replacement/Monitoring 카드는 7/13 최종 통제 시험 표시. EventBridge Rule 2개 비활성 유지. Test Monitor Prometheus 9100/8080 UP 확인, Production Monitor 미사용. 일반 Grafana/알림 구성 및 시연과 구분. 기존 facts/이미지/원본 캡션·역할·결과 유지.
- CNT-04/05: Labbit PR #199 원문과 기존 job 139066642567 검증 로그, 12/3 최종 발표자료 DR 페이지 기준(11/6 Web 85/85 관측 중첩 포함·DB 24테이블/71행, 11/24 격리 Backend Pod 2개 Worker 승인 반영 3건·별도 반복 정산 시험, 25:10 시나리오 산정/41~221초 복제 지연). 기존 공통 팀 설명에서 조건을 명시하고 보안 하이라이트를 오프라인 Smoke로 좁힘. #199 PR 이미지의 negative startup/usage, no DB/Provider, no push, readiness/운영 배포 아님. #38 소유 LabbitDetail.tsx/projects.ts의 상세 수치 문구는 그대로 두고 향후 조율 시 인접 표현 정리; 보호 우회 없음.
- CNT-06: 기존 home.note 4개를 공통 카드에서 표시하고 결과에 MY/PROJECT를 개인/팀으로 구분. 원래 역할·결과·링크 유지. CNT-07은 사실과 관련된 최소 표현만 보완하고 광범위 문체 개편 보류. CNT-08: 0619_Tailscale과 WAS-DB 연결, 0702_02 Full Flow, 0702_09 DB_HOST 기록을 대조하여 AWS WAS→Tailscale 데이터망→Local HAProxy 경계 명시. 신규 주소·식별정보 공개 없음. OneReport 변경 없음, 자격 취득 정보 추가 없음.
- VIS-01~04 그대로: 저해상도 Bluebell 원본 유지, 그래프 확대 링크 유지, Labbit 긴 모바일 본문 후속 개선 후보, OneReport 비교표 현 상태 수용. CSS·앵커·관계도 구조·이미지 자산·기존 검사 미변경(홈 결과 표지와 기존 note 표시만 최소 JSX 추가). PR #38 보호 6개 파일 미변경. 기존 원본·실행 기록 불변.
- 제한적 검증: 정확한 기존 문자열 일회 치환, 정적 기대 문구·보호 경로 대조, Git tree 및 커밋 readback으로 변경 경로 확인 예정. 전체 앱 빌드/Browser QA 수동 반복 없음. 자동 CI는 브랜치 갱신으로 시작될 수 있으며 신규 HEAD 결과 별도 확인. WP-UI-04D에서 변경 구역 중심 검증 및 최신 자동 CI 대조 후 Preview 승인 단계로 이동. 병합·운영 배포 금지.

## WP-UI-05B-1 — 2026-12-07: 최초 문서 진입 포커스 및 키보드 접근성
- 기준 PR #43 `dec0f4bfcb0d05da39a38f5e05b6552d11cb7a94`, main `c81ff14273c44e317ec091987959214302562202`. 04D 실제 Browser QA run 47793918254/job 146542782361 원본 로그 138 passed (2.5m), Web CI 47793918318 success, artifact 16046868660 SHA-256 1356b0ec97b86b00ecf56fa86f8b71278415b65e8209fa5004cb1c7741ff4521. 기존 b16c7245 138/138과 artifact 16046541774도 보존. 새 후보의 결과로 대체하지 않음.
- 05A Aside 사용자 제공 독립 감사: hashless 초기 h1 강제 focus/outline 및 첫 Tab이 skip-link와 header를 건너뛰는 결함 AUD-01 수용. AUD-02 Bluebell 결과 귀속, AUD-03 홈 성과 줄바꿈, AUD-04 소개 문장 삭제는 05B-2 보류. AUD-05 출처 접근성은 05B-3 선택적 검토, AUD-06/07 Labbit 시험 귀속·정보 밀도는 후속 개선. CNT-01~08, VIS-01~04 및 기존 증거 유지. Aside의 최신 CI 로그/artifact 인증 제한은 04D 원본 증거와 구분.
- App.tsx: 초기 pathname을 useRef<string|null>에 유지. hash 없는 첫 문서의 같은 pathname effect에서 scroll/focus를 예약하지 않고 반환. 최초 다른 pathname 또는 hash 경로 처리부터 ref를 null로 하여 기존 흐름으로 복귀. StrictMode setup/cleanup/setup에서 처음 guard를 소진하지 않음. 초기 hash/새로고침, SPA 이동, POP 복귀, same-hash 처리기, instant scroll, tabindex=-1, 최신 focus guard 및 rAF cleanup 그대로. CSS outline 제거 없음.
- 제한적 실제 Chromium 144.0.7559.96 격리 DOM fixture(1440/390px) 28/28: 기존 결함 재현 및 첫 Tab 누락 4개 체크, 수정 24개 체크(홈/상세 첫 진입의 setup/cleanup/setup 모사와 기존 300px scroll 보존·첫 Tab skip-link·다음 Tab brand, 초기 fragment, 이후 route/anchor/뒤·앞 이동 경로 값 전환, 초기 pathname 재방문, newer focus, cancel). 최초 fixture 재사용 중 이전 smooth-scroll 영향으로 300→281 관측; 독립 문서 context로 분리해 재검증. 이는 React 실제 lifecycle/Router history 또는 전체 Vite 실행 증거가 아님. 컨테이너 GitHub DNS 차단 및 로컬 JS React/Playwright 의존성 미확보로 전체 앱 신규 검사는 미실행.
- 별도 tests/initial-entry-focus.spec.mjs 4개 케이스(기존 config desktop/mobile 총 8개 예상): 5개 경로 hashless 첫 Tab 및 brand, 초기 해시/새로고침·same hash history 길이 및 SPA back/forward, 초기 pathname 재방문, 예약 rAF 지연 후 newer focus 보존. 기존 테스트 파일 모두 그대로, 특히 #38 6개 경로와 Labbit responsive test 보호. 기존 자동 QA 수동 반복 없음. 신규 테스트 실제 앱 실행 및 CI 결과는 05C에서 확인하고 필요시 해당 단계에서 제한적 재검증.
- 05B-2는 별도 사용자 승인 후 AUD-02~04만 최소 수정. 05B-3은 필요한 출처만 검토, 05C 최신 CI 및 변경 화면 확인, 05D 사용자 Preview 승인, 06 별도 승인 전 병합/운영 배포 금지. 현재 변경 범위 App 1개, 독립 테스트 1개, 인계 2개로 고정. 자동 PR CI/Preview 실행은 별도 상태로 기록.

## WP-UI-05B-2 — 2026-12-07: 독립 감사 AUD-02~04 최소 보완
- 기준 PR #43 HEAD `56d46a57a3435ce41622d426d0d68b7065ce17d6`, main `c81ff14273c44e317ec091987959214302562202`. 05B-1 실제 자동 Web CI 47802108929 success, Browser QA 47802109196/job 146570529732 원본 로그 146 passed (2.7m), 개별 성공 146개(기존 138 + 신규 initial-entry-focus desktop/mobile 8). 기존 Labbit 검사 포함. 04D 및 그 이전 증거 유지. 이 결과는 05B-2 수정 전 후보에 대한 것.
- AUD-02/CNT-03: KT-cloud-study main Bluebell 20260713 최종검증반영 핵심기술 설명자료 §13, §19~21 재대조. 7/13 Replacement E2E는 Test Monitor만 사용, Prometheus 9100/8080 UP. Cleanup 이후 남은 DOWN stale target은 운영자가 별도 refresh 실행해 제거(자동 제거 아님). Production Monitor 접근 0회. Bluebell monitoring 카드 제목과 수행 문장 정리, 날짜는 7/13 유지. 결과는 '7/13 통제 시험과 종료 후 정리 · Test Monitor'와 '별도 팀 검증 · Grafana와 알림' 두 구역으로 표시. 기존 네 facts의 정확한 문자열 모두 유지, 검증된 Target UP·수동 정리 두 항목 추가. 시연 Grafana 이미지/캡션/원본 링크 유지, 기존 canonical projects.ts 불변. 다른 두 EvidenceCase의 제목·결과 및 렌더링 계약 유지.
- AUD-03/CNT-06: ProjectCard 성과 표지와 문장을 하나의 span으로 합침. redesign.css의 display:block 규칙을 변경하지 않고 별도 줄 생성 원인 제거. 기존 10개 결과, 개인/팀 범위, home.note, 링크 보존.
- AUD-04: Home.tsx의 h1 아래 '팀과 함께 만든 클라우드 시스템의 구조와 문제 해결 경험을 소개합니다.' p 요소만 삭제. 대체 문구 없음. 직무명·이름·4개 링크·추천 프로젝트·나머지 내용 유지.
- 제한적 실제 Chromium 144.0.7559.96 격리 HTML fixture: 실제 관련 CSS 규칙 발췌 및 동일한 10개 성과/두 결과 구역 마크업, 320/390/1440px × 라이트/다크 6조합. 각 5개 체크, 총 30/30 PASS(수정 전 별도 줄 재현 6, 수정 후 모든 성과 표지와 첫 글자 동일 줄 6, 문구 삭제·4링크 유지·상단 높이 감소 6, 시험 결과 구역별 사실 일치 6, 가로 overflow 없음 6). 해당 fixture는 전체 React 앱/실제 Preview 렌더링이 아니다. 추가로 정확한 원문 일회 치환 및 소스 정적 조건 4/4 확인. 전체 자동 QA 수동 재실행하지 않음.
- 05B-1 App.tsx와 신규/기존 모든 테스트, PR #38 여섯 경로, CSS·이미지·앵커 및 기존 증빙 보존. 제품 파일 4개 + 인계 2개만 변경. VIS-01~04, CNT-01~08 및 AUD-05~07 보존. 증빙 공개 확대·다른 문구 변경 금지. 05B-3은 출처 공개 적합성 검토만 별도 진행, 05C 최신 자동 CI 및 변경부 실제 화면 확인, 05D 사용자 Preview 승인, 06 별도 승인 전 병합/운영 배포 금지.

## WP-UI-05C-R1 — 2026-12-07: 홈 카드 중복 부연 설명 제거
- 기준 PR #43 HEAD `c1f7b66e06402a71695bcb0af750a5854a1f48ce`, main `c81ff14273c44e317ec091987959214302562202`. 05C 실제 Web CI 47803259225 success, Browser QA 47803259343/job 146574509338 원본 로그 146 passed (2.5m), artifact 16052830795 SHA-256 b7f30dabe52d7512a930bbaec5f5a37f829be30fb00543b66cec5660d29c6015. 05C 화면 감사의 홈/Bluebell 결과, 이전 138/138 및 146/146 증거 보존. 이 결과는 수정 전 후보 기준.
- 05B-3/AUD-05: Durian·OneReport 원본 검증 기록과 저장소 공개 권한을 대조한 읽기 전용 감사 결과, 기존 공개 범위를 유지하고 새 증빙·비공개 PR 링크 추가하지 않음. AUD-01~04 수정 결과, AUD-06/07 후속 후보 및 VIS-01~04/CNT-01~08 유지.
- 사용자 최종 Preview 피드백: 네 프로젝트 카드 맨 아래 회색 부연 설명이 중복되고 과도하게 상세함. ProjectCard.tsx에서 home.note 조건부 p 렌더링 한 줄만 제거. canonical home.note 원본 네 개와 역할·성과 10개·개인/팀 구분·상세 링크·CSS·앵커·이미지·테스트 불변. 상세 페이지의 implementation-scope 등 검증 설명은 제거하지 않음.
- 성과 문구 재검토: Durian의 HTTP 수락/단일 VM 재생성·재가입은 DB commit이나 전체 서비스 복구 주장 아님. Consumer 1→4→1은 팀 시험이며 상세에서 수동 Baseline 복원/자동축소 경계를 구분. Bluebell 개인 역할은 교체 후 정상화 확인·관측 재편입 검증이지 자동복구 단독 구현 또는 무개입 시험 주장 아님; 7/13 Rule 비활성·Test Monitor/별도 Grafana 결과 상세 유지. OneReport는 AWS PoC/규칙 기반 분석 표현 유지, 실제 공공기관 연계 없음 상세 유지. Labbit은 PR CI/DR 배포 검증 범위 표현 유지, 오프라인 Smoke/통합 RTO·RPO 미검증 상세 유지. 삭제 후에도 핵심 사실을 바꾸지 않으므로 추가 문구 수정 불필요로 판단(상세 확인을 전제로 한 홈 요약).
- 제한적 검증: 원문 정확히 한 줄 제거 및 역삽입 동일성, 핵심 성과 렌더링/링크 유지 확인. Git tree와 원격 readback으로 제품 파일 1개·인계 2개 외 동일성, PR #38 6개 보호 경로 확인 예정. 이번 단계에서 신규 실제 Chromium/전체 앱 검사나 수동 QA 반복은 하지 않음. 신규 HEAD 자동 CI 및 Preview 상태와 홈 변경 화면만 후속 확인. 사용자 승인 전 병합·운영 배포 금지.

## WP-UI-07A — 2026-12-07: WP-UI-NARROW-01 최소 수정 후보
- 기준 운영 main `3a72e2844c5ce277437ec58c63f2a28fe3ce0592`, PR #43 병합 및 Production READY dpl_3nV6A9631VfvLfV4c6DTrHXbW37D. WP-UI-06A 종결 기록 https://github.com/wkfkeha784-pixel/cloud-infra-portfolio/pull/43#issuecomment-7481703335. main Browser QA 47815927396/job 146617965906 실제 146/146 PASS. 사용자 승인으로 이 좁은 창 결함만 재개; 나머지 AUD/VIS·증빙·공개 범위 보존.
- Aside 관측: 320px 데스크톱형 창에서 세로 스크롤바 제외 clientWidth 약 305px, 문서 넘침 약 15px, 390px 미재현. global.css body min-width:320px가 직접 원인. 기존 검사 일부는 scrollWidth-innerWidth 비교로 스크롤바 점유 폭을 놓칠 수 있음. 상세 CSS의 좁은 화면 규칙·minmax/줄바꿈·공통 헤더도 정적 검토. 하위 요소의 전체 앱 305px 적합성은 아직 미검증.
- 후보: global.css body의 min-width:320px 선언 1줄만 삭제. 기본 min-width:auto(Chromium computed 0px), 가로 overflow 숨김 없음. 다른 CSS/JSX·포커스·콘텐츠·기존 테스트 불변. tests/narrow-viewport-responsive.spec.mjs 신규 독립 5개(305px viewport, 각 route, root.clientWidth 기준 문서/body 폭·overflow 숨김 금지·첫 Tab·메뉴/Escape·테마 전환·pageerror). 기존 Playwright desktop 실행만 대상. 305px 고정 viewport는 overlay-scrollbar CI에서 가용 폭 조건의 대체 검사이며 실제 320px classic scrollbar 재현 자체는 아님.
- 제한적 실제 Chromium 144.0.7559.96 격리 fixture: 운영 body 및 공통 헤더 관련 규칙 발췌, 대표 HTML, 15px 스크롤바 테스트용 스타일. Headless 초기 시도는 clientWidth=320으로 가용 폭 재현 조건 실패(overlay); Xvfb headed 재실행에서 6/6 측정 조건 충족. 320px: before innerWidth320/clientWidth305/body320/scrollWidth320(15px 넘침), after 320/305/305/305(0px). 390px: clientWidth375, before/after body와 scroll375. 1440px: clientWidth1425, before/after body와 scroll1425. 수정 후보 공통 헤더 theme control 범위 내, root overflow-x 숨김/clip 없음. 실제 앱·외부 Preview는 DNS 제한으로 미검증; fixture 결과를 전체 사이트 PASS로 취급하지 않음.
- 별도 fix/narrow-viewport-scrollbar 브랜치만 생성. 07B에서 실제 앱 305/320/390/1440px 및 두 테마 중심의 회귀 검증, 새 PR/자동 CI 및 Preview 확인을 별도 진행. 전체 기존 검사 수동 반복 없음. #38 6개 경로와 기존 테스트 보존. 병합·운영 배포 금지. 브랜치 자동 Preview 가능성은 운영과 구분.
