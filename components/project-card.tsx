'use client'

import type { ProjectProps } from '@/types/types'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiPlay, FiX } from 'react-icons/fi'
import ProjectLinks from './project-links'

export default function ProjectCard({
  title,
  description,
  tech,
  seeCode,
  liveSite,
  liveSiteLabel,
  imgUrl,
  gallery,
  videoUrl,
  preserveImageAspect,
  status,
}: ProjectProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const images = gallery?.length
    ? gallery
    : imgUrl
      ? [{ src: imgUrl, alt: `${title} project preview`, label: title }]
      : []
  const cover = images[0]
  const activeImage = images[activeImageIndex]
  const hasGallery = !videoUrl && images.length > 1

  useEffect(() => {
    if (!isPreviewOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isPreviewOpen])

  const changeImage = (offset: number) => {
    setActiveImageIndex((current) => (current + offset + images.length) % images.length)
  }

  return (
    <article className="flex flex-col gap-3">
      {(cover || videoUrl) && (
        <button
          type="button"
          aria-label={`Open ${title} ${videoUrl ? 'demo' : 'preview'}`}
          aria-haspopup="dialog"
          className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-lg border border-border bg-card text-foreground outline-offset-4 transition-colors hover:border-foreground/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-foreground"
          onClick={() => {
            dialogRef.current?.showModal()
            setIsPreviewOpen(true)
          }}
        >
          {cover && (
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              className={preserveImageAspect ? 'object-cover object-top' : 'object-cover'}
              sizes="(min-width: 768px) 348px, (min-width: 640px) 45vw, 100vw"
            />
          )}
          <span aria-hidden="true" className="absolute bottom-2 right-2 rounded-md bg-black/70 p-2 text-white group-hover:bg-black">
            {videoUrl ? <FiPlay size={14} /> : <FiMaximize2 size={14} />}
          </span>
        </button>
      )}

      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <h2 className="text-lg font-semibold leading-tight tracking-tight">{title}</h2>
        {status && <span className="text-xs text-foreground/65">{status}</span>}
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      <p className="text-xs text-foreground/65">{tech.join(' · ')}</p>
      <ProjectLinks title={title} seeCode={seeCode} liveSite={liveSite} liveSiteLabel={liveSiteLabel} />

      {(cover || videoUrl) && (
        <dialog
          ref={dialogRef}
          aria-label={`${title} preview`}
          className="fixed inset-0 m-auto h-[85vh] max-h-none w-11/12 max-w-6xl overflow-hidden rounded-lg bg-black p-0 text-white shadow-2xl backdrop:bg-black/80"
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close()
          }}
          onClose={() => {
            setIsPreviewOpen(false)
            setActiveImageIndex(0)
          }}
          onKeyDown={(event) => {
            if (!hasGallery) return
            if (event.key === 'ArrowLeft') changeImage(-1)
            if (event.key === 'ArrowRight') changeImage(1)
          }}
        >
          <div className="relative h-full w-full">
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => dialogRef.current?.close()}
              className="absolute right-3 top-3 z-10 rounded-full bg-black/70 p-3 hover:bg-black"
            >
              <FiX aria-hidden="true" size={18} />
            </button>
            {isPreviewOpen &&
              (videoUrl ? (
                <video
                  src={videoUrl}
                  poster={cover?.src}
                  aria-label={`${title} demo`}
                  muted
                  playsInline
                  controls
                  preload="none"
                  className="h-full w-full object-contain"
                />
              ) : (
                activeImage && <Image src={activeImage.src} alt={activeImage.alt} fill className="object-contain" sizes="100vw" />
              ))}
            {hasGallery && (
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/80 p-1">
                <button
                  type="button"
                  aria-label="Previous screenshot"
                  onClick={() => changeImage(-1)}
                  className="rounded-full p-2 hover:bg-white/15"
                >
                  <FiChevronLeft aria-hidden="true" />
                </button>
                <span className="whitespace-nowrap px-1 text-xs" aria-live="polite">
                  {activeImage.label} {activeImageIndex + 1}/{images.length}
                </span>
                <button
                  type="button"
                  aria-label="Next screenshot"
                  onClick={() => changeImage(1)}
                  className="rounded-full p-2 hover:bg-white/15"
                >
                  <FiChevronRight aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </dialog>
      )}
    </article>
  )
}
