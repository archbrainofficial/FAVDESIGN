const pages = import.meta.glob("../assets/pdf/p*.jpg", { eager: true, query: "?url", import: "default" });
const portraitMod = import.meta.glob("../assets/pdf/portrait.jpg", { eager: true, query: "?url", import: "default" });

export const img = (n) => pages[`../assets/pdf/p${n}.jpg`];
export const portrait = Object.values(portraitMod)[0];

export const profile = {
  name: "Favour Edemidiong",
  first: "FAVOUR",
  brand: "Favour's Design",
  title: "Creative Graphic Designer & Social Media Manager",
  headline: "I craft visual stories through innovative designs.",
  intro:
    "I design visually compelling brand assets and strategically manage social media platforms to ensure consistent messaging, strong engagement, and brand growth.",
  phone: "09049639543",
  phoneHref: "tel:+2349049639543",
  whatsapp: "https://wa.me/2349049639543",
  email: "favoursdesign@gmail.com",
  emailHref: "mailto:favoursdesign@gmail.com",
  xHandle: "@AbasionoC44211",
  xHref: "https://x.com/AbasionoC44211",
  location: "Lagos, Nigeria",
  disciplines: ["Graphic Design", "Design Coach", "Social Media Manager"],
  tools: ["Adobe Photoshop", "Adobe Illustrator"],
  hobbies: ["Eating good food", "Watching cartoons", "Listening to gospel music"],
  bio: [
    "I am Favour Edemidiong, professionally known as Favour's Design, a graphic designer with 5 years of experience crafting visuals that engage, communicate, and leave a lasting impression.",
    "Born and raised in Rivers State, Nigeria, and originally from Akwa Ibom State, I am currently based in Lagos, collaborating with diverse brands across multiple industries. Over the years, I have been trusted to deliver high-quality, impactful designs that not only bring ideas to life but also make audiences stop, engage, and connect.",
    "In addition to design, I am passionate about mentorship and growth within the creative community. I have guided aspiring designers, helping them develop their skills, gain visibility, and thrive on social media platforms.",
    "Every project I take on is approached with dedication, creativity, and ownership. My goal is not just to create visuals, but to make meaningful, memorable experiences that reflect both the brand and its story.",
  ],
  managed:
    "I have successfully managed twelve different brands, handling content strategy, visual direction, post design, scheduling, and brand consistency with excellence and consistency. Beyond brand management, I've built a strong professional presence on Twitter (X), establishing valuable connections and collaborations with creatives, founders, and brands across Nigeria.",
  quote:
    "Good design is a quiet poem and I design with intention, patience, and heart. Every line, color, and space you see here is chosen to communicate clearly, feel calm, and leave a lasting impression that speaks for your brand even when words fall silent.",
  belief: [
    "I believe creation begins with listening. My clients' desires are my first blueprint, their satisfaction my responsibility.",
    "Yet creativity is vision, the ability to see a little further, a little clearer. Sometimes what is imagined can be refined, expanded, made stronger. That is why I am a creative.",
    "I don't replace ideas; I nurture them. I don't override visions; I elevate them. Every design I create is a meeting point between what my client wants and what the work truly needs to become.",
  ],
  thanks:
    "Thank you for taking the time to view my portfolio. I truly appreciate your interest in my work and the opportunity to share my creative journey with you. Each project reflects my commitment to quality, strategy, and thoughtful design. I look forward to the possibility of collaborating and creating meaningful results together.",
};

export const stats = [
  { value: 5, suffix: "+", label: "Years of design experience" },
  { value: 12, suffix: "", label: "Brands successfully managed" },
];

export const services = [
  {
    title: "Graphic Design",
    text: "Visually compelling brand assets, flyers, posters, birthday designs and book covers, designed with intention.",
  },
  {
    title: "Social Media Management",
    text: "Content strategy, visual direction, post design, scheduling and brand consistency across your platforms.",
  },
  {
    title: "Design Coaching",
    text: "Mentorship for aspiring designers: building skills, gaining visibility and thriving on social media.",
  },
];

