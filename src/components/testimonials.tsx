export default function TestimonialsSection() {
    return (
        <section className="py-16 md:py-32">
            <div className="mx-auto max-w-5xl px-6">
                <div className="mx-auto max-w-2xl">
                    <blockquote>
                        <p className="text-lg font-semibold sm:text-xl md:text-3xl">"Work AI completely transformed how I manage my agency. I used to spend 4 hours daily on DMs and follow-ups. Now my AI workers handle it all while I focus on closing deals. Best investment I've made this year."</p>

                        <div className="mt-12 flex items-center gap-6">
                            <div className="flex size-12 items-center justify-center rounded-full bg-black text-white font-bold text-lg">
                                A
                            </div>
                            <div className="space-y-1 border-l pl-6">
                                <cite className="font-medium">Alex Chen</cite>
                                <span className="text-muted-foreground block text-sm">Agency Owner, 30+ clients</span>
                            </div>
                        </div>
                    </blockquote>
                </div>
            </div>
        </section>
    )
}
