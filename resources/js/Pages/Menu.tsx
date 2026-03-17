import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/menu/ProductCard";
import ProductModal from "@/components/menu/ProductModal";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import heroImage from "@/assets/hero-cafe.jpg";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, ShoppingCart, Plus, Minus, Trash2, Send, ExternalLink } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
  description?: string;
}

interface ContactSetting {
  whatsapp_number: string;
  order_whatsapp_number?: string;
}

interface CartItem extends Product {
  quantity: number;
  temperature?: string;
}

interface Category {
  id: number;
  name: string;
}

interface MenuProps {
  products: Product[];
  categories: Category[];
  contactSetting: ContactSetting;
}

const Menu = ({ products, categories, contactSetting }: MenuProps) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  // Use passed categories + "All"
  const allCategories = useMemo(() => {
    return ["All", ...categories.map(c => c.name)];
  }, [categories]);

  const filteredProducts = products.filter(product => {
    const productCategories = product.category ? product.category.split(",").map(c => c.trim()) : [];
    const matchesCategory = activeCategory === "All" || productCategories.includes(activeCategory);
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const priceValue = parseInt(item.price.replace(/[^0-9]/g, "")) || 0;
      return sum + (priceValue * item.quantity);
    }, 0);
  }, [cart]);

  const addToCart = (product: Product, quantity: number = 1, temperature?: string) => {
    setCart(prev => {
      // Check for existing item with same ID AND same temperature
      const existing = prev.find(item => item.id === product.id && item.temperature === temperature);
      if (existing) {
        return prev.map(item =>
          (item.id === product.id && item.temperature === temperature)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity, temperature }];
    });
  };

  const updateQuantity = (id: number, delta: number, temperature?: string) => {
    setCart(prev => prev.map(item => {
      if (item.id === id && item.temperature === temperature) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: number, temperature?: string) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.temperature === temperature)));
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;

    const waNumber = contactSetting?.order_whatsapp_number || contactSetting?.whatsapp_number || "6281234567890";
    let message = "Halo De Raden! Saya ingin memesan:\n\n";

    cart.forEach(item => {
      const tempInfo = item.temperature ? ` (${item.temperature})` : "";
      message += `• ${item.name}${tempInfo} (${item.quantity}x) - ${item.price}\n`;
    });

    message += `\nTotal Pesanan: Rp ${cartTotal.toLocaleString('id-ID')}\n\nMohon konfirmasi pesanan saya. Terima kasih!`;

    const whatsappUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <Layout>
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddToCart={addToCart}
      />

      {/* Menu Header Banner */}
      <div className="relative h-[40vh] min-h-[350px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img
            src={heroImage}
            className="w-full h-full object-cover"
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="font-serif text-5xl md:text-6xl font-bold mb-4"
          >
            Menu Kami
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-white/80 max-w-xl mx-auto"
          >
            Temukan favorit baru Anda hari ini.
          </motion.p>
        </div>
      </div>

      <section className="py-20 min-h-screen">
        <div className="container mx-auto px-4 md:px-12">

          {/* Controls Bar (Sticky) */}
          <div className="mb-12 sticky top-20 z-40 bg-background/80 backdrop-blur-md py-4 -mx-4 px-4 md:mx-0 md:px-0 md:rounded-2xl border-b md:border border-border/50">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 max-w-6xl mx-auto">

              <div className="flex items-center gap-3 w-full md:w-auto">
                {/* Search */}
                <div className="relative flex-1 md:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Cari menu favorit..."
                    className="pl-10 bg-secondary/50 border-secondary focus:bg-background transition-all"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                {/* Cart Toggle */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="icon" className="relative shrink-0">
                      <ShoppingCart className="w-5 h-5" />
                      {cartCount > 0 && (
                        <Badge className="absolute -top-2 -right-2 px-1.5 h-5 min-w-5 flex items-center justify-center bg-primary text-white border-2 border-background">
                          {cartCount}
                        </Badge>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent className="w-full sm:max-w-md flex flex-col p-6">
                    <SheetHeader>
                      <SheetTitle className="flex items-center gap-2 text-2xl font-serif">
                        <ShoppingCart className="w-6 h-6" /> Pesanan Anda
                      </SheetTitle>
                    </SheetHeader>

                    <div className="flex-1 overflow-hidden mt-6">
                      {cart.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-border rounded-xl">
                          <ShoppingCart className="w-12 h-12 text-muted-foreground mb-4 opacity-20" />
                          <p className="text-muted-foreground">Keranjang Anda masih kosong.</p>
                          <SheetTrigger asChild>
                            <Button variant="link" className="mt-2 text-primary">Mulai Belanja</Button>
                          </SheetTrigger>
                        </div>
                      ) : (
                        <ScrollArea className="h-full pr-4">
                          <div className="space-y-6">
                            {cart.map((item, index) => (
                              <div key={`${item.id}-${item.temperature || 'default'}-${index}`} className="flex gap-4 group">
                                <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-border">
                                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 space-y-1">
                                  <div className="flex justify-between items-start">
                                    <div>
                                      <h4 className="font-medium text-foreground">{item.name}</h4>
                                      {item.temperature && (
                                        <span className="text-xs text-muted-foreground bg-secondary px-1.5 py-0.5 rounded">
                                          {item.temperature === 'Hot' ? 'Panas' : 'Dingin'}
                                        </span>
                                      )}
                                    </div>
                                    <button onClick={() => removeFromCart(item.id, item.temperature)} className="text-muted-foreground hover:text-red-500 transition-colors">
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                  <p className="text-sm text-primary font-semibold">{item.price}</p>
                                  <div className="flex items-center gap-3 pt-1">
                                    <Button variant="outline" size="icon" onClick={() => updateQuantity(item.id, -1, item.temperature)} className="h-7 w-7 rounded-full">
                                      <Minus className="w-3 h-3" />
                                    </Button>
                                    <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                                    <Button variant="outline" size="icon" onClick={() => updateQuantity(item.id, 1, item.temperature)} className="h-7 w-7 rounded-full">
                                      <Plus className="w-3 h-3" />
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </ScrollArea>
                      )}
                    </div>

                    {cart.length > 0 && (
                      <div className="pt-6 space-y-4">
                        <Separator />
                        <div className="flex justify-between items-center text-lg font-bold">
                          <span>Total Estimasi</span>
                          <span>Rp {cartTotal.toLocaleString('id-ID')}</span>
                        </div>
                        <SheetFooter>
                          <Button className="w-full py-6 text-base gap-2" onClick={handleCheckout}>
                            <Send className="w-5 h-5" /> Pesan via WhatsApp
                          </Button>
                          <Button variant="outline" className="w-full py-6 text-base gap-2 mt-2 border-primary text-primary hover:bg-primary/10" onClick={() => window.open('https://gofood.link/a/Sf6ppZN', '_blank')}>
                            <ExternalLink className="w-5 h-5" /> Pesan via GoFood
                          </Button>
                        </SheetFooter>
                        <p className="text-[10px] text-center text-muted-foreground uppercase tracking-wider">
                          Pesanan akan dikirimkan langsung ke WhatsApp kami
                        </p>
                      </div>
                    )}
                  </SheetContent>
                </Sheet>
              </div>


              {/* Categories */}
              <div className="flex overflow-x-auto pb-2 md:pb-0 gap-2 w-full md:w-auto scrollbar-hide">
                {allCategories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border border-transparent",
                      activeCategory === category
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:border-border"
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Grid / Categorized Sections */}
          <AnimatePresence mode="wait">
            {activeCategory === "All" && !searchQuery ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-12"
              >
                {allCategories.filter(c => c !== "All").map((category) => {
                  const categoryProducts = products.filter((p) => {
                    if (!p.category) return false;
                    return p.category.split(',').map(c => c.trim()).includes(category);
                  });
                  if (categoryProducts.length === 0) return null;

                  return (
                    <div key={category} className="space-y-4">
                      <div className="flex items-center justify-between px-1 md:px-0">
                        <h3 className="font-serif text-2xl font-semibold text-foreground">{category}</h3>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-primary hover:text-primary/80"
                          onClick={() => setActiveCategory(category)}
                        >
                          Lihat Semua
                        </Button>
                      </div>

                      <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-6 -mx-4 px-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 md:pb-0 md:mx-auto md:px-0 max-w-6xl scrollbar-hide">
                        {categoryProducts.map((product) => (
                          <div key={product.id} className="min-w-[260px] md:min-w-0 snap-center">
                            <ProductCard
                              name={product.name}
                              price={product.price}
                              image={product.image}
                              category={product.category}
                              className="cursor-pointer h-full"
                              onAddToCart={() => addToCart(product)}
                              onClick={() => handleProductClick(product)}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="filtered-grid"
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto"
              >
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                    className="min-w-0"
                  >
                    <ProductCard
                      name={product.name}
                      price={product.price}
                      image={product.image}
                      category={product.category}
                      className="cursor-pointer h-full"
                      onAddToCart={() => addToCart(product)}
                      onClick={() => handleProductClick(product)}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {filteredProducts.length === 0 && searchQuery && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="inline-block p-6 rounded-full bg-secondary mb-4">
                <Search className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-medium text-foreground mb-2">Tidak ditemukan</h3>
              <p className="text-muted-foreground">Coba kata kunci lain atau ganti kategori.</p>
            </motion.div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Menu;
