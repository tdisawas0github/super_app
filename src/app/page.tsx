export default function Home() {
  const quickActions = [
    "Go live",
    "Schedule stream",
    "Publish clip",
    "Post on socials",
  ];
  const liveChecklist = [
    "Audio levels confirmed",
    "Model tracking stable",
    "Scene transitions ready",
  ];
  const schedule = [
    { title: "Lore drop + Q&A", time: "Today · 8:30 PM" },
    { title: "Collab: Rhythm night", time: "Wed · 9:00 PM" },
    { title: "Model reveal rehearsal", time: "Fri · 6:00 PM" },
  ];
  const goals = [
    { title: "Road to 10k followers", current: "8,420", percent: 84 },
    { title: "Sub goal: 500", current: "312", percent: 62 },
  ];
  const assets = [
    { title: "2.0 rig polish", status: "In review" },
    { title: "Halloween overlay pack", status: "Final tweaks" },
    { title: "Chibi emotes", status: "Queued" },
  ];
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-fuchsia-500">
            Vtuber command center
          </p>
          <span className="rounded-full border border-fuchsia-200 bg-fuchsia-50 px-3 py-1 text-xs font-semibold text-fuchsia-700">
            Live in 2h 15m
          </span>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">
          Run your streams, community, and content from one place
        </h1>
        <p className="max-w-2xl text-sm text-zinc-500">
          Keep your model prep, stream schedule, growth metrics, and monetization
          goals synced so you can focus on being on camera.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Followers", value: "84.2k", delta: "+2.4%" },
          { label: "Active subs", value: "1,284", delta: "+6.1%" },
          { label: "Avg. CCV", value: "1,560", delta: "+8.7%" },
          { label: "Weekly revenue", value: "$3,420", delta: "+4.9%" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-zinc-200 bg-white p-5"
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
              {stat.label}
            </p>
            <div className="mt-3 flex items-end justify-between">
              <span className="text-2xl font-semibold text-zinc-900">
                {stat.value}
              </span>
              <span className="text-xs font-semibold text-emerald-600">
                {stat.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-zinc-900">Live Now</p>
              <p className="text-xs text-zinc-500">
                Scene: Cozy Night Chat · OBS ready
              </p>
            </div>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
              Stream prep
            </span>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {liveChecklist.map((item) => (
              <div
                key={item}
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-600"
              >
                {item}
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            {quickActions.map((item) => (
              <button
                key={item}
                className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 transition hover:border-zinc-900 hover:text-zinc-900"
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <p className="text-sm font-semibold text-zinc-900">Stream Schedule</p>
          <div className="mt-4 space-y-3 text-sm text-zinc-600">
            {schedule.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3"
              >
                <span>{item.title}</span>
                <span className="text-xs text-zinc-400">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <p className="text-sm font-semibold text-zinc-900">Goals</p>
          <div className="mt-4 space-y-4">
            {goals.map((goal) => (
              <div key={goal.title} className="space-y-2">
                <div className="flex items-center justify-between text-sm text-zinc-600">
                  <span>{goal.title}</span>
                  <span className="text-xs text-zinc-400">{goal.current}</span>
                </div>
                <div className="h-2 rounded-full bg-zinc-100">
                  <div
                    className="h-2 rounded-full bg-fuchsia-500"
                    style={{ width: `${goal.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <p className="text-sm font-semibold text-zinc-900">Assets Pipeline</p>
          <div className="mt-4 space-y-3 text-sm text-zinc-600">
            {assets.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3"
              >
                <span>{item.title}</span>
                <span className="text-xs text-zinc-400">{item.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <p className="text-sm font-semibold text-zinc-900">Community Pulse</p>
          <div className="mt-4 space-y-3 text-sm text-zinc-600">
            <div className="rounded-xl border border-zinc-200 bg-white px-4 py-3">
              Top clip idea: &quot;First time horror reaction&quot;
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white px-4 py-3">
              Fan art spotlight: 12 new submissions
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white px-4 py-3">
              Discord mood: 92% hype for collab
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
