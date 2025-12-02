import Image from "next/image";

export default function Home() {
  return (
    <div className="relative h-screen flex flex-col justify-center items-center md:items-start">
      <img src="/fond-vert.jpg" className="absolute h-full w-full object-cover -z-10 object-bottom brightness-55"/>
      <div className="pl-0 md:pl-40 text-white">
        <h1 className="text-4xl pb-2 font-semibold">Bonjour,</h1>
        <h1 className="text-4xl pb-2 font-semibold">Je suis <span className="text-[#8FFAAB]">Céline Huang</span>,</h1>
        <h1 className="text-4xl font-semibold">Ingénieure full stack</h1>
      </div>
    </div>
  );
}
