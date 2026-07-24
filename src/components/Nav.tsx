"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useUser } from "@/hooks/useUser";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const menu = [
  { title: "Home", url: "/" },
  { title: "About", url: "/about" },
  { title: "Tution Fee", url: "/tution-fee" },
  { title: "Contact", url: "/contact" },
];

export default function Nav() {
  const { user, loading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    // Clear cookies and local storage
    document.cookie = "user=; path=/; max-age=0;";
    localStorage.removeItem("user");
    // Reload page to clear all state and force a re-render
    window.location.href = "/";
  };

  return (
    <section className="py-4 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 border-b">
      <div className="container mx-auto px-4">
        {/* Desktop Menu */}
        <nav className="hidden items-center justify-between lg:flex w-full">
          {/* Left side: Logo */}
          <div className="flex-1 flex justify-start">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold bg-gradient-to-r from-ec-primary to-ec-accent bg-clip-text text-transparent">
                Student Portal
              </span>
            </Link>
          </div>

          {/* Center: Nav Items */}
          <div className="flex justify-center gap-1">
            {menu.map((item) => {
              const isActive = pathname === item.url;
              return (
                <Link
                  key={item.title}
                  href={item.url}
                  className={cn(
                    "inline-flex h-10 items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                    isActive
                      ? "bg-ec-primary text-white hover:bg-ec-primary/90 hover:text-white"
                      : "bg-transparent hover:bg-muted hover:text-accent-foreground"
                  )}
                >
                  {item.title}
                </Link>
              );
            })}
          </div>

          {/* Right side: Actions */}
          <div className="flex-1 flex justify-end gap-3 items-center">
            {!loading && (
              <>
                {user ? (
                  <>
                    <Button asChild variant="outline" className="h-10 px-5 font-medium">
                      <Link href="/dashboard">Dashboard</Link>
                    </Button>
                    <Button
                      onClick={handleLogout}
                      variant="destructive"
                      className="h-10 px-5 font-medium"
                    >
                      Logout
                    </Button>
                  </>
                ) : (
                  <Button
                    className="bg-ec-primary hover:bg-ec-accent text-white h-10 px-5 font-medium shadow-md transition-all duration-300 hover:scale-102"
                    asChild
                  >
                    <Link href="/login">Login</Link>
                  </Button>
                )}
              </>
            )}
          </div>
        </nav>

        {/* Mobile Menu */}
        <div className="block lg:hidden">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold bg-gradient-to-r from-ec-primary to-ec-accent bg-clip-text text-transparent">
                Student Portal
              </span>
            </Link>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="size-4" />
                </Button>
              </SheetTrigger>
              <SheetContent className="overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>
                    <span className="flex items-center gap-2 text-xl font-bold bg-gradient-to-r from-ec-primary to-ec-accent bg-clip-text text-transparent">
                      Student Portal
                    </span>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-6 p-4 mt-4">
                  <div className="flex flex-col gap-2">
                    {menu.map((item) => {
                      const isActive = pathname === item.url;
                      return (
                        <SheetClose asChild key={item.title}>
                          <Link
                            href={item.url}
                            className={cn(
                              "text-md font-medium px-3 py-2 rounded-md transition-colors",
                              isActive
                                ? "bg-ec-primary text-white hover:bg-ec-primary/90"
                                : "hover:text-ec-primary hover:bg-muted"
                            )}
                          >
                            {item.title}
                          </Link>
                        </SheetClose>
                      );
                    })}
                  </div>

                  <div className="flex flex-col gap-3 mt-4 border-t pt-4">
                    {!loading && (
                      <>
                        {user ? (
                          <>
                            <SheetClose asChild>
                              <Button
                                asChild
                                variant="outline"
                                className="w-full"
                              >
                                <Link href="/dashboard">Dashboard</Link>
                              </Button>
                            </SheetClose>
                            <SheetClose asChild>
                              <Button
                                onClick={handleLogout}
                                variant="destructive"
                                className="w-full"
                              >
                                Logout
                              </Button>
                            </SheetClose>
                          </>
                        ) : (
                          <SheetClose asChild>
                            <Button asChild className="w-full">
                              <Link href="/login">Login</Link>
                            </Button>
                          </SheetClose>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </section>
  );
}
