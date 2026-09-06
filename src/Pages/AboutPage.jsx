import React, { useState } from "react";
import {
  Film,
  Globe,
  Landmark,
  Users,
  BookOpen,
  Award,
  Sparkles,
  Trophy,
  Heart,
  Leaf,
  Baby,
  Camera,
  Languages,
  Brain,
  ArrowRight,
} from "lucide-react";


function AboutPage() {
  const [selectedCompetition, setSelectedCompetition] = useState(null);
   const competitiveSections = [
    {
      icon: Globe,
      title: "International Competition",
      description:
        "A global competitive platform presenting outstanding films from across the world, bringing diverse cinematic voices and perspectives to BIFF.",

      content: {
        paragraphs: [
          `At BIFF, this section is curated to introduce audiences and film enthusiasts to the evolving language of global cinema. We present contemporary international fiction feature films that redefine storytelling through innovative visual style, narrative experimentation, and cultural diversity.`,

          `The programme invites viewers to explore how filmmakers across the world interpret modern human experiences, social changes, and artistic expression. By showcasing fresh cinematic voices, BIFF aims to expand audience perspectives, nurture global cultural understanding, and inspire appreciation for new cinematic forms shaping the future of world cinema.`,
        ],

        downloadText:
          "Please download the official documents required for film submission to the International Competition category.",

        files: [
          {
            label: "📄 Download Rules & Regulations",
            href: "/internationalrules.pdf",
          },
        ],
      },
    },

    {
      icon: Languages,
      title: "National Competition – Indian Languages",
      description:
        "A celebration of India's diverse cinematic traditions, languages, cultures, and storytelling voices from across the country.",

      content: {
        paragraphs: [
          `This section reflects BIFF’s commitment to celebrating India’s extraordinary linguistic and cultural diversity through cinema. Featuring contemporary fiction films from various Indian language industries, the programme offers audiences an opportunity to experience authentic regional narratives and artistic expressions.`,

          `It highlights evolving social realities, traditions, and creative innovations within Indian cinema. By presenting diverse storytelling approaches, BIFF encourages national cultural dialogue while fostering appreciation for regional filmmaking excellence and strengthening the unity of Indian cinema through its linguistic richness.`,
        ],

        downloadText:
          "Download the required documents for submitting films to the National Competition (Indian Languages).",

        files: [
          {
            label: "📄 Download Rules & Regulations",
            href: "/indianpanoramarules.pdf",
          },
        ],
      },
    },

    {
      icon: Landmark,
      title: "Odia Cinema Panorama",
      description:
        "A dedicated showcase celebrating the richness, evolution, identity, and artistic contribution of Odia cinema.",

      content: {
        paragraphs: [
          `As a festival rooted in Odisha, BIFF proudly promotes Odia cinema as a vital cultural expression. This section celebrates contemporary Odia-language fiction films that reflect regional identity, folklore, social transformation, and artistic creativity.`,

          `It offers audiences deeper insight into Odisha’s cultural heritage while encouraging the growth of local filmmaking talent. Through international exposure and critical appreciation, BIFF aims to elevate Odia cinema’s global visibility and inspire filmmakers to continue exploring meaningful narratives that resonate both locally and internationally.`,
        ],

        downloadText:
          "Download the required documents for submitting films to the Odia Cinema Panorama.",

        files: [
          {
            label: "📄 Download Rules & Regulations",
            href: "/odiarules.pdf",
          },
        ],
      },
    },

    {
      icon: Brain,
      title: "International AI Film Festival",
      description:
        "Exploring the intersection of cinema and emerging artificial intelligence technologies while celebrating new forms of visual storytelling.",

      content: {
        paragraphs: [
          `BIFF recognizes the transformative role of artificial intelligence in shaping the future of cinema. This pioneering section introduces audiences to films created with AI-assisted technologies, showcasing innovative storytelling, synthetic performance, virtual production, and computational creativity.`,

          `The programme encourages critical understanding of how technology intersects with human imagination while maintaining ethical artistic responsibility. By presenting AI-driven cinema, BIFF aims to inspire filmmakers, technologists, and audiences to engage with emerging cinematic possibilities that redefine creativity in the digital era.`,
        ],

        downloadText:
          "Download the official documents required for submitting AI-created films.",

        files: [
          {
            label: "📄 Download Rules & Regulations",
            href: "/airules.pdf",
          },
          {
            label: "📝 Download Submission Form",
            href: "/aiform.docx",
          },
        ],
      },
    },

    {
      icon: Film,
      title: "Short Film & Documentary Competition",
      description:
        "A platform for powerful short-form storytelling and documentaries that explore people, society, culture, ideas, and the world around us.",

      content: {
        paragraphs: [
          `BIFF strongly supports emerging filmmakers and independent storytelling through this vibrant section dedicated to short fiction films and documentaries. These concise yet powerful works often capture profound human experiences, social issues, cultural narratives, and experimental creativity.`,

          `The programme provides audiences with fresh perspectives, innovative cinematic techniques, and meaningful stories from diverse communities. By encouraging new talent and independent voices, BIFF aims to foster cinematic innovation while cultivating appreciation for short-format storytelling as an essential artistic form.`,
        ],

        downloadText:
          "Download the required documents for short film & documentary submission.",

        files: [
          {
            label: "📄 Download Rules & Regulations",
            href: "/shortfilmrules.pdf",
          },
          {
            label: "📝 Download Submission Form",
            href: "/shortfilmform.docx",
          },
        ],
      },
    },
  ];


  // const nonCompetitiveSections = [
  //   {
  //     icon: Heart,
  //     title: "Women Directors",
  //     description:
  //       "A dedicated space celebrating the creative vision, experiences, and cinematic voices of women filmmakers.",
  //     link: "/womendirector",
  //   },
  //   {
  //     icon: Users,
  //     title: "Tribal & Indigenous Cinema",
  //     description:
  //       "Stories rooted in indigenous communities, traditions, identities, cultures, and lived experiences.",
  //     link: "/tribal",
  //   },
  //   {
  //     icon: Baby,
  //     title: "Children's Films",
  //     description:
  //       "Engaging and meaningful cinema created for younger audiences, encouraging imagination, learning, and appreciation of storytelling.",
  //     link: "/childrens",
  //   },
  //   {
  //     icon: Landmark,
  //     title: "Heritage & Culture Showcase",
  //     description:
  //       "Films that preserve, explore, and celebrate cultural heritage, traditions, history, and artistic identity.",
  //     link: "/heritage",
  //   },
  //   {
  //     icon: Camera,
  //     title: "Special Screenings",
  //     description:
  //       "Curated cinematic experiences featuring films selected for their artistic, cultural, historical, or thematic significance.",
  //     link: "/specialscreening",
  //   },
  //   {
  //     icon: Film,
  //     title: "Unregistered Indian Cinema",
  //     description:
  //       "A space for discovering Indian cinematic works that exist beyond conventional registration and mainstream exhibition structures.",
  //     link: "/unregistered",
  //   },
  //   {
  //     icon: Leaf,
  //     title: "Life of Earth & Environment Cinema",
  //     description:
  //       "Cinema exploring environmental consciousness, sustainability, nature, climate, and humanity's relationship with the planet.",
  //     link: "/earthAndEnvironment",
  //   },
  //   {
  //     icon: Award,
  //     title: "Tributes & Retrospectives",
  //     description:
  //       "Honouring influential filmmakers and revisiting significant works that have shaped the history and language of cinema.",
  //     link: "/retrospectives",
  //   },
  // ];

  return (
    <div className="bg-[#faf7f2] text-[#223336]">
      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative overflow-hidden bg-[#223336] text-[#faf7f2]">
        {/* Decorative elements */}
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#d4b98a]/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-white/5 blur-3xl" />

        <div className="absolute inset-0 opacity-[0.04]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
              backgroundSize: "70px 70px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-28">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm backdrop-blur-md">
              <Film className="h-4 w-4 text-[#d4b98a]" />
              About BIFF
            </span>

            <h1 className="mt-7 text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
              Bhubaneswar International
              <span className="block text-[#d4b98a]">
                Film Festival
              </span>
            </h1>

            <p className="mt-7 max-w-3xl text-lg md:text-xl text-slate-300 leading-8">
              A globally curated cinematic platform celebrating world cinema,
              cultural diversity, indigenous heritage, and the timeless power
              of storytelling.
            </p>

            {/* <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-full bg-[#d4b98a] px-6 py-3 font-semibold text-[#223336] transition hover:bg-[#c7a878]"
              >
                Discover BIFF
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#film-selection"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                Explore Film Selection
              </a>
            </div> */}
          </div>
        </div>
      </section>

      {/* =========================================================
          ABOUT THE FESTIVAL
      ========================================================= */}
      <section id="about" className="scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8f7447]">
                About The Festival
              </span>

              <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-[#223336] leading-tight">
                Celebrating Cinema
                <span className="block text-[#8f7447]">
                  Beyond Borders
                </span>
              </h2>

              <div className="mt-8 space-y-6 text-slate-600 leading-8 text-lg">
                <p>
                  <strong className="text-[#223336]">
                    Bhubaneswar International Film Festival (BIFF)
                  </strong>{" "}
                  is held annually in the vibrant city of Bhubaneswar,
                  popularly known as the{" "}
                  <strong className="text-[#223336]">
                    City of Temples
                  </strong>
                  , Odisha. The festival is envisioned as a world-class
                  cultural landmark that celebrates the art of cinema in its
                  most inspiring form.
                </p>

                <p>
                  BIFF is a globally curated platform for filmmakers, artists,
                  scholars, students, and cinephiles, celebrating cultural
                  diversity, indigenous heritage, historical narratives,
                  social transformation, and the evolution of cinema from its
                  earliest roots to contemporary innovations.
                </p>

                <p>
                  The festival is committed to connecting Odisha with the
                  global cinematic landscape by bringing the finest of world
                  cinema to the state while showcasing the richness of Odia
                  cinema—deeply rooted in India's cultural and artistic
                  traditions—to the international stage.
                </p>
              </div>
            </div>

            {/* About Cards */}
            <div className="grid gap-5">
              <div className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_15px_50px_rgba(34,51,54,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(34,51,54,0.12)]">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#223336] text-[#d4b98a]">
                  <Globe className="h-7 w-7" />
                </div>

                <h3 className="mt-5 text-xl font-semibold text-[#223336]">
                  Global Film Platform
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  Bringing together filmmakers, artists, scholars, students,
                  and cinema enthusiasts from around the world.
                </p>
              </div>

              <div className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_15px_50px_rgba(34,51,54,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(34,51,54,0.12)]">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#223336] text-[#d4b98a]">
                  <Landmark className="h-7 w-7" />
                </div>

                <h3 className="mt-5 text-xl font-semibold text-[#223336]">
                  Celebrating Heritage
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  Showcasing Odisha's rich cultural identity and the legacy of
                  Indian cinema on a global platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FESTIVAL HIGHLIGHTS
      ========================================================= */}
      <section className="bg-[#f1ece3] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <span className="text-[#8f7447] font-semibold uppercase tracking-[0.2em] text-sm">
              Festival Highlights
            </span>

            <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-[#223336]">
              Inspiring Learning,
              <span className="block text-[#8f7447]">
                Culture & Creativity
              </span>
            </h2>
          </div>

          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: BookOpen,
                title: "Film Literacy",
                text: "Curated screenings, masterclasses, panel discussions, retrospectives and interactive sessions promoting film appreciation and analysis.",
              },
              {
                icon: Users,
                title: "Diverse Voices",
                text: "Celebrating women filmmakers, tribal and folk-language cinema, indigenous stories, children's films, and films for a sustainable future.",
              },
              {
                icon: Film,
                title: "World Cinema",
                text: "Bringing outstanding international cinema together with the best of Odia and Indian films under one prestigious festival.",
              },
              {
                icon: Award,
                title: "Special Tribute",
                text: "Classic Icons of Odia Cinema honours legendary filmmakers and artists whose vision and craftsmanship laid the foundation of Odia cinema.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="rounded-3xl bg-white p-7 border border-slate-200 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#223336] text-[#d4b98a]">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mt-6 font-semibold text-xl text-[#223336]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-slate-600 leading-7">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          FILM SELECTION INTRO
      ========================================================= */}
      <section
        id="film-selection"
        className="scroll-mt-24 bg-[#223336] text-white py-20 lg:py-28 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#d4b98a]/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm text-[#d4b98a]">
              <Sparkles className="h-4 w-4" />
              Our Film Selection
            </div>

            <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              A Celebration of
              <span className="block text-[#d4b98a]">
                Diverse Cinematic Voices
              </span>
            </h2>

            <p className="mt-7 max-w-3xl text-lg text-slate-300 leading-8">
              BIFF brings together a carefully curated selection of films
              representing different cultures, languages, communities,
              generations, artistic traditions, and emerging forms of
              storytelling.
            </p>

            <p className="mt-5 max-w-3xl text-slate-400 leading-7">
              The festival's film selection is presented through competitive
              and non-competitive sections, creating opportunities for
              filmmakers while giving audiences a broader cinematic
              experience.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          COMPETITIVE SECTIONS
      ========================================================= */}
      <section className="py-20 lg:py-24 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8f7447]">
                Film Selection
              </span>

              <h2 className="mt-3 text-4xl lg:text-5xl font-bold text-[#223336]">
                Competitive Sections
              </h2>

              <div className="mt-4 h-1 w-20 bg-[#d4b98a]" />
            </div>

            <Trophy className="hidden md:block h-14 w-14 text-[#d4b98a]" />
          </div>

          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {competitiveSections.map((section, index) => {
              const Icon = section.icon;

              return (
                <button
                  key={index}
                   onClick={() => setSelectedCompetition(section)}
                  className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#d4b98a] hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#223336] text-[#d4b98a] p-3">
                      <Icon className="h-6 w-6" />
                    </div>

                    <ArrowRight className="h-5 w-5 text-slate-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#8f7447]" />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#223336]">
                    {section.title}
                  </h3>

                  <p className="mt-3 text-slate-600 leading-7">
                    {section.description}
                  </p>

                  <div className="mt-6 text-sm font-semibold text-[#8f7447]">
                    Explore Section →
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          NON-COMPETITIVE SECTIONS
      ========================================================= */}
      {/* <section className="bg-[#f1ece3] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8f7447]">
              Beyond Competition
            </span>

            <h2 className="mt-3 text-4xl lg:text-5xl font-bold text-[#223336]">
              Non-Competitive Sections
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Curated sections that broaden the festival experience by
              celebrating communities, cultures, heritage, artistic
              movements, important themes, and significant cinematic voices.
            </p>
          </div>

          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {nonCompetitiveSections.map((section, index) => {
              const Icon = section.icon;

              return (
                <Link
                  key={index}
                  to={section.link}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b98a] hover:shadow-lg"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#223336] text-[#d4b98a]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#223336]">
                    {section.title}
                  </h3>

                  <p className="mt-3 text-sm text-slate-600 leading-6">
                    {section.description}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#8f7447]">
                    View Section
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <a
              href="/noncompetition.pdf"
              download
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#223336] px-6 py-3 font-semibold text-white transition hover:bg-[#172427]"
            >
              <BookOpen className="h-5 w-5 text-[#d4b98a]" />
              Download Non-Competitive PDF
            </a>

            <a
              href="/nonform.docx"
              download
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#d4b98a] px-6 py-3 font-semibold text-[#223336] transition hover:bg-[#c7a878]"
            >
              Download Submission Form
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section> */}

      {/* =========================================================
          CLOSING
      ========================================================= */}
      {/* <section className="relative overflow-hidden bg-[#223336] py-24 text-white">
        <div className="absolute inset-0 opacity-[0.04]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "radial-gradient(circle, white 1px, transparent 1px)",
              backgroundSize: "30px 30px",
            }}
          />
        </div>

        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <Film className="mx-auto h-12 w-12 text-[#d4b98a]" />

          <h2 className="mt-6 text-4xl md:text-5xl font-bold">
            Connecting Odisha
            <span className="block text-[#d4b98a]">
              With World Cinema
            </span>
          </h2>

          <p className="mt-8 text-lg leading-9 text-slate-300">
            BIFF is more than a film festival—it is a celebration of artistic
            excellence, cultural exchange, and cinematic innovation. By
            creating meaningful conversations between filmmakers and
            audiences, the festival inspires the next generation of
            storytellers while preserving and promoting the rich heritage of
            Odia and global cinema.
          </p>

          <div className="mt-10">
            <Link
              to="/submission-guidelines"
              className="inline-flex items-center gap-2 rounded-full bg-[#d4b98a] px-7 py-3.5 font-semibold text-[#223336] transition hover:bg-[#c7a878]"
            >
              Submit Your Film
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section> */}
            {/* COMPETITION MODAL */}
      {selectedCompetition && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setSelectedCompetition(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#faf7f2] text-[#223336] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedCompetition(null)}
              className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#223336] text-white text-xl transition hover:bg-[#8f7447]"
            >
              ×
            </button>

            {/* Modal Header */}
            <div className="bg-[#223336] px-6 py-10 md:px-10 md:py-12 text-white">
              <div className="pr-12">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#d4b98a] text-[#223336]">
                    {(() => {
                      const Icon = selectedCompetition.icon;
                      return <Icon className="h-6 w-6" />;
                    })()}
                  </div>

                  <span className="text-sm uppercase tracking-[0.2em] text-[#d4b98a]">
                    Competition Section
                  </span>
                </div>

                <h2 className="mt-6 text-3xl md:text-5xl font-bold leading-tight">
                  {selectedCompetition.title}
                </h2>

                <p className="mt-5 text-slate-300 text-lg leading-8">
                  {selectedCompetition.description}
                </p>
              </div>
            </div>

            {/* Modal Content */}
            <div className="max-h-[55vh] overflow-y-auto p-6 md:p-10">

              <div className="space-y-6">

                {selectedCompetition.content.paragraphs.map(
                  (paragraph, index) => (
                    <p
                      key={index}
                      className="text-lg leading-8 text-slate-600"
                    >
                      {paragraph}
                    </p>
                  )
                )}

              </div>


              {/* =================================================
                  DOWNLOAD SECTION
              ================================================= */}

              <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 md:p-7">

                <h3 className="text-2xl font-semibold mb-4 text-[#8f7447]">
                  Downloads & Submission Resources
                </h3>

                <p className="text-slate-600 mb-6 leading-7">
                  {selectedCompetition.content.downloadText}
                </p>


                <div className="flex flex-col sm:flex-row flex-wrap gap-4">

                  {selectedCompetition.content.files.map(
                    (file, index) => (
                      <a
                        key={index}
                        href={file.href}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#d4b98a] text-[#223336] font-semibold transition hover:bg-[#c7a878] hover:-translate-y-0.5"
                      >
                        {file.label}
                      </a>
                    )
                  )}

                </div>

              </div>


              {/* =================================================
                  CLOSE BUTTON
              ================================================= */}

              <div className="mt-8 flex justify-end">

                <button
                  type="button"
                  onClick={() => setSelectedCompetition(null)}
                  className="rounded-full bg-[#223336] px-7 py-3 font-semibold text-white transition hover:bg-[#172427]"
                >
                  Close
                </button>

              </div>
              </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AboutPage;