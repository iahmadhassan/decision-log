'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { BASE_PATH } from '../constants'
import { useMouseCoords } from '../hooks/use-mouse-coords'
import { useWebglEnabled } from '../hooks/use-webgl-enabled'
import { FluidDistortion } from './fluid-distortion/fluid-distortion'
import { LensMedia } from './lens-media/lens-media'
import { LiquidMedia } from './liquid-media/liquid-media'
import PlusIcon from './PlusIcon'
import { PixelMedia } from './pixel-media/pixel-media'
import { TextRoll } from './text-roll/text-roll'
import { WebglImage } from './webgl-image/webgl-image'
import { WebglText } from './webgl-text/webgl-text'
import { GooeyHoverGallery } from './gooey-hover/GooeyHoverGallery'

const images = [
    {
        src: `${BASE_PATH}/img-1.webp`,
        Media: LiquidMedia,
        title: 'liquid media',
        slug: 'liquid-media',
    },
    {
        src: `${BASE_PATH}/img-2.webp`,
        Media: PixelMedia,
        title: 'pixel media',
        slug: 'pixel-media',
    },
    { src: `${BASE_PATH}/img-3.webp`, Media: LensMedia, title: 'lens media', slug: 'lens-media' },
]

export default function HomePage() {
    const footerRef = useRef<HTMLElement>(null)
    const webglEnabled = useWebglEnabled()
    const mouseCoords = useMouseCoords()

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

                <div className='relative mx-2 flex min-h-[220px] h-[60vw] flex-col justify-between overflow-hidden py-5 text-background md:mx-[2.8vw] md:h-[30vw] md:min-h-[320px]'>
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

                    <div className='relative z-2 site-grid px-0'>
                        <motion.p className='hidden md:block col-start-3 tabular-nums'>
                            {mouseCoords}
                        </motion.p>

                        <p className='hidden md:block col-start-4 col-span-3'>
                            scroll down( &nbsp;and&nbsp; )move your mouse.
                        </p>
                    </div>

                    <div className='relative z-2 site-grid items-end px-0'>
                        <div className='hidden md:block col-start-4'>
                            <p>atelier ui (v1)</p>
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

            <GooeyHoverGallery />

            <section className='site-grid'>
                <p>
                    example( &nbsp;<span className='text-foreground-light'>three perspectives</span>
                    &nbsp; )
                </p>

                {images.map(({ src, Media, title, slug }, i) => (
                    <a
                        key={src}
                        id={i === 0 ? 'examples' : undefined}
                        href={`https://www.atelier-ui.com/en/docs/components/cursor/${slug}`}
                        target='_blank'
                        rel='noreferrer'
                        className='group block col-span-6 md:col-span-2'
                    >
                        <Media
                            webglEnabled={webglEnabled}
                            src={src}
                            alt=''
                            postProcessing={false}
                            className='w-full'
                        />
                        <p className='group-hover:bg-foreground group-hover:text-background'>
                            <span className='text-foreground-light group-hover:text-background'>
                                image {i + 1}
                            </span>
                            &nbsp; {title}
                        </p>
                    </a>
                ))}
            </section>

            <section className='relative z-1 pt-10 h-90 md:pt-20 md:h-180 flex flex-col justify-between bg-background'>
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
                <motion.div style={{ y }} className='relative py-5 min-h-[65vh] text-background'>
                    <LensMedia
                        size={0}
                        softness={1.3}
                        aberration={0.35}
                        dispersion={6}
                        refraction={0.38}
                        smoothing={9.3}
                        webglEnabled={webglEnabled}
                        postProcessing={false}
                        autoReflow
                        type='video'
                        src={`${BASE_PATH}/video-footer.mp4`}
                        className='absolute inset-0 size-full object-cover object-bottom'
                    />

                    <div className='pointer-events-none relative site-grid'>
                        <p className='col-start-1 sm:col-start-4'>
                            code &amp; design by{' '}
                            <a
                                href='https://jeremienallet.com'
                                target='_blank'
                                rel='noreferrer'
                                className='pointer-events-auto hover:bg-foreground hover:text-background'
                            >
                                jérémie nallet
                            </a>
                        </p>
                    </div>
                </motion.div>
            </footer>
        </>
    )
}
