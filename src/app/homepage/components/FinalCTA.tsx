import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

export default function FinalCTA() {
  return (
    <section className="relative py-32 overflow-hidden bg-gradient-to-br from-primary to-rose-600 reveal-on-scroll">
      {/* Decorative Blur Elements */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-rose-400/30 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-rose-300/30 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 mb-8 bg-white/20 backdrop-blur-sm rounded-full">
          <Icon name="HeartIcon" variant="solid" size={40} className="text-white" />
        </div>

        {/* Headline */}
        <h2 className="text-4xl md:text-6xl font-semibold text-white tracking-tight mb-8 leading-tight">
          Ready to see something{' '}
          <span className="italic">truly special?</span>
        </h2>

        {/* Description */}
        <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
          I've been waiting for this moment. There's something I need to ask you, 
          something that's been in my heart for a while now.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/proposal"
            className="inline-flex items-center justify-center px-10 py-5 text-base font-semibold text-primary bg-white rounded-full hover:bg-stone-50 transition-all shadow-xl hover:shadow-2xl gap-2 group"
          >
            See the Surprise
            <Icon
              name="SparklesIcon"
              size={20}
              className="group-hover:rotate-12 transition-transform"
            />
          </Link>
          <Link
            href="/memories"
            className="inline-flex items-center justify-center px-10 py-5 text-base font-semibold text-white bg-transparent hover:bg-white/10 rounded-full transition-all gap-2"
          >
            View More Memories First
            <Icon name="ArrowRightIcon" size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}