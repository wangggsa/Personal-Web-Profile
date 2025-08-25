'use client'

import FOTO from "../public/image/21.jpg"
import Image from "next/image"
import { useState } from "react"

const About: React.FC = () => {
    const [activeTab, setActiveTab] = useState<string>('skill');

    const handleTabClick = (tabName: string) => {
        setActiveTab(tabName);
    };

    return (
        <div className="px-36 pb-32 pt-32 flex justify-between flex-wrap" id="about">
            <div className="basis-[35%]">
                <Image
                    src={FOTO}
                    alt="Hanif"
                    width={100}
                    height={100}
                    className="w-full rounded-[6%] transition-transform duration-500 transform hover:scale-110"
                    unoptimized
                />
            </div>
            <div className="basis-[60%]">
                <h1 className="text-6xl font-bold">About Me</h1>
                <p className="font-medium pt-6 pb-4">I am a Fullstack software engineer based in Indonesia, <br />
                    currently focused on web app design and development. <br />
                    I am very familiar with frameworks and libraries such as react, <br />
                    jQuery, tailwindcss, django and bootsrap 5.
                </p>
                <div className="flex text-xl">
                    <button
                        className={`py-2 pr-8 ${activeTab === 'skill'
                            ? 'text-[#0a21c0] transform translate-y-[-2px] transition-transform duration-800'
                            : 'relative after:w-0 after:h-1 after:bg-[#0a21c0] after:absolute after:left-0 hover:after:w-[48px] after:bottom-0 pb-1 hover:after:rounded-md after:duration-500'
                            }`}
                        onClick={() => handleTabClick('skill')}
                    >Skills</button>
                    <button
                        className={`py-2 pr-8 ${activeTab === 'experience'
                            ? 'text-[#0a21c0] transform translate-y-[-2px] transition-transform duration-800'
                            : 'relative after:w-0 after:h-1 after:bg-[#0a21c0] after:absolute after:left-0 hover:after:w-[108px] after:bottom-0 pb-1 hover:after:rounded-md after:duration-500'
                            }`}
                        onClick={() => handleTabClick('experience')}
                    >Experience</button>
                    <button
                        className={`py-2 pr-8 ${activeTab === 'education'
                            ? 'text-[#0a21c0] transform translate-y-[-2px] transition-transform duration-800'
                            : 'relative after:w-0 after:h-1 after:bg-[#0a21c0] after:absolute after:left-0 hover:after:w-[102px] after:bottom-0 pb-1 hover:after:rounded-md after:duration-500'
                            }`}
                        onClick={() => handleTabClick('education')}
                    >Education</button>
                </div>

                {/* Tab Content */}
                <div className="mt-6">
                    {activeTab === 'skill' && (
                        <div>
                            <ul className="list-none">
                                <li className="my-2"><span className="text-[#0a21c0] text-lg">UI/UX</span><br />Designing Web/App interfaces.</li>
                                <li className="my-2"><span className="text-[#0a21c0] text-lg">Web Development</span><br />Web App Development.</li>
                                <li className="my-2"><span className="text-[#0a21c0] text-lg">App Development</span><br />Building Andriod/iOS Apps.</li>
                            </ul>
                        </div>
                    )}
                    {activeTab === 'experience' && (
                        <div>
                            <ul className="list-none">
                                <li className="my-2"><span className="text-[#0a21c0] text-lg">2021 - Current</span><br /> Bixons LLC.</li>
                                <li className="my-2">Web App Development.</li>
                                <li className="my-2">Building Andriod/iOS Apps.</li>
                            </ul>
                        </div>
                    )}
                    {activeTab === 'education' && (
                        <div>
                            <ul className="list-none">
                                <li className="my-2"><span className="text-[#0a21c0] text-lg">University</span><br />Institut Teknologi Bandung <br /> Business Management.</li>
                                <li className="my-2"><span className="text-[#0a21c0] text-lg">Senior High School</span><br />SMK Telkom Malang</li>
                                <li className="my-2"><span className="text-[#0a21c0] text-lg">Junior High School</span><br />SMP Negeri 5 Kuta Selatan</li>
                                <li className="my-2"><span className="text-[#0a21c0] text-lg">Elementary School</span><br />SD Negeri 7 Benoa</li>
                                <li className="my-2"><span className="text-[#0a21c0] text-lg">Kindergarten</span><br />Paud Nuansa Udayana</li>
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default About