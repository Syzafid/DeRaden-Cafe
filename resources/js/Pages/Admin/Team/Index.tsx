import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import { PageProps } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Plus, Pencil, Trash2, User, Save } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter
} from "@/components/ui/dialog";
import { useState, ChangeEvent } from "react";

interface TeamMember {
    id: number;
    name: string;
    role: string;
    bio: string;
    image?: string;
    twitter_link?: string;
    instagram_link?: string;
    linkedin_link?: string;
}

interface TeamIndexProps extends PageProps {
    teams: TeamMember[];
}

export default function Index({ auth, teams }: TeamIndexProps) {
    const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [previewImage, setPreviewImage] = useState<string | null>(null);

    const { data, setData, post, reset, processing, errors, recentlySuccessful, delete: destroy } = useForm({
        name: "",
        role: "",
        bio: "",
        twitter_link: "",
        instagram_link: "",
        linkedin_link: "",
        image: null as File | null,
        _method: "POST" as string,
    });

    const handleAdd = () => {
        setEditingMember(null);
        reset();
        setPreviewImage(null);
        setData("_method", "POST");
        setIsDialogOpen(true);
    };

    const handleEdit = (member: TeamMember) => {
        setEditingMember(member);
        setData({
            name: member.name,
            role: member.role,
            bio: member.bio,
            twitter_link: member.twitter_link || "",
            instagram_link: member.instagram_link || "",
            linkedin_link: member.linkedin_link || "",
            image: null as File | null,
            _method: "PUT",
        });
        setPreviewImage(member.image || null);
        setIsDialogOpen(true);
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

        const url = editingMember
            ? route("teams.update", editingMember.id)
            : route("teams.store");

        // Since we are uploading images, we use POST with _method="PUT" for updates
        post(url, {
            onSuccess: () => {
                setIsDialogOpen(false);
                reset();
            },
        });
    };

    const handleDelete = (id: number) => {
        if (confirm("Hapus anggota tim ini?")) {
            destroy(route("teams.destroy", id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                        Kelola Tim Ahli
                    </h2>
                    <Button onClick={handleAdd}>
                        <Plus className="w-4 h-4 mr-2" /> Tambah Anggota
                    </Button>
                </div>
            }
        >
            <Head title="Kelola Tim" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {teams.map((member) => (
                                <div key={member.id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                                    <div className="h-48 bg-gray-50 flex items-center justify-center relative overflow-hidden">
                                        {member.image ? (
                                            <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <User className="w-20 h-20 text-gray-300" />
                                        )}
                                    </div>
                                    <div className="p-6">
                                        <h3 className="font-serif text-xl font-bold mb-1">{member.name}</h3>
                                        <p className="text-primary text-xs font-semibold uppercase tracking-wider mb-4">{member.role}</p>
                                        <p className="text-gray-500 text-sm line-clamp-3 mb-6">{member.bio}</p>

                                        <div className="flex gap-2">
                                            <Button variant="outline" size="sm" className="flex-1" onClick={() => handleEdit(member)}>
                                                <Pencil className="w-4 h-4 mr-2" /> Edit
                                            </Button>
                                            <Button variant="destructive" size="sm" onClick={() => handleDelete(member.id)}>
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>{editingMember ? "Edit Anggota Tim" : "Tambah Anggota Tim"}</DialogTitle>
                    </DialogHeader>

                    <form onSubmit={handleSubmit} className="space-y-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Nama Lengkap</Label>
                                <Input id="name" value={data.name} onChange={e => setData("name", e.target.value)} required />
                                {errors.name && <span className="text-red-500 text-sm">{errors.name}</span>}
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="role">Jabatan / Peran</Label>
                                <Input id="role" value={data.role} onChange={e => setData("role", e.target.value)} required />
                                {errors.role && <span className="text-red-500 text-sm">{errors.role}</span>}
                            </div>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="bio">Biografi Singkat</Label>
                            <Textarea id="bio" value={data.bio} onChange={e => setData("bio", e.target.value)} rows={3} required />
                            {errors.bio && <span className="text-red-500 text-sm">{errors.bio}</span>}
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="twitter">Twitter Link</Label>
                                <Input id="twitter" value={data.twitter_link} onChange={e => setData("twitter_link", e.target.value)} placeholder="#" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="instagram">Instagram Link</Label>
                                <Input id="instagram" value={data.instagram_link} onChange={e => setData("instagram_link", e.target.value)} placeholder="#" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="linkedin">LinkedIn Link</Label>
                                <Input id="linkedin" value={data.linkedin_link} onChange={e => setData("linkedin_link", e.target.value)} placeholder="#" />
                            </div>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="image">Foto Profil</Label>
                            <div className="flex items-center gap-6">
                                <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden border">
                                    {previewImage ? <img src={previewImage} className="w-full h-full object-cover" /> : <User className="w-10 h-10 text-gray-300" />}
                                </div>
                                <Input type="file" onChange={handleImageChange} accept="image/*" />
                            </div>
                            {errors.image && <span className="text-red-500 text-sm">{errors.image}</span>}
                        </div>

                        <DialogFooter>
                            <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)}>Batal</Button>
                            <Button type="submit" disabled={processing}>
                                <Save className="w-4 h-4 mr-2" /> Simpan
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </AuthenticatedLayout>
    );
}
