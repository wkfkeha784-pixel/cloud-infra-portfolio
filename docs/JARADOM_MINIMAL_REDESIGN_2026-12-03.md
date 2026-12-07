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

## 7차: 사용자 Preview 피드백 — 발표자료형 프로젝트 설명 및 증빙 패널
- 사용자 캡처에서 Durian Grafana 원본 이미지 자체의 상단/우측/하단 패널 잘림 확인. 최신 이전 HEAD f16d2a880a359b66bad1257258d3655e0d132982의 Web CI 47120437849 및 Browser QA 47120437731 success 재확인. 새로운 디자인 범위로 전환하되 운영 병합하지 않는다.
- Drive Durian 최종 발표 PDF 18쪽 전체 검토: 3 역할, 7 서비스, 8 배포, 9 Lag, 10 Redis, 11 CAPTCHA, 12 Terraform, 13 장애 대응, 15 결과, 17 회고를 웹 설명에 반영. Bluebell/OneReport/Labbit 팀 기능은 기존 공개 기준 데이터와 아키텍처 설명에서 보완. 각 프로젝트에 팀 구현 설명과 읽기 순서가 있는 HTML 흐름도 추가. 개인 기여 및 기존 검증 데이터와 구분한다. OneReport/Labbit 발표 원본 세부 대조는 후속 작업이다.
- 공개 WebP 5개 직접 열람. 4개 화면은 기존 공개 원본을 그대로 내장한 SVG viewBox 선택 영역으로 표시(원본 픽셀·파일 보존, 재압축/생성 없음): [{"name":"durian-monitoring","output":"durian-kafka-panel","source":[1581,912],"box":[60,202,1032,378],"title":"Kafka Messages / sec 패널"},{"name":"durian-service","output":"durian-admission-panel","source":[1528,978],"box":[0,0,1528,655],"title":"수강신청 입장 화면과 지표"},{"name":"bluebell-monitoring","output":"bluebell-cpu-memory-panel","source":[1595,870],"box":[78,385,1455,299],"title":"CPU Basic 및 Memory Basic 패널"},{"name":"bluebell-service","output":"bluebell-message-panel","source":[1490,875],"box":[584,395,714,280],"title":"방명록 메시지 조회 및 관리"}]. 기존 Target Group 숫자 요약 이미지는 유지. 원본 링크 유지. Bluebell 저해상도 복구 사진은 동일 시험 원본 미확인으로 유지. Durian 원본 시연 프레임/캡처 ZIP은 비공개 검토용이며 영상 자체에 일부 화면 잘림 및 민감정보가 존재하므로 무단 공개하지 않음. Grafana panel은 시연 시점이며 1→4→1 직접 증빙 아님. 새 크롭의 실제 렌더/경계 및 해상도는 CI와 Preview 검증 필요.
- Durian/Bluebell 독립 후속 과제 블록 제거, 회고로 마무리. 실제 시험 한계는 결과 옆에 유지(HTTP 비동기 수락, 단일 VM, 통제 복구). 기존 공통 데이터 및 #38 변경 경로 보존. 홈 간격, 이미지 보조 정보 미세 조정. 새 테스트 및 기존 이미지 테스트를 선택 영역에 맞게 갱신. 기존 main·제출본·Username 미변경.

- 기존 상세 페이지의 Selected Projects 탐색 문구는 네 페이지에서 일관되게 유지한다. 기존 키보드 탐색 테스트에 맞춰 불필요한 번역 변경을 되돌렸으며 Bluebell 모니터링 대체 텍스트를 선택 패널에 맞췄다.

