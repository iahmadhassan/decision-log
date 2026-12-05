'use client'

import { useState } from 'react'

type BillingCycle = 'monthly' | 'annual'

type PricingTier = {
    index: string
    label: string
    name: string
    summary: string
    monthlyPrice: string
    annualPrice: string
    unit: string
    featured?: boolean
    features: string[]
    ctaLabel: string
    href?: string
}

const TIERS: PricingTier[] = [
    {
        index: '01',
        label: 'personal',
        name: 'Solo',
        summary: 'For individual builders keeping a clear record of key product calls.',
        monthlyPrice: '$0',
        annualPrice: '$0',
        unit: 'forever',
        features: [
            'Unlimited decision entries',
            'Full rationale & date timeline',
            'Active & superseded statuses',
            'Clean markdown portability',
        ],
        ctaLabel: 'Open workspace',
    },
    {
        index: '02',
        label: 'teams · standard',
        name: 'Studio',
        summary: 'For product & engineering teams aligning around shared reasoning.',
        monthlyPrice: '$18',
        annualPrice: '$14',
        unit: 'per seat / month',
        featured: true,
        features: [
            'Everything in Solo',
            'Shared team decision log',
            'Analytics & status distribution',
            'Linked case study views',
            'Priority onboarding support',
        ],
        ctaLabel: 'Try Studio demo',
    },
    {
        index: '03',
        label: 'enterprise',
        name: 'Organization',
        summary: 'For multi-team companies preserving institutional memory at scale.',
        monthlyPrice: 'Custom',
        annualPrice: 'Custom',
        unit: 'annual agreement',
        features: [
            'Everything in Studio',
            'Unlimited team workspaces',
            'SAML SSO & role controls',
            'Dedicated audit retention',
            'Direct architecture support',
        ],
        ctaLabel: 'Contact us ↗',
        href: 'mailto:hello@decisionlog.app?subject=Decision%20Log%20Organization',
    },
]

