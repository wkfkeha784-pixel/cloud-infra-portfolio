type Node = { title: string; detail?: string }
type Track = { label: string; nodes: Node[]; links: string[] }
type Diagram = { title: string; tracks: Track[]; caption: string }
const diagrams: Record<string, Diagram> = {
  durian: {
    title: 'Kafka Lag와 Consumer 자동 확장의 관계',
    tracks: [
      { label: '요청 처리', nodes: [{title:'Producer',detail:'신청 이벤트'},{title:'Kafka',detail:'메시지 큐'},{title:'Consumer',detail:'비동기 처리'},{title:'MariaDB',detail:'신청 데이터'}], links:['발행','소비','저장'] },
      { label: '확장 제어', nodes: [{title:'Kafka Lag',detail:'미처리 작업량'},{title:'KEDA / HPA',detail:'Replica 조절'},{title:'Consumer',detail:'확장·축소'}], links:['관측','조절'] },
    ],
    caption: '메시지 처리 경로와 Replica 제어 경로를 구분한 구조도입니다. 실측 확장 결과와 시험 조건은 부하 검증 항목에서 확인할 수 있습니다.',
  },
  bluebell: {
    title: '서비스·관리·관측 경로의 분리',
    tracks: [
      { label: '서비스', nodes: [{title:'Public ALB'},{title:'Web / Nginx'},{title:'Internal NLB'},{title:'WAS / Flask'},{title:'Local DB Proxy / MariaDB'}], links:['분산','API','분산','DB 요청'] },
      { label: '관리', nodes: [{title:'Bastion'},{title:'Ansible'},{title:'Swarm Worker',detail:'Web / WAS'}], links:['실행','구성·배포'] },
      { label: '관측', nodes: [{title:'Exporter',detail:'Node / Container / DB'},{title:'Prometheus'},{title:'Grafana',detail:'조회·알림'}], links:['메트릭 수집','조회'] },
    ],
    caption: '서비스 요청, 운영 구성 및 관측을 서로 다른 경로로 표현했습니다. Web·WAS는 2AZ에 배치하고 DB는 기관의 로컬 환경에 구성했습니다.',
  },
  onereport: {
    title: '신고 분류와 수동 선택의 합류',
    tracks: [
      { label: '정상 분류', nodes: [{title:'Report',detail:'신고 입력'},{title:'규칙 기반 추천'},{title:'Category / 기관 배정'}], links:['분석','추천 결과'] },
      { label: '분류 실패', nodes: [{title:'미분류 / 분석 실패'},{title:'수동 선택'},{title:'Category / 기관 배정'}], links:['대체 흐름','선택 결과'] },
      { label: '공동 대응', nodes: [{title:'Incident'},{title:'기관별 상태'},{title:'Timeline REST / SSE'}], links:['처리','이력 전달'] },
    ],
    caption: '두 분류 경로는 같은 기관 배정 흐름으로 이어집니다. 실제 AWS PoC의 규칙 기반 구현을 나타내며 AI Foundry 제안과 구분합니다.',
  },
  owner: {
    title: '다중 Backend Pod: 연결과 영속 상태를 분리',
    tracks: [
      { label: '실행 경로', nodes: [{title:'API 요청 / Pod A'},{title:'Owner Pod B'},{title:'기관 Connector'},{title:'OpenStack / VM'}], links:['peer 전달','WSS 중계','실행'] },
      { label: '소유권 조회', nodes: [{title:'요청 Pod'},{title:'Valkey',detail:'휘발성 Owner Registry'},{title:'현재 Owner 정보'}], links:['조회','응답 정보'] },
      { label: '작업 상태', nodes: [{title:'Backend Operation'},{title:'PostgreSQL',detail:'영속 상태·이력'},{title:'Reconciliation',detail:'결과 불명 시 정산'}], links:['기록','상태 기반 정산'] },
    ],
    caption: 'Valkey는 연결 소유자를 찾는 데 사용하고 명령 자체를 영속 저장하지 않습니다. 기관 Connector가 WSS 연결을 시작하며 OpenStack 인증정보를 기관망에 유지합니다.',
  },
  observation: {
    title: '관측 신호별 수집·저장·조회',
    tracks: [
      { label: 'Metrics', nodes: [{title:'Backend / K8s'},{title:'Prometheus'},{title:'Grafana'}], links:['수집','지표 제공'] },
      { label: 'Logs', nodes: [{title:'JSON 로그 / 이벤트'},{title:'Alloy'},{title:'Loki',detail:'S3 저장'},{title:'Grafana'}], links:['수집','전달','LogQL 결과'] },
      { label: 'Trace', nodes: [{title:'Backend Trace'},{title:'Alloy'},{title:'Tempo',detail:'S3 저장'},{title:'Grafana'}], links:['수집','전달','Trace 결과'] },
      { label: 'DB 지표', nodes: [{title:'RDS'},{title:'CloudWatch'},{title:'Grafana'}], links:['지표','지표 제공'] },
      { label: '알림', nodes: [{title:'Prometheus 규칙'},{title:'Alertmanager'},{title:'Slack'}], links:['이상 감지','전송'] },
    ],
    caption: '로그와 Trace는 각 저장 서비스에서 조회하며 Grafana가 S3에 직접 질의하는 구조가 아닙니다. trace_id를 이용해 로그와 Trace를 연결합니다.',
  },
  dr: {
    title: '서울 Primary와 오사카 Warm Standby',
    tracks: [
      { label: '서비스 환경', nodes: [{title:'서울 EKS',detail:'Primary'},{title:'오사카 EKS',detail:'Warm Standby'}], links:['승인 기반 전환'] },
      { label: '데이터 복제', nodes: [{title:'서울 RDS',detail:'Writer'},{title:'오사카 RDS',detail:'Read Replica'}], links:['비동기 복제'] },
      { label: '안전 조건', nodes: [{title:'기존 Writer 격리'},{title:'Worker 제어·정산'},{title:'기능 검증·승인'},{title:'DNS 전환'}], links:['쓰기 보호','검증','승인 후'] },
    ],
    caption: '중앙 SaaS·DB·연결의 복구 설계입니다. 기관망 학생 VM은 리전 이동 대상이 아니며 공식 통합 RTO/RPO는 미측정·미검증입니다.',
  },
}
export default function ProjectVisual({ name }: { name: string }) {
  const diagram=diagrams[name]
  if (!diagram) return null
  return <figure className="project-visual" aria-label={diagram.title}>
    <h4>{diagram.title}</h4>
    <div className="visual-tracks">
      {diagram.tracks.map(track => <div className="visual-track" key={track.label}>
        <p className="visual-track-label">{track.label}</p>
        <ol className="visual-nodes">
          {track.nodes.map((node,i)=><li key={node.title}>
            {i>0 && <span className="visual-edge"><span>{track.links[i-1]}</span><span aria-hidden="true" className="visual-arrow"/></span>}
            <div className="visual-node"><strong>{node.title}</strong>{node.detail && <span>{node.detail}</span>}</div>
          </li>)}
        </ol>
      </div>)}
    </div>
    <figcaption>{diagram.caption}</figcaption>
  </figure>
}
