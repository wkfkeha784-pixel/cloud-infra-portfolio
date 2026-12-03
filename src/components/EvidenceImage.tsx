// Intrinsic sizes verified from the published WebP headers and embedded raster SVGs.
// A vector wrapper does not make its embedded bitmap high-resolution.
const dimensions: Record<string, readonly [number, number]> = {
  '/evidence/video/durian-service.webp': [1528, 978],
  '/evidence/video/durian-monitoring.webp': [1581, 912],
  '/evidence/video/bluebell-service.webp': [1490, 875],
  '/evidence/video/bluebell-target-healthy.webp': [1653, 220],
  '/evidence/video/bluebell-monitoring.webp': [1595, 870],
  '/evidence/bluebell/monitoring-restored.svg': [320, 154],
  '/evidence/bluebell/replacement-target-healthy.svg': [240, 114],
  '/evidence/bluebell/web-was-target-healthy.svg': [640, 103],
}

// Select complete panels from already-public screenshots, without changing the source bytes.
const selectedPanels: Record<string, { path: string; width: number; height: number }> = {
  "/evidence/video/durian-monitoring.webp": {
    "path": "/evidence/video/durian-kafka-panel.svg",
    "width": 1032,
    "height": 378
  },
  "/evidence/video/durian-service.webp": {
    "path": "/evidence/video/durian-admission-panel.svg",
    "width": 1528,
    "height": 655
  },
  "/evidence/video/bluebell-monitoring.webp": {
    "path": "/evidence/video/bluebell-cpu-memory-panel.svg",
    "width": 1455,
    "height": 299
  },
  "/evidence/video/bluebell-service.webp": {
    "path": "/evidence/video/bluebell-message-panel.svg",
    "width": 714,
    "height": 280
  }
}

export function EvidenceImage({ src, alt, lazy = false }: { src: string; alt: string; lazy?: boolean }) {
  const panel = selectedPanels[src]
  const size = panel ? [panel.width, panel.height] : dimensions[src]
  return <img className="evidence-image" src={panel?.path ?? src} data-source-image={src} alt={alt} width={size?.[0]} height={size?.[1]} loading={lazy ? 'lazy' : undefined} decoding="async" style={size ? { maxWidth: `min(100%, ${size[0]}px)` } : undefined} />
}

export function EvidenceImageLink({ src, alt }: { src: string; alt: string }) {
  const panel = selectedPanels[src]
  const size = panel ? [panel.width, panel.height] : dimensions[src]
  return <span className="evidence-image-tools">
    {size && <span>{size[0]} × {size[1]} px{panel ? " · 선택 영역" : ""}</span>}
    {panel && <a className="evidence-panel-link" href={panel.path} target="_blank" rel="noopener noreferrer" aria-label={`${alt} 선택 영역 크게 보기 (새 탭)`}>크게 보기 ↗</a>}
    <a className="evidence-original-link" href={src} target="_blank" rel="noopener noreferrer" aria-label={`${alt} 이미지 파일 열기 (새 탭)`}>원본 보기 ↗</a>
  </span>
}