## 8차: Bluebell 발표자료 대조 및 웹/PDF 역할 분리
- 사용자 방향 확인: 제출용 요약 PDF/기존 개인 성과 중심 문서는 유지하고, 웹은 첫 화면 핵심 요약+개인 담당 역할, 상세 페이지 팀 서비스·아키텍처·기능·검증의 계층형 기술 사례집으로 구성한다. PPT 전체 복제나 팀 성과의 개인 귀속은 피한다.
- Drive Bluebell_final_presentation.pdf 22쪽 전체 열람. p2,5–6 네트워크(2AZ/Public ALB/Internal NLB/Private WAS/Bastion/NAT/Local DB), p7 역할 분담(팀원 실명 미공개), p8–10 구축·배포, p11–13 장애복구, p14–15 3노드 DB/Proxy 및 Cron/S3 백업, p16–18 관측·알림, p19–20 검증 범위와 제한을 공개 웹 설명에 반영. p14의 본문 비동기 복제 vs 그림 Galera 동기 복제(wsrep) 상충으로 복제 모드 단정 보류. p12/19 Enabled 감지 주장과 기존 최종 통제 시험의 Rule Disabled 기록은 구분하며 최종 E2E의 무인 복구를 주장하지 않는다. DB 무중단/비용 절감 수치/복구 SLA를 검증된 성과로 기재하지 않음. 기존 원본/개인 상세 검증/URL 보존. 팀 역할 5개 및 추가 기능 회귀 검사 작성. OneReport/Labbit 발표자료 전체 대조 별도.

## 9차: OneReport 제안서 대조 및 인수인계 기준
- Drive 원본 [kt cloud 해커톤] 사업 제안서-삼성라이온즈(2팀).pdf 14쪽 전체와 OneReport_실행방법.md 열람. p2의 8인 역할표(팀원 실명 제외), p3–6 Incident 단위 운영 목적, p7 AWS 고가용성 그림과 p9–12 KT G-Cloud 설계 및 자동화 계획, p13 예상 효과를 확인. 실제 공개 기준 projects.ts의 EC2/Nginx/FastAPI/RDS/S3 PoC 및 PR #9/#14/#27, Smoke 검증을 우선하여 구현 사실을 기술. p7의 CloudFront/ALB/ASG/RDS Standby와 p9–12의 Managed KS/AI Foundry/Blue-Green 등을 실제 검증된 성과로 바꾸지 않는다. KT G-Cloud 제안은 별도 구상 섹션에 표시. p13 예측 그래프는 실측 결과가 아니므로 공개 성과에 미사용. 실행 가이드의 로컬 설정값·개인 경로·인증정보는 공개하지 않는다. 실제 팀 저장소 링크 비공개 유지. 역할표 및 제안/실제 범위 테스트 추가.
- 이전 HEAD aa5f9ce9046137de2a3d00b1977d60bed1c2903e Web CI 47127035793 success, Browser QA 47127035755 in_progress(직전 조회). 그 이전 789c6896 Browser QA 47126084478 cancelled. 취소는 PASS 아님. 최신 누적 HEAD 재검증 필요.
- 다음 기준: Labbit 발표 PDF 전체(OneReport 부록 제외/별도 분류), 시연영상·기존 검증 자료 및 PR #38 변경 범위 대조. PR #38이 수정 중인 파일을 임의로 변경하지 않는다. 이미지 패널 경계 및 캡션 정합성은 실제 캡처로 확인한다. 새 기능을 무한 추가하지 않고 완료 게이트에 따라 마감한다.

