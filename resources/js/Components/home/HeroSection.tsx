import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-cafe.jpg";
import { motion, useScroll, useTransform } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface Hero {
  title: string;
  subtitle: string;
  background_image?: string;
  button_text: string;
  button_link: string;
}

interface HeroSectionProps {
  hero?: Hero;
}

const HeroSection = ({ hero }: HeroSectionProps) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  // Defaults if hero data is missing
  const title = hero?.title || "Cita Rasa Kopi Sejati";
  const subtitle = hero?.subtitle || "Nikmati pengalaman kopi premium dengan biji pilihan yang dipanggang sempurna untuk setiap cangkir yang luar biasa.";
  const image = hero?.background_image || heroImage;
  const buttonText = hero?.button_text || "Lihat Menu";
  const buttonLink = hero?.button_link || "/menu";

  return (
    <section className="relative w-full min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: y1 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/75 to-background/20 z-10" />
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12">
        <div className="max-w-xl">
          <motion.h1
            className="font-serif text-5xl md:text-6xl lg:text-7xl font-semibold text-foreground leading-[1.1] mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            {title}
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-md whitespace-pre-wrap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              variant="hero"
              size="xl"
              asChild
              className="transition-transform duration-300 hover:scale-105 active:scale-95 flex-1 sm:flex-initial"
            >
              <Link href={buttonLink}>{buttonText}</Link>
            </Button>

            <Button
              variant="outline-espresso"
              size="xl"
              onClick={() => window.open('https://gofood.link/a/Sf6ppZN', '_blank')}
              className="transition-transform duration-300 hover:scale-105 active:scale-95 gap-2 flex-1 sm:flex-initial"
            >
              <ExternalLink className="w-5 h-5" />
              Pesan via GoFood
            </Button>
          </motion.div>
        </div>
      </div>
    </section >
  );
};

export default HeroSection;
