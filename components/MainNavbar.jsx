"use client";
import React, { useState } from "react";
import {
  Navbar,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
} from "@nextui-org/react";
import { usePathname } from "next/navigation";
import { SITECONFIG } from "@/config/site";
import Image from "next/image";
import Link from "next/link";

const MainNavbar = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDesktopBlogOpen, setIsDesktopBlogOpen] = useState(false);
  const [isMobileBlogOpen, setIsMobileBlogOpen] = useState(false);

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
    setIsMobileBlogOpen(false);
  };

  const handleDesktopKeyDown = (event) => {
    if (event.key === "Escape") {
      setIsDesktopBlogOpen(false);
    }
  };

  return (
    <Navbar
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
      shouldHideOnScroll
      maxWidth="2xl"
      className="flex !justify-center bg-white bg-cover py-1 fixed top-0 shadow-md"
    >
      <NavbarContent className="ml-0 md:hidden" justify="start">
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="ml-0 text-slate-900"
        />
      </NavbarContent>

      <NavbarContent className="md:hidden" justify="end">
        <NavbarItem className="shrink-0">
          <Link href="/" onClick={handleCloseMenu} className="block shrink-0">
            <Image
              width={170}
              height={39}
              src="/assets/site-logo/trip-law-logo.webp"
              alt="Trip Law"
              unoptimized
              className="object-contain cursor-pointer w-[170px] min-w-[170px] h-auto"
              priority
            />
          </Link>
        </NavbarItem>
      </NavbarContent>

      <NavbarContent
        justify="end"
        className="hidden md:flex flex-1 md:gap-6 lg:gap-10 xl:gap-14"
      >
        {SITECONFIG?.mainNav?.left?.map((nav) => (
          <NavbarItem key={nav.slug} className="shrink-0">
            <Link
              href={nav.slug}
              aria-current={pathname === nav.slug ? "page" : undefined}
              className={`nav-item whitespace-nowrap ${pathname === nav.slug ? "active" : ""}`}
            >
              {nav.title}
            </Link>
          </NavbarItem>
        ))}
      </NavbarContent>

      <NavbarContent
        justify="center"
        className="hidden md:flex !flex-grow-0 !basis-auto shrink-0 px-4 lg:px-8"
      >
        <NavbarItem className="shrink-0">
          <Link href="/" className="block shrink-0">
            <Image
              width={170}
              height={39}
              src="/assets/site-logo/trip-law-logo.webp"
              alt="Trip Law"
              unoptimized
              className="object-contain cursor-pointer w-[170px] min-w-[170px] h-auto"
              priority
            />
          </Link>
        </NavbarItem>
      </NavbarContent>

      <NavbarContent
        justify="start"
        className="hidden md:flex flex-1 md:gap-6 lg:gap-10 xl:gap-14"
      >
        {SITECONFIG?.mainNav?.right?.map((nav) => (
          <NavbarItem key={nav.slug}>
            {nav.title === "Blog" ? (
              <div
                className="relative inline-block group"
                onMouseEnter={() => setIsDesktopBlogOpen(true)}
                onMouseLeave={() => setIsDesktopBlogOpen(false)}
                onKeyDown={handleDesktopKeyDown}
              >
                <div className="flex items-center gap-1">
                  <Link
                    href={nav.slug}
                    aria-current={pathname === nav.slug ? "page" : undefined}
                    className={`nav-item ${
                      pathname === nav.slug
                        ? "border-b-2 border-solid border-black"
                        : ""
                    }`}
                  >
                    Blog
                  </Link>
                  <button
                    type="button"
                    aria-expanded={isDesktopBlogOpen}
                    aria-controls="desktop-blog-submenu"
                    aria-label="Toggle Blog submenu"
                    onClick={() => setIsDesktopBlogOpen((prev) => !prev)}
                    className="p-1 text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 rounded"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className={`size-4 font-extrabold transform transition-transform duration-200 ${
                        isDesktopBlogOpen ? "rotate-0" : "rotate-180"
                      }`}
                    >
                      <path
                        fillRule="evenodd"
                        d="M11.47 7.72a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 1 1-1.06 1.06L12 9.31l-6.97 6.97a.75.75 0 0 1-1.06-1.06l7.5-7.5Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
                <div
                  id="desktop-blog-submenu"
                  className={`absolute w-48 p-4 bg-white rounded shadow-lg group-hover:block group-focus-within:block ${
                    isDesktopBlogOpen ? "block" : "hidden"
                  }`}
                >
                  <ul className="py-2">
                    <li>
                      <Link
                        href="/news"
                        onClick={() => setIsDesktopBlogOpen(false)}
                        className="nav-item"
                      >
                        News
                      </Link>
                    </li>
                    <li>
                      <a
                        href="https://podcasters.spotify.com/pod/show/theimmigrationzone"
                        onClick={() => setIsDesktopBlogOpen(false)}
                        className="py-2 flex nav-item"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Podcast
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                href={nav.slug}
                aria-current={pathname === nav.slug ? "page" : undefined}
                className={`nav-item ${pathname === nav.slug ? "active" : ""}`}
              >
                {nav.title}
              </Link>
            )}
          </NavbarItem>
        ))}
      </NavbarContent>

      <NavbarMenu className="ml-0">
        {SITECONFIG?.mobileNav?.map((nav) => (
          <NavbarMenuItem key={nav.slug} className="mt-4 list-none">
            {nav.title === "Blog" ? (
              <div className="inline-block w-full">
                <div className="flex items-center gap-2">
                  <Link
                    href={nav.slug}
                    onClick={handleCloseMenu}
                    aria-current={pathname === nav.slug ? "page" : undefined}
                    className={`nav-item list-none ${
                      pathname === nav.slug
                        ? "border-b-2 border-solid border-black"
                        : ""
                    }`}
                  >
                    Blog
                  </Link>
                  <button
                    type="button"
                    aria-expanded={isMobileBlogOpen}
                    aria-controls="mobile-blog-submenu"
                    aria-label="Toggle Blog submenu"
                    onClick={() => setIsMobileBlogOpen((prev) => !prev)}
                    className="p-2 text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 rounded"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className={`size-4 font-extrabold transform transition-transform duration-200 ${
                        isMobileBlogOpen ? "rotate-0" : "rotate-180"
                      }`}
                    >
                      <path
                        fillRule="evenodd"
                        d="M11.47 7.72a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 1 1-1.06 1.06L12 9.31l-6.97 6.97a.75.75 0 0 1-1.06-1.06l7.5-7.5Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
                {isMobileBlogOpen && (
                  <ul id="mobile-blog-submenu" className="pl-4 pt-2 space-y-1">
                    <li>
                      <Link
                        onClick={handleCloseMenu}
                        href="/news"
                        className="py-1.5 flex nav-item"
                      >
                        News
                      </Link>
                    </li>
                    <li>
                      <a
                        onClick={handleCloseMenu}
                        href="https://podcasters.spotify.com/pod/show/theimmigrationzone"
                        className="py-1.5 flex nav-item"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Podcast
                      </a>
                    </li>
                  </ul>
                )}
              </div>
            ) : (
              <Link
                href={nav.slug}
                onClick={handleCloseMenu}
                aria-current={pathname === nav.slug ? "page" : undefined}
                className={`nav-item list-none ${
                  pathname === nav.slug
                    ? "border-b-2 border-solid border-black"
                    : ""
                }`}
              >
                {nav.title}
              </Link>
            )}
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
    </Navbar>
  );
};

export default MainNavbar;
