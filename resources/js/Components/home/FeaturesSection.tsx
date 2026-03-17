import { Coffee, Award, Armchair, Shield, Star, Heart } from "lucide-react";
import { motion } from "framer-motion";

interface Feature {
    id: number;
    icon: string;
    title: string;
    description: string;
}

interface FeaturesSectionProps {
    features?: Feature[];
}

const iconMap: Record<string, React.ReactNode> = {
    Coffee: <Coffee className="w-8 h-8 text-primary" />,
    Award: <Award className="w-8 h-8 text-primary" />,
    Armchair: <Armchair className="w-8 h-8 text-primary" />,
    Shield: <Shield className="w-8 h-8 text-primary" />,
    Star: <Star className="w-8 h-8 text-primary" />,
    Heart: <Heart className="w-8 h-8 text-primary" />,
};

const defaultFeatures = [
    {
        icon: "Coffee",
        title: "Biji Kopi Pilihan",
        description: "Kami hanya menggunakan biji kopi arabika terbaik yang dipetik langsung dari petani lokal partner kami."
    },
    {
        icon: "Award",
        title: "Barista Berpengalaman",
        description: "Setiap cangkir diracik oleh tangan ahli yang mengerti seni mengekstraksi rasa sempurna."
    },
    {
        icon: "Armchair",
        title: "Suasana Nyaman",
        description: "Interior bergaya Eropa klasik yang tenang, cocok untuk bekerja atau sekadar bersantai."
    }
];

const FeaturesSection = ({ features = [] }: FeaturesSectionProps) => {
    const displayFeatures = features.length > 0 ? features : defaultFeatures;

    return (
        <section className="py-20 bg-background relative overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {displayFeatures.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="flex flex-col items-center text-center p-6 rounded-2xl bg-secondary/20 border border-secondary/50 hover:bg-secondary/30 transition-colors"
                        >
                            <div className="mb-4 p-4 bg-background rounded-full shadow-sm">
                                {iconMap[feature.icon] || <Coffee className="w-8 h-8 text-primary" />}
                            </div>
                            <h3 className="font-serif text-xl font-semibold mb-3 text-foreground">
                                {feature.title}
                            </h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
