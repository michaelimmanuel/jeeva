"use client";
import React from 'react'
import { navLinks } from '../../constants'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Link from 'next/link';

const NavBar = () => {

    useGSAP(() => {
        const navTween = gsap.timeline({
            scrollTrigger: {
                trigger: 'nav',
                start: 'bottom top',
            }
        });
        navTween.fromTo('nav', 
            {backgroundColor: 'transparent'},
            {backgroundColor: '#00000050', backgroundFilter: 'blur(10px)', duration: 1, ease: 'power1.inOut'}
        );
        return () => {
            navTween.kill();
        }
    }, []);

    return (
        <nav className="flex justify-center items-center fixed w-full overflow-x-hidden z-50">
        <div className="flex flex-col md:flex-row items-center w-full text-center p-4">
            <Link href="/" className="flex items-center justify-center gap-2 mb-4 md:mb-0 md:mr-8 mx-auto text-center">
                Logo
            </Link>
            <ul className="flex flex-row justify-around items-center w-full px-8">
            {navLinks.map((link) => (
                <li key={link.id}>
                <Link href={`#${link.id}`}>{link.title}</Link>
                </li>
            ))}
            </ul>
        </div>
        </nav>
    )
}

export default NavBar