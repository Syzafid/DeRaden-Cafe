import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "@inertiajs/react";
import aboutImage from "@/assets/coffee-latte.jpg"; // Using an existing asset

interface About {
    title: string;
    content_1: string;
    content_2?: string;
    image?: string;
    button_text: string;
    button_link: string;
}

interface AboutSectionProps {
    about?: About;
}

const AboutSection = ({ about }: AboutSectionProps) => {
    const title = about?.title || "Seni Menikmati Kopi Sejati";
    const content1 = about?.content_1 || "Berawal dari kecintaan kami pada aroma kopi pagi, De Raden hadir untuk membawa standar baru dalam menikmati kopi. Kami percaya bahwa setiap cangkir memiliki ceritanya sendiri—dari mana bijinya berasal, bagaimana ia diproses, hingga sampai di tangan Anda.";
    const content2 = about?.content_2 || "Filosofi kami sederhana: menyajikan kopi terbaik dengan ketulusan hati, dalam suasana yang hangat dan menenangkan ala kafe-kafe Eropa klasik.";
    const image = about?.image || aboutImage;
    const buttonText = about?.button_text || "Kunjungi Kami";
    const buttonLink = about?.button_link || "/kontak";

    return (
        <section className="py-24 bg-secondary/10 overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Image Side */}
                    <motion.div
                        className="w-full lg:w-1/2 relative"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10" />
                            <img
                                src={image}
                                alt={title}
                                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        {/* Decorative Element */}
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl" />
                    </motion.div>

                    {/* Text Side */}
                    <motion.div
                        className="w-full lg:w-1/2"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 whitespace-pre-wrap">
                            {title}
                        </h2>
                        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                            {content1}
                        </p>
                        {content2 && (
                            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                                {content2}
                            </p>
                        )}
                        <Button variant="default" size="lg" asChild>
                            <Link href={buttonLink}>{buttonText}</Link>
                        </Button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
