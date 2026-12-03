import { EvidenceImage, EvidenceImageLink } from './EvidenceImage'

type Props = {
  src: string
  alt: string
  caption: string
  compact?: boolean
}

export default function VideoStill({ src, alt, caption, compact = false }: Props) {
  return (
    <figure className={`project-video-figure${compact ? ' project-video-figure-compact' : ''}`}>
      <EvidenceImage src={src} alt={alt} lazy />
      <figcaption>{caption}<EvidenceImageLink src={src} alt={alt} /></figcaption>
    </figure>
  )
}
