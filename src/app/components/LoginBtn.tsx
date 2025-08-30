"use client"
import { Session } from "next-auth";
import { signIn, signOut } from "next-auth/react";
import Link from "next/link";

        // react 함수를 사용

// npm install next-auth

export default function LoginBtn({login} : {login : Session | null})
{
    return(
        <div className="flex items-center space-x-4 p-4">
            {
                !login ? (
                    <button onClick={()=>{signIn()}} className="px-4 py-2 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 transition-colors duration-300 shadow-md">로그인</button>
                ): (
                    <button onClick={()=>{signOut()}} className="px-4 py-2 bg-red-600 text-white rounded-md font-semibold hover:bg-red-700 transition-colors duration-300 shadow-md">로그아웃</button>
                )
            }

            {
                !login ? (
                    <Link href='register' className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md font-semibold hover:bg-gray-300 transition-colors duration-300 shadow-md">회원가입</Link>
                ) : (
                    <span className="font-bold text-lg text-gray-800">{login?.user?.name}</span>
                )
            }
        </div>
    )
}