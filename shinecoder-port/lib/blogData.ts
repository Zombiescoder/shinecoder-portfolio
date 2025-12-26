import blogCardImage1 from "@/assets/blog/image.png";
import blogCardImage2 from "@/assets/blog/Mask group (1).png";
import blogCardImage3 from "@/assets/blog/Mask group (2).png";
import blogCardImage4 from "@/assets/blog/Mask group (3).png";
import blogCardImage5 from "@/assets/blog/Mask group.png";
import blogCardImage6 from "@/assets/blog/image (1).png";

export interface BlogPost {
  id: number;
  title: string;
  image: any;
  category: string;
  author: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Shinecoder is All Around: Our Blog & Vlogs on The Shinecoder!",
    image: blogCardImage1,
    category: "news",
    author: "Shinecoder Team",
    date: "March 15, 2024",
    readTime: "5 min read",
    excerpt:
      "Discover how Shinecoder is making waves across the tech industry with our latest blog posts and video content.",
    content: [
      "Welcome to the Shinecoder blog! We're excited to share our journey, insights, and the latest developments in the tech world with you.",
      "At Shinecoder, we believe in transparency and knowledge sharing. Our blog serves as a platform where we discuss everything from cutting-edge technologies to industry best practices, from our own experiences building innovative solutions to tips that can help fellow developers and businesses.",
      "In this comprehensive guide, we'll take you through our content strategy, the topics we cover, and how you can stay updated with all our latest posts and video content.",
      "Our blog covers a wide range of topics including web development, mobile app development, cloud solutions, AI and machine learning, and much more. Each post is carefully crafted to provide value to our readers, whether you're a developer looking for technical insights or a business owner seeking to understand how technology can transform your operations.",
      "We also produce regular video content (vlogs) where our team members share their expertise, demonstrate new features, and provide tutorials. These videos complement our written content and offer a more interactive way to learn.",
      "Stay tuned for more exciting content, and don't forget to subscribe to our newsletter to get notified whenever we publish something new!",
    ],
    tags: ["Technology", "Company News", "Content Strategy"],
  },
  {
    id: 2,
    title: "Celebrating a Decade of Innovation: Shinecoder Turns 10!",
    image: blogCardImage2,
    category: "innovations",
    author: "CEO Team",
    date: "February 20, 2024",
    readTime: "7 min read",
    excerpt:
      "Join us as we celebrate 10 years of innovation, growth, and success in the technology industry.",
    content: [
      "This year marks a significant milestone for Shinecoder - we're celebrating our 10th anniversary! What started as a small team with big dreams has grown into a leading technology company serving clients worldwide.",
      "Over the past decade, we've had the privilege of working with hundreds of businesses, helping them transform their digital presence and achieve their goals through innovative technology solutions.",
      "Our journey began in 2014 when a group of passionate developers came together with a vision to create exceptional software solutions. Since then, we've expanded our services, grown our team, and continuously evolved to meet the changing needs of the market.",
      "Some of our key achievements over the years include:",
      "• Successfully delivering over 500+ projects across various industries",
      "• Building a team of 50+ talented professionals",
      "• Expanding our service offerings to include web development, mobile apps, cloud solutions, and more",
      "• Establishing partnerships with leading technology providers",
      "• Receiving recognition and awards for our innovative solutions",
      "As we look forward to the next decade, we remain committed to our core values of innovation, quality, and customer satisfaction. We're excited about the future and the opportunities it holds.",
      "Thank you to all our clients, partners, and team members who have been part of this incredible journey. Here's to many more years of innovation and success!",
    ],
    tags: ["Anniversary", "Company Milestone", "Innovation"],
  },
  {
    id: 3,
    title: "Celebrating a Decade of Innovation: Shinecoder Turns 10!",
    image: blogCardImage3,
    category: "updates",
    author: "Product Team",
    date: "January 10, 2024",
    readTime: "6 min read",
    excerpt:
      "Get the latest updates on our products, services, and company developments.",
    content: [
      "We're thrilled to share some exciting updates with our community! This quarter has been particularly busy, and we have several announcements to make.",
      "First and foremost, we're launching a new version of our flagship product with enhanced features and improved performance. This update includes:",
      "• A completely redesigned user interface for better user experience",
      "• New integration capabilities with popular third-party services",
      "• Enhanced security features to protect your data",
      "• Improved mobile responsiveness",
      "• Faster load times and better overall performance",
      "In addition to product updates, we're also expanding our team. We're excited to welcome several new talented developers, designers, and project managers who will help us continue delivering exceptional solutions.",
      "We've also been working on improving our customer support. We've implemented a new ticketing system and extended our support hours to ensure you get help when you need it.",
      "Looking ahead, we have some exciting projects in the pipeline. Stay tuned for more announcements in the coming months!",
      "We want to thank all our users for their continued support and feedback. Your input helps us improve and innovate.",
    ],
    tags: ["Product Updates", "Company News", "Announcements"],
  },
  {
    id: 4,
    title:
      "Celebrating a Decade of Innovation: Shinecoder Turns 10! Shinecoder Turns PUBLIC RELATIONS",
    image: blogCardImage4,
    category: "informative",
    author: "Marketing Team",
    date: "December 5, 2023",
    readTime: "8 min read",
    excerpt:
      "Learn about the importance of public relations in the technology industry and how it shapes company perception.",
    content: [
      "Public Relations (PR) plays a crucial role in the technology industry, helping companies build their brand, manage their reputation, and communicate effectively with their audience.",
      "In today's digital age, where information spreads rapidly through social media and online platforms, having a strong PR strategy is more important than ever. It's not just about managing crises; it's about proactively shaping your company's narrative and building lasting relationships with stakeholders.",
      "For technology companies like Shinecoder, PR involves several key areas:",
      "1. Media Relations: Building relationships with journalists and media outlets to share your story",
      "2. Content Marketing: Creating valuable content that positions your company as a thought leader",
      "3. Community Engagement: Participating in industry events, conferences, and online communities",
      "4. Crisis Management: Being prepared to handle negative situations effectively",
      "5. Brand Building: Consistently communicating your values and mission",
      "Effective PR can help technology companies:",
      "• Increase brand awareness and visibility",
      "• Build trust and credibility with potential clients",
      "• Attract top talent",
      "• Establish thought leadership in the industry",
      "• Manage and protect company reputation",
      "At Shinecoder, we believe in transparent communication and building genuine relationships. Our PR efforts focus on sharing our knowledge, celebrating our achievements, and engaging authentically with our community.",
      "Whether you're a startup or an established company, investing in PR is investing in your company's future. It's about telling your story in a way that resonates with your audience and builds lasting connections.",
    ],
    tags: ["Public Relations", "Marketing", "Business Strategy"],
  },
  {
    id: 5,
    title: "Celebrating a Decade of Innovation: Shinecoder Turns 10!",
    image: blogCardImage5,
    category: "guides",
    author: "Development Team",
    date: "November 18, 2023",
    readTime: "10 min read",
    excerpt:
      "A comprehensive guide to modern web development practices and best practices.",
    content: [
      "Web development has evolved significantly over the years, and staying up-to-date with the latest practices is crucial for building modern, efficient, and user-friendly applications.",
      "In this comprehensive guide, we'll cover the essential aspects of modern web development, from choosing the right technologies to implementing best practices that ensure your applications are scalable, maintainable, and performant.",
      "1. Choosing the Right Technology Stack",
      "The first step in any web development project is selecting the appropriate technology stack. Consider factors such as:",
      "• Project requirements and complexity",
      "• Team expertise",
      "• Scalability needs",
      "• Budget and timeline",
      "• Long-term maintenance considerations",
      "2. Responsive Design Principles",
      "With the majority of web traffic coming from mobile devices, responsive design is no longer optional. Ensure your applications:",
      "• Work seamlessly across all device sizes",
      "• Provide optimal user experience on mobile, tablet, and desktop",
      "• Use flexible layouts and media queries",
      "• Test thoroughly on various devices",
      "3. Performance Optimization",
      "Website performance directly impacts user experience and SEO rankings. Key optimization strategies include:",
      "• Minimizing HTTP requests",
      "• Optimizing images and assets",
      "• Implementing lazy loading",
      "• Using Content Delivery Networks (CDNs)",
      "• Minimizing and compressing code",
      "4. Security Best Practices",
      "Security should be a priority from the start. Implement:",
      "• HTTPS encryption",
      "• Input validation and sanitization",
      "• Authentication and authorization",
      "• Regular security audits",
      "• Keeping dependencies updated",
      "5. Code Quality and Maintainability",
      "Writing clean, maintainable code is essential for long-term success:",
      "• Follow coding standards and conventions",
      "• Write meaningful comments and documentation",
      "• Implement version control",
      "• Use code review processes",
      "• Write tests for critical functionality",
      "By following these practices, you can build web applications that are not only functional but also scalable, secure, and maintainable.",
    ],
    tags: ["Web Development", "Best Practices", "Guide"],
  },
  {
    id: 6,
    title: "Celebrating a Decade of Innovation: Shinecoder Turns 10!",
    image: blogCardImage6,
    category: "comparison",
    author: "Technical Team",
    date: "October 25, 2023",
    readTime: "9 min read",
    excerpt:
      "A detailed comparison of popular web frameworks and technologies to help you make informed decisions.",
    content: [
      "Choosing the right framework or technology for your project can be challenging, especially with so many options available. In this article, we'll compare some of the most popular web development frameworks and technologies to help you make an informed decision.",
      "React vs. Vue vs. Angular",
      "These three frameworks dominate the frontend development landscape. Here's how they compare:",
      "React:",
      "• Developed by Facebook, widely adopted",
      "• Component-based architecture",
      "• Large ecosystem and community",
      "• Flexible and unopinionated",
      "• Best for: Complex, interactive UIs",
      "Vue:",
      "• Easy to learn and use",
      "• Progressive framework",
      "• Excellent documentation",
      "• Smaller bundle size",
      "• Best for: Rapid prototyping and small to medium projects",
      "Angular:",
      "• Full-featured framework",
      "• TypeScript-based",
      "• Strong typing and structure",
      "• Built-in tools and features",
      "• Best for: Large enterprise applications",
      "Node.js vs. Python vs. PHP",
      "When it comes to backend development, each language has its strengths:",
      "Node.js:",
      "• JavaScript on the server",
      "• Excellent for real-time applications",
      "• Large package ecosystem (npm)",
      "• Non-blocking I/O",
      "Python:",
      "• Easy to learn and read",
      "• Great for data science and AI",
      "• Strong frameworks (Django, Flask)",
      "• Excellent for rapid development",
      "PHP:",
      "• Mature and stable",
      "• Great for content management",
      "• Large hosting support",
      "• Strong WordPress integration",
      "The choice depends on your specific needs, team expertise, and project requirements. Consider factors like performance, scalability, ecosystem, and long-term maintenance when making your decision.",
    ],
    tags: ["Technology Comparison", "Frameworks", "Web Development"],
  },
];

export const getBlogPostById = (id: number): BlogPost | undefined => {
  return blogPosts.find((post) => post.id === id);
};

export const getBlogPostsByCategory = (category: string): BlogPost[] => {
  if (category === "all") return blogPosts;
  return blogPosts.filter((post) => post.category === category);
};

