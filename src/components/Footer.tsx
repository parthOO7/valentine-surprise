import Icon from '@/components/ui/AppIcon';

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-white py-12 border-t border-rose-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center gap-4">
          {/* Heart Icon */}
          <Icon
            name="HeartIcon"
            variant="solid"
            size={32}
            className="text-primary"
          />
          
          {/* Copyright */}
          <p className="text-sm text-muted-foreground text-center">
            © {currentYear} Made with{' '}
            <span className="text-primary">♥</span> for my Valentine
          </p>
        </div>
      </div>
    </footer>
  );
}