import AppImage from '@/components/ui/AppImage';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface Memory {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const previewMemories: Memory[] = [
{
  id: 'mem_first_date',
  title: 'Our First Selfie',
  description: 'Infinite more selfies to come',
  image: "/cuties/WhatsApp Image 2026-02-08 at 1.19.02 PM.jpeg",
  alt: 'Couple having coffee at outdoor cafe table, smiling and talking'
},
{
  id: 'mem_beach_trip',
  title: 'The Best Surprise Ever',
  description: 'You made me the happiest birthday boy!',
  image: "/cuties/IMG_2147.jpg",
  alt: 'Couple walking hand in hand on beach during golden sunset'
},
{
  id: 'mem_hiking',
  title: 'Sukoon',
  description: 'Will always be yhe shoulder you can rely on.',
  image: "/cuties/IMG_0179.jpg",
  alt: 'Couple at mountain summit with backpacks, celebrating with arms raised'
}];

const delayClasses = ['delay-100', 'delay-200', 'delay-300'];

export default function TimelinePreview() {
  return (
    <section className="py-24 bg-gradient-to-br from-rose-50 to-white reveal-on-scroll">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 mb-6 text-xs font-semibold tracking-wider text-primary uppercase bg-white rounded-full shadow-sm">
            Memory Lane
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold text-foreground tracking-tight mb-6">
            A glimpse into{' '}
            <span className="text-primary italic">our journey</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            These are just a few of the countless moments that make our story so special.
          </p>
        </div>

        {/* Preview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {previewMemories.map((memory, index) =>
          <div
            key={memory.id}
            className={`group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 fade-in-up ${delayClasses[index]}`}>

              <div className="relative h-[400px]">
                <AppImage
                src={memory.image}
                alt={memory.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">

                <h3 className="text-xl font-semibold text-white mb-2">
                  {memory.title}
                </h3>
                <p className="text-sm text-stone-300 line-clamp-2">
                  {memory.description}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/memories"
            className="inline-flex items-center justify-center px-10 py-4 text-base font-semibold text-primary-foreground bg-primary rounded-full hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl gap-2">

            See All Our Memories
            <Icon name="ArrowRightIcon" size={20} />
          </Link>
        </div>
      </div>
    </section>);

}