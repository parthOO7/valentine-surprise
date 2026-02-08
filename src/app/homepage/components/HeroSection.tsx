import AppImage from '@/components/ui/AppImage';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-rose-50 via-white to-rose-50">
      {/* Floating Hearts Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="floating-heart absolute top-20 left-10 text-rose-200">
          <Icon name="HeartIcon" variant="solid" size={40} />
        </div>
        <div className="floating-heart absolute top-40 right-20 text-rose-300">
          <Icon name="HeartIcon" variant="solid" size={32} />
        </div>
        <div className="floating-heart absolute bottom-32 left-1/4 text-rose-200">
          <Icon name="HeartIcon" variant="solid" size={36} />
        </div>
        <div className="floating-heart absolute top-1/3 right-1/3 text-rose-100">
          <Icon name="HeartIcon" variant="solid" size={28} />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="fade-in-up">
          {/* Label */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 border border-rose-300 rounded-full bg-white/50 backdrop-blur-sm">
            <Icon name="SparklesIcon" size={16} className="text-primary" />
            <span className="text-xs font-medium tracking-wide text-primary uppercase">
              Valentine's Day 2026
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-foreground tracking-tight leading-tight mb-6">
            Every moment with you is a{' '}
            <span className="text-primary italic">treasure</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mb-10">
            From our first hello to every laugh we've shared, this is our story. 
            A journey of love, laughter, and unforgettable memories that led to this moment.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/memories"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-primary-foreground bg-primary rounded-full hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl gap-2">

              Begin Our Story
              <Icon name="ArrowRightIcon" size={20} />
            </Link>
            <Link
              href="/proposal"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-primary bg-transparent border-2 border-primary rounded-full hover:bg-primary/10 transition-all gap-2">

              Skip to the Surprise
              <Icon name="HeartIcon" variant="solid" size={20} />
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="fade-in-up delay-200 relative">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gray-200">
            <div className="w-full h-[500px] lg:h-[600px]">
              <AppImage
                src="/cuties/frontpage.JPG.jpeg"
                alt="Romantic couple holding hands at sunset on beach, golden hour lighting"
                className="w-full h-full object-cover" />
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-rose-900/20 via-transparent to-transparent" />
          </div>

          {/* Floating Card */}
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center">
                <Icon name="CalendarIcon" size={24} className="text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Together since</p>
                <p className="text-lg font-semibold text-foreground">December 18, 2021</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <Icon name="ChevronDownIcon" size={32} className="text-rose-300" />
      </div>
    </section>);

}