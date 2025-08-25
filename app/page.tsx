import Image from "next/image";
import Navbar from "../components/navbar"
import Intro from "../components/intro"
import About from "../components/about"
import Service from "../components/service"
import Contact from "../components/contact";
import IntroReal from "../components/introasli"
import ServiceRouting from "../components/serviceRouting";

export default function Home() {
  return (
      <main className="">
        <Navbar />
        <Intro />
        {/* <IntroReal /> */}
        <About />
        {/* <Service /> */}
        <ServiceRouting/>
        <Contact />
      </main>
  )
}
