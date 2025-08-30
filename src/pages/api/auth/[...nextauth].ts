// [slug] : 아무거나 입력해도 접속 가능하게 함
// /detail/[slug]

// [...slug] : 아무거나 입력해도 접속 가능 + /로 추가 URL을 더 적어줘도 가능

// npm install next-auth : 로그인을 간단하게 관리
// npm install bcrypt
// npm install -D @types/bcrypt : npm run dev 용
import NextAuth, { NextAuthOptions } from "next-auth";
import GithubProvider from "next-auth/providers/github"
import GoogleProvider from "next-auth/providers/google"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcrypt"; // 비밀번호 암호화 용
import { connectDB } from '@/Utils/db'

// 구글 로그인 OAuth
// 깃허브 로그인 OAuth
// 자체DB로그인
const googleId = process.env.GOOGLE_ID || "";
const googleSecret = process.env.GOOGLE_SECRET || "";
const githubId = process.env.GITHUB_ID || "";
const githubSecret = process.env.GITHUB_SECRET || "";
const nextauthSecret = process.env.NEXTAUTH_SECRET || "nextjs-typescript-board";
const DBName = process.env.DB_NAME || "board";

export const authOptions : NextAuthOptions = {
    providers: [
        GithubProvider({
            // 깃허브 로그인
            clientId : githubId || "",
            clientSecret : githubSecret || ""
        }),
        GoogleProvider({
            // 구글 로그인
            clientId : googleId || "",
            clientSecret : googleSecret || ""
        }),
        CredentialsProvider({
        // 자체 로그인
        name : "credentials",
        credentials: {
            email: { label: "email", type: "text" },
            password: { label: "password", type: "password" }
        },

        // 로그인 시도
        async authorize(credentials) {
            let db = (await connectDB).db('mydb');
            let user = await db.collection('user').findOne({ email: credentials?.email });
            if (!user) return null;

            const ok = await bcrypt.compare(credentials?.password ?? "", user.password);
            if (!ok) return null;

            return {
                id: String((user as any)._id),
                name: (user as any).name,
                email: (user as any).email,
            } as any;
        },
        })
    ],
    session : {
        strategy: 'jwt',
        maxAge: 2 * 60 * 60         // 2시간 동안 로그인 유지
    },
    callbacks:{
        jwt: async({token, user} : {token: any, user: any})=>{
            if(user){
                token.user={};
                token.user.name = user.name;
                token.user.email = user.email;
            }
            return token
        },
        session : async({session, token} : {session : any, token : any}) =>{
            session.user = token.user;
            return session;
        }
    },
    secret: nextauthSecret,
}

export default NextAuth(authOptions)