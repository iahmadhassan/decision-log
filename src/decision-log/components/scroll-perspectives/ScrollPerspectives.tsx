'use client'

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef, type ReactNode } from 'react'

type CharacterProps = {
    char: string
    index: number
    centerIndex: number
    scrollYProgress: MotionValue<number>
}

type IconItem = {
    name: string
    icon: ReactNode
}

type IconCharacterProps = {
    item: IconItem
    index: number
    centerIndex: number
    scrollYProgress: MotionValue<number>
}

function joinClasses(...classes: Array<string | false | undefined>) {
    return classes.filter(Boolean).join(' ')
}

const CharacterV1 = ({ char, index, centerIndex, scrollYProgress }: CharacterProps) => {
    const shouldReduceMotion = useReducedMotion()
    const isSpace = char === ' '
    const distanceFromCenter = index - centerIndex

    const x = useTransform(
        scrollYProgress,
        [0, 0.5],
        [shouldReduceMotion ? 0 : distanceFromCenter * 50, 0],
    )
    const rotateX = useTransform(
        scrollYProgress,
        [0, 0.5],
        [shouldReduceMotion ? 0 : distanceFromCenter * 50, 0],
    )

    return (
        <motion.span
            className={joinClasses(
                'inline-block text-foreground',
                isSpace && 'w-3 sm:w-4 md:w-5',
            )}
            style={{
                x,
                rotateX,
            }}
        >
            {char}
        </motion.span>
    )
}

const CharacterV2 = ({ item, index, centerIndex, scrollYProgress }: IconCharacterProps) => {
    const shouldReduceMotion = useReducedMotion()
    const distanceFromCenter = index - centerIndex

    const x = useTransform(
        scrollYProgress,
        [0, 0.5],
        [shouldReduceMotion ? 0 : distanceFromCenter * 50, 0],
    )
    const scale = useTransform(scrollYProgress, [0, 0.5], [shouldReduceMotion ? 1 : 0.75, 1])
    const y = useTransform(
        scrollYProgress,
        [0, 0.5],
        [shouldReduceMotion ? 0 : Math.abs(distanceFromCenter) * 50, 0],
    )

    return (
        <motion.div
            title={item.name}
            aria-label={item.name}
            className='mx-0.5 inline-flex size-10 items-center justify-center rounded-xl border border-[#1e1d1a]/18 bg-white/55 text-foreground shadow-[0_6px_20px_rgb(23_23_23/0.06)] sm:size-12 md:mx-1 md:size-16'
            style={{
                x,
                scale,
                y,
                transformOrigin: 'center',
            }}
        >
            {item.icon}
        </motion.div>
    )
}

const CharacterV3 = ({ item, index, centerIndex, scrollYProgress }: IconCharacterProps) => {
    const shouldReduceMotion = useReducedMotion()
    const distanceFromCenter = index - centerIndex

    const x = useTransform(
        scrollYProgress,
        [0, 0.5],
        [shouldReduceMotion ? 0 : distanceFromCenter * 90, 0],
    )
    const rotate = useTransform(
        scrollYProgress,
        [0, 0.5],
        [shouldReduceMotion ? 0 : distanceFromCenter * 50, 0],
    )
    const y = useTransform(
        scrollYProgress,
        [0, 0.5],
        [shouldReduceMotion ? 0 : -Math.abs(distanceFromCenter) * 20, 0],
    )
    const scale = useTransform(scrollYProgress, [0, 0.5], [shouldReduceMotion ? 1 : 0.75, 1])

    return (
        <motion.div
            title={item.name}
            aria-label={item.name}
            className='mx-0.5 inline-flex size-10 items-center justify-center rounded-xl border border-[#1e1d1a]/18 bg-white/55 text-foreground shadow-[0_6px_20px_rgb(23_23_23/0.06)] sm:size-12 md:mx-1 md:size-16'
            style={{
                x,
                rotate,
                y,
                scale,
                transformOrigin: 'center',
            }}
        >
            {item.icon}
        </motion.div>
    )
}

