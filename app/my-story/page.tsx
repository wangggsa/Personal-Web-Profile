'use client'

import Link from 'next/link'
import Image from 'next/image' // Import the Image component
import { storyPosts } from '@/data/story'

const Story = () => {
    return (
        <div className="px-36 pb-72 pt-32" id='service'>
            <h1 className="text-6xl font-bold">My <span className='text-[#0a21c0]'>Stories</span></h1>
            <div className="grid mt-12 grid-cols-1 sm:grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-10">
                {storyPosts.slice(0, 4).map((post) => ( // Limit to 4 cards
                    <div key={post.id} className="group bg-[#b3b4bd] pt-10 pl-10 pr-10 pb-10 mb-10 rounded-lg 
                                    hover:bg-[#243ede] hover:shadow-[0_0_10px_2px_#0a21c0] hover:-translate-y-3 duration-500">
                        <div className="w-16 h-16 mb-5 relative group-hover:scale-110 transition-transform duration-300">
                            <Image 
                                src={post.img} 
                                alt={post.title} 
                                layout="fill" // Ensures the image fills its container
                                objectFit="contain" // Ensures the image maintains its aspect ratio
                            />
                        </div>
                        <h2 className='text-3xl font-medium mb-5 group-hover:text-white'>{post.title}</h2>
                        <p className='group-hover:text-white'>{post.excerpt}</p>
                        <Link href={`/service/${post.slug}`} legacyBehavior>
                            <a className='text-[#0a21c0] text-sm mt-5 inline-block border border-[#0a21c0] bg-transparent rounded-md w-1/2 text-center transition-colors duration-300 
                                            hover:text-[#f5f6f8] hover:bg-[#0a21c0] group-hover:border-[#fff] group-hover:text-white group-hover:duration-0'>
                                Get Started
                            </a>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Story
