/*
 * Filmly - Movie & TV Show Discovery Application
 * Copyright (C) 2026 Md. Mehadi Hasan
 *
 * Licensed under GNU AGPL-3.0-only.
 * See LICENSE and NOTICE for details.
 *
 * Original Author: Md. Mehadi Hasan
 */

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/common/Header";
import SearchBar from "@/components/common/SearchBar";
import HomeHero from "@/components/homepage/HomeHero";
import MediaRow from "@/components/homepage/MediaRow";
import HomeFooter from "@/components/homepage/HomeFooter";
import { tmdbAPI } from "@/lib/api/tmdb";
import { tmdbTVAPI } from "@/lib/api/tmdb-tv";
import { Movie } from "@/types/movie";

export default function Home() {
  const router = useRouter();
  const [trending, setTrending] = useState<Movie[]>();
  const [nowPlaying, setNowPlaying] = useState<Movie[]>();
  const [topRated, setTopRated] = useState<Movie[]>();
  const [shows, setShows] = useState<Movie[]>();

  // Each row appears as soon as its own data arrives
  useEffect(() => {
    tmdbAPI.getTrendingMovies().then((r) => setTrending(r.data ?? []));
    tmdbAPI.getNowPlayingMovies().then((r) => setNowPlaying(r.data ?? []));
    tmdbAPI.getTopRatedMovies().then((r) => setTopRated(r.data ?? []));
    tmdbTVAPI.getPopularTVShows().then((r) =>
      setShows(
        (r.data ?? []).map(
          (t) =>
            ({ ...t, title: t.name, release_date: t.first_air_date, media_type: "tv" }) as unknown as Movie,
        ),
      ),
    );
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-xl mx-auto px-4 py-3 relative z-40">
        <SearchBar onSearch={(q) => router.push(`/popular?q=${encodeURIComponent(q)}`)} />
      </div>
      {trending?.length !== 0 && <HomeHero movie={trending?.[0]} />}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <MediaRow title="Trending this week" items={trending?.slice(1)} />
        <MediaRow title="Now playing" items={nowPlaying} />
        <MediaRow title="Top rated" items={topRated} href="/popular?sort=vote_average.desc" />
        <MediaRow title="Popular TV shows" items={shows} href="/popular?tab=tv" />
      </div>
      <HomeFooter sectionPad="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" />
    </div>
  );
}
