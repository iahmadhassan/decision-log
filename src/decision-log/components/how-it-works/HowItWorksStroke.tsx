'use client'

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'

type Step = {
    number: string
    eyebrow: string
    title: string
    description: string
    align: 'left' | 'right'
}

const STEPS: Step[] = [
    {
        number: '01',
        eyebrow: 'capture',
        title: 'Name what was decided',
        description:
            'Write the call, the owner, and the date in one plain sentence before the meeting moves on.',
        align: 'left',
    },
    {
        number: '02',
        eyebrow: 'context',
        title: 'Lock in the reasoning',
        description:
            'Capture the trade-offs considered, why this direction won, and the assumptions behind it.',
        align: 'right',
    },
    {
        number: '03',
        eyebrow: 'clarity',
        title: 'Skip the repeat debate',
        description:
            'Keep every status active or superseded so any teammate can trace the history in seconds.',
        align: 'left',
    },
]

const LinePath = ({
    className,
    scrollYProgress,
}: {
    className: string
    scrollYProgress: MotionValue<number>
}) => {
    const shouldReduceMotion = useReducedMotion()
    const pathLength = useTransform(scrollYProgress, [0, 1], [shouldReduceMotion ? 1 : 0.14, 1])

    return (
        <svg
            viewBox='0 0 1278 2319'
            fill='none'
            overflow='visible'
            xmlns='http://www.w3.org/2000/svg'
            className={className}
            aria-hidden='true'
        >
            <motion.path
                d='M876.605 394.131C788.982 335.917 696.198 358.139 691.836 416.303C685.453 501.424 853.722 498.43 941.95 409.714C1016.1 335.156 1008.64 186.907 906.167 142.846C807.014 100.212 712.699 198.494 789.049 245.127C889.053 306.207 986.062 116.979 840.548 43.3233C743.932 -5.58141 678.027 57.1682 672.279 112.188C666.53 167.208 712.538 172.943 736.353 163.088C760.167 153.234 764.14 120.924 746.651 93.3868C717.461 47.4252 638.894 77.8642 601.018 116.979C568.164 150.908 557 201.079 576.467 246.924C593.342 286.664 630.24 310.55 671.68 302.614C756.114 286.446 729.747 206.546 681.86 186.442C630.54 164.898 492 209.318 495.026 287.644C496.837 334.494 518.402 366.466 582.455 367.287C680.013 368.538 771.538 299.456 898.634 292.434C1007.02 286.446 1192.67 309.384 1242.36 382.258C1266.99 418.39 1273.65 443.108 1247.75 474.477C1217.32 511.33 1149.4 511.259 1096.84 466.093C1044.29 420.928 1029.14 380.576 1033.97 324.172C1038.31 273.428 1069.55 228.986 1117.2 216.384C1152.2 207.128 1188.29 213.629 1194.45 245.127C1201.49 281.062 1132.22 280.104 1100.44 272.673C1065.32 264.464 1044.22 234.837 1032.77 201.413C1019.29 162.061 1029.71 131.126 1056.44 100.965C1086.19 67.4032 1143.96 54.5526 1175.78 86.1513C1207.02 117.17 1186.81 143.379 1156.22 166.691C1112.57 199.959 1052.57 186.238 999.784 155.164C957.312 130.164 899.171 63.7054 931.284 26.3214C952.068 2.12513 996.288 3.87363 1007.22 43.58C1018.15 83.2749 1003.56 122.644 975.969 163.376C948.377 204.107 907.272 255.122 913.558 321.045C919.727 385.734 990.968 497.068 1063.84 503.35C1111.46 507.456 1166.79 511.984 1175.68 464.527C1191.52 379.956 1101.26 334.985 1030.29 377.017C971.109 412.064 956.297 483.647 953.797 561.655C947.587 755.413 1197.56 941.828 936.039 1140.66C745.771 1285.32 321.926 950.737 134.536 1202.19C-6.68295 1391.68 -53.4837 1655.38 131.935 1760.5C478.381 1956.91 1124.19 1515 1201.28 1997.83C1273.66 2451.23 100.805 1864.7 303.794 2668.89'
                stroke='#68704c'
                strokeOpacity={0.38}
                strokeWidth='18'
                strokeLinecap='round'
                style={{ pathLength }}
            />
        </svg>
    )
}

