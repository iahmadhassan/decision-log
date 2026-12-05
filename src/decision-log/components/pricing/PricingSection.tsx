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
        summary: 'For individual builders keeping a private record of key calls.',
        monthlyPrice: '$0',
        annualPrice: '$0',
        unit: 'forever',
        features: [
            'Unlimited decision entries',
            'Full rationale & date timeline',
            'Active & superseded statuses',
            'Clean markdown export',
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
        unit: 'per seat / mo',
        featured: true,
        features: [
            'Everything in Solo',
            'Shared team decision log',
            'Analytics & status history',
            'Linked case study views',
            'Priority onboarding support',
        ],
        ctaLabel: 'Try Studio demo',
    },
    {
        index: '03',
        label: 'enterprise',
        name: 'Organization',
        summary: 'For multi-team companies preserving institutional memory.',
        monthlyPrice: 'Custom',
        annualPrice: 'Custom',
        unit: 'annual terms',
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

const editorialSerifStyle = {
    fontFamily: 'Georgia, "Times New Roman", serif',
} as const

export function PricingSection({ onTryDemo }: { onTryDemo?: () => void }) {
    const [billing, setBilling] = useState<BillingCycle>('annual')

    return (
        <section
            id='pricing'
            aria-labelledby='pricing-heading'
            className='relative z-1 bg-background px-2 pt-8 pb-12 text-foreground md:px-[2.8vw] md:pt-12 md:pb-16'
        >
            <div className='mb-7 flex flex-col gap-5 md:mb-9 md:flex-row md:items-end md:justify-between'>
                <div className='min-w-0'>
                    <p className='text-[11px] font-medium tracking-[0.04em] text-[#6f685c]'>
                        pricing
                    </p>
                    <h2
                        id='pricing-heading'
                        style={editorialSerifStyle}
                        className='mt-2 whitespace-normal text-[clamp(1.85rem,3.3vw,3.1rem)] font-normal uppercase leading-[0.95] tracking-[-0.05em] text-foreground md:whitespace-nowrap'
                    >
                        Simple terms for lasting memory.
                    </h2>
                </div>

                <div
                    role='group'
                    aria-label='Billing frequency'
                    className='inline-flex w-fit shrink-0 items-center rounded-full border border-[#1e1d1a]/22 bg-[rgb(244_238_227/0.8)] p-1'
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

            <div className='grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5'>
                {TIERS.map((tier) => {
                    const price = billing === 'annual' ? tier.annualPrice : tier.monthlyPrice
                    const showBillingNote = tier.monthlyPrice !== tier.annualPrice
                    const isFeatured = Boolean(tier.featured)

                    return (
                        <article
                            key={tier.index}
                            className={`flex flex-col justify-between rounded-[20px] border p-6 transition-all duration-300 md:p-7 ${
                                isFeatured
                                    ? 'border-[#1e1d1a]/34 bg-[#ebe3d3]/80 hover:-translate-y-0.5 hover:border-[#1e1d1a]/48'
                                    : 'border-[#1e1d1a]/16 bg-white/32 hover:-translate-y-0.5 hover:border-[#1e1d1a]/28 hover:bg-white/48'
                            }`}
                        >
                            <div>
                                <div className='flex items-center justify-between text-[11px] font-medium tracking-[0.04em]'>
                                    <span className='tabular-nums text-[#6f685c]'>
                                        {tier.index}
                                    </span>
                                    <span
                                        className={
                                            isFeatured ? 'text-[#68704c]' : 'text-[#6f685c]'
                                        }
                                    >
                                        {tier.label}
                                    </span>
                                </div>

                                <h3
                                    style={editorialSerifStyle}
                                    className='mt-5 text-[28px] font-normal uppercase leading-none tracking-[-0.035em] text-foreground md:text-[32px]'
                                >
                                    {tier.name}
                                </h3>

                                <p className='mt-2.5 whitespace-normal font-sans text-[13.5px] font-normal normal-case leading-[1.45] text-[#5c564c] md:min-h-[2.9em]'>
                                    {tier.summary}
                                </p>

                                <div className='mt-6 flex items-baseline gap-2.5'>
                                    <span
                                        style={editorialSerifStyle}
                                        className='text-[44px] font-normal leading-none tracking-[-0.04em] text-foreground tabular-nums md:text-[50px]'
                                    >
                                        {price}
                                    </span>
                                    <span className='whitespace-normal font-sans text-[12px] font-medium normal-case text-[#6f685c]'>
                                        {tier.unit}
                                        {showBillingNote
                                            ? ` · ${billing === 'annual' ? 'annual' : 'monthly'}`
                                            : ''}
                                    </span>
                                </div>

                                <ul className='mt-6 space-y-2 border-t border-[#1e1d1a]/12 pt-5 font-sans text-[13px] font-normal normal-case leading-[1.45] text-[#3a362e]'>
                                    {tier.features.map((feature) => (
                                        <li key={feature} className='flex items-start gap-2.5'>
                                            <span
                                                aria-hidden='true'
                                                className={`mt-[1px] select-none ${
                                                    isFeatured
                                                        ? 'text-[#68704c]'
                                                        : 'text-[#8c8475]'
                                                }`}
                                            >
                                                —
                                            </span>
                                            <span className='whitespace-normal'>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className='mt-7 pt-1'>
                                {tier.href ? (
                                    <a
                                        href={tier.href}
                                        className='inline-flex min-h-[40px] w-full items-center justify-center rounded-full border border-[#1e1d1a]/24 px-5 font-sans text-[13px] font-semibold normal-case tracking-[-0.01em] text-foreground no-underline transition-colors hover:border-[#171717] hover:bg-[#171717] hover:text-[#f4f2ec] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#6f685c]'
                                    >
                                        {tier.ctaLabel}
                                    </a>
                                ) : (
                                    <button
                                        type='button'
                                        onClick={() => onTryDemo?.()}
                                        className={`inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center rounded-full px-5 font-sans text-[13px] font-semibold normal-case tracking-[-0.01em] transition-all focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#6f685c] ${
                                            isFeatured
                                                ? 'bg-[#171717] text-[#f4f2ec] hover:bg-[#4a4945]'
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
