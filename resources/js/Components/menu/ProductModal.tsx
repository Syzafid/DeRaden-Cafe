import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus, Minus, ShoppingCart, ExternalLink } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Product {
    id: number;
    name: string;
    price: string;
    image: string;
    description?: string;
    category?: string;
    can_hot?: boolean;
    can_cold?: boolean;
}

interface ProductModalProps {
    product: Product | null;
    isOpen: boolean;
    onClose: () => void;
    onAddToCart?: (product: any, quantity: number, temperature?: string) => void;
}


const ProductModal = ({ product, isOpen, onClose, onAddToCart }: ProductModalProps) => {
    const [quantity, setQuantity] = useState(1);
    const [temperature, setTemperature] = useState<'Hot' | 'Cold'>('Hot');

    if (!product) return null;

    const canHot = product.can_hot;
    const canCold = product.can_cold;
    const showTemperature = canHot || canCold;

    // Set initial temperature based on availability
    // If only one is available, force set it.
    if (canHot && !canCold && temperature !== 'Hot') setTemperature('Hot');
    if (!canHot && canCold && temperature !== 'Cold') setTemperature('Cold');

    const handleIncrement = () => setQuantity((prev) => prev + 1);
    const handleDecrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

    // Determine description based on product name if not provided (mocking data)
    const description = product.description || `Nikmati sensasi ${product.name} yang dibuat dengan bahan-bahan premium pilihan. Cocok untuk menemani waktu santai Anda.`;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[700px] p-0 overflow-hidden bg-background border-border">
                <div className="flex flex-col md:flex-row h-full">
                    {/* Image Section */}
                    <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-secondary">
                        <motion.img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                            initial={{ scale: 1.1 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.5 }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:hidden" />
                        <div className="absolute bottom-4 left-4 text-white font-bold text-xl md:hidden">
                            {product.name}
                        </div>
                    </div>

                    {/* Details Section */}
                    <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between">
                        <div>
                            <DialogHeader className="mb-4">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <span className="text-xs font-bold text-primary tracking-wider uppercase mb-1 block">
                                            {product.category?.split(',')[0] || "Menu Favorit"}
                                        </span>
                                        <DialogTitle className="text-2xl font-serif text-foreground font-bold hidden md:block">
                                            {product.name}
                                        </DialogTitle>
                                    </div>
                                    <span className="text-lg font-semibold text-primary">
                                        {product.price}
                                    </span>
                                </div>
                                <DialogDescription className="text-muted-foreground mt-2 leading-relaxed">
                                    {description}
                                </DialogDescription>
                            </DialogHeader>
                        </div>

                        <div className="mt-8">
                            {showTemperature && (
                                <div className="mb-6">
                                    <label className="text-sm font-medium mb-2 block text-foreground">Penyajian</label>
                                    <div className="flex gap-2">
                                        {canHot && (
                                            <Button
                                                variant={temperature === 'Hot' ? 'default' : 'outline'}
                                                onClick={() => setTemperature('Hot')}
                                                className={cn("flex-1", !canCold && "cursor-default hover:bg-primary/90")}
                                                disabled={!canCold && temperature === 'Hot'} // Read-only look if only option? No, just button.
                                            >
                                                Panas
                                            </Button>
                                        )}
                                        {canCold && (
                                            <Button
                                                variant={temperature === 'Cold' ? 'default' : 'outline'}
                                                onClick={() => setTemperature('Cold')}
                                                className={cn("flex-1", !canHot && "cursor-default hover:bg-primary/90")}
                                                disabled={!canHot && temperature === 'Cold'}
                                            >
                                                Dingin
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            )}

                            <div className="flex items-center justify-between mb-6 bg-secondary/30 p-3 rounded-lg border border-secondary">
                                <span className="text-sm font-medium">Jumlah</span>
                                <div className="flex items-center gap-3">
                                    <Button variant="outline" size="icon" onClick={handleDecrement} className="h-8 w-8 rounded-full">
                                        <Minus className="w-3 h-3" />
                                    </Button>
                                    <span className="font-semibold w-4 text-center">{quantity}</span>
                                    <Button variant="outline" size="icon" onClick={handleIncrement} className="h-8 w-8 rounded-full">
                                        <Plus className="w-3 h-3" />
                                    </Button>
                                </div>
                            </div>

                            <Button
                                className="w-full py-6 text-base gap-2 group"
                                onClick={() => {
                                    if (product) onAddToCart?.(product, quantity, showTemperature ? temperature : undefined);
                                    onClose();
                                }}
                            >
                                <ShoppingCart className="w-5 h-5 group-hover:animate-bounce" /> Tambahkan ke Pesanan
                            </Button>

                            <Button
                                variant="outline"
                                className="w-full py-6 text-base gap-2 mt-3 border-primary text-primary hover:bg-primary/10"
                                onClick={() => window.open('https://gofood.link/a/Sf6ppZN', '_blank')}
                            >
                                <ExternalLink className="w-5 h-5" /> Pesan via GoFood
                            </Button>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default ProductModal;
