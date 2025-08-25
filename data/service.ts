import { faCode, faHexagonNodes } from '@fortawesome/free-solid-svg-icons'
import { faFigma } from '@fortawesome/free-brands-svg-icons'

import WebDev from '@/public/image/webdev.jpg'
import UIUX from '@/public/image/uiux.jpg'
import AI from '@/public/image/ai.jpg'

import { StaticImageData } from 'next/image';

export interface ServicePost {
    id: number;
    title: string;
    fai: any;
    slug: string;
    date: string;
    img?: StaticImageData;
    excerpt: string;
    content: string;
}
export const servicePosts: ServicePost[] = [
    {
        id: 1,
        title: "Web Development",
        fai: faCode,
        slug: "web-development",
        date: "2025-01-22",
        img: WebDev,
        excerpt: "Creating custom, responsive websites that not only look stunning but also perform seamlessly across all devices. From visually engaging designs to robust functionality, I develop websites that effectively showcase your services and business, ensuring a user-friendly experience that helps you stand out online.",
        content: `
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Odio natus impedit rem illum enim sapiente nobis corrupti at nulla voluptatibus vitae veniam, soluta eum laboriosam totam harum doloribus fugiat necessitatibus repellendus autem obcaecati mollitia. Voluptas perferendis quo cumque, ipsa facilis culpa ipsam quae sapiente laborum rerum? Repellendus placeat dolorem natus.`
    },
    {
        id: 2,
        title: "UI/UX Design",
        fai: faFigma,
        slug: "ui-ux-design",
        date: "2025-01-22",
        img: UIUX,
        excerpt: "Designing intuitive and engaging user interfaces that focus on delivering seamless user experiences. I create designs that not only look great but also enhance usability, ensuring your digital products are easy to navigate and visually appealing, while keeping the user at the heart of the design.",
        content: `
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Odio natus impedit rem illum enim sapiente nobis corrupti at nulla voluptatibus vitae veniam, soluta eum laboriosam totam harum doloribus fugiat necessitatibus repellendus autem obcaecati mollitia. Voluptas perferendis quo cumque, ipsa facilis culpa ipsam quae sapiente laborum rerum? Repellendus placeat dolorem natus.`
    },
    {
        id: 3,
        title: "AI Development",
        fai: faHexagonNodes,
        slug: "ai-development",
        date: "2025-01-22",
        img: AI,
        excerpt: "Leveraging the power of artificial intelligence to build intelligent solutions that optimize your business processes and user interactions. I develop AI-driven applications that are efficient, scalable, and adaptable to your needs, offering innovative ways to enhance automation and decision-making.",
        content: `
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Odio natus impedit rem illum enim sapiente nobis corrupti at nulla voluptatibus vitae veniam, soluta eum laboriosam totam harum doloribus fugiat necessitatibus repellendus autem obcaecati mollitia. Voluptas perferendis quo cumque, ipsa facilis culpa ipsam quae sapiente laborum rerum? Repellendus placeat dolorem natus.`
    },
] 