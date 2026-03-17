import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import { PageProps } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useState, ChangeEvent } from "react";
import { Save } from "lucide-react";

interface Hero {
    id: number;
    title: string;
    subtitle: string;
    background_image?: string;
    button_text: string;
    button_link: string;
}

interface EditHeroProps extends PageProps {
    hero: Hero;
}

export default function Edit({ auth, hero }: EditHeroProps) {
    const { data, setData, post, processing, errors, recentlySuccessful } = useForm({
        title: hero.title || "",
        subtitle: hero.subtitle || "",
        button_text: hero.button_text || "",
        button_link: hero.button_link || "",
        background_image: null as File | null,
        _method: "POST" as string,
    });

    const [previewImage, setPreviewImage] = useState<string | null>(hero.background_image || null);

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setData("background_image", file);
            setPreviewImage(URL.createObjectURL(file));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route("hero.update"));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Kelola Hero Section
                </h2>
            }
        >
            <Head title="Kelola Hero Section" />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">

                    <form onSubmit={handleSubmit} className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 space-y-6">

                        {recentlySuccessful && (
                            <div className="bg-green-50 text-green-600 p-4 rounded-md mb-4">
                                Perubahan berhasil disimpan!
                            </div>
                        )}

                        <div className="grid gap-2">
                            <Label htmlFor="title">Judul Utama (Title)</Label>
                            <Input
                                id="title"
                                value={data.title}
                                onChange={(e) => setData("title", e.target.value)}
                                required
                            />
                            {errors.title && <span className="text-red-500 text-sm">{errors.title}</span>}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="subtitle">Sub-Judul (Subtitle)</Label>
                            <Textarea
                                id="subtitle"
                                value={data.subtitle}
                                onChange={(e) => setData("subtitle", e.target.value)}
                                rows={4}
                            />
                            {errors.subtitle && <span className="text-red-500 text-sm">{errors.subtitle}</span>}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="button_text">Teks Tombol</Label>
                                <Input
                                    id="button_text"
                                    value={data.button_text}
                                    onChange={(e) => setData("button_text", e.target.value)}
                                    required
                                />
                                {errors.button_text && <span className="text-red-500 text-sm">{errors.button_text}</span>}
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="button_link">Link Tombol</Label>
                                <Input
                                    id="button_link"
                                    value={data.button_link}
                                    onChange={(e) => setData("button_link", e.target.value)}
                                    required
                                />
                                {errors.button_link && <span className="text-red-500 text-sm">{errors.button_link}</span>}
                            </div>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="background_image">Gambar Background</Label>
                            <div className="space-y-4">
                                {previewImage ? (
                                    <div className="relative w-full h-64 rounded-lg overflow-hidden border border-gray-200">
                                        <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                                    </div>
                                ) : (
                                    <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                                        No Image Selected (Using Default)
                                    </div>
                                )}

                                <Input
                                    id="background_image"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="cursor-pointer"
                                />
                                <p className="text-xs text-muted-foreground">Format: JPG, PNG. Max: 4MB.</p>
                            </div>
                            {errors.background_image && <span className="text-red-500 text-sm">{errors.background_image}</span>}
                        </div>

                        <div className="flex justify-end pt-4">
                            <Button type="submit" disabled={processing} className="w-full sm:w-auto">
                                <Save className="w-4 h-4 mr-2" /> Simpan Perubahan
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
