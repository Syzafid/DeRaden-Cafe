import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import { PageProps } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Save, MapPin, Clock, Phone, Map } from "lucide-react";

interface Contact {
    id: number;
    address: string;
    hours_weekday: string;
    hours_weekend: string;
    whatsapp_number: string;
    order_whatsapp_number: string;
    maps_embed_url: string;
}

interface EditContactProps extends PageProps {
    contact: Contact;
}

export default function Edit({ auth, contact }: EditContactProps) {
    const { data, setData, post, processing, errors, recentlySuccessful } = useForm({
        address: contact.address || "",
        hours_weekday: contact.hours_weekday || "",
        hours_weekend: contact.hours_weekend || "",
        whatsapp_number: contact.whatsapp_number || "",
        order_whatsapp_number: contact.order_whatsapp_number || "",
        maps_embed_url: contact.maps_embed_url || "",
        _method: "POST" as string,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route("contact.update"));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Kelola Informasi Kontak
                </h2>
            }
        >
            <Head title="Kelola Kontak" />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">

                    <form onSubmit={handleSubmit} className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 space-y-8">

                        {recentlySuccessful && (
                            <div className="bg-green-50 text-green-600 p-4 rounded-md mb-4 flex items-center gap-2">
                                <Save className="w-4 h-4" /> Perubahan berhasil disimpan!
                            </div>
                        )}

                        <div className="space-y-6">
                            <div className="flex items-center gap-2 text-primary font-semibold border-b pb-2">
                                <MapPin className="w-5 h-5" />
                                <h3>Lokasi & Alamat</h3>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="address">Alamat Lengkap</Label>
                                <Textarea
                                    id="address"
                                    value={data.address}
                                    onChange={(e) => setData("address", e.target.value)}
                                    rows={3}
                                    required
                                />
                                {errors.address && <span className="text-red-500 text-sm">{errors.address}</span>}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="maps_embed_url">URL Embed Google Maps</Label>
                                <Input
                                    id="maps_embed_url"
                                    value={data.maps_embed_url}
                                    onChange={(e) => setData("maps_embed_url", e.target.value)}
                                    required
                                    placeholder="https://www.google.com/maps/embed?pb=..."
                                />
                                <p className="text-xs text-muted-foreground">Paste URL 'src' dari kode embed Google Maps.</p>
                                {errors.maps_embed_url && <span className="text-red-500 text-sm">{errors.maps_embed_url}</span>}
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center gap-2 text-primary font-semibold border-b pb-2">
                                <Clock className="w-5 h-5" />
                                <h3>Jam Operasional</h3>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="hours_weekday">Senin - Jumat</Label>
                                    <Input
                                        id="hours_weekday"
                                        value={data.hours_weekday}
                                        onChange={(e) => setData("hours_weekday", e.target.value)}
                                        required
                                    />
                                    {errors.hours_weekday && <span className="text-red-500 text-sm">{errors.hours_weekday}</span>}
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="hours_weekend">Sabtu - Minggu</Label>
                                    <Input
                                        id="hours_weekend"
                                        value={data.hours_weekend}
                                        onChange={(e) => setData("hours_weekend", e.target.value)}
                                        required
                                    />
                                    {errors.hours_weekend && <span className="text-red-500 text-sm">{errors.hours_weekend}</span>}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center gap-2 text-primary font-semibold border-b pb-2">
                                <Phone className="w-5 h-5" />
                                <h3>Komunikasi</h3>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="whatsapp_number">Nomor WhatsApp (Umum)</Label>
                                <Input
                                    id="whatsapp_number"
                                    value={data.whatsapp_number}
                                    onChange={(e) => setData("whatsapp_number", e.target.value)}
                                    required
                                    placeholder="628123456789"
                                />
                                <p className="text-xs text-muted-foreground">Nomor utama yang tampil di halaman kontak.</p>
                                {errors.whatsapp_number && <span className="text-red-500 text-sm">{errors.whatsapp_number}</span>}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="order_whatsapp_number">Nomor WhatsApp (Pemesanan)</Label>
                                <Input
                                    id="order_whatsapp_number"
                                    value={data.order_whatsapp_number}
                                    onChange={(e) => setData("order_whatsapp_number", e.target.value)}
                                    placeholder="628123456789"
                                />
                                <p className="text-xs text-muted-foreground">Nomor khusus untuk menerima pesanan dari menu (Kosongkan jika sama dengan nomor umum).</p>
                                {errors.order_whatsapp_number && <span className="text-red-500 text-sm">{errors.order_whatsapp_number}</span>}
                            </div>
                        </div>

                        <div className="flex justify-end pt-4">
                            <Button type="submit" disabled={processing} className="w-full sm:w-auto">
                                <Save className="w-4 h-4 mr-2" /> Simpan Konfigurasi
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
