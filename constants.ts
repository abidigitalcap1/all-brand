import type { Product, Category, Order, Customer, Page, Discount, AdminUser, SalesDataPoint, NavigationMenu, HeroSlide } from './types';

export const ADMIN_PHONE_NUMBER = "1234567890"; // Replace with your WhatsApp number

export const categories: Category[] = [
  { id: 1, name: "Men's Socks", slug: "mens-socks" },
  { id: 2, name: "Women's Socks", slug: "womens-socks" },
  { id: 3, name: "Sports Socks", slug: "sports-socks" },
  { id: 4, name: "Kids' Socks", slug: "kids-socks" },
];

export const products: Product[] = [
  {
    id: 1,
    name: "Classic Bench Crew Socks",
    slug: "classic-bench-crew-socks",
    description: "Comfortable and durable crew socks for everyday wear. Made with a soft cotton blend and reinforced heel and toe.",
    price: 15.99,
    imageUrl: "https://images.pexels.com/photos/17650035/pexels-photo-17650035/free-photo-of-a-man-in-a-black-suit-and-white-sneakers-is-sitting-on-a-curb.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: ["https://images.pexels.com/photos/17650035/pexels-photo-17650035/free-photo-of-a-man-in-a-black-suit-and-white-sneakers-is-sitting-on-a-curb.jpeg?auto=compress&cs=tinysrgb&w=1260", "https://images.pexels.com/photos/18244903/pexels-photo-18244903/free-photo-of-man-in-black-suit-and-white-sneakers.jpeg?auto=compress&cs=tinysrgb&w=1260"],
    stock: 100,
    categoryId: 1,
    status: 'Active',
  },
  {
    id: 2,
    name: "Nike Athletic Ankle Socks",
    slug: "nike-athletic-ankle-socks",
    description: "Breathable, moisture-wicking ankle socks perfect for your workout. Arch support and a cushioned sole provide maximum comfort.",
    price: 12.50,
    imageUrl: "https://images.pexels.com/photos/2529157/pexels-photo-2529157.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: ["https://images.pexels.com/photos/2529157/pexels-photo-2529157.jpeg?auto=compress&cs=tinysrgb&w=1260", "https://images.pexels.com/photos/1032110/pexels-photo-1032110.jpeg?auto=compress&cs=tinysrgb&w=1260"],
    stock: 8,
    categoryId: 3,
    status: 'Active',
  },
  {
    id: 3,
    name: "Skechers Low-Cut Socks",
    slug: "skechers-low-cut-socks",
    description: "Ultra-soft and plush fuzzy socks to keep your feet warm and cozy on chilly days. Perfect for lounging at home.",
    price: 9.99,
    imageUrl: "https://images.pexels.com/photos/15854421/pexels-photo-15854421/free-photo-of-woman-in-white-sneakers-and-socks.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: ["https://images.pexels.com/photos/15854421/pexels-photo-15854421/free-photo-of-woman-in-white-sneakers-and-socks.jpeg?auto=compress&cs=tinysrgb&w=1260", "https://images.pexels.com/photos/15854422/pexels-photo-15854422/free-photo-of-woman-wearing-white-sneakers-and-socks.jpeg?auto=compress&cs=tinysrgb&w=1260"],
    stock: 120,
    categoryId: 2,
    status: 'Active',
  },
  {
    id: 4,
    name: "Colorful Kids Socks",
    slug: "colorful-kids-socks",
    description: "Show off your fun side with these quirky, colorful socks for kids. A great conversation starter and a perfect gift.",
    price: 8.00,
    imageUrl: "https://images.pexels.com/photos/5691653/pexels-photo-5691653.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: ["https://images.pexels.com/photos/5691653/pexels-photo-5691653.jpeg?auto=compress&cs=tinysrgb&w=1260", "https://images.pexels.com/photos/5691640/pexels-photo-5691640.jpeg?auto=compress&cs=tinysrgb&w=1260"],
    stock: 200,
    categoryId: 4,
    status: 'Draft',
  },
  {
    id: 5,
    name: "Classic White Crew Socks",
    slug: "classic-white-crew-socks",
    description: "Add a pop of color to your formal wear with these stylish striped dress socks. Made from a fine merino wool blend.",
    price: 18.00,
    imageUrl: "https://images.pexels.com/photos/9944641/pexels-photo-9944641.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: ["https://images.pexels.com/photos/9944641/pexels-photo-9944641.jpeg?auto=compress&cs=tinysrgb&w=1260", "https://images.pexels.com/photos/9944644/pexels-photo-9944644.jpeg?auto=compress&cs=tinysrgb&w=1260"],
    stock: 60,
    categoryId: 1,
    status: 'Active',
  },
  {
    id: 6,
    name: "Women's Ankle Socks",
    slug: "womens-ankle-socks-3-pack",
    description: "The perfect invisible socks for loafers, boat shoes, and sneakers. A silicone grip on the heel prevents slipping.",
    price: 14.00,
    imageUrl: "https://images.pexels.com/photos/4555468/pexels-photo-4555468.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: ["https://images.pexels.com/photos/4555468/pexels-photo-4555468.jpeg?auto=compress&cs=tinysrgb&w=1260"],
    stock: 5,
    categoryId: 2,
    status: 'Active',
  },
  {
    id: 7,
    name: "Pro Performance Socks",
    slug: "pro-performance-socks",
    description: "Engineered for elite performance on the court. Targeted cushioning and compression zones support key areas of the foot.",
    price: 22.99,
    imageUrl: "https://images.pexels.com/photos/16723235/pexels-photo-16723235/free-photo-of-a-person-wearing-white-nike-sneakers.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: ["https://images.pexels.com/photos/16723235/pexels-photo-16723235/free-photo-of-a-person-wearing-white-nike-sneakers.jpeg?auto=compress&cs=tinysrgb&w=1260", "https://images.pexels.com/photos/16723234/pexels-photo-16723234/free-photo-of-a-close-up-of-a-person-s-feet-wearing-white-nike-sneakers.jpeg?auto=compress&cs=tinysrgb&w=1260"],
    stock: 50,
    categoryId: 3,
    status: 'Active',
  },
  {
    id: 8,
    name: "Puma Crew Socks",
    slug: "puma-crew-socks",
    description: "Iconic style meets everyday comfort. These Puma socks are a wardrobe staple for any sneaker enthusiast.",
    price: 8.50,
    imageUrl: "https://images.pexels.com/photos/1661471/pexels-photo-1661471.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: ["https://images.pexels.com/photos/1661471/pexels-photo-1661471.jpeg?auto=compress&cs=tinysrgb&w=1260", "https://images.pexels.com/photos/2385477/pexels-photo-2385477.jpeg?auto=compress&cs=tinysrgb&w=1260"],
    stock: 0,
    categoryId: 4,
    status: 'Draft',
  },
];

