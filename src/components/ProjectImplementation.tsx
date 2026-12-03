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
      { title: '네트워크와 가용성', body: 'Public ALB를 외부 진입점으로 두고 Web·WAS를 2개 가용영역에 배치했습니다. Web에서 Internal NLB를 통해 Private WAS에 접근하고, WAS에서 로컬 DB Proxy로 연결합니다. WAS·DB 직접 외부 노출을 제한하고 Bastion 관리 경로와 서비스 경로를 분리했습니다. Private 서버의 패키지 설치·이미지 Pull에는 NAT Gateway 경로를 사용했습니다.' },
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
    intro: '팀은 교육기관이 학생별 가상 실습환경을 반복해서 준비하는 부담을 줄이기 위해 중앙 SaaS와 기관 내부 실행 환경을 분리했습니다.',
    features: [
      { title: '수업 및 실습 자원 관리', body: '중앙 SaaS에서 수업과 LabSpec, Provision·Reset·Cleanup 요청을 관리하고 기관 Connector를 통해 OpenStack 자원 생성·정리를 수행하는 구조입니다.' },
      { title: '브라우저 실습 기능', body: 'Workspace에서 Terminal·File과 강사 Live/학생 읽기 전용 Live 기능을 연결합니다. HTTP/WSS API와 권한 경계를 사용하며 자원 상태에 맞춰 사용자 동작을 제어합니다.' },
      { title: '기관망과 중앙 SaaS 연결', body: 'Connector가 Outbound WSS 443으로 연결하고 OpenStack 인증정보는 기관망 내부에 유지합니다. 중앙 제어와 학생별 VM 실행 환경을 분리합니다.' },
      { title: '배포 및 리전 복구 설계', body: 'EKS와 Helm/Argo CD 기반으로 배포를 관리하고 서울 Primary·오사카 Warm Standby 및 RDS 비동기 복제 구조를 설계했습니다. 실제 시험과 복구 완료 여부는 아래 검증 기록을 기준으로 구분합니다.' },
    ],
    flows: [{ title: '실습 요청 및 실행 흐름', nodes: ['수업 / LabSpec', '중앙 API·작업 상태 관리', 'Connector (Outbound WSS)', 'OpenStack API', '학생별 VM / Workspace'], description: '사용자 요청을 중앙에서 관리하고 기관 내부에서 실제 실습 자원을 실행하는 구성입니다.' }],
  },
}
export default function ProjectImplementation({ slug }: { slug: string }) {
  const story = stories[slug]
  if (!story) return null
  return <div className="team-implementation" aria-label="팀 구현 내용">
    <h3>주요 기능과 구현 방식</h3>
    <p>{story.intro}</p>
    <dl className="implementation-features">
      {story.features.map(feature => <div key={feature.title}><dt>{feature.title}</dt><dd>{feature.body}</dd></div>)}
    </dl>
    {story.flows.map(flow => <figure key={flow.title} className="implementation-flow">
      <h3>{flow.title}</h3>
      <ol>{flow.nodes.map((node,i) => <li key={node}><span className="flow-step-number" aria-hidden="true">{String(i+1).padStart(2,'0')}</span><span>{node}</span></li>)}</ol>
      <figcaption>{flow.description}</figcaption>
    </figure>)}
    <p className="implementation-scope">위 내용은 팀 프로젝트의 전체 구현 및 설계 범위입니다. 개인 담당 역할과 실제 검증 결과는 각 항목에서 구분합니다.</p>
  </div>
}
