const stats = [
  { value: '50K+', label: 'Active Users' },
  { value: '$2B+', label: 'Transactions Tracked' },
  { value: '99.9%', label: 'Uptime' },
  { value: '4.9/5', label: 'User Rating' },
];

export default function Stats() {
  return (
    <section id="stats" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-tse-border bg-gradient-to-br from-tse-card to-tse-card2 p-12">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-gradient mb-2 text-4xl font-bold sm:text-5xl">{stat.value}</p>
                <p className="text-tse-primary-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
