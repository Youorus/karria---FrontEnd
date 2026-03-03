import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Mon App",
    description: "Background only",
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="fr">
        <body className="min-h-screen">
        <div
            className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: "url('/background.jpeg')",
            }}
        />
        {children}
        </body>
        </html>
    );
}