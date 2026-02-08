import { Metadata } from "next";
import fs from "fs";
import path from "path";
import AppImage from "@/components/ui/AppImage";
import Link from "next/link";
import Icon from "@/components/ui/AppIcon";

export const metadata: Metadata = {
  title: "Our Memories ❤️",
};

function getImages() {
  const dir = path.join(process.cwd(), "public/cuties");
  const files = fs.readdirSync(dir);

  const exclude = new Set([
    "frontpage.JPG.jpeg",
    "WhatsApp Image 2026-02-08 at 1.20.45 PM.jpeg",
  ]);

  return files
    .filter(
      (file) =>
        /\.(jpg|jpeg|png|JPG|JPEG)$/i.test(file) &&
        !exclude.has(file)
    )
    .map((file) => `/cuties/${file}`);
}


export default function MemoriesPage() {
  const images = getImages();

  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-rose-50">
      {/* Hero */}
      <section className="py-24 text-center">
        <h1 className="text-6xl font-semibold mb-4">
          Our Cute Little Album 📸
        </h1>
        <p className="text-muted-foreground text-xl">
          Every photo is a memory with you ❤️
        </p>
      </section>

      {/* Masonry Album */}
      <section className="pb-24 px-6">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 max-w-7xl mx-auto">
          {images.map((src, i) => (
            <div
              key={i}
              className="break-inside-avoid rounded-3xl overflow-hidden shadow-2xl bg-white"
            >
              <div className="relative w-full h-[450px]">
                <AppImage
                  src={src}
                  alt=""
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 text-center">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-3xl mx-auto">
          <Icon
            name="HeartIcon"
            variant="solid"
            size={48}
            className="text-primary mx-auto mb-6"
          />
          <h2 className="text-4xl font-semibold mb-6">
            And now… something even more special ❤️
          </h2>
          <Link
            href="/proposal"
            className="inline-flex items-center justify-center px-10 py-5 text-base font-semibold text-primary-foreground bg-primary rounded-full hover:bg-primary/90 transition-all shadow-lg gap-2"
          >
            See What’s Next
            <Icon name="ArrowRightIcon" size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
}
