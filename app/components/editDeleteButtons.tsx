'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGlobalContext } from "@/app/context/globalContext";

type Props = {
    id: string
}

export default function EditDeleteButtons({ id }: Props) {
    const router = useRouter();
    const { username } = useGlobalContext();

    if (!username) return (<></>);

    const handleDelete = async () => {
        if (confirm('Are you sure you want to Delete this Exercise?')) {
            const apiDomain: string = process.env.NEXT_PUBLIC_API_DOMAIN!

            await fetch(`${apiDomain}/exercises/${id}`, {
                method: 'DELETE',
                credentials: 'include'
            });

            router.refresh();
        }
    }
    return (
        <>
            <Link href={`/exercises/${id}/edit`} className="button">Edit</Link>
            <button className="deleteButton" onClick={() => handleDelete()}>Delete</button>
        </>
    );
}