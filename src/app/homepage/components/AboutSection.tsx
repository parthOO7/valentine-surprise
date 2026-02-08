import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

export default function AboutSection() {
  return (
    <section className="py-24 bg-white reveal-on-scroll">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <AppImage
                src="/cuties/IMG_6581.jpg"
                alt="Romantic couple holding hands at sunset on beach, golden hour lighting"
                className="w-full h-[500px] object-cover" />

            </div>
            {/* Decorative Hearts */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center">
              <Icon name="HeartIcon" variant="solid" size={32} className="text-primary" />
            </div>
          </div>

          {/* Text Content */}
          <div>
            <span className="inline-block px-4 py-2 mb-6 text-xs font-semibold tracking-wider text-primary uppercase bg-rose-100 rounded-full">
              Our Story
            </span>

            <h2 className="text-4xl md:text-5xl font-semibold text-foreground tracking-tight mb-6 leading-tight">
              Two souls, one{' '}
              <span className="text-primary italic">beautiful</span> journey
            </h2>

            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                They say when you know, you know. From the moment we met, there was 
                something special—a connection that felt like coming home.
              </p>

              <p>
                Through every adventure, every quiet moment, and every challenge we've faced together, our love has only grown stronger. You've been my best 
                friend, my partner, and my greatest blessing.
              </p>

              <p className="text-foreground font-medium">
                This website is a celebration of us—of every laugh, every memory, and 
                every reason why I fall in love with you more each day.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-rose-200">
              <div>
                <div className="text-3xl font-bold text-primary mb-1">4+</div>
                <div className="text-sm text-muted-foreground">Years Together</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-1">∞</div>
                <div className="text-sm text-muted-foreground">Memories Made</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-1">1</div>
                <div className="text-sm text-muted-foreground">Forever Love</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}