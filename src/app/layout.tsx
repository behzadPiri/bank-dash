// src/app/layout.tsx
import type {Metadata} from "next";
import {ReactNode} from "react";
import "./globals.css";


export const metadata: Metadata = {
    title: "Bank Dash",
    description: "School admission dashboard",
};

export default async function RootLayout({children}: { children: ReactNode; }) {
    return children
}
