"use client";

import Link from "next/link";
import { useState } from "react";



interface ExploreMenuPropsType{
 categories:{
  id:string
  title:string
  subCategories:{
    id:string
    title:string
  }[]
 }[]
}
export default function ExploreMenu({ categories }:ExploreMenuPropsType) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  const handleOpen = () => {
    setActiveCategory(categories[0]);
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <div
      className="relative"
      onMouseEnter={handleOpen}
      onMouseLeave={handleClose}
    >
      <button className="font-medium text-foreground transition hover:text-primary">
        Explore
      </button>

      {isOpen && (
        <div className="absolute left-0 z-50 mt-1">
          <div className="flex overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-xl">
            {/* Categories */}
            <div className="w-64 border-r border-border py-2">
              {categories?.map((category) => (
                <button
                  key={category?.id}
                  onMouseEnter={() => setActiveCategory(category)}
                  className={`flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-muted
                    ${
                      activeCategory?.id === category?.id
                        ? "bg-muted font-medium text-primary"
                        : "text-card-foreground"
                    }
                  `}
                >
                  <span>{category?.title}</span>
                  <span>›</span>
                </button>
              ))}
            </div>

            {/* Sub Categories */}
            <div className="w-72 bg-card py-2">
              {activeCategory?.subCategories?.map((subCategory) => (
                <Link
                  key={subCategory?.id}
                  href={`/courses?subCategory=${subCategory?.id}&category=${activeCategory?.id}`}
                  className="block px-4 py-3 text-card-foreground transition hover:bg-muted hover:text-primary"
                >
                  {subCategory?.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}