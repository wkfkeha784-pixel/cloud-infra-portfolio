export type Evidence = {
  label: string
  href: string
}

export type EvidenceSnapshot = {
  title: string
  scope: 'MY' | 'PROJECT'
  validatedAt: string
  source: string
  summary: string
  facts: string[]
  note?: string
  image?: string
  imageAlt?: string
  imageCaption?: string
  href?: string
  linkLabel?: string
}

export type Project = {
  slug: string
  order: string
  name: string
  status?: string
  subtitle: string
  problem: string
  role: string
  metadata: {
    timeline: string
    team: string
    role?: string
  }
  summary: string
  tags: string[]
  home: {
    group: 'featured' | 'additional'
    headline: string
    role: string
    results: { scope: 'MY' | 'PROJECT'; text: string }[]
    note: string
    linkLabel: string
  }
  architecture: string[]
  architectureNote?: string
  myContributions: string[]
  projectResults?: string[]
  troubleshooting?: {
    title: string
    badge: 'PROJECT' | 'MY'
    rows: { label: string; value: string }[]
    note?: string
  }
  validation?: string[]
  learned?: string
  limitations?: string
  evidence: Evidence[]
  evidenceSnapshots?: EvidenceSnapshot[]
  boundaryNotes?: string[]
}

export const projects: Project[] = [
  {
    slug: 'durian',
    order: '01',
    name: 'Team Durian',
    metadata: {
      timeline: '2026.07.15-08.18',
      team: '최종 3명',
      role: '팀원 · Kafka/KEDA·모니터링·복구 검증',
    },
    subtitle: 'Kubernetes·Redis/Kafka·KEDA 기반 비동기 처리·자동 확장',
    problem: '갑작스러운 수강신청 요청이 애플리케이션과 DB로 한꺼번에 전달되는 상황',
    role: 'Kubernetes·Redis/Kafka/KEDA 운영 / 모니터링 인수·재구성 / Terraform 복구 검증',
    summary:
      '대기열로 진입을 제어하고 Kafka 비동기 처리와 KEDA 자동 확장을 연결한 프로젝트입니다. Kubernetes·Redis·Kafka·KEDA 운영, 모니터링 인수·재구성과 복구 검증을 담당했습니다.',
    tags: ['OpenStack', 'Kubernetes', 'Kafka', 'KEDA', 'Terraform', 'Redis', 'Prometheus', 'Grafana'],
    home: {
      group: 'featured',
      headline: '수강신청 폭주 대응 대기열 서비스',
      role: 'Kubernetes·Redis/Kafka/KEDA 운영 / 모니터링 인수 / worker-03 복구 검증',
      results: [
        { scope: 'MY', text: 'Kafka/KEDA 설정·모니터링 운영과 worker-03 복구 검증 참여' },
        { scope: 'PROJECT', text: '8/10 외부 Ops VM HTTP 300/300 수락 · Consumer 1→4→1' },
        { scope: 'PROJECT', text: '8/13 worker-03 단일 VM 재생성·재가입' },
      ],
      note: '8/10 팀 시험 · 비동기 HTTP 요청 수락 / 8/13 단일 VM 복구 · Ready,SchedulingDisabled',
      linkLabel: '운영 문제와 검증 과정 보기',
    },
    architecture: [
      'User',
      'Kong Ingress',
      'Redis Waiting Room',
      'Queue Token / Courses UI / CAPTCHA',
      'Producer / Redis admission-control',
      'Kafka',
      'Consumer',
      'MariaDB',
    ],
    architectureNote: '운영·관측: Kafka Lag → KEDA/HPA → Consumer Scaling · Prometheus → Grafana',
    myContributions: [
      'Kubernetes Runtime 운영·복구',
      'Redis–Kafka–Consumer E2E 재검증',
      'Kafka Lag 기반 KEDA 운영',
      'Monitoring 인수·재구성',
      'Terraform worker-03 Drift 분석·복구 검증 참여',
      'Runtime ↔ Git/Manifest 정합성 검증',
    ],
    projectResults: [
      'Redis Waiting Room + Kafka 비동기 처리',
      'Kafka Lag 기반 KEDA/HPA 확장·축소',
      'Prometheus / Grafana 기반 관측',
      'Terraform Worker 복구 PoC',
    ],
    troubleshooting: {
      title: 'Scale-out 과정의 Consumer Pod Pending',
      badge: 'PROJECT',
      rows: [
        { label: 'Symptom', value: 'KEDA Scale-out 과정에서 일부 Consumer Pod가 Pending' },
        { label: 'Cause', value: 'Consumer Pod가 특정 Worker에 편중되며 Worker-02 메모리 부족 발생' },
        { label: 'Action', value: 'Node Affinity · Topology Spread 및 운영 컴포넌트 배치 조정' },
        { label: 'Result', value: 'Consumer 분산 적용 및 Strimzi Operator·Metrics Server 배치 조정' },
      ],
      note: 'Auto Scaling에서는 Replica 수뿐 아니라 Scheduling과 Node Resource 상태도 함께 확인해야 했습니다.',
    },
    validation: [
      'Traffic 증가',
      'Kafka Lag 증가',
      'KEDA Trigger',
      'Consumer Scale-out',
      'Lag 감소',
      'Scale-in',
    ],
    evidenceSnapshots: [
      {
        title: '8/10 팀 시험 · 외부 HTTP 부하 → Redis / Kafka → KEDA 1→4→1',
        scope: 'PROJECT',
        validatedAt: '2026-08-10',
        source: '0807_04 KEDA Kafka Lag 설계(선택 이유) · 0810_05 외부 HTTP 부하 KEDA 최종 E2E(팀 시험)',
        summary:
          'Consumer의 미처리 메시지량에 따라 확장하도록 Kafka Lag를 기준으로 삼았습니다. KEDA 구성·관측·진단을 맡아, 8/10 외부 Ops VM의 요청 수락부터 Consumer 확장·축소까지 팀과 함께 검증했습니다.',
        facts: [
          '300 / 300 HTTP 200 · 비동기 요청 수락 · Concurrency 50',
          'HPA External Metric 약 60 / 5 → Consumer 1 → 4',
          'Worker-01 2개 · Worker-02 2개로 분산',
          'Lag 해소 후 4 → 1 Scale-in · Kafka Broker Running',
        ],
        note:
          'HTTP 200은 비동기 요청 수락 기준입니다. 573.68 req/s는 짧은 Demo Script에서 측정한 전송 처리량입니다.',
      },
      {
        title: '공식 Kafka E2E · 최소권한 Cutover 검증',
        scope: 'MY',
        validatedAt: '2026-08-06',
        source: '0806_01 공식 요청 경로 Kafka E2E 복구와 검증',
        summary:
          'Mainpage의 실제 요청 경로에서 NetworkPolicy → TLS Trust → SCRAM → Topic / Group ACL을 순서대로 복구하고 MariaDB 반영까지 재검증했습니다.',
        facts: [
          'Mainpage → Kong → Producer → Kafka → Consumer → MariaDB',
          'HTTP 200 · 신청 데이터 2 → 3건 · 신규 신청 ID 44',
          'Consumer Ready=true · Restart=0 · Error=false',
          'POST_CUTOVER_E2E_SUCCESS',
        ],
        note:
          '8/6 공식 Producer 경로는 Kafka로 직접 발행했습니다. Redis를 포함한 최종 요청 흐름은 8/10 기록에 정리했습니다.',
      },
      {
        title: 'Observability · Final Runtime Health Snapshot',
        scope: 'PROJECT',
        validatedAt: '2026-08-13',
        source: 'Durian Final Snapshot / Current Status',
        summary:
          '최종 Runtime에서 KEDA 재현성, Prometheus/Grafana 관측 스택과 전체 Health Check가 함께 정상 상태인지 확인한 프로젝트 결과입니다.',
        facts: [
          'KEDA Manifest server-side dry-run PASS · kubectl diff RC=0',
          'Prometheus · Grafana · Alertmanager · kube-state-metrics Running',
          '운영·서비스 대시보드 운영',
          'Final Health PASS 43 / WARN 0 / FAIL 0',
        ],
        note:
          '팀 최종 실행 기록입니다. 개인 담당은 Monitoring 인수·재구성과 KEDA 운영입니다.',
      },
    ],
    learned: 'Kafka 연결 오류는 통신·인증·권한으로 나누어 점검하고, Consumer 확장 뒤에는 Pod 배치와 Worker 메모리까지 확인했습니다.',
    limitations: 'HTTP 300/300은 비동기 요청 수락 Evidence이며 DB 300건 Commit을 의미하지 않습니다. Terraform 범위는 worker-03 단일 Compute Instance이고 반복 시험 기반 P95/SLI/SLO는 후속 과제입니다.',
    evidence: [],
    boundaryNotes: [
      '8/10 외부 HTTP 300/300 및 KEDA 1→4→1은 팀 당시 실행 기록입니다. 개인 Kafka/KEDA 코드·모니터링·운영 기여와 구분합니다.',
      '8/13 worker-03 실제 VM 재생성·재가입은 단일 인스턴스 팀 시험이며, 노드 Ready는 애플리케이션 전체 복구를 보증하지 않습니다.',
      'Project Troubleshooting은 팀·프로젝트 결과로 구분합니다.',
    ],
  },
  {
    slug: 'bluebell',
    order: '02',
    name: 'Bluebell',
    metadata: {
      timeline: '교육 프로젝트 2026.06.11-07.14',
      team: '최종 5명',
    },
    subtitle: 'AWS Web/WAS와 Local DB를 연결한 하이브리드 3-Tier 구성',
    problem: '수작업 복구와 서버 재구성 시 설정 편차, 복구 완료 판단 기준 부족',
    role: '팀장 / Web–WAS 구축 / AWS·복구 통합 검증',
    summary:
      'AWS Web–WAS와 Local DB를 연결해 웹 API 운영환경을 구성하고, 인스턴스 교체 후 요청 경로와 서비스 복구 상태를 검증했습니다.',
    tags: ['AWS', 'Ansible', 'Docker Swarm', 'Nginx', 'Prometheus', 'Grafana'],
    home: {
      group: 'featured',
      headline: '장애 복구·모니터링 웹 API 운영환경',
      role: '팀장 / Web–WAS 구축 / AWS·복구 통합 검증',
      results: [
        { scope: 'MY', text: '인스턴스 교체 후 서비스·Target Group·HTTP 응답 정상화 확인' },
        { scope: 'MY', text: '관측 대상 재편입 및 시험 정리 후 기본 운영 상태 검증' },
      ],
      note: '복구 자동화는 팀 구현 · 최종 복구 시험은 EventBridge 비활성 상태에서 통제 실행',
      linkLabel: '구축과 복구 검증 과정 보기',
    },
    architecture: ['User', 'Public ALB', 'Web / Nginx', 'Internal WAS LB', 'WAS / Flask API', 'DB Proxy', 'MariaDB'],
    architectureNote:
      '환경 경계: AWS Web/WAS/Bastion/Monitoring · Local(On-Premise) HAProxy/MariaDB · 운영 지원: Ansible/Swarm/Recovery',
    myContributions: [
      '프로젝트 Team Lead',
      'Web–WAS Traffic Flow 통합',
      'Public ALB / Internal WAS LB / Target Group 검증',
      'ASG Replacement 이후 Web–WAS 서비스·Target Group 정상화 확인',
      'Cleanup / Baseline Recovery',
      '일정·문서·발표 및 통합 상태 관리',
    ],
    projectResults: [
      'Automation · Ansible / Docker Swarm',
      'Recovery Design · EventBridge / SSM / ASG',
      'Monitoring · Prometheus / Grafana',
      'DB · Cluster / Backup',
    ],
    troubleshooting: {
      title: 'Recovery Validation',
      badge: 'PROJECT',
      rows: [
        { label: 'Replacement', value: '신규 Web Node 생성 · Private IP 자동 할당' },
        { label: 'Service', value: 'Replacement task Running · Web / WAS 2/2' },
        { label: 'Load Balancer', value: 'Target Group Healthy · /, /api/health, /api/server HTTP 200' },
        { label: 'Monitoring', value: 'node_exporter / cAdvisor 재편입 · Grafana 관측 대상 갱신 · Instance Down Alert 확인' },
      ],
      note: 'Node Created ≠ Recovery Complete',
    },
    validation: [
      'ASG Desired 0→1',
      'Replacement EC2',
      'Dynamic Inventory',
      'Ansible / Exporter',
      'Swarm Join / Label',
      'Target Group Healthy',
      'Public ALB HTTP 200',
      'Prometheus UP',
      'Cleanup / Baseline',
    ],
    evidenceSnapshots: [
      {
        title: 'Web–WAS 통합 검증 · Target Group Healthy',
        scope: 'MY',
        validatedAt: '2026-07-14',
        source: '2026-07-02 팀 회의록 §5-3(도입 결정) · 역할분담 §4.2(개인 담당) · Bluebell final presentation p.9(구현·검증)',
        summary:
          'Web–WAS 구축 담당 범위에서 Public ALB부터 Internal WAS LB까지 요청 흐름과 서비스·Target Group 정상 상태를 통합 검증했습니다.',
        facts: [
          'Public ALB → Web → Internal WAS LB → WAS',
          'bluebell-web_nginx 2/2 · bluebell-was_flask 2/2',
          '/api/health · /api/server 응답 확인',
          'Web / WAS Target Group 2 healthy · 0 unhealthy',
        ],
        image: '/evidence/video/bluebell-target-healthy.webp',
        imageAlt: 'Bluebell AWS Web Target Group의 Registered Targets가 2개이고 정상 2개, 비정상 0개인 시연 화면',
        imageCaption: '실제 AWS Web Target Group 화면 · 등록 2개, Healthy 2, Unhealthy 0',
      },
      {
        title: 'ASG Replacement → Service / Target Group 정상화',
        scope: 'PROJECT',
        validatedAt: '2026-07-14',
        source: 'Bluebell final presentation p.13',
        summary:
          '복구 경로를 통제 실행해 Replacement 노드 생성부터 Swarm 서비스·Target Group 재편입까지 검증했습니다.',
        facts: [
          '신규 Web Node 생성 · Private IP 자동 할당',
          'Dynamic Inventory web · swarm_workers · Ansible failed=0',
          'Replacement task Running · Web / WAS 2/2',
          'Target Group healthy · / · /api/health · /api/server 200',
        ],
        image: '/evidence/bluebell/replacement-target-healthy.svg',
        imageAlt: 'Bluebell Replacement 인스턴스가 Target Group에서 healthy로 확인된 화면',
        imageCaption: '교체된 인스턴스의 Target Group 정상 상태',
      },
      {
        title: 'Monitoring Restored · Replacement 관측 연속성',
        scope: 'PROJECT',
        validatedAt: '2026-07-14',
        source: 'Bluebell final presentation p.13 / p.18',
        summary:
          '복구 완료를 서버 생성으로 끝내지 않고 Exporter 재편입과 Grafana 관측·Alerting까지 이어지는 운영 상태를 확인했습니다.',
        facts: [
          'node_exporter · cAdvisor 재편입',
          'Grafana 관측 대상 갱신',
          'Instance Down 감지 · Email / Contact Point 알림',
          '신규 Web Node → Service → Target Group → Monitoring 연속성 검증',
        ],
        image: '/evidence/video/bluebell-monitoring.webp',
        imageAlt: 'Bluebell Web 노드의 CPU·메모리·네트워크 지표가 표시된 실제 Grafana 대시보드',
        imageCaption: '시연 당시 Web 노드 Grafana 대시보드',
      },
    ],
    learned:
      '복구 완료 여부를 서버 생성에 두지 않고, Service Running + Target Healthy + HTTP 200 + Monitoring Restored까지 확인했습니다.',
    evidence: [],
    boundaryNotes: [
      'Recovery Trigger는 EventBridge → SSM 구조로 설계했지만 최종 7/13 E2E에서는 EventBridge Rule 2개를 DISABLED로 유지하고 동일 복구 경로를 통제 실행했습니다.',
      'Recovery 자동화 전체와 DB/Monitoring 세부 구현은 팀 범위이며 개인 기여는 Web–WAS/AWS 통합 및 Recovery Validation 중심입니다.',
    ],
  },
  {
    slug: 'onereport',
    order: '03',
    name: 'OneReport',
    metadata: {
      timeline: '2026.08.19-08.21 해커톤',
      team: '역할표 8명 · Backend 공동 2명',
      role: 'Backend 공동 / 도메인·DB·기관 배정·API 계약·규칙 기반 분석',
    },
    subtitle: '신고·기관 배정·처리 이력 REST/SSE API · AWS PoC',
    problem: '기관별 배정·상태·이력이 분리되면 전체 대응 상황을 파악하기 어려운 문제',
    role: 'Backend / 도메인·DB·기관 배정·API 계약·규칙 기반 분석',
    summary:
      '복합사고 신고부터 기관 배정·공동대응·처리 이력까지 연결하는 서비스 PoC입니다. Report/Incident와 기관 배정, REST/SSE API 구현 및 Smoke 검증에 참여했습니다.',
    tags: ['FastAPI', 'PostgreSQL', 'AWS', 'S3', 'SSE'],
    home: {
      group: 'additional',
      headline: '복합사고 다기관 공동대응 플랫폼 PoC',
      role: 'Backend / 도메인·DB·기관 배정·API 계약·규칙 기반 분석',
      results: [
        { scope: 'MY', text: '신고·기관 배정·처리 이력과 규칙 기반 분석 구현' },
        { scope: 'PROJECT', text: 'AWS PoC에서 신고부터 기관 대응까지 Smoke 검증 통과' },
      ],
      note: '규칙 기반 분석 · 실제 공공기관 연계 없음',
      linkLabel: 'Backend 구현과 AWS PoC 검증 보기',
    },
    architecture: ['Report', 'Rule-based Analysis', 'Routing', 'Incident', 'Agency Status', 'Timeline'],
    architectureNote: '규칙 기반 분석 · 실제 공공기관 시스템 연계 없음',
    myContributions: [
      'Report / Incident·기관 대응 Model',
      'Category 기반 Agency Routing',
      '상태 전이 · Alembic Migration',
      'Timeline REST / SSE',
      'OpenAPI / Contract · Backend Test',
      'Demo Smoke Test 작성·확장',
    ],
    projectResults: [
      'Implemented AWS PoC: Route53 → EC2 + Nginx → Frontend / Backend · FastAPI → RDS PostgreSQL / S3',
      '제안 범위와 실제 구현 범위를 분리',
    ],
    validation: ['HTTPS / Auth', 'Rule Analysis', 'Routing', 'Report / Incident / RDS', 'S3', 'Agency Status / Timeline', 'Admin', 'FINAL: PASS'],
    evidenceSnapshots: [
      {
        title: 'PR #9 · Core Domain / DB',
        scope: 'MY',
        validatedAt: '2026-08-20',
        source: 'GitHub PR #9 · 핵심 도메인 및 DB 흐름 구현',
        summary:
          'Report / Incident와 기관 대응 모델을 구현하고 Category 기반 기관 배정, 상태 전이, Timeline 흐름을 DB·Migration과 함께 연결했습니다.',
        facts: [
          'Report / Incident · 기관 대응 DB Model',
          'Category 기반 기관 자동 배정 · 상태 전이',
          'Alembic Migration · Domain Test',
          'PR 시점 Backend 전체 테스트 41 passed · OpenAPI 생성 PASS',
        ],
        note:
          'PR #9 검증 시점 · 41 passed.',
      },
      {
        title: 'PR #14 · Timeline Contract',
        scope: 'MY',
        validatedAt: '2026-08-20',
        source: 'GitHub PR #14 · Timeline 응답 형식 수정',
        summary:
          'Frontend가 기대하는 Timeline REST 계약에 맞춰 응답 형식을 { items, total }로 통일하고 SSE / Timeline item payload는 유지했습니다.',
        facts: [
          'Timeline REST → { items, total } Contract 정합',
          'SSE / Timeline item payload는 변경하지 않음',
          'API Contract 문서 최신화',
          'PR 시점 Backend 전체 테스트 49 passed · OpenAPI 생성 PASS',
        ],
        note:
          'PR #14 검증 시점 · 49 passed.',
      },
      {
        title: 'PR #27 · Rule-based Analysis',
        scope: 'MY',
        validatedAt: '2026-08-20',
        source: 'GitHub PR #27 · 신고 내용 자동분석 및 기관 추천 기능',
        summary:
          '신고 설명을 규칙 기반으로 분석해 사고 유형·위험도를 추천하고 기존 Routing 로직으로 대응기관을 연결했습니다. 실패·미분류 시 수동 선택으로 돌아가도록 설계했습니다.',
        facts: [
          'POST /api/analyze-report Rule-based Analysis',
          '기존 route_categories() 기반 대응기관 추천',
          '분석 실패 / 미분류 → 수동 선택 fallback',
          'PR 시점 Backend 65 passed · Frontend 분석 흐름 3 passed · production build PASS',
        ],
        note:
          'PR #27 · Rule 기반 분석의 당시 검사 결과.',
      },
    ],
    learned: 'Domain·DB·API 상태가 실제 Incident 운영 흐름과 일치하도록 구현하고 검증했습니다.',
    evidence: [],
    boundaryNotes: [
      'Rule-based Analysis이며 LLM 기반 분석이 아닙니다.',
      '실제 112·119 등 공공기관 시스템 연계는 구현 범위가 아닙니다.',
      'PR #30 시점 실서버 /api/health는 502였고, 배포 정상화 후 8/21 AWS PoC 환경 Domain Smoke에서 FINAL: PASS를 확인했습니다.',
      'PR별 테스트 수치는 해당 시점 Snapshot이며 합산하지 않습니다.',
      'OneReport 팀 저장소는 비공개이므로 공개 Web에서는 직접 Repository/PR 링크를 노출하지 않고 검증 Snapshot만 요약합니다.',
    ],
  },
  {
    slug: 'labbit',
    order: '04',
    name: 'Labbit',
    metadata: {
      timeline: '2026.08.24–12.03 예정 · 9/17 개인 착수',
      team: '최종 발표자료 기준 7명',
    },
    status: '최종 발표 준비',
    subtitle: 'AWS 중앙 SaaS · 기관 OpenStack 실습환경 · 멀티리전 DR',
    problem: '교육기관의 반복적인 VM 생성·접속 안내·실습 종료 후 자원 정리를 자동화하고, 학생이 브라우저에서 실습할 수 있는 환경을 제공하는 서비스',
    role: 'Frontend·API/WSS·브라우저 검증 / Osaka DR Delivery·보안 CI',
    summary:
      '팀과 함께 AWS 중앙 SaaS와 기관 OpenStack을 연결한 실습 플랫폼을 구축했습니다. 브라우저 실습환경 연동과 장애·권한 처리를 담당하고, 이후 오사카 DR 배포 준비와 컨테이너 보안 검증을 개선했습니다.',
    tags: ['AWS EKS', 'OpenStack', 'Kubernetes', 'Helm', 'GitOps', 'React', 'TypeScript', 'WebSocket', 'GitHub Actions', 'Trivy', 'Vitest'],
    home: {
      group: 'additional',
      headline: '클라우드 가상 실습실 플랫폼',
      role: 'Frontend·API/WSS·브라우저 검증 / Osaka DR Delivery·보안 CI',
      results: [
        { scope: 'MY', text: '터미널·파일 연동과 학생용 읽기 전용 Live 구현' },
        { scope: 'MY', text: '권한 변경 후 이전 파일 차단 · Provision·Reset 흐름 안정화' },
        { scope: 'MY', text: 'DR 배포 검증·컨테이너 보안 CI 6/6 통과' },
      ],
      note: '실제 브라우저 기능 검증 · DR 개별 시험 및 배포 안전 조건 검토',
      linkLabel: '서비스 구현·운영 검증 과정 보기',
    },
    architecture: ['AWS EKS SaaS', 'Outbound WSS Connector', '기관 OpenStack', '학생별 VM', 'Seoul / Osaka DR'],
    architectureNote: '중앙 SaaS 제어와 기관 실습 자원 실행을 분리하고, 리전 복구 시 단일 Writer와 승인 조건을 유지',
    myContributions: [
      'Terminal·File HTTP/WSS UI와 세션 재연결·ETag 충돌 보호 (#62)',
      'LabSpec 소유권·빈 상태·Mapping UI (#93/#98/#97)',
      '강사 Live / 학생 읽기 전용 WSS 연동과 5xx 복원력 (#135)',
      '권한·Generation 변경 뒤 stale Workspace File 숨김 (#136)',
      'Provision·LabSpec·Operation·Reset/Cleanup 사용자 Flow 회귀 (#143)',
      'ADMIN Installer 승인 URL 연동 (#133)',
      'Osaka DR Delivery: NetworkPolicy 선언, Helm 회귀 테스트 및 복구 사전 검증 자동화',
      '복구 절차·중단 조건과 개별 시험 증거 검토, maintenance 503 사용자 상태 처리',
      'Backend 이미지 zlib 취약점 보완 및 PR 전용 이미지 검사·Smoke Test (#199)',
    ],
    projectResults: [
      'Terminal·File / LabSpec / Live / 사용자 Flow 관련 개인 FE PR 병합',
      '인증·수업 화면을 실제 Backend에 연결해 브라우저에서 검증했습니다.',
      '실제 READY 실습환경의 Terminal·File·Live 및 인증 상태 검증',
    ],
    validation: ['Contract / Unit / CI', 'Actual Backend Browser', 'READY 실습환경 Browser Acceptance'],
    evidenceSnapshots: [
      {
        title: 'PR #62 · Terminal·File 구현 및 main 통합',
        scope: 'MY',
        validatedAt: '2026-10-07',
        source: 'GitHub PR #62 · main merged · 최종 PR HEAD 011de5d',
        summary:
          'Workspace에서 Terminal 입력·출력과 파일 탐색·편집·저장을 구현했습니다. 세션 종료 뒤 잘못된 재연결과 동시 수정 덮어쓰기를 차단하고, 편집 중 내용이 유실되지 않도록 보호했습니다.',
        facts: [
          'Terminal target/session HTTP → WSS → xterm Binary PTY I/O · resize',
          '세션 종료·오류별 reconnect 정책 · 이전 연결의 지연 출력 차단',
          'File Tree/Read/Save · ETag/If-Match · 412 충돌 보호',
          '미저장 이동 guard · 저장 중 편집 잠금 · 저장 결과 불명확 시 자동 재저장 차단',
          '2026-10-07 main 병합 · 최종 PR HEAD Web/Contracts/Go/CodeQL 검사 PASS',
        ],
        href: 'https://github.com/ktcloud4-SL/labbit-app/pull/62',
        linkLabel: 'PR #62 구현·검증 보기',
        note:
          '검증 범위: Frontend 코드·API 계약·PR 검사.',
      },
      {
        title: 'PR #23 · Session / Mutation Safety',
        scope: 'MY',
        validatedAt: '2026-09-22',
        source: 'GitHub PR #23 · 세션·로그아웃·mutation 안전 UX 통합',
        summary:
          '보호 Route와 mutation에서 세션 만료·권한 변경·충돌을 구분해 처리하고, 동일 destructive action이 잘못 반복되지 않도록 상태 재동기화와 Guard를 연결했습니다.',
        facts: [
          'Mutation 401 → Login 복귀 · stale me 인증 Cache 폐기',
          'Mutation 403 → 요청 시점 권한 변경 안내',
          'Provision / Reset 409 → Class·LabExecution 재조회 + 동일 요청 즉시 재시도 차단',
          '기존 OpenAPI 401 / 403 의미만 Consumer로 사용 · 새 Error Code 미정의',
        ],
        href: 'https://github.com/ktcloud4-SL/labbit-app/pull/23',
        linkLabel: 'PR #23 원본 보기',
        note:
          'Server authorization이 최종 권한 경계이며 Frontend는 계약을 소비하고 잘못된 사용자 동작을 줄이는 역할에 집중했습니다.',
      },
      {
        title: 'PR #25 / #26 · Mock–HTTP Boundary',
        scope: 'MY',
        validatedAt: '2026-09-22',
        source: 'GitHub PR #25 · Mock·HTTP 선택 / PR #26 · production Mock fixture 정리',
        summary:
          'UI-only 개발 흐름은 Mock으로 유지하면서 실제 Backend 통합 시 기존 /api/v1 Contract를 그대로 소비하도록 개발·Production 경계를 분리했습니다.',
        facts: [
          '개발 기본값 Mock · VITE_LABBIT_API_MODE=http에서 HTTP Consumer 선택',
          'Production Build는 설정과 무관하게 HTTP Consumer 사용',
          'Vite /api/v1 Proxy · LABBIT_DEV_BACKEND_URL로 Local Backend 대상 분리',
          'PR #25 Contracts #100 · Go #101 · Web #129 success · PR #26 DEV guard / lazy Mock 정리',
        ],
        href: 'https://github.com/ktcloud4-SL/labbit-app/pull/25',
        linkLabel: 'PR #25 원본 보기',
        note:
          '새 HTTP Contract를 정의한 작업이 아니라 기존 Contract Consumer 경계와 개발환경 전환 방식을 정리한 작업입니다.',
      },
      {
        title: 'PR #28 · Functional Prototype / UI Capture',
        scope: 'MY',
        validatedAt: '2026-09-23',
        source: 'GitHub PR #28 · Functional Prototype UI polish 및 capture 자동화',
        summary:
          'Class·Workspace·LabSpec·Provision·Operation과 Reset/Cleanup 안전 UX를 팀 리뷰 가능한 Functional Prototype으로 정리하고 대표 상태를 자동 재현하는 Capture 흐름을 추가했습니다.',
        facts: [
          'Login부터 Reset 확인까지 대표 17개 화면 상태 정의',
          'PR 기록의 기존 UI HEAD: typecheck · lint · build PASS · Vitest 69 / 69',
          'PR 기록의 기존 UI HEAD: capture 17 / 17',
          'CodeQL 후속 HEAD: Web · Go · Contracts · PR Security check PASS',
        ],
        href: 'https://github.com/ktcloud4-SL/labbit-app/pull/28',
        linkLabel: 'PR #28 원본 보기',
        note:
          'PR #28 당시 UI HEAD Snapshot · Vitest 69/69 · capture 17/17.',
      },
      {
        title: 'PR #93 · LabSpec Owner-only / 403·404 안전 UX',
        scope: 'MY',
        validatedAt: '2026-10-14',
        source: 'GitHub PR #93 · main 병합 · PR HEAD Checks 8/8 success',
        summary: 'LabSpec 목록에서 본인 소유 항목만 제공하고, 타 사용자 상세 403/404에 맞춰 안전한 화면·오류 처리를 구현했습니다.',
        facts: ['Owner-only LabSpec 목록', '403/404 오류·접근 UX 분리', 'PR HEAD Checks 8/8 success'],
        href: 'https://github.com/ktcloud4-SL/labbit-app/pull/93',
        linkLabel: 'PR #93 원본',
        note: 'LabSpec 소유자 필터와 403/404 화면 처리를 코드·PR 검사로 확인했습니다.',
      },
      {
        title: 'PR #98 · 빈 LabSpec Provision 실행 차단',
        scope: 'MY',
        validatedAt: '2026-10-14',
        source: 'GitHub PR #98 · main 병합 · PR HEAD Checks 8/8 success',
        summary: '현재 강사 소유 LabSpec이 비어 있을 때 안내하고 잘못된 Provision 실행을 차단했습니다.',
        facts: ['Empty State 표시', 'Provision 실행 차단', 'PR HEAD Checks 8/8 success'],
        href: 'https://github.com/ktcloud4-SL/labbit-app/pull/98',
        linkLabel: 'PR #98 원본',
        note: '빈 목록 안내와 실행 차단을 코드·PR 검사로 확인했습니다.',
      },
      {
        title: 'PR #97 · Mapping 후보 API·선택 UI',
        scope: 'MY',
        validatedAt: '2026-10-15',
        source: 'GitHub PR #97 · main 병합 · PR HEAD Checks 8/8 success',
        summary: 'LabSpec Mapping 후보 조회와 Provider/Image/Size 선택, 오류·재시도 UI를 기존 계약에 맞춰 연동했습니다.',
        facts: ['GET /api/v1/lab-specs/mapping-options', 'Provider/Image/Size 선택 UI', 'PR HEAD Checks 8/8 success'],
        href: 'https://github.com/ktcloud4-SL/labbit-app/pull/97',
        linkLabel: 'PR #97 원본',
        note: 'Mapping 후보 조회·선택 UI를 API 계약과 PR 검사로 확인했습니다.',
      },
    ],
    learned: '브라우저 연결과 권한 상태를 안전하게 관리하고, 복구 과정에서는 데이터·작업의 정합성과 배포 검증 조건을 구분해 확인했습니다. 코드 병합부터 이미지 검사와 실제 운영 검증까지 서로 다른 단계로 관리했습니다.',
    evidence: [
      { label: 'Repository', href: 'https://github.com/ktcloud4-SL/labbit-app' },
      { label: 'PR #93 · owner-only / 오류 UX', href: 'https://github.com/ktcloud4-SL/labbit-app/pull/93' },
      { label: 'PR #98 · 빈 LabSpec 차단', href: 'https://github.com/ktcloud4-SL/labbit-app/pull/98' },
      { label: 'PR #97 · Mapping UI', href: 'https://github.com/ktcloud4-SL/labbit-app/pull/97' },
      { label: 'PR #133 · ADMIN Installer URL', href: 'https://github.com/ktcloud4-SL/labbit-app/pull/133' },
      { label: 'PR #135 · Live HTTP/WSS', href: 'https://github.com/ktcloud4-SL/labbit-app/pull/135' },
      { label: 'PR #136 · File 권한·캐시 경계', href: 'https://github.com/ktcloud4-SL/labbit-app/pull/136' },
      { label: 'PR #143 · 사용자 Flow 회귀', href: 'https://github.com/ktcloud4-SL/labbit-app/pull/143' },
      { label: 'PR #195 · 장애 상태 처리', href: 'https://github.com/ktcloud4-SL/labbit-app/pull/195' },
      { label: 'PR #199 · 이미지 보안 CI', href: 'https://github.com/ktcloud4-SL/labbit-app/pull/199' },
    ],
    boundaryNotes: [
      '2026-11-30 개인 담당 기술 업무 종료, 12/03 교육 종료 예정.',
      '실제 READY 실습환경 및 인증 흐름의 브라우저 검증과 개별 DR 안전성 시험을 수행했습니다.',
      '통합 DR RTO/RPO 실측 및 최종 보안 이미지 운영 배포는 확인하지 못했습니다.',
      'Browser → SaaS → Connector → 실제 OpenStack VM 경로',
    ],
  },
]

