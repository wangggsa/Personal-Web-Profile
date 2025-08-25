'use client'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCode, faHexagonNodes } from '@fortawesome/free-solid-svg-icons'
import { faFigma } from '@fortawesome/free-brands-svg-icons'

const Service = () => {
    return (
        <div className="px-36 pb-72 pt-32" id='service'>
            <h1 className="text-6xl font-bold">My Services</h1>
            <div className="grid mt-12 grid-cols-1 sm:grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-10">
                <div className="group bg-[#b3b4bd] pt-10 pl-10 pr-10 pb-10 mb-10 rounded-lg 
                hover:bg-[#243ede] hover:shadow-[0_0_10px_2px_#0a21c0] hover:-translate-y-3 duration-500">
                    <FontAwesomeIcon icon={faCode} className='text-6xl mb-5 group-hover:text-white' />
                    <h2 className='text-3xl font-medium mb-5 group-hover:text-white'>Web Development</h2>
                    <p className='group-hover:text-white'>Creating custom, responsive websites that not only look stunning but also perform seamlessly across all devices. From visually engaging designs to robust functionality, I develop websites that effectively showcase your services and business, ensuring a user-friendly experience that helps you stand out online.</p>
                    <a className='text-[#0a21c0] text-sm mt-5 inline-block border border-[#0a21c0] bg-transparent rounded-md w-1/2 text-center transition-colors duration-300 
                    hover:text-[#f5f6f8] hover:bg-[#0a21c0] group-hover:border-[#fff] group-hover:text-white group-hover:duration-0' 
                    href="">Get Started</a>
                </div>
                <div className='group bg-[#b3b4bd] shadow-xl pt-10 pl-10 pr-10 pb-10 mb-10 rounded-lg 
                hover:bg-[#243ede] hover:shadow-[0_0_10px_2px_#0a21c0] hover:-translate-y-3 duration-500'>
                    <FontAwesomeIcon icon={faFigma} className='text-6xl mb-5 group-hover:text-white' />
                    <h2 className='text-3xl font-medium mb-5 group-hover:text-white'>UI/UX Design</h2>
                    <p className='group-hover:text-white duration-0'>Designing intuitive and engaging user interfaces that focus on delivering seamless user experiences. I create designs that not only look great but also enhance usability, ensuring your digital products are easy to navigate and visually appealing, while keeping the user at the heart of the design.</p>
                    <a className='text-[#0a21c0] text-sm mt-5 inline-block border border-[#0a21c0] bg-transparent rounded-md w-1/2 text-center transition-colors duration-300 
                    hover:text-[#f5f6f8] hover:bg-[#0a21c0] group-hover:border-[#fff] group-hover:text-white group-hover:duration-0' 
                    href="">Get Started</a>
                </div>
                <div className='group bg-[#b3b4bd] shadow-xl pt-10 pl-10 pr-10 pb-10 mb-10 rounded-lg 
                hover:bg-[#243ede] hover:shadow-[0_0_10px_2px_#0a21c0] hover:-translate-y-3 duration-500'>
                    <FontAwesomeIcon icon={faHexagonNodes} className='text-6xl mb-5 group-hover:text-white' />
                    <h2 className='text-3xl font-medium mb-5 group-hover:text-white'>AI Development</h2>
                    <p className='group-hover:text-white duration-0'>Leveraging the power of artificial intelligence to build intelligent solutions that optimize your business processes and user interactions. I develop AI-driven applications that are efficient, scalable, and adaptable to your needs, offering innovative ways to enhance automation and decision-making.</p>
                    <a className='text-[#0a21c0] text-sm mt-5 inline-block border border-[#0a21c0] bg-transparent rounded-md w-1/2 text-center transition-colors duration-300 
                    hover:text-[#f5f6f8] hover:bg-[#0a21c0] group-hover:border-[#fff] group-hover:text-white group-hover:duration-0' 
                    href="">Get Started</a>
                </div>
            </div>
        </div>
    )
}

export default Service