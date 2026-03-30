import React from 'react';
import { siteMetadata } from '@/libs/constants';
import './global.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const metadata = {
    title: siteMetadata.title,
    description: siteMetadata.description,
    keywords: siteMetadata.keywords,
    authors: [{ name: siteMetadata.author }],
    openGraph: {
        title: siteMetadata.title,
        description: siteMetadata.description,
        url: siteMetadata.siteUrl,
        siteName: siteMetadata.title,
        type: 'website',
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="theme-color" content="#050510" />
            </head>
            <body className='flex flex-col w-full mx-auto max-w-7xl'>
                <Navbar />
                <main className="pt-16 flex-1">{children}</main>
                <Footer />
            </body>
        </html>
    );
}
