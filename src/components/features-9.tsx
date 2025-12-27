'use client'
import { Logo } from '@/components/logo'
import { Activity, Zap, Bot, Plug, MessageCircle } from 'lucide-react'
import DottedMap from 'dotted-map'
import { Area, AreaChart, CartesianGrid } from 'recharts'
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'

export default function FeaturesSection() {
    return (
        <section className="px-4 py-16 md:py-32">
            <div className="mx-auto max-w-5xl text-center mb-16">
                <h2 className="text-3xl font-bold md:text-5xl">AI Workers That Actually Work</h2>
                <p className="text-muted-foreground mt-4 text-lg">Connect your tools, define your context, and let AI handle the rest.</p>
            </div>
            <div className="mx-auto grid max-w-5xl border md:grid-cols-2">
                <div>
                    <div className="p-6 sm:p-12">
                        <span className="text-muted-foreground flex items-center gap-2">
                            <Plug className="size-4" />
                            Smart Integrations
                        </span>

                        <p className="mt-8 text-2xl font-semibold">Connect once, automate forever. Your tools, unified.</p>
                    </div>

                    <div
                        aria-hidden
                        className="relative">
                        <div className="absolute inset-0 z-10 m-auto size-fit">
                            <div className="rounded-(--radius) bg-background z-1 dark:bg-muted relative flex size-fit w-fit items-center gap-2 border px-3 py-1 text-xs font-medium shadow-md shadow-zinc-950/5">
                                <span className="text-lg">📧</span> Gmail synced • 12 new leads captured
                            </div>
                            <div className="rounded-(--radius) bg-background absolute inset-2 -bottom-2 mx-auto border px-3 py-4 text-xs font-medium shadow-md shadow-zinc-950/5 dark:bg-zinc-900"></div>
                        </div>

                        <div className="relative overflow-hidden">
                            <div className="bg-radial z-1 to-background absolute inset-0 from-transparent to-75%"></div>
                            <Map />
                        </div>
                    </div>
                </div>
                <div className="overflow-hidden border-t bg-zinc-50 p-6 sm:p-12 md:border-0 md:border-l dark:bg-transparent">
                    <div className="relative z-10">
                        <span className="text-muted-foreground flex items-center gap-2">
                            <Bot className="size-4" />
                            AI Workers
                        </span>

                        <p className="my-8 text-2xl font-semibold">Your AI workers handle DMs, emails, and follow-ups automatically.</p>
                    </div>
                    <div
                        aria-hidden
                        className="flex flex-col gap-8">
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="flex size-5 rounded-full border bg-blue-100 dark:bg-blue-900">
                                    <MessageCircle className="m-auto size-3 text-blue-600" />
                                </span>
                                <span className="text-muted-foreground text-xs">Instagram DM • 2 min ago</span>
                            </div>
                            <div className="rounded-(--radius) bg-background mt-1.5 w-3/5 border p-3 text-xs">Hey! I saw your post about pricing. Can you tell me more?</div>
                        </div>

                        <div>
                            <div className="flex items-center gap-2 justify-end">
                                <span className="text-muted-foreground text-xs">AI Worker replied</span>
                                <span className="flex size-5 rounded-full border">
                                    <Logo className="m-auto size-3" />
                                </span>
                            </div>
                            <div className="rounded-(--radius) mb-1 ml-auto w-3/5 bg-black p-3 text-xs text-white">Hi! Thanks for reaching out 👋 Our starter plan is $29/mo. Want me to send you a detailed breakdown?</div>
                            <span className="text-muted-foreground block text-right text-xs">Auto-replied in 8 seconds</span>
                        </div>
                    </div>
                </div>
                <div className="col-span-full border-y p-12">
                    <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
                        <div className="text-center">
                            <p className="text-4xl font-bold lg:text-6xl">10x</p>
                            <p className="text-muted-foreground mt-2">Faster Response Time</p>
                        </div>
                        <div className="hidden md:block h-16 w-px bg-border"></div>
                        <div className="text-center">
                            <p className="text-4xl font-bold lg:text-6xl">85%</p>
                            <p className="text-muted-foreground mt-2">Tasks Automated</p>
                        </div>
                        <div className="hidden md:block h-16 w-px bg-border"></div>
                        <div className="text-center">
                            <p className="text-4xl font-bold lg:text-6xl">24/7</p>
                            <p className="text-muted-foreground mt-2">Always Working</p>
                        </div>
                    </div>
                </div>
                <div className="relative col-span-full">
                    <div className="absolute z-10 max-w-lg px-6 pr-12 pt-6 md:px-12 md:pt-12">
                        <span className="text-muted-foreground flex items-center gap-2">
                            <Activity className="size-4" />
                            Worker Activity
                        </span>

                        <p className="my-8 text-2xl font-semibold">
                            Watch your AI workers in action. <span className="text-muted-foreground">Tasks completed, leads captured, time saved.</span>
                        </p>
                    </div>
                    <MonitoringChart />
                </div>
            </div>
        </section>
    )
}

