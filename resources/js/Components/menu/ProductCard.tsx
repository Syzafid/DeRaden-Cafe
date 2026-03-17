import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface ProductCardProps {
  name: string;
  price: string;
  image: string;
  className?: string;
  category?: string;
  onAddToCart?: (e: React.MouseEvent) => void;
  onClick?: () => void;
}

const ProductCard = ({ name, price, image, className, category = "Coffee", onAddToCart, onClick }: ProductCardProps) => {
  return (
    <div
      className={cn(
        "group flex flex-col items-center p-4 pt-12 md:p-6 md:pt-12 bg-card rounded-2xl border border-border relative overflow-hidden min-w-[200px] md:min-w-0 snap-center transition-transform hover:-translate-y-2 duration-300 ease-out",
        className
      )}
      onClick={onClick}
    >
      {/* Category Badge */}
      <div className="absolute top-4 right-4 z-10">
        <span className="px-3 py-1 text-xs font-medium bg-secondary text-primary rounded-full uppercase tracking-wider">
          {category}
        </span>
      </div>

      {/* Image Container */}
      <div className="w-32 h-32 md:w-48 md:h-48 mb-4 md:mb-6 relative">
        <div className="absolute inset-0 bg-primary/5 rounded-full blur-2xl transform group-hover:scale-110 transition-transform duration-500" />
        <motion.div
          className="w-full h-full rounded-full overflow-hidden border-4 border-background shadow-xl relative z-10"
          whileHover={{ scale: 1.05, rotate: 5 }}
          transition={{ duration: 0.4 }}
        >
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover relative z-10"
            loading="lazy"
            decoding="async"
          />
        </motion.div>
      </div>

      {/* Details */}
      <h3 className="font-serif text-lg md:text-2xl font-medium text-foreground text-center mb-1 md:mb-2 group-hover:text-primary transition-colors line-clamp-1">
        {name}
      </h3>
      <p className="text-base md:text-lg font-semibold text-muted-foreground mb-4 md:mb-6">
        {price}
      </p>

      {/* Action */}
      <Button
        size="sm"
        className="w-full gap-2 opacity-100 md:opacity-0 translate-y-0 md:translate-y-4 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-300"
        onClick={(e) => {
          e.stopPropagation();
          onAddToCart?.(e);
        }}
      >
        <Plus className="w-4 h-4" /> Pesan Sekarang
      </Button>
    </div>
  );
};

export default ProductCard;
