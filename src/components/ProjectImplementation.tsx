import { Link } from 'react-router-dom'
import ProjectVisual from './ProjectVisual'
type Feature = { title: string; body: string }
type Flow = { title: string; nodes: string[]; description: string }
type Story = { intro: string; features: Feature[]; flows: Flow[] }
const stories: Record<string, Story> = {
  durian: {
    intro: '팀은 수강신청 시작 시점의 트래픽을 한 번에 DB로 전달하지 않고, 입장 제어·신청 검증·비동기 처리·자동 확장을 연결하는 구조를 구현했습니다.',
    features: [
      { title: '가상 대기실과 입장 토큰', body: 'Redis ZSET으로 대기 순번을 관리하고 순번 도달 시 입장 토큰을 발급합니다. 사용자는 강좌 목록과 신청 가능 상태를 확인한 뒤 신청을 진행합니다.' },
      { title: 'CAPTCHA와 신청 접수 제어', body: '보안문자 검증으로 자동화 요청을 제한합니다. Producer의 Redis Admission Control은 Set으로 중복 신청을 확인하고 Atomic Counter로 잔여 수량을 차감한 뒤 Kafka로 요청을 발행합니다.' },
      { title: 'Kafka 비동기 처리와 데이터 저장', body: 'Consumer가 신청 이벤트를 처리해 MariaDB에 반영합니다. DB의 Unique 제약으로 중복 데이터 저장을 제한하고, Cinder PVC를 연결해 Pod 재생성 시 데이터 보존을 고려했습니다.' },
      { title: 'Kafka Lag 기반 자동 확장', body: 'KEDA/HPA가 Consumer 그룹의 Lag를 기준으로 Replica를 조절합니다. 노드에 Pod가 편중되지 않도록 Topology Spread와 Node Affinity를 적용하고 Prometheus·Grafana에서 서비스와 자원을 관측했습니다.' },
      { title: 'Terraform 기반 노드 복구', body: 'OpenStack VM·보안그룹·포트와 Cloud-Init을 이용해 Worker의 구성 및 클러스터 편입 과정을 자동화하는 PoC를 구축했습니다. 실제 검증 범위는 worker-03 단일 VM 재생성·재가입입니다.' },
    ],
    flows: [
      { title: '수강신청 요청 처리', nodes: ['Kong Ingress', 'Redis 대기실 / Queue Token', 'Courses UI / CAPTCHA', 'Producer / Redis Admission Control', 'Kafka', 'Consumer / MariaDB'], description: '대기실에서 사용자 진입을 제어하고, 신청 접수와 실제 데이터 처리를 비동기로 분리했습니다.' },
      { title: '배포 아키텍처', nodes: ['GitHub main merge', 'Jenkins Poll SCM', 'Test / Build', 'Docker Hub', 'Kubernetes API', 'Deployment Rolling Update'], description: 'Jenkins가 main 변경을 감지해 테스트·이미지 빌드·Registry Push를 수행하고 Kubernetes의 Deployment 이미지를 갱신하는 배포 흐름입니다.' },
    ],
  },
  bluebell: {
    intro: '방명록 서비스는 Web·WAS·DB의 연결을 검증하기 위한 실제 애플리케이션입니다. 팀은 기본 요청 경로 구축에서 시작해 가용성, 반복 배포, 인스턴스 교체 복구, 관측까지 단계적으로 연결했습니다.',
    features: [
      { title: '방명록과 계층별 역할', body: 'Nginx는 정적 화면 제공과 API reverse proxy를, Flask는 비즈니스 로직과 DB 접근을 담당합니다. 방명록 작성·조회·수정·삭제를 제공하며 메시지를 MariaDB posts 테이블에 저장합니다.' },
      { title: '네트워크와 가용성', body: 'Public ALB를 외부 진입점으로 두고 Web·WAS를 2개 가용영역에 배치했습니다. Web에서 Internal NLB를 통해 Private WAS에 접근하고, WAS에서 Tailscale 사설 데이터망을 통해 로컬 DB Proxy(HAProxy)로 연결합니다. WAS·DB 직접 외부 노출을 제한하고 Bastion 관리 경로와 서비스 경로를 분리했습니다. Private 서버의 패키지 설치·이미지 Pull에는 NAT Gateway 경로를 사용했습니다.' },
      { title: 'Ansible과 Docker Swarm 배포', body: 'Bootstrap playbook으로 OS·Docker를 준비하고, Swarm playbook으로 Worker Join·Label을 구성합니다. Bastion은 Manager, Web·WAS는 Worker로 사용하고 각 서비스의 Desired State를 2 Replica로 설정했습니다. Web·WAS 배포와 Exporter 설치를 playbook으로 표준화했습니다.' },
      { title: 'DB 클러스터와 백업', body: '온프레미스 DB 3대를 클러스터로 구성하고 앞단 HAProxy로 DB 요청을 분산하도록 구축했습니다. Cron으로 정기 DB 덤프를 생성하고 AWS S3에 업로드하며 Lifecycle 정책을 활용하는 백업 체계를 구성했습니다. 이 설명은 구축 범위이며 무중단 Failover나 복구 시간의 실측 결과를 의미하지 않습니다.' },
      { title: '장애복구 자동화 설계', body: 'Swarm은 살아 있는 Worker 사이의 컨테이너 재배치를 담당하지만 EC2 자체 장애에는 신규 노드 생성과 운영 편입이 필요합니다. EventBridge 상태 이벤트 → SSM Run Command → Bastion 복구 스크립트 → ASG Replacement·Swarm Join/Label·Target Group 수렴으로 복구를 연결했습니다. 최종 통제 시험 조건은 아래 검증 기록에 명시합니다.' },
      { title: '관측 및 알림 프로비저닝', body: 'Bastion을 통해 인터넷이 격리된 Monitor 인스턴스에 Prometheus·Grafana를 배포하고 node_exporter(노드), cAdvisor(컨테이너), mysqld_exporter(DB)의 메트릭을 수집했습니다. Dashboard·Alerting 설정을 프로비저닝하고 Node Down·Memory High 알림 및 이메일 Contact Point를 구성했습니다.' },
    ],
    flows: [
      { title: '인프라 구축과 배포 흐름', nodes: ['VPC / Subnet / EC2 / SG', 'Web–WAS–DB 연결', '2AZ / LB / Target Group', 'Bastion / Ansible Bootstrap', 'Swarm Join / Label', 'Web·WAS Stack / Exporter 배포'], description: '기본 인프라를 연결한 후 가용성을 보완하고 서버 및 서비스 구성을 표준화했습니다.' },
      { title: '교체 노드 운영 편입', nodes: ['ASG Replacement', 'Dynamic Inventory / Ansible', 'Swarm Join / Label', 'Target Group Healthy', 'HTTP / Prometheus 확인'], description: '노드 생성 자체를 복구 완료로 보지 않고 서비스 응답과 관측 복원까지 확인했습니다.' },
      { title: 'DB 백업 흐름', nodes: ['Cron / mysqldump', '백업 파일 생성', 'AWS S3 업로드 / Lifecycle'], description: '운영 데이터와 별도로 백업 파일을 보관하고 저장소 수명주기를 관리하는 구성입니다.' },
      { title: '관측과 알림 흐름', nodes: ['Node / Container / DB Exporter', 'Prometheus Scrape', 'Grafana Dashboard / Alerting', 'Email Contact Point'], description: '서버·컨테이너·DB 관측 지표를 수집하고 운영자에게 이상 상태를 전달하는 흐름입니다.' },
    ],
  },
  onereport: {
    intro: '복합사고에서 여러 기관의 배정·대응 상태·추가 지원·처리 이력을 하나의 Incident로 관리하는 것이 팀의 제안이었습니다. 해커톤에서는 이 업무 흐름을 AWS PoC로 구현하고 신고부터 기관 대응까지 연결했습니다.',
    features: [
      { title: '신고와 공동대응 모델', body: 'Report는 접수한 신고 정보를, Incident는 대응할 사건의 상태를 관리합니다. 사고 유형을 바탕으로 대응기관을 배정하고 기관별 처리 상태와 Timeline을 연결했습니다.' },
      { title: '규칙 기반 분석과 수동 선택', body: '신고 설명에서 사고 유형과 위험도를 추천하고 기존 기관 Routing으로 연결했습니다. 분석 실패나 미분류 시 수동 선택으로 돌아가도록 구현했습니다. 실제 분석은 규칙 기반이며 LLM 분석 또는 실제 공공기관 연계는 아닙니다.' },
      { title: '실시간 상태와 API 계약', body: 'Timeline REST API로 처리 이력을 조회하고 SSE로 진행 상황을 전달합니다. REST 응답 계약과 Frontend의 기대 형식을 일치시키며 상태 전이와 DB Migration을 검증했습니다.' },
      { title: '실제 AWS PoC', body: 'Route 53, EC2/Nginx, FastAPI, RDS PostgreSQL, S3를 연결해 서비스 API·업무 데이터·첨부 저장을 구성했습니다. 배포 정상화 이후 HTTPS, 인증, 분석, 기관 배정, 저장, Timeline 및 관리자 흐름의 Smoke Test를 수행했습니다.' },
    ],
    flows: [
      { title: '공동대응 처리 흐름 (구현)', nodes: ['신고 접수 / Report', '규칙 기반 분석 / 수동 선택', 'Category 기반 기관 배정', 'Incident / 기관 상태 관리', 'Timeline REST / SSE'], description: '실제 구현 범위인 PoC의 서비스 처리 흐름입니다.' },
    ],
  },
  labbit: {
    intro: '교육기관의 반복적인 VM 준비, 접속 안내, 실습 오류 복구 및 수업 종료 후 자원 정리 부담을 줄이기 위해 중앙 SaaS와 기관 내부 실행 환경을 분리했습니다. 기존 기관 OpenStack을 활용하며 별도 SSH 클라이언트 없이 브라우저에서 실습할 수 있는 서비스를 구축했습니다.',
    features: [
      { title: '기관 관리자·강사·학생의 이용 흐름', body: '기관 관리자는 Connector/Provider 연결과 OpenStack Image·Size 매핑을 관리합니다. 강사는 Class와 학생 목록을 확인하고 LabSpec으로 VM·Network를 정의해 학생별 환경을 생성합니다. 학생은 READY 상태를 확인하고 Workspace에 입장합니다.' },
      { title: '실습환경 수명주기', body: 'Go Backend가 권한을 확인하고 Operation 상태 및 실행을 조율합니다. Provision으로 환경을 생성하고 Reset으로 초기화하며 Cleanup으로 자원을 정리합니다. 실제 OpenStack API 호출은 기관 Connector에서 수행합니다.' },
      { title: '브라우저 Workspace', body: 'React 화면은 HTTP API와 WSS를 통해 Terminal 명령 실행, File Editor 및 강사 Live 출력을 연결합니다. 학생 Live는 읽기 전용입니다. 파일 저장에는 ETag·If-Match를 이용한 충돌 보호, 세션에는 인증·권한 및 재연결 상태 처리를 적용했습니다.' },
      { title: '고객망 연결 및 스트리밍', body: '기관 Connector가 중앙 SaaS로 Outbound WSS 443 연결을 시작하고 명령과 결과를 양방향으로 전달합니다. OpenStack 인증정보는 기관망에 유지합니다. PTY Binary Frame과 heartbeat, 지수 backoff·jitter로 터미널 통신 및 재연결을 구성했습니다. SaaS 연동을 위한 고객망 인바운드 개방을 요구하지 않는 구조입니다.' },
      { title: '다중 Backend Pod의 연결 소유권', body: '요청을 받은 Pod와 Connector 연결을 소유한 Pod가 다를 수 있어 Valkey의 휘발성 Owner Registry에서 연결 소유자를 조회하고 peer 전달로 요청을 중계합니다. PostgreSQL에는 Operation 상태와 실행 이력을 영속 저장하고 결과가 불명확하면 Reconciliation으로 정산합니다. Valkey는 실제 명령의 영속 저장소가 아니며 다중 Pod만으로 무중단을 보장하지 않습니다.' },
      { title: '보안 경계와 설치 무결성', body: 'Connector 설치는 다운로드·SHA-256 체크섬 검증·비루트 실행·systemd 등록을 연결했습니다. Kubernetes NetworkPolicy는 Default Deny를 기반으로 필요한 통신을 허용하고 테넌트 및 Preview 환경의 내부 서비스 접근을 제한하도록 구성했습니다. WAF는 로그인/API 제한을 분리하고 정상 정적 리소스와 실습 WebSocket에 대한 오탐을 줄이는 정책을 적용했습니다.' },
      { title: 'AWS 인프라와 FinOps', body: '서울 Multi-AZ EKS와 RDS PostgreSQL을 운영 기반으로, 오사카를 DR 환경으로 구성했습니다. Terraform은 Network → Cluster → Data 계층으로 분리하고 순차 생성·역순 정리를 표준화했습니다. S3 Gateway Endpoint로 관측 데이터와 State의 NAT 경유를 줄이고 AWS Budgets 및 Cost Anomaly Detection을 비용 관리에 활용했습니다.' },
      { title: 'CI/CD와 GitOps', body: 'Gitleaks·Hadolint·Trivy 검사, 비루트 컨테이너 빌드 및 Health Smoke를 연결합니다. AWS OIDC를 이용한 ECR/GHCR 이미지 발행과 GitOps 환경별 태그 갱신으로 배포를 관리합니다. Argo CD App of Apps, 공용 Helm Chart, 환경별 Values, PreSync DB Migration으로 Local·서울·오사카 환경을 분리했습니다. 오사카의 실제 전환은 별도 승인 및 복구 조건을 따릅니다. 개인 PR #199의 11/25 이미지 검사는 DB·Provider 연결 없이 예상 기동 오류와 사용법을 확인하는 오프라인 Smoke이며 서비스 readiness나 Registry 게시·운영 배포 검증이 아닙니다.' },
      { title: '서비스 진입과 운영자 접근 분리', body: '사용자 트래픽은 Route 53, WAF가 연결된 ALB, Istio Gateway·VirtualService를 거쳐 Web/API/Connector/Preview 경로로 분기합니다. 운영자는 Tailscale 사설 접근 경로로 Argo CD와 Grafana를 사용하도록 구성했습니다.' },
      { title: '메트릭·로그·Trace 통합 관측', body: 'Prometheus는 Backend 커스텀 메트릭과 Kubernetes 지표를 수집하고, Alloy는 Backend JSON 로그·Kubernetes 이벤트와 Trace를 Loki·Tempo로 전달합니다. Loki·Tempo는 S3를 저장 기반으로 사용하며 Grafana는 Loki/Tempo에 직접 조회합니다. trace_id를 통해 요청 로그와 Trace를 연결하고 RDS는 CloudWatch 지표를 활용합니다. Alertmanager와 Slack을 연결하고 대시보드·알림 규칙을 Git으로 관리했습니다.' },
      { title: '배포·운영 문제 해결', body: '팀은 Istio Sidecar가 배치 Job 종료를 막는 문제와 PSA 권한 충돌을 Sidecar 비활성화 및 istio-cni 도입으로 해결했습니다. GitHub OIDC 인증 거부는 CloudTrail의 실제 claim과 IAM 신뢰 정책을 대조해 수정했고, Helm Values 배열 덮어쓰기로 사라진 Migration Job은 Values 통합과 PreSync Hook으로 보완했습니다. 관측에서는 FailedScheduling, 작업 실패 로그 공백 및 클러스터 재생성 후 관측 구성 누락을 조사했습니다.' },
      { title: '서울–오사카 DR과 안전 제어', body: '서울 Primary의 RDS Writer에서 오사카 Read Replica로 비동기 복제하는 Warm Standby 구조를 설계했습니다. 전환 시 기존 Writer의 쓰기 격리, 신규 Worker 작업 차단·정산, 복구 조건 검증 및 운영자 승인을 거쳐 트래픽을 변경하는 방식입니다. 복구 범위는 중앙 SaaS·DB·연결이며 기관 OpenStack의 학생 VM을 리전 간 이동하는 것이 아닙니다. 11/6 서울 원복에서 공개 Web HTTP 200 관측(중첩 포함)과 DB 비교를 수행했습니다. 11/24 Worker 승인 반영은 격리 Backend Pod 2개 환경, 자원 정산은 별도 동일 요청 반복 시험입니다. 25분 10초는 반자동 복구 시나리오 산정값, 41~221초는 복제 지연 관측값이며 공식 통합 RTO/RPO는 미측정·미검증입니다.' },
    ],
    flows: [
      { title: '사용자별 서비스 이용 흐름', nodes: ['기관 관리자 / Connector·Provider', 'Image·Size 매핑', '강사 / Class·LabSpec', 'Provision / 학생별 VM·Network', '학생 / READY Workspace', 'Terminal·File·Live / Reset·Cleanup'], description: '관리자 연결 설정부터 강사의 실습 정의, 학생별 자원 생성, 브라우저 실습 및 정리까지 이어지는 서비스 흐름입니다.' },
      { title: 'Connector 연결과 작업 전달', nodes: ['API 요청 / Backend Pod A', 'Valkey Owner 조회', 'peer 전달 / Owner Pod B', '기관 Connector / Outbound WSS', 'OpenStack API 또는 실습 VM', 'PostgreSQL Operation 상태 기록'], description: 'Valkey 연결 소유권과 PostgreSQL 영속 작업 상태를 분리한 논리적 흐름입니다. 작업 상태 기록은 전 과정에 걸쳐 이루어집니다.' },
      { title: 'CI/CD와 환경별 배포', nodes: ['App PR / main', 'Security Scan / Build / Smoke', 'OIDC / ECR·GHCR', 'GitOps 환경별 Values', 'Argo CD / Helm / PreSync', 'Local·서울·오사카 배포 관리'], description: '이미지 검증과 환경 선언을 연결합니다. DR 환경의 실제 활성화와 운영 배포 여부는 개별 검증 기록을 기준으로 판단합니다.' },
      { title: '메트릭과 알림 경로', nodes: ['Backend / Kubernetes 지표', 'Prometheus 수집·규칙', 'Alertmanager', 'Slack'], description: 'Grafana는 Prometheus 지표를 조회하며 RDS 지표는 CloudWatch를 통해 확인합니다.' },
      { title: '로그·Trace 수집 및 조회', nodes: ['Backend JSON 로그 / Trace', 'Alloy 수집', 'Loki / Tempo', 'Grafana 조회'], description: 'Loki·Tempo는 S3를 저장 기반으로 사용합니다. Grafana는 S3가 아닌 Loki/Tempo를 조회하며 trace_id로 로그와 Trace를 연결합니다.' },
      { title: 'DR 전환 설계 흐름', nodes: ['서울 장애 판단', '기존 Writer·Worker 격리', '오사카 복구 / Replica 승격', '서비스·DB·연결 확인', '운영 승인 / DNS 전환', '작업 재개'], description: '안전 조건을 통과한다는 가정의 설계 순서이며 무인 자동 전환이나 통합 RTO/RPO 달성을 뜻하지 않습니다.' },
    ],
  },
}
const labbitRoles = [
  { title: 'PM · Architecture · Backend (팀장)', body: '요구사항·설계·Go API/DB/Worker 및 통합 검증 조율' },
  { title: 'Frontend · DR Delivery (본인)', body: 'React UI/UX·브라우저 검증·오사카 DR Delivery' },
  { title: 'Connector · OpenStack', body: 'Provider·VM 생성·접속·오사카 Infra/Data 복구' },
  { title: 'Connector · Security', body: 'Control/Enrollment·NetworkPolicy·보안 검증' },
  { title: 'Cloud Infrastructure · FinOps', body: 'AWS/Terraform·DB 기반·비용 및 자원 정리' },
  { title: 'DevOps · GitOps', body: 'Kubernetes/Helm/Argo CD·배포 자동화' },
  { title: 'Observability · Performance', body: 'Prometheus/Grafana·로그·Trace·Alerting·성능 측정' },
]
type Group = { id: string; title: string; features: number[]; flows: number[]; visual?: string }
const groups: Record<string, Group[]> = {
  durian: [
    {id:'admission',title:'입장 제어와 비동기 신청 처리', features:[0,1,2], flows:[0]},
    {id:'autoscaling',title:'자동 확장과 운영', features:[3,4], flows:[1], visual:'durian'},
  ],
  bluebell: [
    {id:'network',title:'서비스와 네트워크 구조', features:[0,1], flows:[], visual:'bluebell'},
    {id:'deployment-recovery',title:'배포·복구 자동화', features:[2,4], flows:[0,1]},
    {id:'data-observation',title:'데이터 보호와 관측', features:[3,5], flows:[2,3]},
  ],
  onereport: [
    {id:'report-routing',title:'신고부터 기관 대응까지', features:[0,1], flows:[], visual:'onereport'},
    {id:'api-poc',title:'API와 AWS PoC 구현', features:[2,3], flows:[0]},
  ],
  labbit: [
    {id:'lab-lifecycle',title:'서비스 이용과 실습환경 수명주기', features:[0,1,2], flows:[0]},
    {id:'connector-ownership',title:'기관망 연결과 다중 Pod 운영', features:[3,4,5], flows:[], visual:'owner'},
    {id:'infra-delivery',title:'인프라·배포·운영 접근', features:[6,7,8], flows:[2]},
    {id:'observability',title:'통합 관측과 운영 문제 해결', features:[9,10], flows:[], visual:'observation'},
    {id:'disaster-recovery',title:'멀티리전 DR과 복구 안전성', features:[11], flows:[5], visual:'dr'},
  ],
}
function FlowDiagram({ flow }: { flow: Flow }) {
  return <figure className="implementation-flow">
    <h4>{flow.title}</h4>
    <ol>{flow.nodes.map((node,i) => <li key={node}><span className="flow-step-number" aria-hidden="true">{String(i+1).padStart(2,'0')}</span><span>{node}</span></li>)}</ol>
    <figcaption>{flow.description}</figcaption>
  </figure>
}
export default function ProjectImplementation({ slug }: { slug: string }) {
  const story = stories[slug]
  if (!story) return null
  return <div className="team-implementation" aria-label="팀 구현 내용">
    <h3>주요 기능과 구현 방식</h3>
    <p>{story.intro}</p>
    {slug === "labbit" && <div className="team-role-breakdown"><h3>팀 역할 분담</h3><dl className="implementation-features">{labbitRoles.map(role => <div key={role.title}><dt>{role.title}</dt><dd>{role.body}</dd></div>)}</dl></div>}
    <nav className="implementation-topic-nav" aria-label="팀 구현 주제 바로가기">
      <ol>{groups[slug].map(group => <li key={group.id}><Link to={`#team-${group.id}`}>{group.title}</Link></li>)}</ol>
    </nav>
    {groups[slug].map(group => <section className="implementation-topic" id={`team-${group.id}`} key={group.id} aria-labelledby={`team-${group.id}-title`} tabIndex={-1}>
      <h4 className="implementation-topic-title" id={`team-${group.id}-title`}>{group.title}</h4>
      {group.visual && <ProjectVisual name={group.visual}/>}
      <dl className="implementation-features">
        {group.features.map(index => story.features[index]).map(feature => <div key={feature.title}><dt>{feature.title}</dt><dd>{feature.body}</dd></div>)}
      </dl>
      {group.flows.map(index => <FlowDiagram key={story.flows[index].title} flow={story.flows[index]}/>)}
    </section>)}
    <p className="implementation-scope">위 내용은 팀 프로젝트의 전체 구현 및 설계 범위입니다. 개인 담당 역할과 실제 검증 결과는 각 항목에서 구분합니다.</p>
  </div>
}
