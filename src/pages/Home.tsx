import { Link } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

const featuredProjects = projects.filter((project) => project.home.group === 'featured')
const additionalProjects = projects.filter((project) => project.home.group === 'additional')

export default function Home() {
  return (
    <div className="home-page">
      <div className="home-reading-layout">
        <aside className="home-toc">
          <nav aria-label="포트폴리오 목차">
            <h2>포트폴리오</h2>
            <ol>
              <li><Link to="/#intro">소개</Link></li>
              <li><Link to="/#projects">대표 프로젝트</Link></li>
              <li><Link to="/#additional-projects">서비스 구현 프로젝트</Link></li>
              <li><Link to="/#experience">경력과 학력</Link></li>
              <li><Link to="/#qualifications">보유 자격</Link></li>
              <li><Link to="/#contact">연락처</Link></li>
            </ol>
          </nav>
        </aside>
        <div className="home-reading-content">
      <section className="hero" id="intro">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">신입 클라우드 인프라 엔지니어</span>
            <h1>박희철</h1>
            <p className="hero-support">
              팀과 함께 만든 클라우드 시스템의 구조와 문제 해결 경험을 소개합니다.
            </p>
            <div className="hero-actions">
              <a className="button" href="#projects">프로젝트 보기</a>
              <a className="button button-secondary" href="mailto:wkfkeha784@gmail.com">
                Email
              </a>
              <a className="text-link" href="https://github.com/wkfkeha784-pixel" target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="https://wkfkeha784-pixel.github.io/" target="_blank" rel="noreferrer">기술 블로그 <span aria-hidden="true">↗</span></a>
            </div>
          </div>

          <nav className="hero-projects" aria-labelledby="hero-projects-title">
            <h2 id="hero-projects-title">먼저 볼 프로젝트</h2>
            <ol className="hero-project-list">
              <li><Link to="/projects/durian" className="hero-project-link">Team Durian <span aria-hidden="true">↗</span></Link></li>
              <li><Link to="/projects/bluebell" className="hero-project-link">Bluebell <span aria-hidden="true">↗</span></Link></li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="section section-muted" id="projects" aria-labelledby="projects-title">
        <div className="container">
          <div className="section-heading">
            <h2 id="projects-title">운영과 복구를 검증한 대표 프로젝트</h2>
          </div>
          <div className="featured-project-list">
            {featuredProjects.map((project) => (
              <ProjectCard project={project} key={project.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section additional-projects" id="additional-projects" aria-labelledby="additional-projects-title">
        <div className="container">
          <div className="section-heading compact">
            <h2 id="additional-projects-title">서비스 구현과 팀 시스템 통합 경험</h2>
          </div>
          <div className="additional-project-list">
            {additionalProjects.map((project) => (
              <ProjectCard project={project} key={project.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="experience" aria-labelledby="experience-title">
        <div className="container home-info-grid">
          <div>
            <h2 id="experience-title">경력과 학력</h2>
          </div>
          <div className="timeline">
            <article>
              <span>2016.02–2020.03</span>
              <div className="timeline-content">
                <span className="timeline-category">학력</span>
                <h3>육군사관학교 전자공학과 졸업</h3>
                <p>전자공학·군사학 전공 · 공학사·군사학사 취득</p>
              </div>
            </article>
            <article>
              <span>2020.03–2025.09</span>
              <div className="timeline-content">
                <span className="timeline-category">군 경력</span>
                <h3>대한민국 육군 · 정보통신 병과 장교</h3>
                <p>예비역 중위</p>
                <p>통신작전·운용계획, 장비 점검·정비 일정 관리, 위험성평가·재난 대비 업무</p>
              </div>
            </article>
            <article>
              <span>2026.05.12–2026.12.03</span>
              <div className="timeline-content">
                <span className="timeline-category">교육</span>
                <h3>KT Cloud Infrastructure Bootcamp</h3>
                <p>과정 종료 · AWS / OpenStack / Kubernetes</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-muted" id="qualifications" aria-labelledby="qualifications-title">
        <div className="container home-info-grid">
          <div>
            <h2 id="qualifications-title">보유 자격</h2>
          </div>
          <ul className="qualification-list">
            <li><span>자격증</span><strong>컴퓨터활용능력 2급</strong></li>
            <li><span>어학</span><strong>G-TELP Level 2 · 84점</strong></li>
          </ul>
        </div>
      </section>

      <section className="section contact-section" id="contact" aria-labelledby="contact-title">
        <div className="container contact-card">
          <div>
            <h2 id="contact-title">연락처</h2>
          </div>
          <div className="contact-links">
            <a href="mailto:wkfkeha784@gmail.com"><span>Email</span><strong>wkfkeha784@gmail.com</strong></a>
            <a href="https://github.com/wkfkeha784-pixel" target="_blank" rel="noreferrer">
              <span>GitHub</span><strong>wkfkeha784-pixel ↗</strong>
            </a>
          </div>
        </div>
      </section>
        </div>
      </div>
    </div>
  )
}
