import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import { PageProps } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useState, ChangeEvent } from "react";
import { Save } from "lucide-react";

interface About {
    id: number;
    title: string;
    content_1: string;
    content_2: string;
    image?: string;
    button_text: string;
    button_link: string;
}

interface EditAboutProps extends PageProps {
    about: About;
}

export default function Edit({ auth, about }: EditAboutProps) {
    const { data, setData, post, processing, errors, recentlySuccessful } = useForm({
        title: about.title || "",
        content_1: about.content_1 || "",
        content_2: about.content_2 || "",
        button_text: about.button_text || "",
        button_link: about.button_link || "",
        image: null as File | null,
        _method: "POST" as string,
    });

    const [previewImage, setPreviewImage] = useState<string | null>(about.image || null);

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setData("image", file);
            setPreviewImage(URL.createObjectURL(file));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route("about.update"));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Kelola About Section
                </h2>
            }
        >
            <Head title="Kelola About Section" />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">

                    <form onSubmit={handleSubmit} className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 space-y-6">

                        {recentlySuccessful && (
                            <div className="bg-green-50 text-green-600 p-4 rounded-md mb-4">
                                Perubahan berhasil disimpan!
                            </div>
                        )}

                        <div className="grid gap-2">
                            <Label htmlFor="title">Judul Seksi</Label>
                            <Input
                                id="title"
                                value={data.title}
                                onChange={(e) => setData("title", e.target.value)}
                                required
                            />
                            {errors.title && <span className="text-red-500 text-sm">{errors.title}</span>}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="content_1">Konten Paragraf 1</Label>
                            <Textarea
                                id="content_1"
                                value={data.content_1}
                                onChange={(e) => setData("content_1", e.target.value)}
                                rows={4}
                                required
                            />
                            {errors.content_1 && <span className="text-red-500 text-sm">{errors.content_1}</span>}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="content_2">Konten Paragraf 2</Label>
                            <Textarea
                                id="content_2"
                                value={data.content_2}
                                onChange={(e) => setData("content_2", e.target.value)}
                                rows={4}
                            />
                            {errors.content_2 && <span className="text-red-500 text-sm">{errors.content_2}</span>}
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
                            <Label htmlFor="image">Gambar Samping</Label>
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
                                    id="image"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="cursor-pointer"
                                />
                                <p className="text-xs text-muted-foreground">Format: JPG, PNG. Max: 4MB.</p>
                            </div>
                            {errors.image && <span className="text-red-500 text-sm">{errors.image}</span>}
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
