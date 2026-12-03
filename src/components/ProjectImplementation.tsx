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
    intro: '팀은 방명록 웹 서비스의 요청 경로를 AWS와 온프레미스 사이에 구성하고, 서버 배포와 교체 이후에도 서비스 상태를 확인할 수 있는 운영 체계를 구축했습니다.',
    features: [
      { title: '방명록 서비스', body: 'Nginx 웹 계층과 Flask API를 통해 방명록 작성·조회·수정·삭제를 제공하고, MariaDB posts 테이블에 데이터를 저장합니다.' },
      { title: '하이브리드 3-Tier', body: 'Public ALB로 Web 요청을 분산하고 Internal WAS LB를 거쳐 API를 호출합니다. AWS의 Web/WAS와 로컬 HAProxy·MariaDB를 연결했습니다.' },
      { title: '구성 및 배포 자동화', body: 'Ansible Inventory와 Docker Swarm을 이용해 서버 구성, 서비스 배치, 교체 노드의 Join·Label 및 Exporter 설치를 연결했습니다.' },
      { title: '복구 설계와 모니터링', body: 'EventBridge·SSM·ASG를 연결하는 복구 경로를 설계하고, 통제 실행으로 서비스·Target Group·HTTP 응답·관측 대상 재편입을 확인했습니다. 무인 자동 복구 전체를 실증한 시험은 아닙니다.' },
    ],
    flows: [
      { title: '서비스 요청 흐름', nodes: ['방문자', 'Public ALB / Nginx', 'Internal WAS LB / Flask', 'Local HAProxy', 'MariaDB'], description: '사용자 요청이 Web·WAS를 지나 DB에 반영되는 경로를 팀이 구축했습니다.' },
      { title: '교체 노드 운영 편입', nodes: ['ASG Replacement', 'Dynamic Inventory / Ansible', 'Swarm Join / Label', 'Target Group Healthy', 'HTTP / Prometheus 확인'], description: '노드 생성 자체를 복구 완료로 보지 않고 서비스 응답과 관측 복원까지 확인했습니다.' },
    ],
  },
  onereport: {
    intro: '팀은 복합사고 신고와 기관별 대응 정보를 한 서비스에서 연결하는 PoC를 구현했습니다.',
    features: [
      { title: '신고·사건·기관 연결', body: 'Report와 Incident 데이터를 연결하고 규칙 기반 유형·위험도 추천과 기관 배정 흐름을 구성했습니다. 실제 공공기관 신고 시스템과 연동한 것은 아닙니다.' },
      { title: '진행 상태와 이력', body: 'Timeline REST API와 SSE를 이용해 상태 및 처리 이력 전달을 구현했습니다.' },
      { title: 'AWS PoC 배포', body: 'Route 53, EC2/Nginx, FastAPI, RDS 및 S3를 연결해 서비스 API와 데이터·첨부 저장을 구성했습니다.' },
    ],
    flows: [{ title: '공동대응 처리 흐름', nodes: ['신고 접수', '규칙 기반 분석', '기관 배정', 'Incident 상태 관리', 'Timeline / SSE'], description: '실제 구현 범위인 PoC의 서비스 처리 흐름입니다.' }],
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
