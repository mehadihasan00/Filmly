import Link from "next/link";
import MovieCard from "@/components/movie/MovieCard";
import { Movie } from "@/types/movie";

interface MediaRowProps {
  title: string;
  items?: Movie[]; // undefined while loading
  href?: string;
}

export default function MediaRow({ title, items, href }: MediaRowProps) {
  return (
    <section className="mt-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-xl md:text-2xl font-bold text-white">{title}</h2>
        {href && (
          <Link href={href} className="text-sm font-semibold text-violet-400 hover:text-violet-300">
            See all
          </Link>
        )}
      </div>
      {items?.length === 0 ? (
        <p className="py-6 text-sm text-gray-400">Could not load these titles. Refresh to try again.</p>
      ) : (
        <div className="flex gap-3 overflow-x-auto snap-x py-3">
          {(items ?? Array.from<undefined>({ length: 6 })).map((item, i) => (
            <div key={item?.id ?? i} className="w-36 sm:w-44 shrink-0 snap-start">
              {item ? (
                <MovieCard movie={item} />
              ) : (
                <div className="aspect-[2/3] rounded-2xl bg-white/5 animate-pulse" />
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
