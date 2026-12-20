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
  const [isDropdownVisible, setDropdownVisible] = useState(false);

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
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
        <Link href="/" onClick={handleCloseMenu}>
          <Image
            width={170}
            height={39}
            src="/assets/site-logo/trip-law-logo.webp"
            alt="Trip Law"
            className="object-contain cursor-pointer w-[170px] h-auto"
            priority
          />
        </Link>
      </NavbarContent>

      <NavbarContent className="justify-center hidden gap-10 md:flex" />
      <NavbarContent className="justify-center hidden gap-14 md:flex">
        {SITECONFIG?.mainNav?.left?.map((nav) => (
          <NavbarItem key={nav.slug}>
            <Link
              href={nav.slug}
              className={`nav-item ${pathname === nav.slug ? "active" : ""}`}
            >
              {nav.title}
            </Link>
          </NavbarItem>
        ))}

        <NavbarItem>
          <Link href="/">
            <Image
              width={170}
              height={39}
              src="/assets/site-logo/trip-law-logo.webp"
              alt="Trip Law"
              className="object-contain cursor-pointer w-[170px] h-auto"
              priority
            />
          </Link>
        </NavbarItem>

        {SITECONFIG?.mainNav?.right?.map((nav) => (
          <NavbarItem key={nav.slug}>
            {nav.title === "Blog" ? (
              <div
                className="relative inline-block"
                onMouseEnter={() => setDropdownVisible(true)}
                onMouseLeave={() => setDropdownVisible(false)}
              >
                <div className="group">
                  <div className="flex items-center gap-1">
                    <Link
                      href={nav.slug}
                      className={`nav-item ${
                        pathname === nav.slug
                          ? "border-b-2 border-solid border-black"
                          : ""
                      }`}
                    >
                      Blog
                    </Link>
                    <span aria-hidden="true">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className={`size-4 font-extrabold transform transition-transform duration-200 ${
                          isDropdownVisible ? "rotate-0" : "rotate-180"
                        }`}
                      >
                        <path
                          fillRule="evenodd"
                          d="M11.47 7.72a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 1 1-1.06 1.06L12 9.31l-6.97 6.97a.75.75 0 0 1-1.06-1.06l7.5-7.5Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                  </div>
                  <div className="absolute hidden w-48 p-4 bg-white rounded shadow-lg group-hover:block">
                    <ul className="py-2">
                      <li>
                        <Link href="/news" className="nav-item">
                          News
                        </Link>
                      </li>
                      <li>
                        <a
                          href="https://podcasters.spotify.com/pod/show/theimmigrationzone"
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
              </div>
            ) : (
              <Link
                href={nav.slug}
                className={`nav-item ${pathname === nav.slug ? "active" : ""}`}
              >
                {nav.title}
              </Link>
            )}
          </NavbarItem>
        ))}
      </NavbarContent>
      <NavbarContent className="justify-center hidden gap-10 md:flex" />

      <NavbarMenu className="ml-0">
        {SITECONFIG?.mobileNav?.map((nav) => (
          <NavbarMenuItem key={nav.slug} className="mt-4 list-none">
            {nav.title === "Blog" ? (
              <div
                className="relative inline-block"
                onMouseEnter={() => setDropdownVisible(true)}
                onMouseLeave={() => setDropdownVisible(false)}
              >
                <div className="group">
                  <div className="flex items-center gap-1">
                    <Link
                      href={nav.slug}
                      onClick={handleCloseMenu}
                      className={`nav-item list-none ${
                        pathname === nav.slug
                          ? "border-b-2 border-solid border-black"
                          : ""
                      }`}
                    >
                      Blog
                    </Link>
                    <span aria-hidden="true">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className={`size-4 font-extrabold transform transition-transform duration-200 ${
                          isDropdownVisible ? "rotate-0" : "rotate-180"
                        }`}
                      >
                        <path
                          fillRule="evenodd"
                          d="M11.47 7.72a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 1 1-1.06 1.06L12 9.31l-6.97 6.97a.75.75 0 0 1-1.06-1.06l7.5-7.5Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                  </div>
                  <div className="absolute hidden group-hover:block bg-white shadow-lg rounded p-2 z-50 w-[300px]">
                    <ul className="py-2">
                      <li>
                        <Link
                          onClick={handleCloseMenu}
                          href="/news"
                          className="py-2 flex nav-item"
                        >
                          News
                        </Link>
                      </li>
                      <li>
                        <a
                          onClick={handleCloseMenu}
                          href="https://podcasters.spotify.com/pod/show/theimmigrationzone"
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
              </div>
            ) : (
              <Link
                href={nav.slug}
                onClick={handleCloseMenu}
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
