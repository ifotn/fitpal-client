'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGlobalContext } from "@/app/context/globalContext";

export default function Navbar() {
    const router = useRouter();
    const { username, setUsername } = useGlobalContext();

    const handleLogout = async () => {
        const apiDomain: string = process.env.NEXT_PUBLIC_API_DOMAIN!;

        const res: Response = await fetch(`${apiDomain}/users/logout`, { credentials: 'include'});

        if (res.ok) {
            setUsername('');
            router.push('/');
            return;
        }
        else {
            console.log('Log out failed');
        }
    }

    return (
        <nav className="bg-gray-900 text-white p-4 flex flex-col md:flex-row md:justify-between md:items-center">
            <h1 className="text-xl font-bold mb-2 md:mb-0">FitPal</h1>
            <ul className="flex flex-col md:flex-row md:space-x-4">
                <li><Link href="/" className="hover:text-gray-300">Home</Link></li>
                <li><Link href="/about" className="hover:text-gray-300">About</Link></li>
                <li><Link href="/exercises" className="hover:text-gray-300">Exercises</Link></li>
                {username &&
                    <>
                        <li><Link href="#" className="hover:text-gray-300">{username}</Link> </li>
                        <li><a href="#" className="hover:text-gray-300" onClick={handleLogout}>Logout</a></li>
                    </>
                }
                {!username &&
                    <>
                        <li><Link href="/register" className="hover:text-gray-300">Register</Link></li>
                        <li><Link href="/login" className="hover:text-gray-300">Login</Link></li>
                    </>
                }
            </ul>
        </nav>
    )
}