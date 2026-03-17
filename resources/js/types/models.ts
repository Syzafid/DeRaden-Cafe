export interface Product {
    id: number;
    name: string;
    price: string;
    description: string;
    category: string;
    is_favorite: boolean;
    can_hot: boolean;
    can_cold: boolean;
    image?: string;
    created_at?: string;
    updated_at?: string;
}

export interface Category {
    id: number;
    name: string;
    slug: string;
    order: number;
    created_at?: string;
    updated_at?: string;
}

export interface Hero {
    id: number;
    title: string;
    subtitle: string;
    button_text: string;
    button_link: string;
    background_image?: string;
    created_at?: string;
    updated_at?: string;
}

export interface About {
    id: number;
    title: string;
    content_1: string;
    content_2?: string;
    image?: string;
    button_text: string;
    button_link: string;
    created_at?: string;
    updated_at?: string;
}

export interface Feature {
    id: number;
    title: string;
    description: string;
    icon: string;
    created_at?: string;
    updated_at?: string;
}

export interface TeamMember {
    id: number;
    name: string;
    role: string;
    bio: string;
    image?: string;
    twitter_link?: string;
    instagram_link?: string;
    linkedin_link?: string;
    created_at?: string;
    updated_at?: string;
}

export interface ContactSetting {
    id: number;
    address: string;
    phone: string;
    whatsapp_number: string;
    order_whatsapp_number?: string;
    email: string;
    instagram_link?: string;
    facebook_link?: string;
    map_embed: string;
    open_hours_weekday?: string;
    open_hours_weekend?: string;
    created_at?: string;
    updated_at?: string;
}
