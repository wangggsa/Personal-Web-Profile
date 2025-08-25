import { StaticImageData } from "next/image";

import TodlerEn1 from '@/public/image/story/todler1.jpg'
import TodlerEn2 from '@/public/image/story/todler2.jpg'

import BabyEn1 from '@/public/image/story/baby1.jpg'

import Teen1 from '@/public/image/story/teen1.jpg'

export interface StoryPost {
    id: number;
    title: string;
    slug: string;
    img: StaticImageData;
    excerpt: string;
    content: string;
}

export const storyPosts: StoryPost[] = [
    {
        id: 1,
        title: "",
        slug: "",
        img: TodlerEn1,
        excerpt: "",
        content: "", 
    },
    {
        id: 2,
        title: "",
        slug: "",
        img: BabyEn1,
        excerpt: "",
        content: "",   
    },
    {
        id: 3,
        title: "",
        slug: "",
        img: TodlerEn2,
        excerpt: "",
        content: "", 
    },
    {
        id: 4,
        title: "",
        slug: "",
        img: Teen1,
        excerpt: "",
        content: "", 
    }
]