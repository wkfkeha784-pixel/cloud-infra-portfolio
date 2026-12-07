// Presentation metadata. The canonical project and evidence objects stay intact.
export const bluebellReading = {
  headline: '방명록 웹 서비스 기반 하이브리드 인프라 구축',
  serviceSummary: 'AWS의 Web·WAS와 온프레미스 MariaDB를 연결해 방명록 서비스를 운영하고, 인스턴스 교체 이후 서비스 복구와 모니터링 정상화를 검증한 프로젝트입니다.',
  sections: [
    { id: 'overview', number: '01', label: '프로젝트·담당 역할', title: '프로젝트와 담당 역할' },
    { id: 'architecture', number: '02', label: '하이브리드 요청 구조', title: 'AWS와 Local DB를 연결한 요청 구조' },
    { id: 'web-was', number: '03', label: 'Web–WAS 구축·검증', title: 'Web–WAS 구축과 통합 검증' },
    { id: 'recovery', number: '04', label: '인스턴스 교체·복구', title: '인스턴스 교체 후 서비스 정상화' },
    { id: 'monitoring', number: '05', label: '관측·알림 복원', title: '복구 이후 관측과 알림의 연속성' },
    { id: 'closing', number: '06', label: '복구 기준·회고', title: '복구 완료 기준과 회고' },
  ],
  highlights: [
    { scope: 'MY', result: 'Web·WAS 2/2', context: '서비스·Target Group·API 응답 통합 검증' },
    { scope: 'MY', result: '교체 후 서비스 정상화', context: '7/13 통제 시험 · 서비스 재편입·HTTP 응답 확인' },
    { scope: 'PROJECT', result: '모니터링 복원', context: 'Test Monitor의 Exporter 관측 확인' },
  ],
  cases: {
    web: {
      title: 'Web과 WAS를 연결하고 서비스·Target Group·API 응답을 확인했습니다.',
      problem: '계층별 서버가 실행 중이어도 외부 요청이 Web과 WAS를 거쳐 정상 응답하는지는 별도로 확인해야 했습니다.',
      action: '7/2 회의에서 팀은 WAS 대상 분산과 Web→WAS 요청 경로를 명확히 하려고 Internal LB 도입을 결정했습니다. 저는 Web–WAS 계층 구축과 연결·검증을 맡아 서비스 replica와 Target Group 상태를 API 응답과 함께 확인했습니다.',
    },
    recovery: {
      testDate: '2026-07-13',
      title: '새 노드 생성부터 서비스 재편입과 HTTP 응답까지 복구 상태를 확인했습니다.',
      problem: 'EC2 교체 이후에도 Swarm 가입·label, 서비스 배치와 Target Group 편입이 이어져야 요청을 다시 처리할 수 있었습니다.',
      action: '7/13 최종 시험에서는 EventBridge 규칙 2개를 끄고 복구 경로를 통제 실행했습니다. 신규 노드의 Inventory → Ansible·Exporter → Swarm Join·Label → Target Group·HTTP 상태를 연결해 검증했습니다.',
      trigger: 'EC2 상태 이벤트 → EventBridge → SSM → Bastion 복구 스크립트',
    },
    monitoring: {
      testDate: '2026-07-13',
      title: '교체 노드를 Test Monitor의 관측 대상으로 다시 편입했습니다.',
      problem: '서비스가 복구돼도 교체된 노드가 관측 대상에서 빠지면 이후 장애를 판단하기 어려웠습니다.',
      action: '7/13 최종 교체 시험에서 신규 Exporter 등록과 Prometheus Target 상태를 Test Monitor에서 확인했습니다. Production Monitor를 통한 교체 E2E는 수행하지 않았습니다.',
      resultGroups: [
        {
          label: '7/13 통제 시험과 종료 후 정리 · Test Monitor',
          facts: [
            'node_exporter · cAdvisor 재편입',
            'Prometheus 9100·8080 Target UP',
            '신규 Web Node → Service → Target Group → Monitoring 연속성 검증',
            '시험 종료 후 운영자가 별도로 갱신해 stale target 제거',
          ],
        },
        {
          label: '별도 팀 검증 · Grafana와 알림',
          facts: [
            'Grafana 관측 대상 갱신',
            'Instance Down 감지 · Email / Contact Point 알림',
          ],
        },
      ],
    },
  },
  followup: '반복 장애 시험과 RTO/RPO 측정 자동화, HTTPS·보안그룹 보완, DB 정합성·failover 검증 및 알림 체계 이중화를 후속 과제로 정리했습니다.',
} as const
