import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import { PageProps } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Plus, Pencil, Trash2, Coffee, Award, Armchair, Shield, Star, Heart } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter
} from "@/components/ui/dialog";
import { useState } from "react";

interface Feature {
    id: number;
    icon: string;
    title: string;
    description: string;
}

interface FeatureIndexProps extends PageProps {
    features: Feature[];
}

const iconOptions = [
    { name: 'Coffee', icon: <Coffee className="w-4 h-4" /> },
    { name: 'Award', icon: <Award className="w-4 h-4" /> },
    { name: 'Armchair', icon: <Armchair className="w-4 h-4" /> },
    { name: 'Shield', icon: <Shield className="w-4 h-4" /> },
    { name: 'Star', icon: <Star className="w-4 h-4" /> },
    { name: 'Heart', icon: <Heart className="w-4 h-4" /> },
];

export default function Index({ auth, features }: FeatureIndexProps) {
    const [editingFeature, setEditingFeature] = useState<Feature | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const { data, setData, post, put, delete: destroy, processing, errors, reset } = useForm({
        icon: "Coffee",
        title: "",
        description: "",
    });

    const handleEdit = (feature: Feature) => {
        setEditingFeature(feature);
        setData({
            icon: feature.icon,
            title: feature.title,
            description: feature.description,
        });
        setIsDialogOpen(true);
    };

    const handleAdd = () => {
        setEditingFeature(null);
        reset();
        setIsDialogOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingFeature) {
            put(route("features.update", editingFeature.id), {
                onSuccess: () => {
                    setIsDialogOpen(false);
                    reset();
                },
            });
        } else {
            post(route("features.store"), {
                onSuccess: () => {
                    setIsDialogOpen(false);
                    reset();
                },
            });
        }
    };

    const handleDelete = (id: number) => {
        if (confirm("Apakah Anda yakin ingin menghapus fitur ini?")) {
            destroy(route("features.destroy", id));
        }
    };

    const getIcon = (iconName: string) => {
        const option = iconOptions.find(o => o.name === iconName);
        return option ? option.icon : <Coffee className="w-4 h-4" />;
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                        Kelola Fitur Unggulan
                    </h2>
                    <Button onClick={handleAdd}>
                        <Plus className="w-4 h-4 mr-2" /> Tambah Fitur
                    </Button>
                </div>
            }
        >
            <Head title="Kelola Fitur" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {features.map((feature) => (
                                    <div key={feature.id} className="border border-gray-200 rounded-xl p-6 relative group hover:shadow-md transition-shadow">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="p-3 bg-primary/10 rounded-full text-primary">
                                                {getIcon(feature.icon)}
                                            </div>
                                            <h3 className="font-semibold text-lg">{feature.title}</h3>
                                        </div>
                                        <p className="text-gray-500 text-sm mb-6">{feature.description}</p>

                                        <div className="flex gap-2">
                                            <Button variant="outline" size="sm" onClick={() => handleEdit(feature)}>
                                                <Pencil className="w-4 h-4 mr-2" /> Edit
                                            </Button>
                                            <Button variant="destructive" size="sm" onClick={() => handleDelete(feature.id)}>
                                                <Trash2 className="w-4 h-4 mr-2" /> Hapus
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{editingFeature ? "Edit Fitur" : "Tambah Fitur Baru"}</DialogTitle>
                    </DialogHeader>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid gap-2">
                            <Label>Icon</Label>
                            <div className="grid grid-cols-6 gap-2">
                                {iconOptions.map((option) => (
                                    <button
                                        key={option.name}
                                        type="button"
                                        onClick={() => setData("icon", option.name)}
                                        className={`p-2 rounded-md border flex items-center justify-center transition-colors ${data.icon === option.name
                                                ? "bg-primary text-white border-primary"
                                                : "bg-gray-50 border-gray-200 hover:bg-gray-100"
                                            }`}
                                    >
                                        {option.icon}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="title">Judul Fitur</Label>
                            <Input
                                id="title"
                                value={data.title}
                                onChange={(e) => setData("title", e.target.value)}
                                required
                            />
                            {errors.title && <span className="text-red-500 text-sm">{errors.title}</span>}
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

                        <DialogFooter>
                            <Button type="submit" disabled={processing}>
                                {editingFeature ? "Simpan Perubahan" : "Tambah Fitur"}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </AuthenticatedLayout>
    );
}