export const categories = ["All", "Social Media", "Real Estate", "Events", "Birthdays", "Book Covers"];

const mk = (n, slug, title, category, brand, desc, extra = {}) => ({
  slug, title, category, brand, page: n, image: img(n), description: desc,
  role: "Graphic design",
  tools: ["Adobe Photoshop", "Adobe Illustrator"],
  year: null,
  ...extra,
});

export const projects = [
  mk(5, "fibi-tissues-launch", "Fibi Tissues: Family, Couples & Moments", "Social Media", "Fibi Tissues",
    "Social media designs for Fibi Tissues, including the Family, Couples and Premium product posts and the “My Fibi Moment” campaign (#MyFibiMoment), a 2025 social giveaway with four simple steps to join.",
    { role: "Graphic design & social media content", tagline: "Fragrance of Freshness, Softness of Love" }),
  mk(6, "fibi-tissues-everyday", "Fibi Tissues: Everyday Comfort", "Social Media", "Fibi Tissues",
    "A second set of Fibi Tissues social posts: “Stunning. Simple. Soft.”, “Beauty in Every Detail”, “Pure Comfort, Anytime”, “Wipe Worries Away” and a “Why choose Fibi Tissues” benefits post.",
    { role: "Graphic design & social media content", tagline: "Subtle luxury in every touch" }),
  mk(7, "royal-daar-estates", "Royal Daar: Estates & Seasons", "Real Estate", "Royal Daar",
    "Real estate flyers for Royal Daar: Jupiter Estate apartments in Jahi, Abuja, Abiss Court in Life Camp, Abuja, plus “Happy Weekend”, “Welcome to November” and “Welcome to September” announcements and location-focused posts.",
    { tagline: "From Vision to Location" }),
  mk(8, "royal-daar-prestige", "Royal Daar: Prestige & Trust", "Real Estate", "Royal Daar",
    "More Royal Daar flyers: “Experience Prestige, Own Royal Daar”, “Secure Your Future, Not a Fraud”, Jupiter II Estate (24 units of 3-bedroom apartments), utilities highlights and an Eid Mubarak greeting.",
    { tagline: "Where Class Meets Comfort" }),
  mk(9, "ndloo-app-launch", "Ndloo: App Launch & Features", "Social Media", "Ndloo",
    "Social media designs for the Ndloo dating app: the app launch announcement, a November love campaign, and feature explainers for Live Streaming, Messaging & Communication and Profile & Discovery.",
    { role: "Graphic design & social media content", tagline: "Your love story starts here" }),
  mk(10, "ndloo-campaign", "Ndloo: Campaign Posts", "Social Media", "Ndloo",
    "A second Ndloo campaign set with conversational, culturally rooted copy and warm orange visuals that make chatting feel like dating.",
    { role: "Graphic design & social media content", tagline: "Where chatting feels like dating" }),
  mk(11, "social-orange-series", "Social Media Designs: Orange Series", "Social Media", "Social Media Designs",
    "A bright orange social media series covering weekend greetings, Children's Day, security and online safety posts.",
    { role: "Graphic design & social media content" }),
  mk(12, "event-flyers-gala", "Event Flyers: Speakers & Programmes", "Events", "Event Flyers",
    "Event and programme flyers with speaker line-ups in electric blue and violet, alongside birthday and thanksgiving prayer posts.",
    { role: "Graphic design" }),
  mk(13, "becoming-her", "Event Flyers: Becoming Her", "Events", "Becoming Her",
    "Event flyers for “Becoming Her”: promotional posts, quote cards and a thank-you design in magenta and violet.",
    { role: "Graphic design" }),
  mk(14, "business-registration-green", "Social Media Designs: Business Registration", "Social Media", "Social Media Designs",
    "A green social media set on business registration and brand trust: “Own Your Business Identity”, “Build Trust, Attract Investors” and “Beyond Paperwork”.",
    { role: "Graphic design & social media content" }),
  mk(15, "get-certified-green", "Social Media Designs: Get Certified", "Social Media", "Social Media Designs",
    "Continuation of the green series with certification and registration-focused posts, built for clarity and trust.",
    { role: "Graphic design & social media content" }),
  mk(16, "construction-and-land", "Social Media Designs: Construction & Land", "Social Media", "Social Media Designs",
    "Social posts for a construction and land brand: “Strength in Every Scoop”, “We Are Hiring” and “Happy New Month” announcements.",
    { role: "Graphic design & social media content" }),
  mk(17, "birthday-designs", "Birthday Designs", "Birthdays", "Birthday Designs",
    "A colourful collection of personalised birthday flyers, each designed around the celebrant's photo and personality.",
    { role: "Graphic design" }),
  mk(18, "social-purple-series", "Social Media Designs: Food, Education & Business", "Social Media", "Social Media Designs",
    "A varied social media set including cake and food promos, graduation, “Buy Properly” and social media secrets posts.",
    { role: "Graphic design & social media content" }),
  mk(19, "social-green-blue-series", "Social Media Designs: Thank You & Savings", "Social Media", "Social Media Designs",
    "Thank-you notes, “Welcome November”, “Save for a Rainy Day” and “Save Like a Pro” posts in a fresh green and blue palette.",
    { role: "Graphic design & social media content" }),
  mk(20, "design-coach-series", "Social Media Designs: Algorithms & Marketing", "Social Media", "Social Media Designs",
    "Educational class and masterclass posts including “Understanding the Algorithm” and “Affiliate Marketing Master Class”.",
    { role: "Graphic design & social media content" }),
  mk(21, "book-cover-designs", "Book Cover Designs", "Book Covers", "Book Cover Designs",
    "A set of book cover designs presented as 3D mockups, from motivational titles to health and lifestyle books.",
    { role: "Book cover design" }),
  mk(22, "social-event-posts", "Social Media Designs: Programmes & Months", "Social Media", "Social Media Designs",
    "Programme announcements, August month posts, a birthday feature and “Fashion” posts with a strong colour system.",
    { role: "Graphic design & social media content" }),
  mk(23, "social-portrait-posters", "Social Media Designs: Portrait Posters", "Social Media", "Social Media Designs",
    "Bold portrait-led posters such as Black, Valentine, Hope, Elegance and Holy Ghost, built on dramatic colour and typography.",
    { role: "Graphic design" }),
];

