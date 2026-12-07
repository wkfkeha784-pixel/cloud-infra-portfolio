import ProjectImplementation from './ProjectImplementation'
import type { Project } from '../data/projects'

type ArchitectureLane = { environment: string; nodes: { title: string; detail: string }[]; layout?: 'flow' | 'parallel' }
type ArchitectureView = { introduction: string; lanes: ArchitectureLane[]; supporting: string[]; laneConnection?: string }

const views: Record<string, ArchitectureView> = {
  durian: {
    introduction: '진입 요청을 대기열에서 제어하고, Kafka에 쌓인 작업량에 따라 Consumer를 확장하는 구조입니다.',
    lanes: [
      { environment: '요청 제어 · Kubernetes / OpenStack', nodes: [
        { title: '사용자', detail: '수강신청 요청' },
        { title: 'Octavia / Kong Ingress', detail: '외부 요청 분산·라우팅' },
        { title: 'Redis Waiting Room', detail: '진입 제어·대기열' },
        { title: 'CAPTCHA / Enroll API', detail: '검증·Producer 메시지 발행' },
      ] },
      { environment: '비동기 처리 · Kubernetes / OpenStack', nodes: [
        { title: 'Kafka', detail: '요청 메시지 큐' },
        { title: 'Consumer', detail: '비동기 처리' },
        { title: 'MariaDB', detail: '신청 데이터·Unique 제약' },
      ] },
    ],
    supporting: ['Kafka Lag를 기준으로 KEDA가 Consumer 수 조절', 'Prometheus·Grafana로 서비스 상태 확인'],
    laneConnection: 'Kafka로 전달된 요청을 Consumer가 비동기로 처리',
  },
  bluebell: {
    introduction: 'AWS에서 Web·WAS를 처리하고, 내부 연결을 통해 온프레미스 DB로 이어지는 3-Tier 구조입니다.',
    lanes: [
      { environment: 'AWS · 2AZ · Public Web / Private WAS', nodes: [
        { title: 'Public ALB', detail: '외부 요청 분산' },
        { title: 'Web · Nginx', detail: '웹 계층' },
        { title: 'Internal WAS LB', detail: 'NLB · Private WAS 분산' },
        { title: 'WAS · Flask', detail: 'API 처리' },
      ] },
      { environment: 'Local · On-Premise', nodes: [
        { title: 'HAProxy', detail: 'DB 연결 프록시' },
        { title: 'MariaDB', detail: '3노드 클러스터' },
      ] },
    ],
    supporting: ['관리: Bastion · Ansible · Swarm / Private 서버 외부 통신: NAT Gateway', '관측: node_exporter · cAdvisor · mysqld_exporter → Prometheus · Grafana', '백업: 정기 DB 덤프 → AWS S3 / Lifecycle', '복구: ASG 교체 후 Target Group·HTTP·모니터링 확인'],
    laneConnection: 'AWS WAS → Tailscale 사설 데이터망 → 온프레미스 DB Proxy',
  },
  onereport: {
    introduction: '신고부터 기관 배정·처리 이력까지 연결한 서비스입니다. 아래는 해커톤에서 구현한 AWS PoC 기준입니다.',
    lanes: [
      { environment: 'AWS PoC · 서비스 구성', nodes: [
        { title: 'Route 53', detail: '도메인 진입' },
        { title: 'EC2 · Nginx', detail: 'Frontend / API 연결' },
        { title: 'FastAPI', detail: '신고·사건·기관 API' },
        { title: 'RDS / S3', detail: '데이터·첨부 저장' },
      ] },
      { environment: '신고 처리 절차 · 서비스 기능', nodes: [
        { title: 'Report', detail: '신고 접수' },
        { title: '규칙 분석', detail: '유형·위험도 추천' },
        { title: '기관 Routing', detail: '사건 배정' },
        { title: 'Incident / Timeline', detail: '상태·처리 이력' },
      ] },
    ],
    supporting: ['PostgreSQL 기반 상태 관리', 'Timeline REST · SSE로 진행 상태 전달'],
  },
  labbit: {
    introduction: 'AWS 중앙 SaaS에서 수업과 실습 요청을 관리하고, 기관 Connector가 고객망 OpenStack의 학생별 실습 자원과 연결합니다.',
    lanes: [
      { environment: 'AWS 중앙 SaaS · 서비스 구성', layout: 'parallel', nodes: [
        { title: 'React 웹', detail: '수업·Workspace·Terminal·File·Live' },
        { title: 'Route 53 / WAF / ALB', detail: '서비스 진입·보호' },
        { title: 'EKS · Istio · Go Backend', detail: 'L7 라우팅·API·WSS·작업 조율' },
        { title: 'RDS / Valkey', detail: '영속 작업 상태 / 연결 소유권' },
      ] },
      { environment: '기관 고객망 · 실습환경', nodes: [
        { title: 'Connector', detail: '중앙 SaaS로 Outbound WSS 443 연결' },
        { title: 'OpenStack API', detail: 'Provision / Reset / Cleanup' },
        { title: 'OpenStack 실습 VM', detail: '학생별 VM·Network·실습 접속' },
      ] },
    ],
    supporting: ['기관 Connector가 중앙 SaaS로 Outbound WSS 연결을 시작하고 명령·결과를 양방향으로 전달', 'OpenStack 인증정보는 고객망 내부에 보관 · Backend의 직접 OpenStack API 호출 없음', '사용자 진입: Route 53 → WAF 연계 ALB → Istio L7 분기 / 운영자 접근: Tailscale 사설 경로', '배포: Terraform · Helm · Argo CD / 관측: Prometheus · Alloy · Loki · Tempo · Grafana', '서울 Primary / 오사카 Warm Standby · RDS 비동기 복제 · 운영 승인 기반 DR'],
  },
}

export default function ProjectArchitecture({ project }: { project: Project }) {
  const view = views[project.slug]
  if (!view) return null

  return (
    <>
    <figure className="story-architecture" aria-label={`${project.name} 서비스 아키텍처`}>
      <p className="story-architecture-intro">{view.introduction}</p>
      {view.lanes.map((lane, index) => (
        <div className="story-architecture-block" key={lane.environment}>
        <div className="story-architecture-lane">
          <h3>{lane.environment}</h3>
          <ol className={`story-architecture-nodes${lane.layout === 'parallel' ? ' story-architecture-nodes-parallel' : ''}`}>
            {lane.nodes.map((node) => (
              <li key={node.title} className="story-architecture-node">
                <strong>{node.title}</strong>
                <span>{node.detail}</span>
              </li>
            ))}
          </ol>
        </div>
        {view.laneConnection && index === 0 && <p className="story-architecture-connection" aria-label="두 환경 간 연결">↓ {view.laneConnection}</p>}
        </div>
      ))}
      <div className="story-architecture-support">
        {view.supporting.map((item) => <p key={item}>{item}</p>)}
      </div>
    </figure>
    <ProjectImplementation slug={project.slug} />
    </>
  )
}
