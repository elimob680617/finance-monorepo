import Link from 'next/link';

export default function CTA() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-600 to-teal-800">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute left-0 top-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
            <div className="absolute bottom-0 right-0 h-96 w-96 translate-x-1/3 translate-y-1/3 rounded-full bg-white" />
          </div>

          <div className="relative px-8 py-16 text-center sm:px-16 sm:py-20">
            <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl">
              Ready to Take Control?
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-teal-100">
              Join 50,000+ users who are already managing their finances smarter. Start your free
              14-day trial today.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/signup"
                className="w-full rounded-xl bg-white px-8 py-4 text-lg font-semibold text-teal-700 transition-all duration-200 hover:bg-teal-50 sm:w-auto"
              >
                Start Free Trial
              </Link>
              <Link
                href="/contact"
                className="w-full rounded-xl border border-teal-500/30 bg-teal-700/50 px-8 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-teal-700 sm:w-auto"
              >
                Contact Sales
              </Link>
            </div>
            <p className="mt-6 text-sm text-teal-200">No credit card required • Cancel anytime</p>
          </div>
        </div>
      </div>
    </section>
  );
}
