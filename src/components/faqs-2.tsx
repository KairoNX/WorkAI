'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import Link from 'next/link'

export default function FAQsSection() {
    const faqItems = [
        {
            id: 'item-1',
            question: 'What exactly are AI Workers?',
            answer: 'AI Workers are intelligent automation agents that handle specific tasks for you. Each worker is trained on your context - your business, your tone, your rules. They can reply to DMs, manage leads, send follow-ups, create reports, and more. Think of them as digital employees that work 24/7.',
        },
        {
            id: 'item-2',
            question: 'How does Work AI learn my context?',
            answer: 'During onboarding, we ask you simple questions about your role, goals, and pain points. As you connect integrations and interact with the platform, Work AI continuously learns your preferences, writing style, and business rules to provide more personalized automation.',
        },
        {
            id: 'item-3',
            question: 'Which integrations are supported?',
            answer: 'We currently support Gmail, Instagram, Google Sheets, Notion, and Slack. WhatsApp, LinkedIn, and CRM integrations are coming soon. Each integration is secure, uses OAuth, and you can revoke access anytime.',
        },
        {
            id: 'item-4',
            question: 'Is my data safe?',
            answer: 'Absolutely. We use enterprise-grade encryption, OAuth for all integrations, and never store your passwords. Your data is processed securely and we never share it with third parties. You own your data and can export or delete it anytime.',
        },
        {
            id: 'item-5',
            question: 'Can I customize how AI Workers respond?',
            answer: 'Yes! You can set rules, tone preferences, and specific responses for different scenarios. Workers learn from your corrections and improve over time. You can also review and approve responses before they\'re sent if you prefer more control.',
        },
        {
            id: 'item-6',
            question: 'What happens if an AI Worker makes a mistake?',
            answer: 'All worker actions are logged and can be reviewed. You can set up approval workflows for sensitive actions, undo recent actions, and provide feedback to improve future responses. Our AI gets smarter with every interaction.',
        },
    ]

    return (
        <section className="py-16 md:py-24">
            <div className="mx-auto max-w-5xl px-4 md:px-6">
                <div className="mx-auto max-w-xl text-center">
                    <h2 className="text-balance text-3xl font-bold md:text-4xl lg:text-5xl">Frequently Asked Questions</h2>
                    <p className="text-muted-foreground mt-4 text-balance">Everything you need to know about Work AI and how it can automate your work.</p>
                </div>

                <div className="mx-auto mt-12 max-w-xl">
                    <Accordion
                        type="single"
                        collapsible
                        className="bg-card ring-muted w-full rounded-2xl border px-8 py-3 shadow-sm ring-4 dark:ring-0">
                        {faqItems.map((item) => (
                            <AccordionItem
                                key={item.id}
                                value={item.id}
                                className="border-dashed">
                                <AccordionTrigger className="cursor-pointer text-base hover:no-underline">{item.question}</AccordionTrigger>
                                <AccordionContent>
                                    <p className="text-base">{item.answer}</p>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                    <p className="text-muted-foreground mt-6 px-8">
                        Still have questions?{' '}
                        <Link
                            href="#"
                            className="text-primary font-medium hover:underline">
                            Chat with us
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    )
}