export const featuredCategories = [
    {
        name: "Women's",
        slug: "womens-socks",
        image: "https://images.pexels.com/photos/15854422/pexels-photo-15854422/free-photo-of-woman-wearing-white-sneakers-and-socks.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        name: "Men's",
        slug: "mens-socks",
        image: "https://images.pexels.com/photos/18244903/pexels-photo-18244903/free-photo-of-man-in-black-suit-and-white-sneakers.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        name: "Kids'",
        slug: "kids-socks",
        image: "https://images.pexels.com/photos/5691640/pexels-photo-5691640.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
];


export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    image: "https://images.pexels.com/photos/15854421/pexels-photo-15854421/free-photo-of-woman-in-white-sneakers-and-socks.jpeg?auto=compress&cs=tinysrgb&w=1920",
    title: "Upgrade Your Wardrobe",
    subtitle: "Extra 50% Off",
    buttonText: "Buy Now"
  },
  {
    id: 2,
    image: "https://images.pexels.com/photos/17650035/pexels-photo-17650035/free-photo-of-a-man-in-a-black-suit-and-white-sneakers-is-sitting-on-a-curb.jpeg?auto=compress&cs=tinysrgb&w=1920",
    title: "Step Up Your Style",
    subtitle: "New Arrivals",
    buttonText: "Shop The Collection"
  },
  {
    id: 3,
    image: "https://images.pexels.com/photos/2529157/pexels-photo-2529157.jpeg?auto=compress&cs=tinysrgb&w=1920",
    title: "Performance Perfected",
    subtitle: "Athletic Series",
    buttonText: "Explore Now"
  },
];

export const instagramImages = [
  { id: 1, src: 'https://images.pexels.com/photos/1661471/pexels-photo-1661471.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Puma socks'},
  { id: 2, src: 'https://images.pexels.com/photos/9944641/pexels-photo-9944641.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Classic white socks'},
  { id: 3, src: 'https://images.pexels.com/photos/18244903/pexels-photo-18244903/free-photo-of-man-in-black-suit-and-white-sneakers.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Man wearing bench socks'},
  { id: 4, src: 'https://images.pexels.com/photos/5691653/pexels-photo-5691653.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Kids colorful socks'},
  { id: 5, src: 'https://images.pexels.com/photos/4555468/pexels-photo-4555468.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Womens ankle socks'},
];

