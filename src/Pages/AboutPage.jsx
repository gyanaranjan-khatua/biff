import React from "react";
import {
  Film,
  Globe,
  Landmark,
  Users,
  BookOpen,
  Award,
} from "lucide-react";

function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0f1a1c] text-white">
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-5"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-14 lg:py-22">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm backdrop-blur">
            <Film className="h-4 w-4 text-yellow-400" />
            About BIFF
          </span>

          <h1 className="mt-6 text-4xl md:text-6xl font-bold leading-tight">
            Bhubaneswar International
            <span className="block text-yellow-400">Film Festival</span>
          </h1>

          <p className="mt-6 max-w-3xl text-lg text-slate-300 leading-8">
            A globally curated cinematic platform celebrating world cinema,
            cultural diversity, indigenous heritage, and the timeless power of
            storytelling.
          </p>
        </div>
      </section>

      {/* About */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-[#0f1a1c]">
              About The Festival
            </span>

            <h2 className="mt-3 text-4xl font-bold text-slate-900">
              Celebrating Cinema Beyond Borders
            </h2>

            <div className="mt-8 space-y-6 text-slate-600 leading-8 text-lg">
              <p>
                <strong>Bhubaneswar International Film Festival (BIFF)</strong>{" "}
                is held annually in the vibrant city of Bhubaneswar, popularly
                known as the <strong>City of Temples</strong>, Odisha. The
                festival is envisioned as a world-class cultural landmark that
                celebrates the art of cinema in its most inspiring form.
              </p>

              <p>
                BIFF is a globally curated platform for filmmakers, artists,
                scholars, students, and cinephiles, celebrating cultural
                diversity, indigenous heritage, historical narratives, social
                transformation, and the evolution of cinema from its earliest
                roots to contemporary innovations.
              </p>

              <p>
                The festival is committed to connecting Odisha with the global
                cinematic landscape by bringing the finest of world cinema to
                the state while showcasing the richness of Odia cinema—deeply
                rooted in India's cultural and artistic traditions—to the
                international stage.
              </p>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
              <Globe className="h-10 w-10 text-[#0f1a1c]" />
              <h3 className="mt-4 text-xl font-semibold">
                Global Film Platform
              </h3>
              <p className="mt-2 text-slate-600">
                Bringing together filmmakers, artists, scholars, students, and
                cinema enthusiasts from around the world.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
              <Landmark className="h-10 w-10 text-[#0f1a1c]" />
              <h3 className="mt-4 text-xl font-semibold">
                Celebrating Heritage
              </h3>
              <p className="mt-2 text-slate-600">
                Showcasing Odisha's rich cultural identity and the legacy of
                Indian cinema on a global platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Festival Highlights */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <span className="text-[#0f1a1c] font-semibold uppercase tracking-widest">
              Festival Highlights
            </span>

            <h2 className="mt-3 text-4xl font-bold text-slate-900">
              Inspiring Learning, Culture & Creativity
            </h2>
          </div>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="rounded-2xl bg-white p-8 shadow-md">
              <BookOpen className="h-10 w-10 text-[#0f1a1c]" />
              <h3 className="mt-5 font-semibold text-xl">
                Film Literacy
              </h3>
              <p className="mt-3 text-slate-600">
                Curated screenings, masterclasses, panel discussions,
                retrospectives and interactive sessions promoting film
                appreciation and analysis.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-md">
              <Users className="h-10 w-10 text-[#0f1a1c]" />
              <h3 className="mt-5 font-semibold text-xl">
                Diverse Voices
              </h3>
              <p className="mt-3 text-slate-600">
                Celebrating women filmmakers, tribal and folk-language cinema,
                indigenous stories, children's films, and films for a
                sustainable future.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-md">
              <Film className="h-10 w-10 text-amber-500" />
              <h3 className="mt-5 font-semibold text-xl">
                World Cinema
              </h3>
              <p className="mt-3 text-slate-600">
                Bringing outstanding international cinema together with the best
                of Odia and Indian films under one prestigious festival.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-md">
              <Award className="h-10 w-10 text-emerald-600" />
              <h3 className="mt-5 font-semibold text-xl">
                Special Tribute
              </h3>
              <p className="mt-3 text-slate-600">
                <strong>Classic Icons of Odia Cinema</strong> honours legendary
                filmmakers and artists whose vision and craftsmanship laid the
                foundation of Odia cinema.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Connecting Odisha With World Cinema
          </h2>

          <p className="mt-8 text-lg leading-9 text-slate-600">
            BIFF is more than a film festival—it is a celebration of artistic
            excellence, cultural exchange, and cinematic innovation. By creating
            meaningful conversations between filmmakers and audiences, the
            festival inspires the next generation of storytellers while
            preserving and promoting the rich heritage of Odia and global
            cinema.
          </p>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;