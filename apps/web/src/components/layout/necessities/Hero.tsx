import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-32">
      {/* Background Gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-teal-500/5 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center space-x-2 rounded-full border border-tse-border bg-tse-card px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-teal-400" />
            <span className="text-sm text-tse-primary-300">Now in Public Beta</span>
          </div>

          {/* Heading */}
          <h1 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Take Control of Your <span className="text-gradient">Financial Future</span>
          </h1>

          {/* Subheading */}
          <p className="mx-auto mb-10 max-w-2xl text-lg text-tse-primary-300 sm:text-xl">
            Smart insights, real-time tracking, and intelligent automation to help you make better
            financial decisions every day.
          </p>

          {/* CTA Buttons */}
          <div className="mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/signup"
              className="w-full rounded-xl bg-gradient-to-r from-teal-500 to-teal-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-teal-500/25 transition-all duration-200 hover:from-teal-400 hover:to-teal-500 hover:shadow-teal-500/40 sm:w-auto"
            >
              Start Free Trial
            </Link>
            <Link
              href="/demo"
              className="w-full rounded-xl border border-tse-border bg-tse-card px-8 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-tse-card2 sm:w-auto"
            >
              Watch Demo
            </Link>
          </div>

          {/* Dashboard Preview */}
          <div className="relative">
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-tse-bg via-transparent to-transparent" />
            <div className="overflow-hidden rounded-2xl border border-tse-border bg-tse-card shadow-2xl">
              <div className="flex items-center space-x-2 border-b border-tse-border bg-tse-surface px-4 py-3">
                <div className="h-3 w-3 rounded-full border border-red-500/50 bg-red-500/20" />
                <div className="h-3 w-3 rounded-full border border-yellow-500/50 bg-yellow-500/20" />
                <div className="h-3 w-3 rounded-full border border-green-500/50 bg-green-500/20" />
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {/* Stat Cards */}
                  {[
                    {
                      label: 'Total Balance',
                      value: '$24,563.00',
                      change: '+12.5%',
                      positive: true,
                    },
                    {
                      label: 'Monthly Income',
                      value: '$8,450.00',
                      change: '+8.2%',
                      positive: true,
                    },
                    {
                      label: 'Monthly Expenses',
                      value: '$3,240.00',
                      change: '-3.1%',
                      positive: true,
                    },
                  ].map((stat, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-tse-border bg-tse-card2 p-6"
                    >
                      <p className="mb-2 text-sm text-tse-primary-400">{stat.label}</p>
                      <p className="mb-2 text-2xl font-bold text-white">{stat.value}</p>
                      <p className={`text-sm ${stat.positive ? 'text-teal-400' : 'text-red-400'}`}>
                        {stat.change} from last month
                      </p>
                    </div>
                  ))}
                </div>

                {/* Chart Placeholder */}
                <div className="mt-6 rounded-xl border border-tse-border bg-tse-card2 p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-semibold text-white">Spending Overview</h3>
                    <select className="rounded-lg border border-tse-border bg-tse-card px-3 py-1 text-sm text-tse-primary-300">
                      <option>Last 30 days</option>
                      <option>Last 90 days</option>
                      <option>Last year</option>
                    </select>
                  </div>
                  <div className="flex h-48 items-end justify-between space-x-2">
                    {[40, 65, 45, 80, 55, 70, 45, 60, 75, 50, 85, 65].map((height, index) => (
                      <div
                        key={index}
                        className="flex-1 rounded-t bg-gradient-to-t from-teal-500/20 to-teal-500"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
