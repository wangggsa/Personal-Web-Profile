'use client'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import Link from 'next/link'
import { servicePosts } from '@/data/service'

const ServiceRouting = () => {
    return (
        <div className="px-36 pb-72 pt-32" id='service'>
            <h1 className="text-6xl font-bold">My Services</h1>
            <div className="grid mt-12 grid-cols-1 sm:grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-10">
                {servicePosts.map((post) => (
                    <div key={post.id} className="group bg-[#b3b4bd] pt-10 pl-10 pr-10 pb-10 mb-10 rounded-lg 
                                    hover:bg-[#243ede] hover:shadow-[0_0_10px_2px_#0a21c0] hover:-translate-y-3 duration-500">
                        <FontAwesomeIcon icon={post.fai} className='text-6xl mb-5 group-hover:text-white' />
                        <h2 className='text-3xl font-medium mb-5 group-hover:text-white'>{post.title}</h2>
                        <p className='group-hover:text-white'>{post.excerpt}</p>
                        <Link href={`/service/${post.slug}`} legacyBehavior>
                        <a className='text-[#0a21c0] text-sm mt-5 inline-block border border-[#0a21c0] bg-transparent rounded-md w-1/2 text-center transition-colors duration-300 
                                        hover:text-[#f5f6f8] hover:bg-[#0a21c0] group-hover:border-[#fff] group-hover:text-white group-hover:duration-0'
                        >Get Started</a>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ServiceRouting