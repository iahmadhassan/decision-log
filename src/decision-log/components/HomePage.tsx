'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useLenis } from 'lenis/react'
import { useRef } from 'react'
import { BASE_PATH } from '../constants'
import { useWebglEnabled } from '../hooks/use-webgl-enabled'
import { FluidDistortion } from './fluid-distortion/fluid-distortion'
import PlusIcon from './PlusIcon'
import { TextRoll } from './text-roll/text-roll'
import { WebglImage } from './webgl-image/webgl-image'
import { WebglText } from './webgl-text/webgl-text'
import { GooeyHoverGallery } from './gooey-hover/GooeyHoverGallery'
import { TrustedByCarousel } from './trusted-by/TrustedByCarousel'
import { PricingSection } from './pricing/PricingSection'
import { LetsConnectSection } from './lets-connect/LetsConnectSection'

const FOOTER_SECTION_LINKS = [
    { href: '#top', label: 'homepage' },
    { href: '#reasoning', label: 'the reasoning' },
    { href: '#examples', label: 'trusted by' },
    { href: '#pricing', label: 'pricing' },
    { href: '#connect', label: "let's connect" },
]

export default function HomePage({ onTryDemo }: { onTryDemo?: () => void }) {
    const footerRef = useRef<HTMLElement>(null)
    const webglEnabled = useWebglEnabled()
    const lenis = useLenis()

    function scrollToSection(href: string) {
        if (window.location.hash !== href) window.location.hash = href
        if (lenis) {
            lenis.scrollTo(href, { duration: 1.1, force: true })
        } else {
            document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' })
        }
    }

    const { scrollYProgress } = useScroll({
        target: footerRef,
        offset: ['start end', 'end end'],
    })

    const y = useTransform(scrollYProgress, [0, 1], ['-50%', '0%'])

    return (
        <>
            {webglEnabled && (
                <FluidDistortion
                    blend={0}
                    intensity={0}
                    distortion={0.9}
                    force={1.7}
                    radius={0.3}
                    curl={5}
                    swirl={3}
                    densityDissipation={0.91}
                />
            )}

            <header id='top' className='pt-[86px]'>
                <div className='site-grid mx-2 mb-5 px-0 text-[9px] font-medium leading-[1.25] tracking-[0.02em] text-[#6f685c] md:mx-[2.8vw] md:mb-4 md:text-[11px]'>
                    <p className='col-span-2 whitespace-normal'>
                        <a
                            href='#/case-study'
                            aria-label='Read how I made Decision Log'
                            className='text-inherit no-underline hover:underline focus-visible:outline-1 focus-visible:outline-offset-2'
                        >
                            decision log ↗
                            <br />
                            how I made it
                        </a>
                    </p>
                    <p className='col-span-2 col-start-3 whitespace-normal'>
                        a record of reasons
                        <br />
                        behind our product decisions
                    </p>
                    <p className='col-span-2 col-start-5 whitespace-normal text-right'>
                        <a
                            href='#/prompts'
                            aria-label='Read the prompts I used to create Decision Log'
                            className='text-inherit no-underline hover:underline focus-visible:outline-1 focus-visible:outline-offset-2'
                        >
                            keep the context.
                            <br />
                            skip the repeat debate →
                        </a>
                    </p>
                </div>

                <div className='landing-hero relative mx-2 flex min-h-[220px] h-[60vw] flex-col justify-end overflow-hidden py-5 text-background md:mx-[2.8vw] md:h-[30vw] md:min-h-[320px]'>
                    <WebglImage
                        webglEnabled={webglEnabled}
                        src={`${BASE_PATH}/img-cover.webp`}
                        alt=''
                        className='absolute inset-0 size-full object-cover'
                    />

                    <div className='pointer-events-none absolute inset-0 z-2 flex items-center justify-center leading-none text-background'>
                        <WebglText
                            webglEnabled={webglEnabled}
                            zIndex={1}
                            render={
                                <span className='font-script absolute left-[8vw] z-1 text-[26vw] md:top-[2vw] md:text-[17vw]' />
                            }
                        >
                            D
                        </WebglText>
                        <WebglText
                            webglEnabled={webglEnabled}
                            zIndex={1}
                            render={<span className='relative text-[14vw] tracking-[-0.08em]' />}
                        >
                            ECISION LOG
                        </WebglText>
                    </div>

                    <div className='relative z-2 site-grid items-end px-0'>
                        <div className='hidden md:block col-start-4'>
                            <p>Decision Log</p>
                            <p>move your mouse around</p>
                        </div>

                        <p className='col-start-6 pr-2 text-right'>&copy;2026</p>
                    </div>
                </div>

            </header>

            <div className='site-grid mx-2 mt-3 mb-10 px-0 md:mx-[2.8vw] md:mt-3'>
                <div className='col-span-6 md:col-span-3'>
                    <p>decision log</p>
                    <p>2026</p>
                </div>

                <div className='col-span-6 md:col-span-2'>
                    <p className='text-foreground-light'>process</p>
                    <p
                        id='reasoning'
                        className='text-[16px] leading-[1.1] whitespace-normal'
                    >
                        Process is more important than outcome. When the outcome drives the process
                        we will only ever go to where we've already been.
                    </p>
                </div>

                <div className='col-span-6 md:col-span-1'>
                    <p className='text-foreground-light'>outcome</p>
                    <p className='text-[16px] leading-[1.1] whitespace-normal'>
                        If process drives outcome we may not know where we're going, but we will know
                        we want to be there.
                    </p>
                    <p className='mt-3 text-[12px]'>Bruce Mau</p>
                </div>
            </div>

            <TrustedByCarousel />

            <GooeyHoverGallery />

            <PricingSection onTryDemo={onTryDemo} />

            <LetsConnectSection onTryDemo={onTryDemo} />

            <section className='relative z-1 flex flex-col justify-between gap-10 bg-background pt-6 pb-2 md:gap-14 md:pt-8 md:pb-3'>
                <div className='site-grid'>
                    <PlusIcon className='col-start-3' />
                    <PlusIcon className='col-start-6 md:col-start-5 justify-self-end' />
                </div>

                <div className='flex justify-between tracking-[-0.08em] leading-none text-[12vw]'>
                    <TextRoll stagger={0.05}>DECISION</TextRoll>
                    <TextRoll stagger={0.05} render={<span className='relative -left-5' />}>
                        LOG
                    </TextRoll>
                </div>
            </section>

            <footer ref={footerRef} className='overflow-hidden'>
                <motion.div
                    style={{ y }}
                    className='relative flex min-h-[65vh] flex-col justify-between px-2 py-7 text-background md:px-[2.8vw] md:py-10'
                >
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload='metadata'
                        aria-hidden='true'
                        src={`${BASE_PATH}/video-footer.mp4`}
                        className='pointer-events-none absolute inset-0 size-full object-cover object-bottom'
                    />
                    <div
                        aria-hidden='true'
                        className='pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/60'
                    />

                    <div className='site-grid relative z-1 mx-0 gap-y-8 px-0'>
                        <div className='col-span-6 md:col-span-2'>
                            <p className='text-[14px] font-bold tracking-[-0.02em]'>
                                decision log
                            </p>
                            <p className='mt-2 max-w-[26ch] whitespace-normal font-normal normal-case leading-[1.45] text-[12px] text-background/75'>
                                A calm record of reasons behind our product decisions.
                            </p>
                        </div>

                        <nav aria-label='Footer sections' className='col-span-3 md:col-span-2'>
                            <p className='mb-3 text-[11px] font-medium tracking-[0.04em] text-background/60'>
                                sections
                            </p>
                            <ul className='flex flex-col gap-2'>
                                {FOOTER_SECTION_LINKS.map((link) => (
                                    <li key={link.href}>
                                        <a
                                            href={link.href}
                                            onClick={(event) => {
                                                event.preventDefault()
                                                scrollToSection(link.href)
                                            }}
                                            className='inline-block text-[13px] font-bold tracking-[0.01em] text-background no-underline transition-opacity hover:underline focus-visible:outline-1 focus-visible:outline-offset-2'
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <nav aria-label='Footer resources' className='col-span-3 md:col-span-2'>
                            <p className='mb-3 text-[11px] font-medium tracking-[0.04em] text-background/60'>
                                explore
                            </p>
                            <ul className='flex flex-col gap-2'>
                                <li>
                                    <button
                                        type='button'
                                        onClick={() => onTryDemo?.()}
                                        className='cursor-pointer border-0 bg-transparent p-0 font-inherit text-[13px] font-bold uppercase tracking-[0.01em] text-background hover:underline focus-visible:outline-1 focus-visible:outline-offset-2'
                                    >
                                        try live demo ↗
                                    </button>
                                </li>
                                <li>
                                    <a
                                        href='#/case-study'
                                        className='inline-block text-[13px] font-bold tracking-[0.01em] text-background no-underline hover:underline focus-visible:outline-1 focus-visible:outline-offset-2'
                                    >
                                        case study ↗
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href='#/prompts'
                                        className='inline-block text-[13px] font-bold tracking-[0.01em] text-background no-underline hover:underline focus-visible:outline-1 focus-visible:outline-offset-2'
                                    >
                                        prompts ↗
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href='https://iahmadhassan.github.io'
                                        target='_blank'
                                        rel='noreferrer'
                                        className='inline-block text-[13px] font-bold tracking-[0.01em] text-background no-underline hover:underline focus-visible:outline-1 focus-visible:outline-offset-2'
                                    >
                                        ahmad hassan ↗
                                    </a>
                                </li>
                            </ul>
                        </nav>
                    </div>

                    <div className='relative z-1 mt-12 flex flex-col gap-2 border-t border-background/20 pt-4 text-[11px] font-medium tracking-[0.03em] text-background/80 sm:flex-row sm:items-center sm:justify-between'>
                        <p>
                            code &amp; design by{' '}
                            <a
                                href='https://iahmadhassan.github.io'
                                target='_blank'
                                rel='noreferrer'
                                className='text-background no-underline hover:underline focus-visible:outline-1 focus-visible:outline-offset-2'
                            >
                                Ahmad Hassan
                            </a>
                        </p>

                        <div className='flex items-center gap-5'>
                            <span>&copy;2026 decision log</span>
                            <a
                                href='#top'
                                onClick={(event) => {
                                    event.preventDefault()
                                    scrollToSection('#top')
                                }}
                                className='text-background no-underline hover:underline focus-visible:outline-1 focus-visible:outline-offset-2'
                            >
                                back to top ↑
                            </a>
                        </div>
                    </div>
                </motion.div>
            </footer>
        </>
    )
}
