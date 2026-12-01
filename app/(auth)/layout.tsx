import type { Metadata } from "next";
import { requireUnauth } from "@/features/auth/actions";

export const metadata: Metadata = {
    title: "Sign in | ReviewPilot",
    description: "Sign in to ReviewPilot to review pull requests with your team.",
};

export default async function AuthLayout({
    children
}: {
    children: React.ReactNode;
}) {
    await requireUnauth();

    return <div className="min-h-screen w-full">{children}</div>;
}