const brandLinks = {
  "Fibi Tissues": [{ label: "pureleafng.com", href: "https://www.pureleafng.com" }],
  "Royal Daar": [{ label: "Royal_Daar on Instagram", href: "https://www.instagram.com/Royal_Daar" }],
  Ndloo: [{ label: "ndloo.com", href: "https://www.ndloo.com" }],
};
projects.forEach((p) => { p.links = brandLinks[p.brand] || []; });

export const toolkit = [
  { name: "Graphic Design", note: "Visually compelling brand assets: flyers, posters, birthday designs and book covers." },
  { name: "Social Media Management", note: "Strategically managing platforms for consistent messaging, strong engagement and brand growth." },
  { name: "Content Strategy", note: "Planning what each of the twelve brands I manage says, and when." },
  { name: "Visual Direction", note: "Setting the look and feel so every post feels like one brand." },
  { name: "Post Design", note: "Designing scroll-stopping posts, campaigns and announcements." },
  { name: "Scheduling", note: "Keeping a reliable, consistent posting rhythm." },
  { name: "Brand Consistency", note: "One voice and one look across every touchpoint." },
  { name: "Design Coaching", note: "Mentoring aspiring designers to build skills and visibility." },
  { name: "Adobe Photoshop", note: "Tool: photo-led layouts, composites and social posts.", tool: "Ps" },
  { name: "Adobe Illustrator", note: "Tool: vector graphics, logos and brand assets.", tool: "Ai" },
  { name: "Figma", note: "Tool: layout, collaboration and design hand-off.", tool: "Figma" },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);

export const nav = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Work", id: "work", to: "/work" },
  { label: "Services", id: "services" },
  { label: "Contact", id: "contact" },
];