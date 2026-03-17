import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, useForm, router } from "@inertiajs/react";
import { PageProps } from "@/types";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Pencil, Trash2, Image as ImageIcon, Star, Check, ChevronsUpDown } from "lucide-react";
import { useState, ChangeEvent } from "react";
import { cn } from "@/lib/utils";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge";

import { Product, Category } from "@/types/models";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
    PaginationEllipsis,
} from "@/components/ui/pagination";

interface PaginatedProducts {
    data: Product[];
    links: { url: string | null; label: string; active: boolean }[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
}

interface AdminProductIndexProps extends PageProps {
    products: PaginatedProducts;
    categories: Category[];
}

export default function Index({ auth, products, categories }: AdminProductIndexProps) {
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [previewImage, setPreviewImage] = useState<string | null>(null);
    const [openCategory, setOpenCategory] = useState(false);

    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        name: "",
        price: "",
        category: "",
        description: "",
        is_favorite: false,
        can_hot: true,
        can_cold: true,
        image: null as File | null,
        _method: "POST" as string,
    });

    const handleOpenModal = (product?: Product) => {
        clearErrors();
        if (product) {
            setEditingProduct(product);
            setData({
                name: product.name,
                price: product.price,
                category: product.category,
                description: product.description || "",
                is_favorite: !!product.is_favorite,
                can_hot: !!product.can_hot,
                can_cold: !!product.can_cold,
                image: null,
                _method: "PUT",
            });
            setPreviewImage(product.image);
        } else {
            setEditingProduct(null);
            reset();
            setPreviewImage(null);
            setData("_method", "POST");
        }
        setIsModalOpen(true);
    };

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setData("image", file);
            setPreviewImage(URL.createObjectURL(file));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingProduct) {
            post(route("products.update", editingProduct.id), {
                onSuccess: () => setIsModalOpen(false),
                forceFormData: true,
            });
        } else {
            post(route("products.store"), {
                onSuccess: () => setIsModalOpen(false),
                forceFormData: true,
            });
        }
    };

    const handleDelete = (product: Product) => {
        if (confirm("Apakah anda yakin ingin menghapus menu ini?")) {
            router.delete(route("products.destroy", product.id));
        }
    };

    // Helper to manage multi-select categories
    const toggleCategory = (categoryName: string) => {
        const currentCategories = data.category ? data.category.split(',').map(c => c.trim()) : [];
        let newCategories;

        if (currentCategories.includes(categoryName)) {
            newCategories = currentCategories.filter(c => c !== categoryName);
        } else {
            newCategories = [...currentCategories, categoryName];
        }

        setData("category", newCategories.join(', '));
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <h2 className="font-semibold text-xl text-foreground leading-tight">
                        Manajemen Menu
                    </h2>
                    <Button onClick={() => handleOpenModal()} className="w-full sm:w-auto">
                        <Plus className="w-4 h-4 mr-2" /> Tambah Menu
                    </Button>
                </div>
            }
        >
            <Head title="Manajemen Menu" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-card overflow-hidden shadow-sm sm:rounded-lg p-6 border border-border">
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[100px]">Gambar</TableHead>
                                        <TableHead>Nama Menu</TableHead>
                                        <TableHead>Harga</TableHead>
                                        <TableHead>Kategori</TableHead>
                                        <TableHead>Favorit</TableHead>
                                        <TableHead className="text-right">Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {products.data.map((product) => (
                                        <TableRow key={product.id}>
                                            <TableCell>
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="w-12 h-12 object-cover rounded-md"
                                                />
                                            </TableCell>
                                            <TableCell className="font-medium">{product.name}</TableCell>
                                            <TableCell>{product.price}</TableCell>
                                            <TableCell>
                                                <div className="flex flex-wrap gap-1">
                                                    {product.category.split(',').map((cat, idx) => (
                                                        <span key={idx} className="px-2 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-semibold">
                                                            {cat.trim()}
                                                        </span>
                                                    ))}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                {product.is_favorite ? (
                                                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                                                ) : (
                                                    <Star className="w-5 h-5 text-gray-300" />
                                                )}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex justify-end gap-2">
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        onClick={() => handleOpenModal(product)}
                                                    >
                                                        <Pencil className="w-4 h-4" />
                                                    </Button>
                                                    <Button
                                                        variant="destructive"
                                                        size="icon"
                                                        onClick={() => handleDelete(product)}
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                        
                        {/* Pagination */}
                        {products.last_page > 1 && (
                            <div className="mt-6 flex justify-center">
                                <Pagination>
                                    <PaginationContent>
                                        {products.links.map((link, i) => {
                                            // Don't render "Previous" or "Next" if they don't have a URL (disabled state)
                                            if (!link.url && (link.label.includes('Previous') || link.label.includes('Next'))) {
                                                return null;
                                            }

                                            // Render Previous Button
                                            if (link.label.includes('Previous')) {
                                                return (
                                                    <PaginationItem key={i}>
                                                        <PaginationPrevious
                                                            href={link.url || '#'}
                                                            className={cn(!link.url && "opacity-50 pointer-events-none")}
                                                        />
                                                    </PaginationItem>
                                                );
                                            }

                                            // Render Next Button
                                            if (link.label.includes('Next')) {
                                                return (
                                                    <PaginationItem key={i}>
                                                        <PaginationNext
                                                            href={link.url || '#'}
                                                            className={cn(!link.url && "opacity-50 pointer-events-none")}
                                                        />
                                                    </PaginationItem>
                                                );
                                            }

                                            // Render Ellipsis
                                            if (link.label === '...') {
                                                return (
                                                    <PaginationItem key={i}>
                                                        <PaginationEllipsis />
                                                    </PaginationItem>
                                                );
                                            }

                                            // Render Page Links
                                            return (
                                                <PaginationItem key={i}>
                                                    <PaginationLink
                                                        href={link.url || '#'}
                                                        isActive={link.active}
                                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                                    />
                                                </PaginationItem>
                                            );
                                        })}
                                    </PaginationContent>
                                </Pagination>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle>{editingProduct ? "Edit Menu" : "Tambah Menu Baru"}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Nama Menu</Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) => setData("name", e.target.value)}
                                required
                            />
                            {errors.name && <span className="text-red-500 text-sm">{errors.name}</span>}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="price">Harga (misal: Rp 25.000)</Label>
                                <Input
                                    id="price"
                                    value={data.price}
                                    onChange={(e) => setData("price", e.target.value)}
                                    required
                                />
                                {errors.price && <span className="text-red-500 text-sm">{errors.price}</span>}
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="category">Kategori</Label>
                                <Popover open={openCategory} onOpenChange={setOpenCategory}>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            role="combobox"
                                            aria-expanded={openCategory}
                                            className="justify-between w-full font-normal"
                                        >
                                            <span className="truncate">
                                                {data.category
                                                    ? data.category
                                                    : "Pilih kategori..."}
                                            </span>
                                            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                                        <Command>
                                            <CommandInput placeholder="Cari kategori..." />
                                            <CommandList>
                                                <CommandEmpty>Kategori tidak ditemukan.</CommandEmpty>
                                                <CommandGroup>
                                                    {categories.map((category) => (
                                                        <CommandItem
                                                            key={category.id}
                                                            value={category.name}
                                                            onSelect={(currentValue) => {
                                                                toggleCategory(category.name);
                                                            }}
                                                        >
                                                            <Check
                                                                className={cn(
                                                                    "mr-2 h-4 w-4",
                                                                    data.category.split(',').map(c => c.trim()).includes(category.name)
                                                                        ? "opacity-100"
                                                                        : "opacity-0"
                                                                )}
                                                            />
                                                            {category.name}
                                                        </CommandItem>
                                                    ))}
                                                </CommandGroup>
                                            </CommandList>
                                        </Command>
                                    </PopoverContent>
                                </Popover>
                                {errors.category && <span className="text-red-500 text-sm">{errors.category}</span>}
                            </div>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="description">Deskripsi</Label>
                            <Textarea
                                id="description"
                                value={data.description}
                                onChange={(e) => setData("description", e.target.value)}
                                required
                            />
                            {errors.description && <span className="text-red-500 text-sm">{errors.description}</span>}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="image">Gambar Menu</Label>
                            <div className="flex items-center gap-4">
                                {previewImage && (
                                    <img src={previewImage} alt="Preview" className="w-16 h-16 object-cover rounded-md border" />
                                )}
                                <Input
                                    id="image"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="cursor-pointer"
                                    required={!editingProduct} // Required only for new products
                                />
                            </div>
                            {errors.image && <span className="text-red-500 text-sm">{errors.image}</span>}
                        </div>

                        <div className="flex items-center space-x-2 bg-yellow-50 p-3 rounded-lg border border-yellow-100">
                            <Checkbox
                                id="is_favorite"
                                checked={!!data.is_favorite}
                                onCheckedChange={(checked) => setData("is_favorite", checked === true)}
                            />
                            <div className="grid gap-1.5 leading-none">
                                <label
                                    htmlFor="is_favorite"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-2"
                                >
                                    Tandai sebagai Menu Favorit <Star className="w-3 h-3 text-yellow-600 fill-yellow-600" />
                                </label>
                                <p className="text-xs text-muted-foreground">
                                    Menu ini akan muncul di bagian "Menu Unggulan" di beranda.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center space-x-2 bg-secondary/20 p-3 rounded-lg border border-secondary/50">
                                <Checkbox
                                    id="can_hot"
                                    checked={!!data.can_hot}
                                    onCheckedChange={(checked) => setData("can_hot", checked === true)}
                                />
                                <Label htmlFor="can_hot" className="cursor-pointer">Bisa Panas</Label>
                            </div>
                            <div className="flex items-center space-x-2 bg-secondary/20 p-3 rounded-lg border border-secondary/50">
                                <Checkbox
                                    id="can_cold"
                                    checked={!!data.can_cold}
                                    onCheckedChange={(checked) => setData("can_cold", checked === true)}
                                />
                                <Label htmlFor="can_cold" className="cursor-pointer">Bisa Dingin</Label>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-4">
                            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                                Batal
                            </Button>
                            <Button type="submit" disabled={processing}>
                                {processing ? "Menyimpan..." : "Simpan"}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </AuthenticatedLayout>
    );
}
