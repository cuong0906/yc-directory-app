import { auth, signIn, signOut } from '@/auth'
import { redirect } from 'next/dist/server/api-utils'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const NavBar = async () => {
    const session = await auth();
  return (
    <header className='px-5 py-3 bg-white shadow-sm font-work-sans'>
        <nav className='flex items-center justify-between'>
            <Link href="/">
                <Image src="/logo.png" alt="logo" width={144} height={30}/>
            </Link>

            <div className='flex items-center gap-5 text-black animate-fade-in'>
                {session && session.user ? (
                    <>
                        <Link href="/startup/create">
                            <span>Create</span>
                        </Link>
                        <form action={async () => {
                            "use server";
                            await signOut({redirect: true});
                        }}>
                            <button type="submit">Sign Out</button>
                        </form>

                        <Link href={`/user/${session?.id}`} className='hover:underline'>
                            <span>{session?.user?.name}</span>
                        </Link>
                    </>
                ) : (
                    <form action={ async () => {
                        "use server";
                        await signIn('github');
                    }} className='hover:underline'>
                        <button type="submit">Login</button>
                    </form>
                )}
            </div>
        </nav>
    </header>
  )
}

export default NavBar