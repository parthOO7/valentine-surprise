import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface TimelineItemProps {
  date: string;
  location: string;
  title: string;
  description: string;
  images: Array<{
    src: string;
    alt: string;
  }>;
  isEven: boolean;
}

export default function TimelineItem({
  date,
  location,
  title,
  description,
  images,
  isEven,
}: TimelineItemProps) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${isEven ? 'md:flex-row-reverse' : ''}`}>
      {/* Images */}
      <div className={`reveal-on-scroll ${isEven ? 'md:order-2' : ''}`}>
        {images.length === 1 ? (
          <div className="polaroid-frame">
            <div className="w-full h-[400px] overflow-hidden rounded-lg bg-gray-200">
              <AppImage
                src={images[0].src}
                alt={images[0].alt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {images.map((img, idx) => (
              <div key={`img_${idx}`} className="polaroid-frame">
                <div className="w-full h-[250px] overflow-hidden rounded-lg bg-gray-200">
                  <AppImage
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className={`reveal-on-scroll ${isEven ? 'md:order-1 md:text-right' : ''}`}>
        {/* Date Badge */}
        <div className={`inline-flex items-center gap-2 px-4 py-2 mb-4 bg-rose-100 rounded-full ${isEven ? 'md:ml-auto' : ''}`}>
          <Icon name="CalendarIcon" size={16} className="text-primary" />
          <span className="text-xs font-semibold text-primary uppercase tracking-wide">
            {date}
          </span>
        </div>

        {/* Location */}
        <div className={`flex items-center gap-2 mb-4 text-sm text-muted-foreground ${isEven ? 'md:justify-end' : ''}`}>
          <Icon name="MapPinIcon" size={16} />
          <span>{location}</span>
        </div>

        {/* Title */}
        <h3 className="text-3xl font-semibold text-foreground tracking-tight mb-4">
          {title}
        </h3>

        {/* Description */}
        <p className="text-lg text-muted-foreground leading-relaxed">
          {description}
        </p>

        {/* Decorative Heart */}
        <div className={`mt-6 ${isEven ? 'md:flex md:justify-end' : ''}`}>
          <Icon name="HeartIcon" variant="solid" size={24} className="text-rose-300" />
        </div>
      </div>
    </div>
  );
}