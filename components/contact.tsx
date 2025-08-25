'use client'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { faWhatsapp, faTwitter, faInstagram, faGithub } from '@fortawesome/free-brands-svg-icons'

const Contact = () => {
    return (
        <div className="px-36 pb-32">
            <div className="flex flex-wrap">
                {/* Left Section */}
                <div className="w-full lg:w-2/5 mb-6 lg:mb-0" id='contact'>
                    <h1 className="text-7xl font-bold mb-8">Contact Me</h1>
                    <p className="text-xl mb-6">
                        <a
                            href="mailto:hanifardhito2008@gmail.com"
                            className="flex items-center hover:text-red-500"
                        >
                            <FontAwesomeIcon icon={faEnvelope} className='mr-2 text-xl text-red-500' />
                            hanifardhito2008@gmail.com
                        </a>
                    </p>
                    <p className="text-xl mb-6">
                        <a
                            href="https://wa.me/+6281553009610"
                            className="flex items-center hover:text-green-500"
                        >
                            <FontAwesomeIcon icon={faWhatsapp} className='mr-2 text-xl text-green-500' />
                            +62-815-5300-9610
                        </a>
                    </p>
                    <h3 className="text-4xl font-medium mb-8 mt-8">Let's chat on</h3>
                    <div className="flex space-x-4 text-4xl">
                        <a
                            href="https://www.twitter.com/kaennziN"
                            className="group flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg hover:bg-blue-400 transition-all duration-200"
                        >
                            <FontAwesomeIcon
                                icon={faTwitter}
                                className="text-black group-hover:text-white transition-colors duration-200"
                            />
                        </a>
                        <a
                            href="https://www.instagram.com/huhneef"
                            className="group flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg hover:bg-gradient-to-bl from-[#833AB4] via-[#FD1D1D] to-[#FFDC80] transition-all duration-200"
                        >
                            <FontAwesomeIcon
                                icon={faInstagram}
                                className="text-black group-hover:text-white transition-colors duration-200"
                            />
                        </a>
                        <a
                            href="https://github.com/jivyyyxd"
                            className="group flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg hover:bg-black transition-all duration-200"
                        >
                            <FontAwesomeIcon
                                icon={faGithub}
                                className="text-black group-hover:text-white transition-colors duration-200"
                            />
                        </a>
                    </div>


                    <a
                        href="#"
                        className="text-white inline-block bg-[#0a21c0] mt-8 py-5 px-8 rounded-lg
                        transform transition-transform duration-500 hover:scale-110"
                    >
                        Download CV
                    </a>
                </div>

                {/* Right Section */}
                <div className="w-full lg:w-3/5">
                    <form
                        className=""
                        onSubmit={(e) => {
                            e.preventDefault();
                            alert("Thank you for submitting!");
                        }}
                    >
                        <input
                            className="bg-[#b3b4bd] mx-0 p-4 mb-4 text-lg rounded-md w-full shadow-lg"
                            type="text"
                            name="Name"
                            placeholder="Your Name"
                            required
                        />
                        <input
                            className="bg-[#b3b4bd] mx-0 my-4 p-4 text-lg rounded-md w-full shadow-lg"
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            required
                        />
                        <textarea
                            className="bg-[#b3b4bd] mx-0 my-4 p-4 text-lg rounded-md w-full shadow-lg"
                            name="Message"
                            rows={6}
                            placeholder="Your Message"
                        />
                        <button
                            type="submit"
                            className="text-white block py-5 px-12 rounded-md transition duration-500 bg-[#0a21c0]"
                        >
                            SEND
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact