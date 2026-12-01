import ProjectQuickRead from '../components/ProjectQuickRead'
import ProjectArchitecture from '../components/ProjectArchitecture'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import ProjectMetadata from '../components/ProjectMetadata'
import { labbitReading } from '../data/labbitReading'
import type { EvidenceSnapshot, Project } from '../data/projects'
import '../styles/labbit.css'

type Section = typeof labbitReading.sections[number]

function ReadingSection({ section, children }: { section: Section; children: ReactNode }) {
  return (
    <section id={section.id} className="bluebell-section labbit-section" aria-labelledby={`${section.id}-title`} tabIndex={-1}>
      <div className="bluebell-section-heading"><span className="eyebrow">{section.number}</span><h2 id={`${section.id}-title`}>{section.title}</h2></div>
      {children}
    </section>
  )
}

function ImplementationCase({ item, title, problem, workspace = false }: { item: EvidenceSnapshot; title: string; problem: string; workspace?: boolean }) {
  return (
    <article className="evidence-snapshot-card bluebell-case labbit-case">
      <div className="bluebell-case-meta"><span>구현·검증 · <time dateTime={item.validatedAt}>{item.validatedAt}</time></span></div>
      <h3>{title}</h3>
      <div className="bluebell-case-copy"><h4>해결할 문제</h4><p>{problem}</p></div>
      <div className="bluebell-case-copy"><h4>구현·수정</h4><p>{item.summary}</p></div>
      <div className="bluebell-case-result">
        <h4>구현 결과와 검증</h4>
        {workspace ? <>
          {[{ label: 'Terminal 세션', start: 0, end: 2 }, { label: '파일 편집·저장', start: 2, end: 4 }].map((group) => (
            <div className="labbit-result-group" key={group.label}><h5>{group.label}</h5><ul>{item.facts.slice(group.start, group.end).map((fact) => <li key={fact}>{fact}</li>)}</ul></div>
          ))}
          <p className="labbit-merge-result">{item.facts[4]}</p>
        </> : <ul>{item.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>}
      </div>
      
      {item.href && <a className="story-link" href={item.href} target="_blank" rel="noreferrer">관련 구현 코드 ↗</a>}
    </article>
  )
}

export default function LabbitDetail({ project }: { project: Project }) {
  const [overview, flow, workspace, session, http, prototype, validation, dr, evidence] = labbitReading.sections
  const caseSections = [workspace, session, http, prototype]

  return (
    <div className="labbit-detail">
      <section className="project-hero bluebell-hero">
        <div className="container">
          <Link className="back-link" to="/#projects">← Selected Projects</Link>
          <div className="project-hero-meta"><span className="eyebrow">PROJECT {project.order} · FRONTEND · DR DELIVERY · CI</span>{project.status && <span className="status-badge">{project.status}</span>}</div>
          <h1><span className="bluebell-project-name">{project.name}</span>{' '}<span className="bluebell-headline">{labbitReading.headline}</span></h1>
          <p className="bluebell-subtitle">{project.subtitle}</p>
          <p className="project-detail-summary">{project.summary}</p>
          <h2 className="bluebell-results-title">확인한 핵심 결과</h2>
          <div className="bluebell-highlights" aria-label="Labbit 핵심 성과">{labbitReading.highlights.map((item) => (
            <div key={item.result}><strong>{item.result}</strong><span>{item.context}</span></div>
          ))}</div>
        </div>
      </section>

      <ProjectQuickRead project={project} />

      <div className="container bluebell-layout">
        <aside className="bluebell-toc"><nav aria-label="Labbit 사례 목차"><h2>읽을 내용</h2><ol>{labbitReading.sections.map((section) => (
          <li key={section.id}><Link to={`#${section.id}`}><span aria-hidden="true">{section.number}</span>{section.label}</Link></li>
        ))}</ol></nav></aside>
        <div className="bluebell-content">
          <ReadingSection section={overview}>
            <p className="bluebell-intro">{project.problem}</p>
            <ProjectMetadata project={project} />
            <div className="bluebell-subheading"><h3>프로젝트에서 맡은 일</h3></div>
            <ul className="check-list bluebell-contributions">{project.myContributions.map((item) => <li key={item}>{item}</li>)}</ul>
            <div className="tags" aria-label="Labbit 기술 스택">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <p className="story-inline-reference">협업 저장소: <a href="https://github.com/ktcloud4-SL/labbit-app" target="_blank" rel="noreferrer">Labbit App 코드 보기 ↗</a></p>
          </ReadingSection>
          <ReadingSection section={flow}>
            <div className="bluebell-subheading"><h3>플랫폼 아키텍처</h3></div>
            <ProjectArchitecture project={project} />
          </ReadingSection>

          {caseSections.map((section, index) => {
            const item = project.evidenceSnapshots?.[index]
            return <ReadingSection section={section} key={section.id}>{item && <ImplementationCase item={item} {...labbitReading.cases[index]} workspace={index === 0} />}</ReadingSection>
          })}

          <ReadingSection section={validation}>
            <div className="bluebell-subheading"><h3>주요 구현·안정화 작업</h3></div>
            <ul className="check-list" aria-label="최근 개인 FE 병합 대표 4건">
              <li>ADMIN Installer 승인 URL 연동 · <a href="https://github.com/ktcloud4-SL/labbit-app/pull/133" target="_blank" rel="noreferrer">PR #133 ↗</a></li>
              <li>학생 Live 읽기 전용 WSS 및 HTTP 5xx 경계 · <a href="https://github.com/ktcloud4-SL/labbit-app/pull/135" target="_blank" rel="noreferrer">PR #135 ↗</a></li>
              <li>권한/Generation 변경 후 이전 파일 캐시 차단 · <a href="https://github.com/ktcloud4-SL/labbit-app/pull/136" target="_blank" rel="noreferrer">PR #136 ↗</a></li>
              <li>Provision·LabSpec·Operation·Reset/Cleanup 회귀 · <a href="https://github.com/ktcloud4-SL/labbit-app/pull/143" target="_blank" rel="noreferrer">PR #143 ↗</a></li>
            </ul>
            <p className="story-inline-reference">
              이전 LabSpec 권한·빈 상태·Mapping UI도 함께 개선했습니다:
              {' '}<a href="https://github.com/ktcloud4-SL/labbit-app/pull/93" target="_blank" rel="noreferrer">권한 UI</a>
              {' · '}<a href="https://github.com/ktcloud4-SL/labbit-app/pull/98" target="_blank" rel="noreferrer">빈 상태</a>
              {' · '}<a href="https://github.com/ktcloud4-SL/labbit-app/pull/97" target="_blank" rel="noreferrer">Mapping</a>
            </p>
            <div className="bluebell-subheading"><h3>코드와 Backend 연동 상태</h3></div>
            <ol className="labbit-gates">
              <li><span className="labbit-gate-state">검증 완료</span><h3>코드·계약·CI</h3><p className="labbit-gate-label">{project.validation?.[0]}</p><p>{project.projectResults?.[0]}</p><p>{project.projectResults?.[2]}</p></li>
              <li><span className="labbit-gate-state">검증 완료</span><h3>인증·수업 Backend 연동</h3><p className="labbit-gate-label">{project.validation?.[1]}</p><p>{project.projectResults?.[1]}</p></li>
            </ol>
            <div className="bluebell-subheading"><h3>실제 브라우저 검증과 장애 처리</h3></div>
            <p>READY 실습환경에서 Terminal 명령 실행·재연결, 파일 수정·저장·재조회, 강사 Live 출력 공유와 학생 읽기 전용 접근을 확인했습니다. Maintenance 503은 일반 장애와 구분하고 반복 변경 요청을 차단하도록 개선했습니다. <a href="https://github.com/ktcloud4-SL/labbit-app/pull/195" target="_blank" rel="noreferrer">관련 구현 코드 ↗</a></p>
            <div className="bluebell-subheading"><h3>컨테이너 보안 및 PR 검증 자동화</h3></div>
            <p>Backend 런타임 zlib 취약점을 보완하고, PR의 정확한 코드 버전으로 linux/amd64 이미지를 빌드해 Trivy 검사와 오프라인 Smoke Test를 수행하도록 Workflow를 추가했습니다.</p>
            <ul className="check-list">
              <li>zlib 1.4-r0 설치 확인 · 대상 PR 이미지 Critical/High 및 대상 CVE 0건</li>
              <li>CI 6/6 통과 · 11월 30일 main 병합</li>
              <li>검증 이미지는 Registry에 게시하지 않으며 최종 운영 배포와 분리</li>
            </ul>
            <p><a href="https://github.com/ktcloud4-SL/labbit-app/pull/199" target="_blank" rel="noreferrer">이미지 보안 개선 PR ↗</a></p>
          </ReadingSection>
          <ReadingSection section={dr}>
            <p className="bluebell-intro">서울 Primary와 오사카 Warm Standby를 구성하고 PostgreSQL 데이터를 비동기 복제하도록 설계했습니다. 중앙 SaaS·DB·Connector 연결이 복구 대상이며, 기관 OpenStack의 학생 VM은 그대로 유지하는 구조입니다.</p>
            <div className="bluebell-subheading"><h3>배포 준비와 복구 안전 제어</h3></div>
            <ul className="check-list bluebell-contributions">
              <li>Backend·Web NetworkPolicy 선언 4개 정리 및 Helm 회귀 테스트 개선</li>
              <li>복구 사전 입력과 검증 증거 누락을 확인하는 오프라인 도구 작성</li>
              <li>Single Writer 격리, Worker 신규 작업 차단·정산, 운영자 승인 기반 트래픽 전환 검토</li>
            </ul>
            <div className="bluebell-subheading"><h3>팀과 확인한 개별 시험 결과</h3></div>
            <ul className="check-list">
              <li>서울 원복 과정 공개 Web HTTP 200 관측 85/85건</li>
              <li>DB 24개 테이블·71개 행 비교, 불일치 0건</li>
              <li>격리 환경 Worker 승인 반영 3건 · 별도 자원 정리 시험 동일 요청 4회, 추가 Provider 호출 0건</li>
            </ul>
            <p>오사카 대기 인프라를 전제로 반자동 복구 시간을 25분 10초로 산정했고, 복제 지연은 41~221초를 관측했습니다. 공식 통합 RTO/RPO는 미측정·미검증 상태입니다.</p>
          </ReadingSection>
          <ReadingSection section={evidence}>
            <div className="bluebell-closing"><div><p>{project.learned}</p></div></div>
          </ReadingSection>
        </div>
      </div>
    </div>
  )
}