const map = new DottedMap({ height: 55, grid: 'diagonal' })

const points = map.getPoints()

const svgOptions = {
    backgroundColor: 'var(--color-background)',
    color: 'currentColor',
    radius: 0.15,
}

const Map = () => {
    const viewBox = `0 0 120 60`
    return (
        <svg
            viewBox={viewBox}
            style={{ background: svgOptions.backgroundColor }}>
            {points.map((point, index) => (
                <circle
                    key={index}
                    cx={point.x}
                    cy={point.y}
                    r={svgOptions.radius}
                    fill={svgOptions.color}
                />
            ))}
        </svg>
    )
}

const chartConfig = {
    tasks: {
        label: 'Tasks Completed',
        color: '#000000',
    },
    leads: {
        label: 'Leads Captured',
        color: '#6b7280',
    },
} satisfies ChartConfig

const chartData = [
    { day: 'Mon', tasks: 45, leads: 12 },
    { day: 'Tue', tasks: 62, leads: 18 },
    { day: 'Wed', tasks: 78, leads: 24 },
    { day: 'Thu', tasks: 95, leads: 31 },
    { day: 'Fri', tasks: 120, leads: 42 },
    { day: 'Sat', tasks: 85, leads: 28 },
    { day: 'Sun', tasks: 70, leads: 22 },
]

const MonitoringChart = () => {
    return (
        <ChartContainer
            className="h-120 aspect-auto md:h-96"
            config={chartConfig}>
            <AreaChart
                accessibilityLayer
                data={chartData}
                margin={{
                    left: 0,
                    right: 0,
                }}>
                <defs>
                    <linearGradient
                        id="fillTasks"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1">
                        <stop
                            offset="0%"
                            stopColor="var(--color-tasks)"
                            stopOpacity={0.8}
                        />
                        <stop
                            offset="55%"
                            stopColor="var(--color-tasks)"
                            stopOpacity={0.1}
                        />
                    </linearGradient>
                    <linearGradient
                        id="fillLeads"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1">
                        <stop
                            offset="0%"
                            stopColor="var(--color-leads)"
                            stopOpacity={0.8}
                        />
                        <stop
                            offset="55%"
                            stopColor="var(--color-leads)"
                            stopOpacity={0.1}
                        />
                    </linearGradient>
                </defs>
                <CartesianGrid vertical={false} />
                <ChartTooltip
                    active
                    cursor={false}
                    content={<ChartTooltipContent className="dark:bg-muted" />}
                />
                <Area
                    strokeWidth={2}
                    dataKey="leads"
                    type="monotone"
                    fill="url(#fillLeads)"
                    fillOpacity={0.1}
                    stroke="var(--color-leads)"
                    stackId="a"
                />
                <Area
                    strokeWidth={2}
                    dataKey="tasks"
                    type="monotone"
                    fill="url(#fillTasks)"
                    fillOpacity={0.1}
                    stroke="var(--color-tasks)"
                    stackId="a"
                />
            </AreaChart>
        </ChartContainer>
    )
}
