'use client'

import BG from "../public/image/intro1.png"

const Intro = () => {
    return (
        <div
            id="home"
            className="w-full h-screen bg-cover bg-center"
            style={{
                backgroundImage: `url(${BG.src})`,
            }}
        >
            <div className="w-full h-full flex flex-col justify-center items-start px-36 text-4xl">
                <p className="mb-8">FULLSTACK Developer <br />& AI Specialist</p>
                <h1 className="mt-5 text-6xl font-bold">Hello !</h1>
                <h1 className="mt-5 text-6xl font-bold">
                    I'm <span className="text-[#0a21c0]">Hanif Ardhito</span>
                </h1>
                <h1 className="mt-5 text-6xl font-bold">
                    from <span className="">Indonesia</span>
                </h1>
            </div>
        </div>
    )
}

export default Intro