export const projectBySlug = Object.fromEntries(projects.map((project) => [project.slug, project]))


export const durianReading = {
  headline: '수강신청 폭주 대응 대기열 서비스',
  highlights: [
    { result: 'Consumer 1→4→1', context: '외부 부하에 따른 확장 · Lag 해소 후 축소' },
    { result: 'HTTP 300/300 수락', context: '동시 요청 50 · 2026-08-10 · 비동기 요청 수락' },
    { result: 'worker-03 재생성·재가입', context: 'Terraform · 단일 Compute Instance 복구' },
  ],
  sections: [
    { id: 'overview', number: '01', title: '프로젝트와 담당 역할', label: '프로젝트·담당 역할' },
    { id: 'architecture', number: '02', title: '요청 처리 구조', label: '요청 처리 구조' },
    { id: 'load-scaling', number: '03', title: '외부 부하와 자동 확장·축소', label: '부하와 자동 확장' },
    { id: 'request-recovery', number: '04', title: 'Kafka 요청 경로 복구', label: 'Kafka 경로 복구' },
    { id: 'scheduling', number: '05', title: 'Consumer Pending 대응', label: 'Pending 대응' },
    { id: 'worker-recovery', number: '06', title: 'Terraform Worker 복구', label: 'Terraform 복구' },
    { id: 'evidence', number: '07', title: '모니터링과 운영 상태', label: '모니터링·운영 상태' },
  ],
  workerRecovery: {
    source: 'Portfolio Master v2.11 · p.6 Drift Recovery Evidence',
    facts: [
      { label: '복구 대상', value: 'worker-03 실제 VM 삭제 · Terraform State에는 존재' },
      { label: '복구 과정', value: '1 add / 0 change / 0 destroy → apply → kubeadm join' },
      { label: '최종 상태', value: 'Ready,SchedulingDisabled' },
    ],
    note: 'worker-03 단일 Compute Instance 복구 PoC · 재가입 시점에는 SchedulingDisabled 상태',
  },
  cases: {
    load: {
      title: '외부 HTTP 요청 300건 수락과 Consumer 1→4→1을 확인했습니다.',
      problem: 'Pod 상태만으로는 외부 수강신청 요청이 Kafka에 쌓이고 Consumer 확장으로 이어지는지 판단하기 어려웠습니다.',
      measurement: '약 573.68 req/s · 0.523초는 짧은 Demo Script의 전송 처리량 Snapshot입니다. 지속 처리량이나 P95를 측정한 값은 아닙니다.',
    },
    request: {
      title: '접근·인증 설정을 복구하고 실제 DB 반영까지 재검증했습니다.',
      problem: '초기 Kafka 연결 시간초과를 해소하자 TLS 신뢰 오류(PKIX)가 드러났습니다. 한 설정의 수정만으로 끝나지 않아 통신·신뢰·인증·권한을 나누어 점검했습니다.',
      action: 'NetworkPolicy → TLS Trust → SCRAM → Topic / Group ACL 순으로 복구하고, 최소권한 Cutover 후 Mainpage의 실제 요청으로 MariaDB 반영을 확인했습니다.',
    },
    scheduling: {
      title: '확장된 Consumer가 실행되지 않는 원인과 배치를 조정했습니다.',
      labels: { Symptom: '증상', Cause: '원인', Action: '팀 조치', Result: '기록된 결과' } as Record<string, string>,
      source: 'Durian 최종 발표자료 · 트러블슈팅',
    },
    worker: {
      title: '팀의 worker-03 단일 VM 재생성·재가입 결과를 검증했습니다.',
      lesson: '8/13 팀 실행 로그는 VM 재생성과 K8s 재가입을, 영상은 Node NotReady→Ready 상태 변화를 보여줍니다. 최종 Ready,SchedulingDisabled이며 전체 애플리케이션 복구는 별도입니다.',
    },
    operations: {
      personal: 'Monitoring을 인수·재구성하고 Runtime ↔ Git/Manifest 정합성을 검증했습니다.',
      followup: '반복 시험을 통해 P95와 SLI/SLO를 검증하는 작업은 후속 과제입니다.',
    },
  },
} as const
