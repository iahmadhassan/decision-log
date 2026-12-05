'use client'

import {
    motion,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
    type MotionValue,
} from 'motion/react'
import { useRef } from 'react'

type Step = {
    number: string
    eyebrow: string
    title: string
    description: string
}

const STEPS: Step[] = [
    {
        number: '01',
        eyebrow: 'capture',
        title: 'Name what was decided',
        description:
            'Write the call, the owner, and the date in one plain sentence before the thread moves on.',
    },
    {
        number: '02',
        eyebrow: 'context',
        title: 'Record the trade-offs',
        description:
            'Note what alternatives were weighed, why this direction won, and the assumptions behind it.',
    },
    {
        number: '03',
        eyebrow: 'clarity',
        title: 'Skip the repeat debate',
        description:
            'Mark entries active or superseded so future teammates see the full context in seconds.',
    },
]

const DESKTOP_PATH =
    'M 48 16 C 48 140, 152 180, 152 310 C 152 440, 48 480, 48 604'

function StepRow({
    step,
    index,
    progress,
    shouldReduceMotion,
}: {
    step: Step
    index: number
    progress: MotionValue<number>
    shouldReduceMotion: boolean | null
}) {
    const start = index * 0.28
    const end = Math.min(1, start + 0.28)
    const opacity = useTransform(progress, [start, end], [shouldReduceMotion ? 1 : 0.38, 1])
    const y = useTransform(progress, [start, end], [shouldReduceMotion ? 0 : 18, 0])

    return (
        <motion.article
            style={{ opacity, y }}
            className='border-t border-[#1e1d1a]/15 py-9 first:border-t-0 first:pt-2 md:py-14 md:first:pt-0'
        >
            <div className='flex items-center gap-3 text-[11px] font-medium tracking-[0.06em] text-[#b87d28]'>
                <span className='tabular-nums'>{step.number}</span>
                <span aria-hidden='true' className='text-[#1e1d1a]/25'>
                    /
                </span>
                <span className='text-[#6f685c]'>{step.eyebrow}</span>
            </div>

            <h3 className='mt-3 whitespace-normal font-sans text-[clamp(1.75rem,3.6vw,3.15rem)] font-bold uppercase leading-[0.98] tracking-[-0.04em] text-foreground'>
                {step.title}
            </h3>

            <p className='mt-3 max-w-xl whitespace-normal font-sans text-[15px] font-medium normal-case leading-[1.5] text-[#5c564c] md:text-[17px]'>
                {step.description}
            </p>
        </motion.article>
    )
}

export function HowItWorksStroke() {
    const sectionRef = useRef<HTMLElement>(null)
    const stepsRef = useRef<HTMLDivElement>(null)
    const shouldReduceMotion = useReducedMotion()

    const { scrollYProgress } = useScroll({
        target: stepsRef,
        offset: ['start 0.72', 'end 0.75'],
    })

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 120,
        damping: 24,
        restDelta: 0.001,
    })

    const pathLength = useTransform(
        smoothProgress,
        [0, 1],
        [shouldReduceMotion ? 1 : 0.04, 1],
    )
    const mobileScaleY = useTransform(
        smoothProgress,
        [0, 1],
        [shouldReduceMotion ? 1 : 0.05, 1],
    )

    const node1Opacity = useTransform(smoothProgress, [0, 0.08], [0.25, 1])
    const node2Opacity = useTransform(smoothProgress, [0.42, 0.55], [0.25, 1])
    const node3Opacity = useTransform(smoothProgress, [0.85, 0.98], [0.25, 1])

    return (
        <section
            ref={sectionRef}
            aria-labelledby='how-it-works-heading'
            className='relative w-full bg-background px-2 py-10 text-foreground md:px-[2.8vw] md:py-16'
        >
            <div className='site-grid mx-0 px-0 pb-10 md:pb-14'>
                <p className='col-span-6 text-[11px] font-medium tracking-[0.04em] text-[#6f685c] md:col-span-2'>
                    how it works
                </p>

                <div className='col-span-6 mt-2 md:col-span-4 md:mt-0'>
                    <h2
                        id='how-it-works-heading'
                        className='whitespace-normal font-sans text-[clamp(2.35rem,5.5vw,5rem)] font-bold uppercase leading-[0.94] tracking-[-0.045em] text-foreground'
                    >
                        Written down in a minute.
                    </h2>
                    <p className='mt-4 max-w-xl whitespace-normal font-sans text-[15px] font-medium normal-case leading-[1.45] text-[#6f685c] md:text-[17px]'>
                        Three deliberate steps that preserve why a decision was made before the context
                        fades.
                    </p>
                </div>
            </div>

            <div ref={stepsRef} className='site-grid relative mx-0 px-0'>
                {/* Desktop scroll-traced curve in its own dedicated left lane */}
                <div className='hidden md:col-span-2 md:flex md:justify-start' aria-hidden='true'>
                    <div className='sticky top-24 h-[min(70vh,580px)] w-full max-w-[220px]'>
                        <svg
                            viewBox='0 0 200 620'
                            fill='none'
                            className='h-full w-full overflow-visible'
                            preserveAspectRatio='xMidYMid meet'
                        >
                            <path
                                d={DESKTOP_PATH}
                                stroke='rgb(30 29 26 / 12%)'
                                strokeWidth='2.5'
                                strokeLinecap='round'
                            />
                            <motion.path
                                d={DESKTOP_PATH}
                                stroke='#b87d28'
                                strokeWidth='3'
                                strokeLinecap='round'
                                style={{ pathLength }}
                            />
                            <motion.circle
                                cx='48'
                                cy='16'
                                r='5.5'
                                fill='#b87d28'
                                style={{ opacity: shouldReduceMotion ? 1 : node1Opacity }}
                            />
                            <motion.circle
                                cx='152'
                                cy='310'
                                r='5.5'
                                fill='#b87d28'
                                style={{ opacity: shouldReduceMotion ? 1 : node2Opacity }}
                            />
                            <motion.circle
                                cx='48'
                                cy='604'
                                r='5.5'
                                fill='#b87d28'
                                style={{ opacity: shouldReduceMotion ? 1 : node3Opacity }}
                            />
                        </svg>
                    </div>
                </div>

                {/* Mobile vertical scroll-traced accent line */}
                <div className='relative col-span-6 pl-6 md:col-span-4 md:pl-0'>
                    <div
                        className='pointer-events-none absolute top-3 bottom-6 left-1 w-[2px] bg-[#1e1d1a]/12 md:hidden'
                        aria-hidden='true'
                    >
                        <motion.span
                            className='block h-full w-full origin-top bg-[#b87d28]'
                            style={{ scaleY: mobileScaleY }}
                        />
                    </div>

                    <div>
                        {STEPS.map((step, index) => (
                            <StepRow
                                key={step.number}
                                step={step}
                                index={index}
                                progress={smoothProgress}
                                shouldReduceMotion={shouldReduceMotion}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
