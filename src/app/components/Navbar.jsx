"use client";
import Link from "next/link";
import React from "react";
import { useSession, signIn, signOut } from "next-auth/react";


const Navbar = () => {

    const navLink = (
        <div className="">
            <Link className="px-5" href="/">
                Home
            </Link>
            <Link className="px-5" href="/products">
                Products
            </Link>
        </div>
    );

    const {data: session, status} = useSession();

    const isAuthed = status === 'authenticated';

    console.log(session);

    return (
        <div className="">
            <div className="navbar bg-base-100 shadow-sm px-10">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div
                            tabIndex={0}
                            role="button"
                            className="btn lg:hidden">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">
                                {" "}
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16"
                                />{" "}
                            </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {navLink}
                        </ul>
                    </div>
                    <a className="text-xl">Apple Corp. Inc</a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">{navLink}</ul>
                </div>
                {isAuthed ? (
                    <>
                        <div className="navbar-end gap-x-2">
                            <h1>{session.user?.name}</h1>
                            <div className="avatar avatar-placeholder">
                                <div className="bg-neutral text-neutral-content w-8 rounded-full">
                                    <span className="text-xs">UI</span>
                                </div>
                            </div>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="navbar-end gap-x-2">
                            <button
                                onClick={() => signIn()}
                                className="btn btn-primary rounded-xl">
                                Login
                            </button>
                            <Link
                                href="/register"
                                className="btn btn-secondary rounded-xl">
                                Register
                            </Link>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Navbar;
