import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { Coffee, ArrowRight, Image, Info, Star, Users, Phone, MessageSquare } from 'lucide-react';

export default function Dashboard() {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-foreground">
                    Dashboard Admin
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Manage Menu Card */}
                        <div className="overflow-hidden bg-card shadow-sm sm:rounded-lg border border-border hover:shadow-md transition-shadow">
                            <div className="p-6">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="p-3 bg-amber-50/50 rounded-full">
                                        <Coffee className="w-8 h-8 text-amber-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-foreground">Manajemen Menu</h3>
                                        <p className="text-sm text-muted-foreground">Kelola daftar produk, harga, dan kategori.</p>
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <Link
                                        href={route('products.index')}
                                        className="inline-flex items-center text-sm font-medium text-amber-600 hover:text-amber-700"
                                    >
                                        Kelola Sekarang <ArrowRight className="w-4 h-4 ml-1" />
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Manage Hero Card */}
                        <div className="overflow-hidden bg-card shadow-sm sm:rounded-lg border border-border hover:shadow-md transition-shadow">
                            <div className="p-6">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="p-3 bg-blue-50/50 rounded-full">
                                        <Image className="w-8 h-8 text-blue-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-foreground">Hero Section</h3>
                                        <p className="text-sm text-muted-foreground">Update teks utama dan gambar background.</p>
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <Link
                                        href={route('hero.edit')}
                                        className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700"
                                    >
                                        Edit Konten <ArrowRight className="w-4 h-4 ml-1" />
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Manage About Card */}
                        <div className="overflow-hidden bg-card shadow-sm sm:rounded-lg border border-border hover:shadow-md transition-shadow">
                            <div className="p-6">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="p-3 bg-purple-50/50 rounded-full">
                                        <Info className="w-8 h-8 text-purple-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-foreground">Tentang Kami</h3>
                                        <p className="text-sm text-muted-foreground">Edit sejarah dan filosofi kafe.</p>
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <Link
                                        href={route('about.edit')}
                                        className="inline-flex items-center text-sm font-medium text-purple-600 hover:text-purple-700"
                                    >
                                        Edit Tentang <ArrowRight className="w-4 h-4 ml-1" />
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Manage Features Card */}
                        <div className="overflow-hidden bg-card shadow-sm sm:rounded-lg border border-border hover:shadow-md transition-shadow">
                            <div className="p-6">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="p-3 bg-green-50/50 rounded-full">
                                        <Star className="w-8 h-8 text-green-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-foreground">Fitur Unggulan</h3>
                                        <p className="text-sm text-muted-foreground">Kelola poin utama kelebihan kafe.</p>
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <Link
                                        href={route('features.index')}
                                        className="inline-flex items-center text-sm font-medium text-green-600 hover:text-green-700"
                                    >
                                        Kelola Fitur <ArrowRight className="w-4 h-4 ml-1" />
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Manage Team Card */}
                        <div className="overflow-hidden bg-card shadow-sm sm:rounded-lg border border-border hover:shadow-md transition-shadow">
                            <div className="p-6">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="p-3 bg-red-50/50 rounded-full">
                                        <Users className="w-8 h-8 text-red-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-foreground">Tim Ahli</h3>
                                        <p className="text-sm text-muted-foreground">Manage profil tim dan barista.</p>
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <Link
                                        href={route('teams.index')}
                                        className="inline-flex items-center text-sm font-medium text-red-600 hover:text-red-700"
                                    >
                                        Kelola Tim <ArrowRight className="w-4 h-4 ml-1" />
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Manage Categories Card */}
                        <div className="overflow-hidden bg-card shadow-sm sm:rounded-lg border border-border hover:shadow-md transition-shadow">
                            <div className="p-6">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="p-3 bg-orange-50/50 rounded-full"> {/* Using orange for categories */}
                                        <MessageSquare className="w-8 h-8 text-orange-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-foreground">Manajemen Kategori</h3>
                                        <p className="text-sm text-muted-foreground">Tambah, edit, atau hapus kategori menu.</p>
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <Link
                                        href={route('categories.index')}
                                        className="inline-flex items-center text-sm font-medium text-orange-600 hover:text-orange-700"
                                    >
                                        Kelola Kategori <ArrowRight className="w-4 h-4 ml-1" />
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Manage Contact Card */}
                        <div className="overflow-hidden bg-card shadow-sm sm:rounded-lg border border-border hover:shadow-md transition-shadow">
                            <div className="p-6">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="p-3 bg-blue-50/50 rounded-full">
                                        <Phone className="w-8 h-8 text-blue-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-foreground">Kontak & Lokasi</h3>
                                        <p className="text-sm text-muted-foreground">Update alamat, WA, dan jam buka.</p>
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <Link
                                        href={route('contact.edit')}
                                        className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700"
                                    >
                                        Kelola Kontak <ArrowRight className="w-4 h-4 ml-1" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