const STACK_ICONS: IconItem[] = [
    {
        name: 'Discord',
        icon: (
            <svg viewBox='0 0 24 24' fill='none' className='size-5 md:size-7' aria-hidden='true'>
                <path
                    d='M19.2 6.4A15.8 15.8 0 0 0 15.3 5l-.5 1a14.4 14.4 0 0 0-5.6 0l-.5-1A15.8 15.8 0 0 0 4.8 6.4C2.4 10 1.7 13.5 2 17a16 16 0 0 0 4.9 2.5l1-1.6a10 10 0 0 1-1.6-.8l.4-.3a11.3 11.3 0 0 0 10.6 0l.4.3a10 10 0 0 1-1.6.8l1 1.6A16 16 0 0 0 22 17c.4-4-.7-7.4-2.8-10.6Z'
                    stroke='currentColor'
                    strokeWidth='1.6'
                    strokeLinejoin='round'
                />
                <circle cx='9.3' cy='12.8' r='1.2' fill='currentColor' />
                <circle cx='14.7' cy='12.8' r='1.2' fill='currentColor' />
            </svg>
        ),
    },
    {
        name: 'Figma',
        icon: (
            <svg viewBox='0 0 24 24' fill='none' className='size-5 md:size-7' aria-hidden='true'>
                <path
                    d='M9 3h3v6H9a3 3 0 1 1 0-6Zm3 0h3a3 3 0 1 1 0 6h-3V3ZM9 9h3v6H9a3 3 0 1 1 0-6Zm0 6h3v3a3 3 0 1 1-3-3Zm6-6a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z'
                    stroke='currentColor'
                    strokeWidth='1.6'
                    strokeLinejoin='round'
                />
            </svg>
        ),
    },
    {
        name: 'Framer',
        icon: (
            <svg viewBox='0 0 24 24' fill='none' className='size-5 md:size-7' aria-hidden='true'>
                <path
                    d='M6 4h12v5.5H12L6 4Zm0 5.5h6l6 5.5H6V9.5Zm0 5.5h6v5.5L6 15Z'
                    stroke='currentColor'
                    strokeWidth='1.6'
                    strokeLinejoin='round'
                />
            </svg>
        ),
    },
    {
        name: 'GitHub',
        icon: (
            <svg viewBox='0 0 24 24' fill='none' className='size-5 md:size-7' aria-hidden='true'>
                <path
                    d='M9 19c-4 1.2-4-2-6-2.5m12 4.5v-3.2a2.8 2.8 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.3 1.2a11.4 11.4 0 0 0-6 0C6.7 3 5.7 3.2 5.7 3.2a4.3 4.3 0 0 0-.1 3.2A4.7 4.7 0 0 0 4.3 9.6c0 4.7 2.8 5.7 5.5 6a2.8 2.8 0 0 0-.8 2.2V21'
                    stroke='currentColor'
                    strokeWidth='1.6'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                />
            </svg>
        ),
    },
    {
        name: 'MongoDB',
        icon: (
            <svg viewBox='0 0 24 24' fill='none' className='size-5 md:size-7' aria-hidden='true'>
                <path
                    d='M12 3c3.5 3.6 5 6.8 5 10a5 5 0 0 1-10 0c0-3.2 1.5-6.4 5-10Zm0 7v11'
                    stroke='currentColor'
                    strokeWidth='1.6'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                />
            </svg>
        ),
    },
    {
        name: 'Notion',
        icon: (
            <svg viewBox='0 0 24 24' fill='none' className='size-5 md:size-7' aria-hidden='true'>
                <rect
                    x='4.5'
                    y='4.5'
                    width='15'
                    height='15'
                    rx='2.5'
                    stroke='currentColor'
                    strokeWidth='1.6'
                />
                <path
                    d='M8.5 16V8l7 8V8'
                    stroke='currentColor'
                    strokeWidth='1.6'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                />
            </svg>
        ),
    },
    {
        name: 'Pieces',
        icon: (
            <svg viewBox='0 0 24 24' fill='none' className='size-5 md:size-7' aria-hidden='true'>
                <path
                    d='m12 3.5 7.5 4.3v8.4L12 20.5l-7.5-4.3V7.8L12 3.5Zm0 8.5 7.5-4.2M12 12v8.5M12 12 4.5 7.8'
                    stroke='currentColor'
                    strokeWidth='1.6'
                    strokeLinejoin='round'
                />
            </svg>
        ),
    },
    {
        name: 'Postman',
        icon: (
            <svg viewBox='0 0 24 24' fill='none' className='size-5 md:size-7' aria-hidden='true'>
                <circle cx='12' cy='12' r='8.5' stroke='currentColor' strokeWidth='1.6' />
                <path
                    d='m14.8 9.2-4.8 2 2 2.8 2.8-4.8Z'
                    stroke='currentColor'
                    strokeWidth='1.6'
                    strokeLinejoin='round'
                />
            </svg>
        ),
    },
    {
        name: 'VS Code',
        icon: (
            <svg viewBox='0 0 24 24' fill='none' className='size-5 md:size-7' aria-hidden='true'>
                <path
                    d='M16.5 4 20 5.7v12.6L16.5 20l-9-8 9-8ZM4 8.5 7.5 12 4 15.5l1.5 1.3 4.5-4.8-4.5-4.8L4 8.5Z'
                    stroke='currentColor'
                    strokeWidth='1.6'
                    strokeLinejoin='round'
                />
            </svg>
        ),
    },
]

const Bracket = ({ className }: { className: string }) => {
    return (
        <svg
            xmlns='http://www.w3.org/2000/svg'
            fill='none'
            viewBox='0 0 27 78'
            className={className}
            aria-hidden='true'
        >
            <path
                fill='currentColor'
                d='M26.52 77.21h-5.75c-6.83 0-12.38-5.56-12.38-12.38V48.38C8.39 43.76 4.63 40 .01 40v-4c4.62 0 8.38-3.76 8.38-8.38V12.4C8.38 5.56 13.94 0 20.77 0h5.75v4h-5.75c-4.62 0-8.38 3.76-8.38 8.38V27.6c0 4.34-2.25 8.17-5.64 10.38 3.39 2.21 5.64 6.04 5.64 10.38v16.45c0 4.62 3.76 8.38 8.38 8.38h5.75v4.02Z'
            />
        </svg>
    )
}