## 10차: Labbit 발표 원본 대조 및 전체 팀 기술 사례 보완
- Drive 수료 백업의 Labbit_발표자료.pdf는 실제 32쪽이며 p1–32 전부 페이지 이미지·텍스트로 확인했다. p31 시연 목차와 p32 THANK YOU까지 Labbit이며 이 PDF에는 OneReport 부록 없음. Canva 과거 43장과 동일 페이지 수로 가정하지 않는다.
- p2–9 서비스 목적, 7인 역할(실명 제외), 협업·기관 관리자/강사/학생·Workspace; p10–13 중앙/기관망, Multi-AZ/DR, IaC/FinOps, WAF; p14–19 수명주기·Owner Registry/peer/Reconciliation·WSS/PTY·Connector 설치·NetworkPolicy; p20–23 보안 CI/GitOps·Public/Private Ops·팀 배포 장애 사례; p24–27 Observability; p28–30 Warm Standby·복구 안전 제어를 공통 구현 설명에 반영. 기존 #38 변경 경로는 건드리지 않음. 기존 architecture node 7개 유지, 신규 기능/역할/DR 경계 테스트 추가.
- p29 RTO 25분10초는 반자동 시나리오 산정, RPO 41초는 관측된 복제 지연 최저(41~221초); 공식 통합 RTO/RPO 미측정·미검증 유지. p27 10 VU p95 약16ms/동시 Terminal 10개 3분 등의 팀 측정은 발표자료에 있으나 원본 시험 증빙 대조 전 새 성과로 추가하지 않음. p17–19의 절대적 보안·무지연·설치시간 단축 주장 및 p20 무중단 주장 역시 그대로 옮기지 않음. 공개용 문장은 설계/구현 범위로 제한하고 개인 성과와 구분. 팀원 실명·내부 IP·계정·비밀정보/원본 슬라이드 이미지 게시 없음.
- 4개 발표 원본 대조 및 콘텐츠 초안 반영 완료. 남은 일: 실제 렌더에서 잘린 패널 확인, 양 테마 전체 스크롤·정보 구조(특히 늘어난 Labbit 본문) 시각 QA, 시험 수치·기여·캡션과 실제 기록 대조. 영상/작업일지 추가 원본 확인은 필요한 증빙에 한정한다. 최신 CI 결과 확인 전 운영 병합 금지.

- 직전 fd49e7cb20efe273a628aedefcba7f1fae7be574 Browser QA 47128279378 failure: 108 passed / 4 failed. Job 144330727715 로그의 네 화면 폭 Durian 회귀는 캡션에 QueuePilot 명칭을 재도입한 동일 오류. 기존 금지 명칭 테스트를 유지하고 일반 서비스명으로 교체. Labbit 관측 흐름도는 메트릭/알림과 로그/Trace를 분리하여 S3를 모든 신호의 직렬 경로로 오인하지 않도록 보완. 최신 CI 재검증 필요.

## 11차: 사용자 시각 자료 강화 요청 — 내용과 구조도의 결합
- 팀 구현 설명을 프로젝트별 주제로 분리하고 설명과 관련 흐름도를 가까이 배치. Labbit은 서비스/기관망·Pod/인프라·배포/관측/DR 5개 주제. 6개 테마 대응 HTML 관계도 신규 구현(Durian Lag, Bluebell 경로, OneReport 정상/수동 분류, Labbit Owner·관측·DR). 기존 발표자료와 확인된 기술 설명의 재표현이며 실측 스크린샷 또는 새 성과가 아님. 단순 순서도는 화살표 연결 및 번호 표시, 작은 화면은 세로 배치. 팀 역할은 2열/모바일 1열. Labbit의 Owner 및 관측 순서도는 정확한 관계도로 대체하여 중복 표시하지 않음. 본문 설명 및 개인 기여·증빙 유지, #38 파일 수정 없음. 별도 라이브러리 없음.
- 직전 6b0f641f HEAD Web CI 47129894092 success, Browser QA 47129894187 조회 시 in_progress, artifact 미생성. 4폭/양 테마 관계도 내부 및 문서 overflow 검사 추가. 실제 화면과 패널 경계 검토는 최신 브라우저 산출물 확보 후 실시. 운영 미반영.

