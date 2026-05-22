"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LuUserRound } from "react-icons/lu";
import { RiMenu3Line } from "react-icons/ri";
import { IoMdClose } from "react-icons/io";

export default function Navbar (){
    const [navOpen, setNavOpen] = useState(false)


        const navLinks = [
        {
            label: "Home",
            url: "/"
        },
        {
            label: "Study Tips",
            url: "/tips"
        } ,       
        {
            label: "Upload Tips",
            url: "/upload"
        }  ,     
        {
            label: "Contact Us",
            url: "/contact"
        },
    ]
    return(
        <main className="flex items-center justify-between px-6 py-3 bg-white shadow-md sticky top-0 border-rounded">
            <Link href="{/}" className="flex items-center gap-1 z-50">
                <Image
                    src={"/logo.png"}
                    alt="logo"
                    width={500}
                    height={500}
                    className="w-10 h-10"
                />

                <span className="">
                    <p className="font-light">Study</p>
                    <p className="text-xs">Hive</p>
                </span>
            </Link>

            {/* desktop and tab navbar */}
            <div className="flex items-center gap-8 max-md:hidden">
            {
                navLinks.map((item, i)=> (
                    <Link key={i} className="text-lg hover:bg-[#038bb4] py-1 px-2 hover:text-white 
                      transition-all duration-200" href={item.url}>{item.label}</Link>
                ))
            }
            </div>
            {/* mobile navbar */}
            <div className={`md:hidden bg-white h-dvh w-full absolute top-0 left-0 ${navOpen ? "flex" : "hidden"} flex-col item-center gap-10 pt-20`}>
            {
                navLinks.map((item, i)=> (
                    <Link key={i} className="text-lg hover:bg-[#038bb4] py-1 px-2 hover:text-white border-b-6
                    border-white hover:border-[#a5038a] transition-all duration-200" href={item.url}>{item.label}</Link>
                ))
            }
                <Link href={"/signin"} className="flex items-center gap-2 text-lg">
                    Sign In
                    <LuUserRound className="text-xl"/>
                </Link>
            </div>

            <button onClick={() => setNavOpen(!navOpen)} className="md:hidden z-50 text-2xl">
                {
                    navOpen ?

                        <IoMdClose />:
                        <RiMenu3Line />
                }
                </button>


            <Link className="max-md:hidden" href={"/signin"}><LuUserRound className="text-2xl"/></Link>
        </main>
    )
}