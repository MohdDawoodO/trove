import HeroSection from "@/components/landing page/hero";
import HomeNav from "@/components/nav/home-nav";
import FeaturesSection from "@/components/landing page/features";
import { auth } from "@/server/auth";
import SessionRedirect from "@/components/session-redirect";
import { headers } from "next/headers";

export const instant = false;

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  return (
    <div>
      <div className="flex min-h-screen flex-col">
        <HomeNav loggedIn={!!session} />
        <HeroSection loggedIn={!!session} />
      </div>
      <FeaturesSection />
      <SessionRedirect session={session} />
    </div>
  );
}
