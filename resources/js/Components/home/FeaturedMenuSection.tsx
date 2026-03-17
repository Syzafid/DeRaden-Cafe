import { Link } from "@inertiajs/react";
import ProductCard from "@/components/menu/ProductCard";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface Product {
    id: number;
    name: string;
    price: string;
    image: string;
    category: string;
}

interface FeaturedMenuSectionProps {
    products: Product[];
}

const FeaturedMenuSection = ({ products }: FeaturedMenuSectionProps) => {
    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4"
                    >
                        Menu Favorit
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-muted-foreground max-w-lg mx-auto"
                    >
                        Pilihan kopi terbaik yang paling dicintai oleh pelanggan setia kami.
                    </motion.p>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
                >
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <ProductCard
                                name={product.name}
                                price={product.price}
                                image={product.image}
                                category={product.category}
                            />
                        </motion.div>
                    ))}
                </motion.div>

                <div className="text-center">
                    <Button variant="outline" size="lg" asChild className="group">
                        <Link href="/menu" className="flex items-center gap-2">
                            Lihat Semua Menu
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default FeaturedMenuSection;