const ScrollPerspectives = () => {
    const targetRef = useRef<HTMLDivElement | null>(null)
    const targetRef2 = useRef<HTMLDivElement | null>(null)
    const targetRef3 = useRef<HTMLDivElement | null>(null)

    const { scrollYProgress } = useScroll({
        target: targetRef,
    })
    const { scrollYProgress: scrollYProgress2 } = useScroll({
        target: targetRef2,
    })
    const { scrollYProgress: scrollYProgress3 } = useScroll({
        target: targetRef3,
    })

    const text = 'three perspectives'
    const characters = text.split('')
    const centerIndex = Math.floor(characters.length / 2)
    const iconCenterIndex = Math.floor(STACK_ICONS.length / 2)

    return (
        <section id='examples' className='relative w-full bg-background text-foreground'>
            <div className='site-grid mx-2 pt-4 md:mx-[2.8vw] md:pt-8'>
                <p className='col-span-6'>
                    example( &nbsp;<span className='text-foreground-light'>three perspectives</span>
                    &nbsp; )
                </p>
            </div>

            <div className='pointer-events-none relative z-10 mt-10 grid content-start justify-items-center gap-6 text-center text-foreground'>
                <span className="relative max-w-[12ch] whitespace-normal text-xs font-medium uppercase leading-tight tracking-[0.02em] text-[#6f685c] after:absolute after:left-1/2 after:top-full after:mt-3 after:h-16 after:w-px after:-translate-x-1/2 after:bg-gradient-to-b after:from-background after:to-foreground after:content-['']">
                    Scroll to see more
                </span>
            </div>

            <div
                ref={targetRef}
                className='relative box-border flex h-[170vh] items-center justify-center gap-[2vw] overflow-hidden bg-background p-[2vw]'
            >
                <div
                    className='font-sans w-full max-w-4xl text-center text-4xl font-bold uppercase tracking-[-0.04em] text-foreground sm:text-6xl md:text-7xl'
                    style={{
                        perspective: '500px',
                    }}
                >
                    {characters.map((char, index) => (
                        <CharacterV1
                            key={`${char}-${index}`}
                            char={char}
                            index={index}
                            centerIndex={centerIndex}
                            scrollYProgress={scrollYProgress}
                        />
                    ))}
                </div>
            </div>

            <div
                ref={targetRef2}
                className='relative -mt-[75vh] box-border flex h-[170vh] flex-col items-center justify-center gap-8 overflow-hidden bg-background p-[2vw]'
            >
                <p className='font-sans flex items-center justify-center gap-3 whitespace-normal text-center text-lg font-bold uppercase tracking-[-0.02em] text-foreground md:text-2xl'>
                    <Bracket className='h-10 shrink-0 text-foreground md:h-12' />
                    <span className='font-sans font-bold'>integrate with your fav tech stack</span>
                    <Bracket className='h-10 shrink-0 scale-x-[-1] text-foreground md:h-12' />
                </p>
                <div className='font-sans w-full max-w-4xl text-center text-6xl font-bold uppercase tracking-tighter text-foreground'>
                    {STACK_ICONS.map((item, index) => (
                        <CharacterV2
                            key={item.name}
                            item={item}
                            index={index}
                            centerIndex={iconCenterIndex}
                            scrollYProgress={scrollYProgress2}
                        />
                    ))}
                </div>
            </div>

            <div
                ref={targetRef3}
                className='relative -mt-[70vh] box-border flex h-[170vh] flex-col items-center justify-center gap-8 overflow-hidden bg-background p-[2vw]'
            >
                <p className='font-sans flex items-center justify-center gap-3 whitespace-normal text-center text-lg font-bold uppercase tracking-[-0.02em] text-foreground md:text-2xl'>
                    <Bracket className='h-10 shrink-0 text-foreground md:h-12' />
                    <span className='font-sans font-bold'>integrate with your fav tech stack</span>
                    <Bracket className='h-10 shrink-0 scale-x-[-1] text-foreground md:h-12' />
                </p>
                <div
                    className='font-sans w-full max-w-4xl text-center text-6xl font-bold uppercase tracking-tighter text-foreground'
                    style={{
                        perspective: '500px',
                    }}
                >
                    {STACK_ICONS.map((item, index) => (
                        <CharacterV3
                            key={item.name}
                            item={item}
                            index={index}
                            centerIndex={iconCenterIndex}
                            scrollYProgress={scrollYProgress3}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export { CharacterV1, CharacterV2, CharacterV3, ScrollPerspectives, ScrollPerspectives as Skiper31 }
