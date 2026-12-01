// Reading metadata; canonical snapshots, dates and claim boundaries stay intact.
export const labbitReading = {
  headline: '클라우드 가상 실습실 플랫폼',
  sections: [
    { id: 'overview', number: '01', label: '프로젝트·담당 역할', title: '프로젝트와 담당 역할' },
    { id: 'flow', number: '02', label: 'API 연동·검증 흐름', title: '서비스 아키텍처와 연동 구조' },
    { id: 'workspace', number: '03', label: '터미널·파일 통합', title: 'Workspace 터미널·파일 연동' },
    { id: 'session', number: '04', label: '세션·권한·변경 요청', title: '세션·권한·변경 요청 제어' },
    { id: 'http', number: '05', label: 'Mock·HTTP 경계', title: 'Mock 개발환경과 운영 HTTP 분리' },
    { id: 'prototype', number: '06', label: '시제품·화면 캡처', title: '기능 시제품 및 화면 캡처 자동화' },
    { id: 'validation', number: '07', label: '기능 검증·보안 CI', title: '브라우저 검증과 이미지 보안 CI' },
    { id: 'dr', number: '08', label: 'Osaka DR·GitOps', title: '서울–오사카 DR 설계와 복구 검증' },
    { id: 'evidence', number: '09', label: '구현에서 배운 점', title: '구현에서 배운 점' },
  ],
  highlights: [
    { result: 'Terminal·File 구현', context: '세션 재연결 · ETag 기반 파일 충돌 보호' },
    { result: 'DR 배포 검증', context: 'NetworkPolicy · Helm 회귀 · 복구 사전 점검' },
    { result: '이미지 보안 개선', context: 'PR CI 6/6 · Trivy 검사·Smoke Test' },
  ],
  cases: [
    {
      title: 'Workspace 통합 및 파일 충돌 방지',
      problem: '세션 종료 뒤 재연결이나 이전 연결의 지연 출력, 동시 파일 수정과 미저장 이동을 구분해 처리해야 했습니다.',
    },
    {
      title: '인증·권한 상태 관리 및 중복 요청 차단',
      problem: '보호 화면과 변경 요청에서 인증 만료, 요청 시점 권한 변경, 이미 진행 중인 동작을 같은 오류로 처리할 수 없었습니다.',
    },
    {
      title: '개발 Mock과 운영 API 연동 분리',
      problem: 'UI-only 개발 환경과 실제 Backend 통합 환경을 전환하면서 Production에 Mock이 남지 않도록 경계를 정리해야 했습니다.',
    },
    {
      title: '대표 UI 상태 재현 및 검토 자동화',
      problem: 'Class·Workspace·LabSpec과 Reset/Cleanup의 상태·확인 동작을 팀이 같은 기준으로 리뷰할 수 있어야 했습니다.',
    },
  ],
} as const
