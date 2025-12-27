'use client'
import { Logo } from '@/components/logo'
import { Bot, Zap, Link2, Activity } from 'lucide-react'
import DottedMap from 'dotted-map'
import { Area, AreaChart, CartesianGrid } from 'recharts'
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'

export default function FeaturesSection() {
    return (
        <section className="px-4 py-16 md:py-32">
            <div className="mx-auto grid max-w-5xl border md:grid-cols-2">
                <div>
                    <div className="p-6 sm:p-12">
                        <span className="text-muted-foreground flex items-center gap-2">
                            <Bot className="size-4" />
                            AI Workers
                        </span>

                        <p className="mt-8 text-2xl font-semibold">Intelligent AI agents that learn your workflows and handle tasks automatically.</p>
                    </div>

                    <div
                        aria-hidden
                        className="relative">
                        <div className="absolute inset-0 z-10 m-auto size-fit">
                            <div className="rounded-(--radius) bg-background z-1 dark:bg-muted relative flex size-fit w-fit items-center gap-2 border px-3 py-1 text-xs font-medium shadow-md shadow-zinc-950/5">
                                <span className="text-lg">🤖</span> AI completed 47 tasks today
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
                            <Link2 className="size-4" />
                            Connect Your Tools
                        </span>

                        <p className="my-8 text-2xl font-semibold">Seamlessly integrate with Slack, Gmail, Notion, and 100+ other apps.</p>
                    </div>
                    <div
                        aria-hidden
                        className="flex flex-col gap-8">
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="flex size-5 rounded-full border">
                                    <Logo className="m-auto size-3" />
                                </span>
                                <span className="text-muted-foreground text-xs">Work AI</span>
                            </div>
                            <div className="rounded-(--radius) bg-background mt-1.5 w-3/5 border p-3 text-xs">New email from client detected. Should I draft a response?</div>
                        </div>

                        <div>
                            <div className="rounded-(--radius) mb-1 ml-auto w-3/5 bg-blue-600 p-3 text-xs text-white">Yes, draft a professional response and schedule a follow-up reminder.</div>
                            <span className="text-muted-foreground block text-right text-xs">Done ✓</span>
                        </div>
                    </div>
                </div>
                <div className="col-span-full border-y p-12">
                    <p className="text-center text-4xl font-semibold lg:text-7xl">10x Faster Workflows</p>
                </div>
                <div className="relative col-span-full">
                    <div className="absolute z-10 max-w-lg px-6 pr-12 pt-6 md:px-12 md:pt-12">
                        <span className="text-muted-foreground flex items-center gap-2">
                            <Zap className="size-4" />
                            Task Automation
                        </span>

                        <p className="my-8 text-2xl font-semibold">
                            Watch your productivity soar. <span className="text-muted-foreground">AI handles the repetitive work so you can focus on what matters.</span>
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
        label: 'Tasks Automated',
        color: '#2563eb',
    },
    manual: {
        label: 'Manual Tasks',
        color: '#60a5fa',
    },
} satisfies ChartConfig

const chartData = [
    { month: 'Jan', tasks: 56, manual: 224 },
    { month: 'Feb', tasks: 126, manual: 180 },
    { month: 'Mar', tasks: 205, manual: 150 },
    { month: 'Apr', tasks: 320, manual: 100 },
    { month: 'May', tasks: 450, manual: 60 },
    { month: 'Jun', tasks: 580, manual: 30 },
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
                        id="fillManual"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1">
                        <stop
                            offset="0%"
                            stopColor="var(--color-manual)"
                            stopOpacity={0.8}
                        />
                        <stop
                            offset="55%"
                            stopColor="var(--color-manual)"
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
                    dataKey="manual"
                    type="stepBefore"
                    fill="url(#fillManual)"
                    fillOpacity={0.1}
                    stroke="var(--color-manual)"
                    stackId="a"
                />
                <Area
                    strokeWidth={2}
                    dataKey="tasks"
                    type="stepBefore"
                    fill="url(#fillTasks)"
                    fillOpacity={0.1}
                    stroke="var(--color-tasks)"
                    stackId="a"
                />
            </AreaChart>
        </ChartContainer>
    )
}
