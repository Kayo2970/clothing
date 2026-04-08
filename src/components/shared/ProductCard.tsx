"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/collections/${product.slug}`}
      className="group flex-shrink-0 w-[72vw] sm:w-[50vw] md:w-auto snap-start"
    >
      <div className="relative aspect-[3/4] bg-bg-secondary overflow-hidden mb-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 72vw, 33vw"
        />
      </div>
      <div className="space-y-1">
        <p className="font-display text-xl text-text-primary group-hover:text-accent transition-colors duration-200">
          {product.name}
        </p>
        <p className="font-sans text-xs text-text-secondary leading-relaxed">
          {product.fabric}
        </p>
        <p className="font-sans text-sm font-light text-text-primary pt-1">
          {product.price}
        </p>
      </div>
    </Link>
  );
}