- 6b0f641f Web CI 47129894092 / Browser QA 47129894187 completed success 재조회. artifact 15735058708(63,486,948 bytes) 다운로드 및 PC 1440 실제 figure 6장 열람. Durian 입장/요약 지표 및 Kafka 패널, Bluebell 메시지 관리·CPU/메모리 패널의 핵심 요소와 캡션 확인. Target Group 요약 유지. 240×114 교체 노드 원본은 작아서 새 고해상도 동일 시험 증빙 확보 전 개선 보류. 기존 15개 dark 대비 JSON 총 1956건(반복 포함) / skipped 0 / 미달 0; 이번 신규 관계도 대비·실제 렌더 검증은 아님. 새 테스트를 독립 responsive spec으로 분리하고 16개 폭/프로젝트 조합별 양 테마 및 1440/390 관계도 개별 캡처·라이트 전체 페이지 캡처를 생성하도록 구성. 메트릭/로그/Trace 화살표는 조회 응답 데이터 방향을 명확히 표기. 최신 테스트 결과 필요.

## 12차: 모바일 증빙 확대 및 팀 구현 주제 탐색
- 이전 성공 artifact 15735058708의 390px figure 6개 실제 확인. 원본 비율/패널 경계 유지, 넓은 대시보드의 축소된 글자 가독성은 개선 필요. 선택 영역 SVG를 새 탭에서 직접 열 수 있는 '크게 보기' 링크를 4개 패널에 추가하며 원래 WebP 원본 링크와 기존 픽셀 유지. 확대는 브라우저 원본 크기 열기이며 새 픽셀 생성 없음. 기존 저해상도 240×114 원본 유지.
- 팀 구현 12개 주제(2/3/2/5)에 안정적인 id와 내부 링크 추가. 기존 App hash 이동/키보드 focus 동작 재사용, 기존 상위 목차/URL/기술 설명 보존. 원본/선택 이미지 링크와 주제 이동·새로고침 검증 추가. 기존 테스트의 원본 링크 selector만 명시적으로 변경하고 원본 검사 유지. 9a5a463a Web CI 47131578026 success, Browser QA 47131578120 조회 시 in_progress/산출물 없음. 최신 커밋 재검사 필요. 기존 #38/운영 변경 없음.

## 13차: 사용자 실제 화면 피드백 — 소개 중복, 홈 좌측 목차, 링크 정렬
- 상세 상단의 서비스 설명/핵심 결과 이후 30초 소개가 동일한 서비스·기술·성과·역할을 반복하고 본문 역할도 이어지는 문제 확인. 독립 30초 소개 제거, 기존 hero/성과/overview 일정·팀·개인 기여 및 전체 기술 본문 유지. Durian의 중복 hero 결론 문장도 제거. LabbitDetail.tsx는 동시 PR #38 소유 파일이라 변경하지 않고 ProjectQuickRead를 임시 null 호환 컴포넌트로 유지. #38 조율 후 남은 import/call 및 미사용 CSS 정리 대상. 기존 공통 데이터 보존.
- 홈 PC에서 상세와 같은 180px 좌측 목차+본문 레이아웃, 6개 기존/신규 section hash 링크, sticky 탐색. 960px 이하 기존 단일 열 및 헤더 유지. 기존 '먼저 볼 프로젝트' 직접 링크 유지. hero 링크 전체 inline-flex/center/공통 line-height와 높이 적용, 화살표를 장식 span으로 분리.
- 08b544d0 Browser QA 47133097365 failure: 137 pass/1 fail, OneReport 320px 동일 boundary 앵커 재클릭 후 제목 위치 predicate timeout. 매끄러운 스크롤과 포커스/스크롤 경합 가능성 완화로 App의 프로그램적 앵커·초기 스크롤을 instant로 변경. 원인 확정 및 회귀 통과는 최신 CI 필요. 기존 테스트 약화 없음. 신규 주제 앵커가 헤더 아래에 있는지 검사 추가. 이전 9a5a463a 실제 관계도 24장 중 모바일 isolated figure에 sticky header/skip-link 캡처 겹침: 요소 자체 캡처에서만 일시 숨김 스타일 적용, full-page 및 실제 앵커 검사는 그대로 유지.
- 기존 #38/기준 main/운영 배포 미변경. 최신 CI 및 실제 홈/상세 PC·모바일 양 테마 재검토 필요.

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