export function PricingSection({ onTryDemo }: { onTryDemo?: () => void }) {
    const [billing, setBilling] = useState<BillingCycle>('annual')

    return (
        <section
            id='pricing'
            aria-labelledby='pricing-heading'
            className='relative z-1 bg-background px-2 pt-8 pb-12 text-foreground md:px-[2.8vw] md:pt-12 md:pb-16'
        >
            <div className='site-grid mx-0 mb-8 px-0 md:mb-10'>
                <p className='col-span-6 pt-1 text-[11px] font-medium tracking-[0.04em] text-[#6f685c] md:col-span-2'>
                    pricing
                </p>

                <div className='col-span-6 mt-2 flex flex-col gap-5 md:col-span-4 md:mt-0 md:flex-row md:items-end md:justify-between'>
                    <div>
                        <h2
                            id='pricing-heading'
                            className='whitespace-normal font-sans text-[clamp(2rem,4vw,3.35rem)] font-bold uppercase leading-[0.95] tracking-[-0.045em] text-foreground'
                        >
                            Simple terms for lasting memory.
                        </h2>
                        <p className='mt-3 max-w-md whitespace-normal font-sans text-[14px] font-normal normal-case leading-[1.5] text-[#6f685c] md:text-[15px]'>
                            Start in seconds. Upgrade only when your team shares the record.
                        </p>
                    </div>

                    <div
                        role='group'
                        aria-label='Billing frequency'
                        className='inline-flex w-fit shrink-0 items-center rounded-full border border-[#1e1d1a]/20 bg-white/35 p-1'
                    >
                        <button
                            type='button'
                            aria-pressed={billing === 'monthly'}
                            onClick={() => setBilling('monthly')}
                            className={`cursor-pointer rounded-full px-3.5 py-1.5 font-sans text-[12px] font-semibold normal-case tracking-[-0.01em] transition-colors ${
                                billing === 'monthly'
                                    ? 'bg-[#171717] text-[#f4f2ec]'
                                    : 'text-[#6f685c] hover:text-[#171717]'
                            }`}
                        >
                            Monthly
                        </button>
                        <button
                            type='button'
                            aria-pressed={billing === 'annual'}
                            onClick={() => setBilling('annual')}
                            className={`cursor-pointer rounded-full px-3.5 py-1.5 font-sans text-[12px] font-semibold normal-case tracking-[-0.01em] transition-colors ${
                                billing === 'annual'
                                    ? 'bg-[#171717] text-[#f4f2ec]'
                                    : 'text-[#6f685c] hover:text-[#171717]'
                            }`}
                        >
                            Annual
                            <span
                                className={`ml-1.5 text-[11px] font-medium ${
                                    billing === 'annual' ? 'text-[#cb9f4d]' : 'text-[#68704c]'
                                }`}
                            >
                                −22%
                            </span>
                        </button>
                    </div>
                </div>
            </div>

            <div className='grid grid-cols-1 divide-y divide-[#1e1d1a]/15 border-y border-[#1e1d1a]/18 md:grid-cols-3 md:divide-x md:divide-y-0'>
                {TIERS.map((tier) => {
                    const price = billing === 'annual' ? tier.annualPrice : tier.monthlyPrice
                    const showBillingNote = tier.monthlyPrice !== tier.annualPrice

                    return (
                        <article
                            key={tier.index}
                            className={`flex flex-col justify-between p-6 md:p-8 lg:p-10 ${
                                tier.featured ? 'bg-[#ebe3d3]/65' : 'bg-transparent'
                            }`}
                        >
                            <div>
                                <div className='flex items-center justify-between text-[11px] font-medium tracking-[0.05em]'>
                                    <span className='tabular-nums text-[#6f685c]'>
                                        {tier.index}
                                    </span>
                                    <span
                                        className={
                                            tier.featured ? 'text-[#68704c]' : 'text-[#6f685c]'
                                        }
                                    >
                                        {tier.label}
                                    </span>
                                </div>

                                <h3 className='mt-7 font-sans text-[24px] font-bold uppercase tracking-[-0.03em] text-foreground md:text-[26px]'>
                                    {tier.name}
                                </h3>

                                <p className='mt-2 whitespace-normal font-sans text-[14px] font-normal normal-case leading-[1.45] text-[#5c564c] md:min-h-[2.8em]'>
                                    {tier.summary}
                                </p>

                                <div className='mt-7 flex items-baseline gap-2.5'>
                                    <span className='font-sans text-[42px] font-bold leading-none tracking-[-0.05em] text-foreground tabular-nums md:text-[50px]'>
                                        {price}
                                    </span>
                                    <span className='whitespace-normal font-sans text-[12px] font-medium normal-case text-[#6f685c]'>
                                        {tier.unit}
                                        {showBillingNote
                                            ? ` · ${billing === 'annual' ? 'billed annually' : 'billed monthly'}`
                                            : ''}
                                    </span>
                                </div>

                                <ul className='mt-8 space-y-2.5 border-t border-[#1e1d1a]/12 pt-6 font-sans text-[13px] font-normal normal-case leading-[1.45] text-[#3a362e]'>
                                    {tier.features.map((feature) => (
                                        <li key={feature} className='flex items-start gap-2.5'>
                                            <span
                                                aria-hidden='true'
                                                className='mt-[1px] select-none text-[#9c9484]'
                                            >
                                                —
                                            </span>
                                            <span className='whitespace-normal'>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className='mt-10 pt-2'>
                                {tier.href ? (
                                    <a
                                        href={tier.href}
                                        className='inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#1e1d1a]/24 px-5 font-sans text-[13px] font-semibold normal-case tracking-[-0.01em] text-foreground no-underline transition-colors hover:border-[#171717] hover:bg-[#171717] hover:text-[#f4f2ec] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#6f685c]'
                                    >
                                        {tier.ctaLabel}
                                    </a>
                                ) : (
                                    <button
                                        type='button'
                                        onClick={() => onTryDemo?.()}
                                        className={`inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-full px-5 font-sans text-[13px] font-semibold normal-case tracking-[-0.01em] transition-all focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#6f685c] ${
                                            tier.featured
                                                ? 'bg-[#171717] text-[#f4f2ec] hover:-translate-y-0.5 hover:bg-[#4a4945]'
                                                : 'border border-[#1e1d1a]/24 bg-transparent text-foreground hover:border-[#171717] hover:bg-[#171717] hover:text-[#f4f2ec]'
                                        }`}
                                    >
                                        {tier.ctaLabel}
                                    </button>
                                )}
                            </div>
                        </article>
                    )
                })}
            </div>

            <div className='mt-5 flex flex-col gap-2 text-[11px] font-medium normal-case tracking-[0.01em] text-[#6f685c] md:flex-row md:items-center md:justify-between'>
                <p className='whitespace-normal'>
                    Local-first workspace speed with full markdown portability across every plan.
                </p>
                <p className='whitespace-normal tabular-nums'>
                    Prices shown in USD · Cancel or export anytime
                </p>
            </div>
        </section>
    )
}
