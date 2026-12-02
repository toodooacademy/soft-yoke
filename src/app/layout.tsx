import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Fraunces, Nunito } from "next/font/google";
import { appConfig } from "@/config/app";
import { getCurrentUser } from "@/lib/auth";
import { presentUser } from "@/lib/identity";
import { prisma } from "@/lib/db";
import { AppShell } from "@/components/shell";
import { PwaRegister } from "@/components/pwa";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: { default: appConfig.name, template: `%s · ${appConfig.name}` },
  description: appConfig.description,
  applicationName: appConfig.name,
  appleWebApp: { capable: true, title: appConfig.shortName, statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#5f7d6a",
  width: "device-width",
  initialScale: 1,
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();
  const unread = user ? await prisma.notification.count({ where: { userId: user.id, read: false } }) : 0;
  const identity = user ? presentUser(user, { viewerRegion: user.region }) : null;
  return (
    <html lang="en">
      <body className={`${fraunces.variable} ${nunito.variable} antialiased`}>
        <AppShell identity={identity} profileHref={user ? `/profile/${user.id}` : undefined} unread={unread} isAdmin={user?.isAdmin}>
          {children}
        </AppShell>
        <Toaster />
        <PwaRegister />
      </body>
    </html>
  );
}
