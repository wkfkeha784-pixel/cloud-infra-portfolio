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

export function EvidenceImage({ src, alt, lazy = false }: { src: string; alt: string; lazy?: boolean }) {
  const size = dimensions[src]
  return <img className="evidence-image" src={src} alt={alt} width={size?.[0]} height={size?.[1]} loading={lazy ? 'lazy' : undefined} decoding="async" style={size ? { maxWidth: `min(100%, ${size[0]}px)` } : undefined} />
}

export function EvidenceImageLink({ src, alt }: { src: string; alt: string }) {
  const size = dimensions[src]
  return <span className="evidence-image-tools">
    {size && <span>{size[0]} × {size[1]} px</span>}
    <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`${alt} 이미지 파일 열기 (새 탭)`}>이미지 파일 열기 ↗</a>
  </span>
}
