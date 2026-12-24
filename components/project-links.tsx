import type { ProjectProps } from '@/types/types'
import { FiArrowUpRight } from 'react-icons/fi'

type ProjectLinksProps = Pick<ProjectProps, 'title' | 'liveSite' | 'liveSiteLabel' | 'seeCode' | 'videoUrl'>

export default function ProjectLinks({ title, liveSite, liveSiteLabel = 'Live site', seeCode, videoUrl }: ProjectLinksProps) {
  const links = [
    { href: liveSite, label: liveSiteLabel },
    { href: seeCode, label: 'GitHub' },
    { href: videoUrl, label: 'Demo' },
  ].filter(({ href }) => href)

  if (!links.length) return null

  return (
    <div className="flex shrink-0 flex-wrap gap-x-3 gap-y-1">
      {links.map(({ href, label }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} for ${title}`}
          className="inline-flex items-center gap-1 text-xs font-medium underline-offset-4 hover:underline focus-visible:underline"
        >
          {label}
          <FiArrowUpRight aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}
