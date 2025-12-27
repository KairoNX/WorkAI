'use client'

import Link from 'next/link'
import { Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ScrambleIn from '@/components/fancy/text/scramble-in'

export default function CTASection() {
    return (
        <section className="px-6 py-24 md:py-32">
            <div className="relative isolate mx-auto max-w-5xl overflow-hidden rounded-3xl border border-border/50 bg-gradient-to-br from-background via-muted/50 to-muted/80">
                {/* Triangle watermark like onboarding sidebar */}
                <div className="absolute bottom-0 left-0 h-full w-full overflow-hidden pointer-events-none">
                    <svg className="absolute -bottom-24 -left-12 w-[350px] h-[350px]" viewBox="0 0 100 100" fill="none">
                        <path d="M50 5 L95 85 L5 85 Z" stroke="currentColor" className="text-primary/10" strokeWidth="3" fill="none" />
                        <path d="M50 20 L82 75 L18 75 Z" stroke="currentColor" className="text-primary/[0.07]" strokeWidth="2.5" fill="none" />
                        <path d="M50 35 L70 65 L30 65 Z" stroke="currentColor" className="text-primary/[0.04]" strokeWidth="2" fill="none" />
                    </svg>
                </div>

                {/* Gradient accent blob */}
                <div 
                    className="absolute -right-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full opacity-[0.15] blur-[100px]"
                    style={{ background: 'radial-gradient(circle, var(--color-primary) 0%, transparent 70%)' }}
                />

                <div className="relative z-10 px-6 py-16 text-center md:px-12 md:py-20">
                    {/* Badge/Pill */}
                    <div className="mb-8 flex justify-center">
                        <span className="bg-background/80 backdrop-blur-sm inline-flex items-center gap-2 rounded-full border border-border/60 px-4 py-2 text-sm font-medium shadow-sm">
                            <Sparkles className="size-4 text-primary" />
                            Simplify Your Workflow
                        </span>
                    </div>

                    {/* Heading with Scramble */}
                    <h2 className="text-foreground text-balance text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
                        <ScrambleIn 
                            text="Want to know more" 
                            scrambleSpeed={40}
                            scrambledLetterCount={3}
                            className="text-foreground"
                            scrambledClassName="text-muted-foreground/50"
                        />
                        <br />
                        <span className="inline-flex items-baseline gap-2">
                            <ScrambleIn 
                                text="about" 
                                scrambleSpeed={40}
                                scrambledLetterCount={2}
                                className="text-foreground"
                                scrambledClassName="text-muted-foreground/50"
                            />
                            {' '}
                            <ScrambleIn 
                                text="WorkAI" 
                                scrambleSpeed={50}
                                scrambledLetterCount={3}
                                className="text-primary"
                                scrambledClassName="text-primary/50"
                            />
                            {' '}?
                        </span>
                    </h2>

                    {/* Description */}
                    <p className="text-muted-foreground mx-auto mt-6 max-w-md text-base md:text-lg">
                        Book a free demo and learn more about WorkAI, 
                        it&apos;s offerings and use-cases. We would love to 
                        help you with all your queries.
                    </p>

                    {/* CTA Buttons */}
                    <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                        <Button
                            asChild
                            size="lg"
                            className="h-11 rounded-xl px-7 text-base"
                        >
                            <Link href="#demo">
                                Book a demo
                            </Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="h-11 rounded-xl px-7 text-base"
                        >
                            <Link href="#trial">
                                Start Free Trial
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}
