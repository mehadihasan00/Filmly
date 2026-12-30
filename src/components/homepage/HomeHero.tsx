import Image from "next/image";
import Link from "next/link";
import AddToListButton from "@/components/library/AddToListButton";
import { Movie } from "@/types/movie";

export default function HomeHero({ movie }: { movie?: Movie }) {
  if (!movie) return <div className="h-[60vh] max-h-[560px] animate-pulse bg-white/5" />;

  return (
    <section className="relative h-[60vh] min-h-[380px] max-h-[560px]">
      {movie.backdrop_path && (
        <Image
          src={`https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <h1 className="text-3xl md:text-5xl font-bold text-white max-w-2xl">{movie.title}</h1>
        <p className="mt-2 text-sm text-gray-300">
          ★ {movie.vote_average.toFixed(1)}
          <span className="ml-3">{movie.release_date?.slice(0, 4)}</span>
        </p>
        <p className="mt-2 text-sm md:text-base text-gray-200 line-clamp-2 max-w-xl">{movie.overview}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href={`/movies/${movie.id}`}
            className="px-5 py-2.5 rounded-full text-sm font-semibold bg-violet-600 text-white hover:bg-violet-500"
          >
            Details &amp; trailer
          </Link>
          <AddToListButton
            mediaId={movie.id}
            mediaType="movie"
            title={movie.title}
            posterPath={movie.poster_path}
            voteAverage={movie.vote_average}
            releaseDate={movie.release_date || null}
            isMobileCard
          />
        </div>
      </div>
    </section>
  );
}
