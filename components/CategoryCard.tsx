import Link from "next/link";
import SmartImage from "@/components/SmartImage";
import type { Category } from "@/data/products";
import { ArrowRightIcon } from "@/components/icons";

export default function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/shop/${category.slug}`} prefetch={false}
      className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-2xl"
    >
      <SmartImage
        src={category.image}
        alt={`${category.name} category`}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/30 to-transparent" />
      <div className="relative p-5 text-white">
        <h3 className="text-lg font-bold">{category.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-white/85">
          {category.description}
        </p>
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-cyan-200">
          Shop now
          <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
