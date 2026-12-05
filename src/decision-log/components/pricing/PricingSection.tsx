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
        label: 'teams · recommended',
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
                    <p className='text-[11px] font-medium tracking-[0.06em] text-[#6f685c]'>
                        pricing
                    </p>
                    <h2
                        id='pricing-heading'
                        className='mt-2 whitespace-normal font-sans text-[clamp(1.75rem,3vw,2.85rem)] font-bold uppercase leading-[1] tracking-[-0.045em] text-foreground md:whitespace-nowrap'
                    >
                        Simple terms for lasting memory.
                    </h2>
                </div>

                <div
                    role='group'
                    aria-label='Billing frequency'
                    className='inline-flex w-fit shrink-0 items-center rounded-full border border-[#1e1d1a]/18 bg-white/45 p-1'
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
                            className={`flex flex-col justify-between rounded-[22px] border p-6 transition-all duration-300 md:p-7 ${
                                isFeatured
                                    ? 'border-[#171717] bg-[#171717] text-[#f4eee3] shadow-[0_18px_40px_rgb(23_23_23/0.12)] hover:-translate-y-0.5'
                                    : 'border-[#1e1d1a]/15 bg-white/45 text-foreground hover:-translate-y-0.5 hover:border-[#1e1d1a]/28 hover:bg-white/65'
                            }`}
                        >
                            <div>
                                <div className='flex items-center justify-between text-[11px] font-medium tracking-[0.05em]'>
                                    <span
                                        className={`tabular-nums ${
                                            isFeatured ? 'text-[#f4eee3]/55' : 'text-[#6f685c]'
                                        }`}
                                    >
                                        {tier.index}
                                    </span>
                                    <span
                                        className={
                                            isFeatured ? 'text-[#cb9f4d]' : 'text-[#6f685c]'
                                        }
                                    >
                                        {tier.label}
                                    </span>
                                </div>

                                <h3 className='mt-5 font-sans text-[22px] font-bold uppercase tracking-[-0.03em] md:text-[24px]'>
                                    {tier.name}
                                </h3>

                                <p
                                    className={`mt-1.5 whitespace-normal font-sans text-[13.5px] font-normal normal-case leading-[1.45] md:min-h-[2.9em] ${
                                        isFeatured ? 'text-[#f4eee3]/72' : 'text-[#5c564c]'
                                    }`}
                                >
                                    {tier.summary}
                                </p>

                                <div className='mt-6 flex items-baseline gap-2'>
                                    <span className='font-sans text-[40px] font-bold leading-none tracking-[-0.05em] tabular-nums md:text-[46px]'>
                                        {price}
                                    </span>
                                    <span
                                        className={`whitespace-normal font-sans text-[12px] font-medium normal-case ${
                                            isFeatured ? 'text-[#f4eee3]/60' : 'text-[#6f685c]'
                                        }`}
                                    >
                                        {tier.unit}
                                        {showBillingNote
                                            ? ` · ${billing === 'annual' ? 'annual' : 'monthly'}`
                                            : ''}
                                    </span>
                                </div>

                                <ul
                                    className={`mt-6 space-y-2 border-t pt-5 font-sans text-[13px] font-normal normal-case leading-[1.45] ${
                                        isFeatured
                                            ? 'border-[#f4eee3]/14 text-[#f4eee3]/85'
                                            : 'border-[#1e1d1a]/10 text-[#3a362e]'
                                    }`}
                                >
                                    {tier.features.map((feature) => (
                                        <li key={feature} className='flex items-start gap-2.5'>
                                            <span
                                                aria-hidden='true'
                                                className={`mt-[1px] select-none ${
                                                    isFeatured
                                                        ? 'text-[#cb9f4d]'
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
                                        className='inline-flex min-h-[42px] w-full items-center justify-center rounded-full border border-[#1e1d1a]/22 px-5 font-sans text-[13px] font-semibold normal-case tracking-[-0.01em] text-foreground no-underline transition-colors hover:border-[#171717] hover:bg-[#171717] hover:text-[#f4f2ec] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#6f685c]'
                                    >
                                        {tier.ctaLabel}
                                    </a>
                                ) : (
                                    <button
                                        type='button'
                                        onClick={() => onTryDemo?.()}
                                        className={`inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center rounded-full px-5 font-sans text-[13px] font-semibold normal-case tracking-[-0.01em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#6f685c] ${
                                            isFeatured
                                                ? 'bg-[#f4eee3] text-[#171717] hover:bg-white'
                                                : 'border border-[#1e1d1a]/22 bg-transparent text-foreground hover:border-[#171717] hover:bg-[#171717] hover:text-[#f4f2ec]'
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
