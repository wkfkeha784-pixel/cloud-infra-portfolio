import type { Project } from './projects'
import { bluebellReading } from './bluebellReading'

// Public reading summaries only. Canonical technical data and evidence remain in projects.ts.
// Keep this separate until the concurrent Labbit content changes are merged.
const serviceDescriptions: Record<string, string> = {
  durian: '수강신청 요청이 몰릴 때 대기열로 진입을 제어하고, Kafka 비동기 처리와 KEDA 자동 확장으로 부하에 대응하는 서비스입니다.',
  bluebell: bluebellReading.serviceSummary,
  onereport: '복합사고 신고부터 대응기관 배정, 공동 대응 및 처리 이력을 연결하는 서비스 PoC입니다.',
  labbit: '교육기관의 실습환경 준비 부담을 줄이고 학생이 브라우저에서 실습 VM에 접속할 수 있도록 구성한 플랫폼입니다.',
}

export function projectPresentation(project: Project) {
  return {
    headline: project.slug === 'bluebell' ? bluebellReading.headline : project.home.headline,
    service: serviceDescriptions[project.slug] ?? project.summary,
    result: project.home.results[0]?.text ?? project.summary,
  }
}
