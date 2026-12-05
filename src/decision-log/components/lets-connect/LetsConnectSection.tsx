'use client'

import { BASE_PATH } from '../../constants'

export function LetsConnectSection({ onTryDemo }: { onTryDemo?: () => void }) {
    return (
        <section
            id='connect'
            aria-labelledby='connect-heading'
            className='relative z-1 bg-background pt-10 pb-4 text-foreground md:pt-14 md:pb-6'
        >
            <div className='site-grid mx-2 items-start gap-y-6 px-0 md:mx-[2.8vw]'>
                <div className='col-span-6 flex items-center gap-3 md:col-span-2'>
                    <div className='size-10 shrink-0 overflow-hidden rounded-full bg-[#86907a] md:size-11'>
                        <img
                            src={`${BASE_PATH}/AhmadHassan%20(1).png`}
                            alt='Ahmad Hassan'
                            className='size-full scale-[1.08] object-cover object-top'
                        />
                    </div>
                    <div className='leading-[1.2]'>
                        <p className='text-[11px] font-medium text-foreground-light'>
                            let&apos;s connect
                        </p>
                        <p className='text-[13px] font-bold tracking-[-0.01em] text-foreground'>
                            ahmad hassan
                        </p>
                    </div>
                </div>

                <div className='col-span-6 md:col-span-4'>
                    <h2
                        id='connect-heading'
                        className='whitespace-normal font-sans text-[clamp(2.5rem,6.2vw,5.75rem)] font-bold uppercase leading-[0.88] tracking-[-0.065em] text-foreground'
                    >
                        Let&apos;s connect
                    </h2>

                    <div className='mt-7 grid grid-cols-1 gap-6 sm:grid-cols-3 md:mt-9'>
                        <div>
                            <p className='text-[12px] text-foreground-light'>email</p>
                            <a
                                href='mailto:hello@decisionlog.app?subject=Decision%20Log'
                                className='mt-1.5 inline-block whitespace-normal text-[15px] font-bold leading-[1.2] normal-case text-foreground no-underline transition-colors hover:bg-foreground hover:text-background focus-visible:outline-1 focus-visible:outline-offset-2'
                            >
                                hello@decisionlog.app ↗
                            </a>
                        </div>

                        <div>
                            <p className='text-[12px] text-foreground-light'>website</p>
                            <a
                                href='https://iahmadhassan.github.io'
                                target='_blank'
                                rel='noreferrer'
                                className='mt-1.5 inline-block whitespace-normal text-[15px] font-bold leading-[1.2] normal-case text-foreground no-underline transition-colors hover:bg-foreground hover:text-background focus-visible:outline-1 focus-visible:outline-offset-2'
                            >
                                iahmadhassan.github.io ↗
                            </a>
                        </div>

                        <div>
                            <p className='text-[12px] text-foreground-light'>workspace</p>
                            <button
                                type='button'
                                onClick={() => onTryDemo?.()}
                                className='mt-1.5 cursor-pointer border-0 bg-transparent p-0 text-left font-sans text-[15px] font-bold leading-[1.2] normal-case text-foreground transition-colors hover:bg-foreground hover:text-background focus-visible:outline-1 focus-visible:outline-offset-2'
                            >
                                Try live demo →
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
