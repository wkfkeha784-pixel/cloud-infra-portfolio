# jaradom 미니멀 웹 포트폴리오 개편

## 1차 범위
사용자 승인된 디자인 방향을 최신 main c81ff14273c44e317ec091987959214302562202에 적용한다. 기술 블로그와 동일한 기하학적 물고기 로고와 절제된 타이포그래피·여백·구분선. 실명 h1 및 공개 연락처 유지. 홈의 대형 Hero, 중복 상세 소개, 장식 카드·그라데이션·영문 보조 제목을 정리한다. 기존 대표 프로젝트 바로가기는 짧은 텍스트 링크로 유지하여 접근성 및 기존 테스트를 보존한다. 프로젝트 4개의 전체 역할·주요 결과·기술 태그는 기존 데이터와 ProjectCard를 그대로 사용한다.

## 동시 작업 보호
기존 Draft PR #38은 Labbit 콘텐츠 및 테스트 변경 작업이다. 그 PR의 변경 경로(README, docs/README, projects.ts, LabbitDetail, labbit-responsive, portfolio.spec)는 이번 PR에서 변경하지 않는다. 기존 PR의 병합을 대신 수행하지 않는다. 공개 사이트, PDF/PPTX, 기존 URL, 프로젝트 상세 콘텐츠, OG 이미지, GitHub Username은 그대로 둔다.

## 검증 및 다음 단계
새 브랜치에서 기존 전체 CI·Browser QA 및 신규 320/390/768/1440px 홈 디자인 테스트를 실행한다. 실제 Preview 화면 확인 및 승인 전 운영 병합하지 않는다. 다음은 기존 상세 페이지의 아키텍처·증빙·목차를 보존한 공통 디자인과 전체 라이트/다크 테마 적용이며, PR #38 등 최신 콘텐츠와 충돌하지 않도록 재조회한다. CSS는 단계별 범위를 분리하기 위한 추가 파일로 시작하며 전체 CSS 통합은 상세 단계에서 수행한다. 기존 favicon.ico 파일은 과거 URL 호환용으로 보존하되 HTML은 승인 SVG를 사용한다.

## 2차: 상세 페이지·증빙 가독성
1차 head 261d46e13b3dc4875d519243c1f69af17384a4ec의 Web CI/Browser QA 성공 및 Vercel commit status success 확인. Preview 직접 시각 QA는 미완료. 같은 PR에 상세 공통 레이아웃을 증분 적용하고 재검증한다. 실제 프로젝트 본문·아키텍처·결과 및 Labbit Draft #38 변경 경로는 보존한다.

- 시연 WebP 헤더 실측: Durian service 1528×978, monitoring 1581×912; Bluebell service 1490×875, target 1653×220, monitoring 1595×870.
- Bluebell 복구 SVG는 240×114 embedded WebP로 확인했다. 벡터처럼 확대하지 않는다. 실제 고해상도 원본의 존재/공개 가능 여부는 아직 확인되지 않아 교체 보류.
- 증빙 이미지는 본문 전체 폭(데스크톱 최대 약 970px), 원래 종횡비, 래스터 원본 폭 이내로 표시한다. 캡션 및 직접 파일 열기 링크를 유지하고 가짜 업스케일·재압축·크롭을 하지 않는다.
- 신규 공통 EvidenceImage 컴포넌트 및 8개 화면 폭/프로젝트 조합 검증. 상세 페이지는 공통 CSS로 Hero·목차·결과·그림 여백을 통일한다. 실제 캡처 확대 품질은 별도 시각 확인 후 승인한다.
- 다음: 전체 색상 토큰/테마 전환, Preview·캡처 검사, 공유 이미지, 최종 콘텐츠 감사. 

## 3차: 라이트·다크모드 및 원본 증빙 검색
- 2차 head 114bc4f3d0e9a0a685fb7e1e86941c09b630f2d3의 Web CI 47113645437, Browser QA 47113645405 성공 확인.
- 기존 CSS 색상값을 라이트 기본값으로 유지하고 다크 색상 토큰을 도입한다. 공통 헤더/푸터/홈/상세/표/아키텍처/결과 영역에 적용한다. 최초 시스템 설정, 사용자의 수동 전환과 localStorage 유지, 키보드 접근성 및 3개 폭 전체 5개 경로 회귀 테스트를 추가한다. 사진의 원본 픽셀은 변경하지 않는다.
- Drive 수료 백업 / 06_프로젝트 자료 / 01_Bluebell (1차)에 시연 MP4(48,196,097B)와 최종 발표 PPTX/PDF를 확인. Library Portfolio_Evidence_2026의 20261016 원본화질 ZIP 및 개선캡처 ZIP을 실제 열어 확인: BB01 685×420, BB02 700×765, BB03 1355×465, BB06 1370×280. 원본은 1920×1080 프레임. 두 ZIP 모두 PRIVATE_REVIEW_ONLY 및 비식별 검토가 필요하다.
- 기존 75_Phase2_Gate_G43-2 감사 기록에서 통제 복구 시험의 인스턴스와 시연 영상 인스턴스가 다름을 확인했다. BB06은 영상 시점의 TG 정상 상태일 뿐 현재 240×114 교체 인스턴스 시험 증빙과 동일 프레임임을 입증하지 못한다. 따라서 원본/팀 자료를 공개 저장소에 업로드하지 않고 현 증빙 유지. 정확히 같은 시험의 고해상도 원본을 확보하거나, 별도 시연 증빙임을 명시하여 비식별·공개 범위 확인 후 채택한다.
- 신규 테마 QA 및 실제 Preview는 미완료. 기존 Labbit PR, 원본 자료, 제출본 및 main은 변경하지 않는다.

