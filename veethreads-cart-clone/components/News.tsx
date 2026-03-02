
import React, { useEffect } from 'react';

interface BlogPost {
    id: number;
    title: string;
    excerpt: string;
    author: string;
    date: string;
    comments: number;
    imageUrl: string;
    tags?: string[];
    isPlaceholder?: boolean;
}

const NEWS_POSTS: BlogPost[] = [
    {
        id: 1,
        title: "Custom Vs Ready-Made Embroidered Sweatshirts",
        excerpt: "Custom vs Ready-Made Embroidered Sweatshirts Custom embroidered sweatshirts allow for personal expression. Names, dates, or symbols turn clothing...",
        author: "Vikash Tomar",
        date: "Jan 29, 2026",
        comments: 0,
        imageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800",
        isPlaceholder: true
    },
    {
        id: 2,
        title: "Why Hand-Embroidered Sweatshirts Are Worth The Price",
        excerpt: "Why Hand-Embroidered Sweatshirts Are Worth The Price If you have ever picked up a hand-embroidered sweatshirt and paused...",
        author: "Vikash Tomar",
        date: "Jan 29, 2026",
        comments: 0,
        imageUrl: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800",
        isPlaceholder: true
    },
    {
        id: 3,
        title: "Laundry Instructions For Hand-Embroidered Clothing",
        excerpt: "Laundry Instructions For Hand-Embroidered Clothing How to Wash & Care for Handcrafted Embroidery Hand-embroidered clothing is more...",
        author: "Vikash Tomar",
        date: "Jan 29, 2026",
        comments: 0,
        imageUrl: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&q=80&w=800",
        isPlaceholder: true
    },
    {
        id: 4,
        title: "Where To Buy Hand-Embroidered Sweatshirts",
        excerpt: "If you're looking to buy authentic hand-embroidered sweatshirts, Veethreads is your destination for slow, meaningful fashion. Each embroidered...",
        author: "Vikash Tomar",
        date: "Jan 28, 2026",
        comments: 0,
        imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800",
        isPlaceholder: true
    },
    {
        id: 5,
        title: "Personalized Embroidered Sweatshirts: The Perfect Custom Gift Guide",
        excerpt: "Introduction: Why Personalized Sweatshirts Make Unforgettable Gifts https://veethreads.com/collections/custom-designs Finding the perfect gift that combines thoughtfulness, practicality, and lasting...",
        author: "Vikash Tomar",
        date: "Jun 07, 2024",
        comments: 0,
        imageUrl: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800",
        isPlaceholder: true
    },
    {
        id: 6,
        title: "Elevate Your Style: The Ultimate Guide To Men's White Shirts With Embroidery",
        excerpt: "In a world where first impressions matter, a classic men's white shirt is your reliable ally. But why...",
        author: "Vikash Tomar",
        date: "Jul 16, 2025",
        comments: 0,
        imageUrl: "https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&q=80&w=800",
        isPlaceholder: true
    },
    {
        id: 7,
        title: "Embroidered Shirt Collection",
        excerpt: "The Art of Embroidery: Elevate Your Style with Custom Embroidered Shirts Embroidery has long been a symbol of...",
        author: "Vikash Tomar",
        date: "Apr 16, 2026",
        comments: 0,
        imageUrl: "https://images.unsplash.com/photo-1603251578711-3290ae1a0187?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 8,
        title: "How To Buy Handmade Clothes In India: A Comprehensive Guide",
        excerpt: "Handmade clothes are a unique blend of tradition, artistry, and craftsmanship. In India, where the art of hand...",
        author: "Vikash Tomar",
        date: "Jun 02, 2021",
        comments: 0,
        imageUrl: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&q=80&w=800",
        tags: ["handcrafts", "handmade", "Hand Embroidery vs. Machine Embroidery", "hand embroidery near me", "hand embroidery designs", "embroidery", "hand embroidery", "Can Hand Embroidery Be Machine Washed"]
    },
    {
        id: 9,
        title: "Can Hand Embroidery Be Machine Washed? Everything You Need To Know",
        excerpt: "Introduction: Hand embroidery is a timeless art form that adds a touch of elegance and beauty to various...",
        author: "My Store Admin",
        date: "Mar 26, 2024",
        comments: 0,
        imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800",
        tags: ["hand embroidery near me", "handcrafts", "hand embroidery designs", "embroidery", "hand embroidery", "Can Hand Embroidery Be Machine Washed"]
    }
];

interface Props {
    onNavigate: (view: string) => void;
}

const News: React.FC<Props> = ({ onNavigate }) => {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    return (
        <div className="bg-white min-h-screen font-['Montserrat',sans-serif] pt-12 pb-24 px-6 md:px-12 lg:px-16">
            <div className="max-w-[1400px] mx-auto">
                <h1 className="text-[48px] font-medium text-center text-[#1a1a1a] mb-16 tracking-tight">News</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {NEWS_POSTS.map((post) => (
                        <div key={post.id} className="flex flex-col border border-gray-100 bg-[#fbfbff] transition-transform hover:translate-y-[-4px] duration-300">
                            <div className="aspect-[4/3] bg-white overflow-hidden relative border-b border-gray-100 flex items-center justify-center group">
                                {post.isPlaceholder ? (
                                    <div className="w-full h-full flex items-center justify-center bg-[#f9f9fc]">
                                        <svg className="w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                ) : (
                                    <img
                                        src={post.imageUrl}
                                        alt={post.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                )}
                            </div>

                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-[18px] font-normal text-[#333] mb-4 leading-snug line-clamp-2 hover:text-black transition-colors cursor-pointer">
                                    {post.title}
                                </h3>
                                <p className="text-[13px] text-gray-500 line-clamp-3 mb-6 leading-relaxed">
                                    {post.excerpt}
                                </p>

                                {post.tags && (
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {post.tags.map((tag, idx) => (
                                            <span key={idx} className="px-2 py-1 bg-white border border-gray-100 text-[10px] text-gray-500 rounded lowercase">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center gap-4 text-[10px] text-gray-400 capitalize">
                                    <span className="flex items-center gap-1.5">
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                        {post.author}
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                        {post.date}
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                                        {post.comments} comments
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default News;
