const testimonials = [
  {
    quote: 'TSE Finance helped me save $10,000 in just 6 months. The insights are incredible!',
    author: 'Sarah Chen',
    role: 'Software Engineer',
    avatar: 'SC',
  },
  {
    quote: 'Finally, a finance app that actually makes sense. Clean, fast, and powerful.',
    author: 'Michael Rodriguez',
    role: 'Entrepreneur',
    avatar: 'MR',
  },
  {
    quote: 'The automation features saved me hours every month. Highly recommend!',
    author: 'Emily Watson',
    role: 'Marketing Director',
    avatar: 'EW',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-tse-surface py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
            Loved by <span className="text-gradient">Thousands of Users</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-tse-primary-300">
            See what our community has to say about their experience.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="rounded-2xl border border-tse-border bg-tse-card p-8">
              {/* Stars */}
              <div className="mb-6 flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="h-5 w-5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="mb-6 text-lg text-white">{`"${testimonial.quote}"`}</p>

              {/* Author */}
              <div className="flex items-center space-x-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-teal-600 font-semibold text-white">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-white">{testimonial.author}</p>
                  <p className="text-sm text-tse-primary-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
