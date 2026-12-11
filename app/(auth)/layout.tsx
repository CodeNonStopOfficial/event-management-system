
import { Button, buttonVariants } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { ReactNode } from "react";
import Link from "next/link";

export default function AuthSharedLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main className="relative h-screen flex  w-full flex-col">

      {/* Back Button */}
      <div className="absolute left-6 top-6 z-10">
          <Link href="/" className={buttonVariants({
            variant : "destructive"
          })}>
            <ArrowLeft size={16} />
            <span>Back</span>
          </Link>
      </div>

      {/* Auth Content */}
      <div className="flex flex-1 items-center justify-center px-4 py-20">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>

    </main>
  );
}