## 4차: 서비스 목적과 기술 성과 분리
- 사용자 피드백: Bluebell이 무엇을 하는 서비스인지 첫 화면에서 이해하기 어렵다. Drive 수료 백업의 Bluebell_final_presentation.pdf 2–4, 9쪽을 대조: 9쪽 Bluebell Guestbook 시연 화면, Nginx/Flask 및 replica/Target Group/API 검증; 2쪽 AWS와 Local DB 요청 흐름; 3–4쪽 반복 가능한 복구/검증 목표. 기존 상세 캡션도 방명록 서비스 및 MariaDB 저장 흐름을 명시한다.
- 홈·상세 제목 및 설명은 방명록 웹 서비스 기반 하이브리드 인프라 구축으로 수정. 7/13 EventBridge 비활성 통제 시험, 팀/개인 기여, 모든 기존 성과 수치 및 증빙은 유지한다. 무인 자동 복구 실증을 주장하지 않는다.
- 나머지 Durian/OneReport/Labbit도 기존 프로젝트 정의로부터 서비스 목적을 짧게 제시한다. 30초 소개의 주요 결과에는 제목 반복 대신 기존 home.results의 첫 성과를 표시한다. 홈/상세 서비스 소개 테스트를 추가한다.
- Labbit 동시 PR #38이 projects.ts와 portfolio.spec.mjs를 변경하므로 이번에는 별도 읽기용 projectPresentation.ts로 표현만 분리했다. #38 정리 후 중복 Bluebell 제목을 기준 데이터에 통합할 후보로 기록한다.
- 이전 테마 Web CI 성공, Browser QA는 새 증분 작성 직전 진행 중이었다. 최신 HEAD 재검증 전 운영 반영하지 않는다.

## 5차: 회귀 실패 수정 및 전체 다크모드 검토 준비
- HEAD 0b6c40369ebaf4ddc834222369a8e7c417f10bbe: Web CI 47115810139 success, Vercel success, Browser QA 47115810081 failure(102 passed, 2 failed). 실패는 PC/모바일 홈 기존 테스트의 Bluebell 기술 구성 문구 누락. 로그에서 정확한 원인 확인. 기존 테스트를 약화하지 않고 서비스 설명 다음 줄에 모든 프로젝트의 원래 기술 구성을 표시한다. Labbit #38과 겹치는 projects.ts/portfolio.spec.mjs는 수정하지 않는다.
- 다크모드 기존 제목 대비·이미지 필터·overflow 검사를 유지하고 모든 프로젝트의 이미지 로드, PC/390px full-page 스크린샷, 일반 텍스트 대비 진단 JSON을 추가한다. 4.5 미만은 검토 후보로 보고하며 반투명/그라데이션은 별도 판독한다. 진단은 WCAG 인증이나 전수 검증이 아니다. 새 CI 결과를 확인하기 전 운영 반영하지 않는다.
- 포트폴리오용 1200×630 OG PNG 원본을 제작·시각 검사하고 기존 Drive 브랜드 폴더에 저장: https://drive.google.com/file/d/1p_wBfl15aigxXinpTvNQTCfB9CPpC8xZ/view . 원본 SHA-256 97fe6313700f8e08f77c7f61047c22686bdf34f9906de038e9e171b890435585. 웹 저장소로 바이너리 전송 무결성 확인을 완료하지 못했으므로 기존 OG와 메타데이터 유지. 재시도할 때 검증된 원본을 사용한다.

## 6차: 전체 다크 화면 및 OG 적용
- HEAD de4fc9c2de04545fbd59086c74eea793c5b99728: Web CI 47118638173 / Browser QA 47118638142 completed success 재확인. 이전 홈 문구 회귀 실패 해결. Artifact 15725484198 (49,700,915 bytes) 실제 다운로드 및 PNG/JSON 열람. 다섯 경로 × 3개 폭의 대비 진단 총 1,524건(반복 측정 포함), skipped 0, 4.5:1 미달 0. 검사 범위의 일반 직접 텍스트만 해당하며 WCAG 전체 인증 아님. PC/390px 전체 페이지 10장 비교에서 심각한 화면 잘림/레이아웃 이상 없음. 포커스 테두리는 검사 상태. Bluebell 240×114 복구 증빙은 동일 시험 고해상도 원본 미확인으로 유지.
- 공유 PNG의 웹용 4색 파생본 1200×630, 4983 bytes, SHA-256 5edcdc10606ba5700d643b66edd934d4c1a7128a2bd07bf32279216853adef5c, Git blob b6b08f3c8583136adcef8e2b57cedab2dc7e5024. 로컬 PNG 디코딩 및 실제 이미지 확인, Git blob 일치 확인. 기존 Drive 고품질 원본 유지. 새 버전 URL https://cloud-infra-portfolio.vercel.app/social/jaradom-portfolio-v1.png을 OG/Twitter에 연결하고 기존 portfolio.png는 하위 호환용으로 보존. SPA 공통 OG 이미지이며 프로젝트별 서버 메타 생성은 범위 밖. HTTP MIME, SHA-256, 크기 및 다섯 경로 메타 테스트 추가. 실제 외부 플랫폼 공유 캐시는 별도 검증.
- 원본 이미지 픽셀, projects.ts, 기존 #38 변경 파일, URL 및 본문 변경 없음. 대규모 CSS 통합은 현재 회귀 검증을 무효화할 수 있어 이 단계에서 강행하지 않는다. 최신 CI와 실제 Preview 최종 확인 이후 병합 승인 요청.