export function HowItWorksStroke() {
    const sectionRef = useRef<HTMLElement>(null)
    const shouldReduceMotion = useReducedMotion()

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start 0.8', 'end 0.85'],
    })

    return (
        <section
            ref={sectionRef}
            aria-labelledby='how-it-works-heading'
            className='relative w-full overflow-hidden bg-background px-2 pt-8 pb-12 text-foreground md:px-[2.8vw] md:pt-12 md:pb-16'
        >
            <LinePath
                className='pointer-events-none absolute left-1/2 top-4 z-0 h-[105%] w-[1180px] max-w-none -translate-x-1/2 md:w-[1278px]'
                scrollYProgress={scrollYProgress}
            />

            <div className='relative z-10 mx-auto flex w-full max-w-6xl flex-col'>
                <div className='max-w-4xl'>
                    <p className='text-[11px] font-medium tracking-[0.04em] text-[#6f685c]'>
                        how it works
                    </p>
                    <h2
                        id='how-it-works-heading'
                        className='mt-3 whitespace-normal font-sans text-[clamp(2.6rem,7vw,6.25rem)] font-bold uppercase leading-[0.94] tracking-[-0.05em] text-foreground'
                    >
                        Written down in a minute.
                    </h2>
                    <p className='mt-4 max-w-xl whitespace-normal font-sans text-base font-medium normal-case leading-snug text-[#6f685c] md:text-xl'>
                        Scroll to trace the three-step rhythm behind every lasting decision.
                    </p>
                </div>

                <div className='mt-16 flex flex-col gap-20 md:mt-24 md:gap-28'>
                    {STEPS.map((step) => {
                        const isRight = step.align === 'right'
                        return (
                            <motion.article
                                key={step.number}
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 36 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.45 }}
                                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                                className={`max-w-2xl rounded-2xl bg-background/85 p-5 backdrop-blur-[2px] md:p-7 ${
                                    isRight ? 'md:self-end md:text-right' : 'md:self-start'
                                }`}
                            >
                                <div
                                    className={`flex items-center gap-3 text-[11px] font-medium tracking-[0.06em] text-[#68704c] ${
                                        isRight ? 'md:justify-end' : ''
                                    }`}
                                >
                                    <span>{step.number}</span>
                                    <span aria-hidden='true'>/</span>
                                    <span>{step.eyebrow}</span>
                                </div>
                                <h3 className='mt-3 whitespace-normal font-sans text-[clamp(2rem,4.6vw,4rem)] font-bold uppercase leading-[0.96] tracking-[-0.045em] text-foreground'>
                                    {step.title}
                                </h3>
                                <p
                                    className={`mt-3 max-w-lg whitespace-normal font-sans text-[15px] font-medium normal-case leading-relaxed text-[#4f4a41] md:text-[17px] ${
                                        isRight ? 'md:ml-auto' : ''
                                    }`}
                                >
                                    {step.description}
                                </p>
                            </motion.article>
                        )
                    })}
                </div>

                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className='mt-20 rounded-3xl bg-[#171717] px-6 py-8 text-background md:mt-24 md:px-10 md:py-10'
                >
                    <p className='whitespace-normal font-sans text-[clamp(2.25rem,6.5vw,5.5rem)] font-bold uppercase leading-[0.92] tracking-[-0.055em]'>
                        Written in a minute. Useful for years.
                    </p>
                    <div className='mt-8 flex flex-col gap-4 border-t border-background/15 pt-5 text-[11px] font-medium tracking-[0.04em] text-background/75 md:flex-row md:items-center md:justify-between'>
                        <p className='whitespace-normal'>decision log — calm institutional memory</p>
                        <p className='whitespace-normal'>capture once · revisit anytime</p>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
