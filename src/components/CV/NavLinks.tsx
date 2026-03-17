"use client";
import React from "react";

const links = [
  { href: "#summary", label: "Summary" },
  { href: "#experience-and-skills", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
];

export function NavLinks() {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    
    // Smooth scroll to the element
    const element = document.querySelector(targetId);
    if (element) {
      // Get the navigation bar height for offset
      const navHeight = document.querySelector('nav')?.offsetHeight || 0;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      
      // Update URL without jump
      window.history.pushState(null, "", targetId);
      
      // Add a temporary highlight class to the target section
      element.classList.add('highlight-section');
      
      // Remove it after the animation completes
      setTimeout(() => {
        element.classList.remove('highlight-section');
      }, 2000);
    }
  };

  return (
    <>
      {links.map((link) => (
        <a 
          key={link.href}
          className="hover:text-brand transition-colors cursor-pointer" 
          href={link.href}
          onClick={(e) => handleClick(e, link.href)}
        >
          {link.label}
        </a>
      ))}
    </>
  );
}
