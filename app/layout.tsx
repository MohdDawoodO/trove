import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { auth } from "@/server/auth";
import CheckSession from "@/components/check-session";
import { db } from "@/server";
import { user } from "@/server/schema";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Trove | Wishlist Tracker",
  description:
    "A personal space for everything you want, thoughtfully organized and ready for whenever you're.",
};

export const instant = false;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  let userExists: boolean = false;

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    userExists = !!(await db.query.user.findFirst({
      where: eq(user.id, session?.user.id),
    }));
  }

  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        inter.variable,
      )}
    >
      <body className="flex min-h-full flex-col">
        <div className="mx-auto w-full max-w-7xl px-4 2xl:px-0">{children}</div>
        {session && <CheckSession userExists={userExists} />}
      </body>
    </html>
  );
}
