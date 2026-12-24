export interface ProjectProps {
  title: string
  status?: string
  imgUrl?: string
  gallery?: {
    src: string
    alt: string
    label: string
  }[]
  videoUrl?: string
  preserveImageAspect?: boolean
  tech: string[]
  liveSite?: string
  liveSiteLabel?: string
  seeCode?: string
  description: string
}
