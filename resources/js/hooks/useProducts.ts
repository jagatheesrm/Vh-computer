import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export interface Category {
    id: number;
    name: string;
    slug: string;
    image: string | null;
    description: string | null;
    products_count?: number;
    children?: Category[];
    parent?: Category | null;
    level?: string;
}

export interface Brand {
    id: number;
    name: string;
    slug: string;
    logo: string | null;
    is_active: boolean;
}

export interface ProductImage {
    id: number;
    image_path: string;
    sort_order: number;
}

export interface Product {
    id: number;
    name: string;
    slug: string;
    category: string;
    category_id: number | null;
    brand_id: number | null;
    categoryRelationship?: Category;
    brand?: Brand | null;
    price: number | null;
    mrp_price: number | null;
    offer_price: number | null;
    offer_percentage: number | null;
    is_offer_active: boolean;
    final_price: number | null;
    short_description: string;
    image: string;
    product_images?: ProductImage[];
    images?: ProductImage[];
    status: string;
    specifications?: Record<string, string> | null;
    created_at: string;
    updated_at: string;
    is_featured?: boolean;
    featured_sort_order?: number;
    emi_available?: boolean;
    stock_status?: 'in_stock' | 'out_of_stock';
    price_type?: 'fixed' | 'contact';
}

export interface Testimonial {
    id: number;
    name: string;
    designation: string | null;
    message: string;
    image: string | null;
    rating: number;
    created_at: string;
}

export interface EnquiryData {
    name: string;
    phone: string;
    email?: string;
    message: string;
    product_id?: number | null;
}

export const useProducts = (filters?: string | { category?: string; featured?: boolean }) => {
    const queryParams = typeof filters === 'string' ? { category: filters } : filters;

    return useQuery({
        queryKey: ["products", queryParams],
        queryFn: async () => {
            const { data } = await axios.get<Product[]>("/api/products", { params: queryParams });
            return data;
        },
    });
};

export const useProduct = (id: string) => {
    return useQuery({
        queryKey: ["product", id],
        queryFn: async () => {
            const { data } = await axios.get<Product>(`/api/products/${id}`);
            return data;
        },
        enabled: !!id,
    });
};

export const useCategories = () => {
    return useQuery({
        queryKey: ["categories"],
        queryFn: async () => {
            const { data } = await axios.get<Category[]>("/api/categories");
            return data;
        },
    });
};

export const useTestimonials = () => {
    return useQuery({
        queryKey: ["testimonials"],
        queryFn: async () => {
            const { data } = await axios.get<Testimonial[]>("/api/testimonials");
            return data;
        },
    });
};

export const useEnquiry = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (enquiryData: EnquiryData) => {
            const { data } = await axios.post("/api/enquiries", enquiryData);
            return data;
        },
        onSuccess: () => {
            // Optional: Invalidate queries if showing enquiries list somewhere publicly (unlikely)
        },
    });
};