export const orders: Order[] = [
  { id: 'ORD-001', customerName: 'John Doe', date: '2024-07-21', total: 45.98, status: 'Shipped', itemCount: 2 },
  { id: 'ORD-002', customerName: 'Jane Smith', date: '2024-07-21', total: 12.50, status: 'Pending', itemCount: 1 },
  { id: 'ORD-003', customerName: 'Mike Johnson', date: '2024-07-20', total: 99.99, status: 'Delivered', itemCount: 5 },
  { id: 'ORD-004', customerName: 'Emily Davis', date: '2024-07-19', total: 8.00, status: 'Delivered', itemCount: 1 },
  { id: 'ORD-005', customerName: 'Chris Lee', date: '2024-07-22', total: 18.00, status: 'Pending', itemCount: 1 },
  { id: 'ORD-006', customerName: 'Sarah Wilson', date: '2024-07-18', total: 35.98, status: 'Shipped', itemCount: 2 },
];

export const customers: Customer[] = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com', totalSpent: 1250.75 },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', totalSpent: 850.20 },
    { id: 3, name: 'Mike Johnson', email: 'mike.j@example.com', totalSpent: 2300.00 },
    { id: 4, name: 'Emily Davis', email: 'emily.d@example.com', totalSpent: 320.50 },
    { id: 5, name: 'Chris Lee', email: 'chris.lee@example.com', totalSpent: 1540.80 },
];

export const pages: Page[] = [
    {
        id: 1,
        title: "About Us",
        content: "We are All Brand Sale, your one-stop shop for the best socks...",
        status: "Published",
        seoTitle: "About All Brand Sale | Our Story",
        seoDescription: "Learn more about All Brand Sale and our commitment to quality socks."
    },
    {
        id: 2,
        title: "Shipping Policy",
        content: "We offer free shipping on all orders over $50...",
        status: "Published",
        seoTitle: "Shipping Policy - All Brand Sale",
        seoDescription: "Details about our shipping methods, costs, and delivery times."
    },
    {
        id: 3,
        title: "Contact Us",
        content: "Have a question? Reach out to us via email at support@allbrandsale.com",
        status: "Draft",
        seoTitle: "Contact All Brand Sale",
        seoDescription: "Get in touch with the All Brand Sale customer support team."
    }
];

export const discounts: Discount[] = [
    { id: 1, code: "SUMMER20", type: "Percentage", value: 20, status: "Active", uses: 150 },
    { id: 2, code: "SAVE10", type: "Fixed Amount", value: 10, status: "Active", uses: 88 },
    { id: 3, code: "WINTERSALE", type: "Percentage", value: 30, status: "Expired", uses: 542 },
];

export const adminUsers: AdminUser[] = [
    { id: 1, name: "Admin User", email: "admin@example.com", role: "Admin", status: "Active" },
    { id: 2, name: "Manager Sam", email: "manager.sam@example.com", role: "Manager", status: "Active" },
    { id: 3, name: "Staff Alex", email: "staff.alex@example.com", role: "Staff", status: "Inactive" },
];

export const salesData: SalesDataPoint[] = [
  { label: 'Mon', value: 1200 },
  { label: 'Tue', value: 1900 },
  { label: 'Wed', value: 1600 },
  { label: 'Thu', value: 2400 },
  { label: 'Fri', value: 2100 },
  { label: 'Sat', value: 2800 },
  { label: 'Sun', value: 2600 },
];

export const navigationMenus: NavigationMenu[] = [
    {
        id: 1,
        title: "Main Menu",
        links: [
            { id: 1, title: "Home", url: "/" },
            { id: 2, title: "All Products", url: "/products" },
            { id: 3, title: "About Us", url: "/pages/about-us" },
            { id: 4, title: "Contact", url: "/pages/contact" },
        ]
    },
    {
        id: 2,
        title: "Footer Menu",
        links: [
            { id: 1, title: "Shipping Policy", url: "/pages/shipping" },
            { id: 2, title: "Returns & Exchanges", url: "/pages/returns" },
            { id: 3, title: "FAQs", url: "/pages/faq" },
        ]
    }
];