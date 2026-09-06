import React from "react";
import {
  FaFilm,
  FaGlobeAsia,
  FaCheckCircle,
  FaTrophy,
  FaGavel,
  FaFileAlt,
} from "react-icons/fa";

function SubmissionForm() {
  const sections = [
    {
      number: "01",
      title: "About BIFF",
      icon: <FaFilm />,
      content: (
        <p>
          The <strong>Bhubaneswar International Film Festival (BIFF)</strong>{" "}
          is an annual international celebration of cinema dedicated to
          artistic excellence, cultural exchange, and creative innovation.
          Organized in Bhubaneswar, Odisha, BIFF brings together filmmakers,
          producers, artists, students, scholars, and audiences from around
          the world to celebrate the universal language of cinema.
          <br />
          <br />
          The festival aims to promote meaningful storytelling while providing
          a global platform for independent, emerging, and established
          filmmakers.
        </p>
      ),
    },
    // {
    //   number: "02",
    //   title: "Vision",
    //   icon: <FaGlobeAsia />,
    //   content: (
    //     <>
    //       <p>
    //         BIFF believes that cinema has the power to inspire, educate,
    //         preserve culture, and connect humanity beyond geographical
    //         boundaries.
    //       </p>

    //       <p className="mt-5 font-semibold text-slate-900">
    //         The festival is committed to:
    //       </p>

    //       <ul className="mt-4 space-y-3">
    //         {[
    //           "Promoting world cinema.",
    //           "Encouraging independent filmmaking.",
    //           "Supporting emerging filmmakers.",
    //           "Showcasing Indian and Odia cinema globally.",
    //           "Creating opportunities for collaboration among filmmakers and industry professionals.",
    //         ].map((item, index) => (
    //           <li key={index} className="flex items-start gap-3">
    //             <FaCheckCircle className="mt-1 shrink-0 text-slate-700" />
    //             <span>{item}</span>
    //           </li>
    //         ))}
    //       </ul>
    //     </>
    //   ),
    // },
    // {
    //   number: "03",
    //   title: "Festival Sections",
    //   icon: <FaFilm />,
    //   content: (
    //     <div className="grid gap-4 md:grid-cols-2">
    //       {[
    //         [
    //           "International Competition",
    //           "Feature films from around the world competing for the festival's highest honours.",
    //         ],
    //         [
    //           "Indian Cinema Competition",
    //           "Outstanding feature films produced in India.",
    //         ],
    //         [
    //           "Odia Cinema Showcase",
    //           "Celebrating the finest films from Odisha.",
    //         ],
    //         [
    //           "Documentary Competition",
    //           "Creative and socially relevant documentary films.",
    //         ],
    //         [
    //           "Short Film Competition",
    //           "Fiction, Documentary, Animation and Experimental Shorts.",
    //         ],
    //         [
    //           "Special Screenings",
    //           "Retrospectives, Homages, Country Focus, Classics and Curated Programs.",
    //         ],
    //       ].map(([title, description], index) => (
    //         <div
    //           key={index}
    //           className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
    //         >
    //           <h3 className="font-semibold text-slate-900">{title}</h3>
    //           <p className="mt-2 text-sm leading-6 text-slate-600">
    //             {description}
    //           </p>
    //         </div>
    //       ))}
    //     </div>
    //   ),
    // },
    {
      number: "04",
      title: "Film Eligibility",
      icon: <FaCheckCircle />,
      content: (
        <>
          <p>
            To maintain high programming standards, submitted films should
            satisfy the following conditions:
          </p>

          <ul className="mt-5 space-y-3">
            {[
              "The film should be completed within the eligibility period announced for the festival.",
              "Films must be submitted by the copyright holder or an authorized representative.",
              "Films should contain English subtitles if the original language is not English.",
              "Multiple entries from the same producer or director are permitted.",
              "Each film may be submitted in only one primary competition category.",
              "BIFF reserves the right to shift a film to a more suitable section after discussion with the filmmaker.",
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <FaCheckCircle className="mt-1 shrink-0 text-slate-700" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      number: "05",
      title: "Submission Process",
      icon: <FaFileAlt />,
      content: (
        <>
          <p>
            Film entries must be submitted through the official festival
            submission platform.
          </p>

          <p className="mt-5 font-semibold text-slate-900">
            Applicants are requested to provide:
          </p>

          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "Completed entry form",
              "Online screening link",
              "Trailer",
              "Poster",
              "Director's photograph",
              "Synopsis",
              "Technical information",
              "Press kit (optional)",
            ].map((item, index) => (
              <li
                key={index}
                className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-sm"
              >
                <FaCheckCircle className="shrink-0 text-slate-700" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            Incomplete submissions may not be considered.
          </div>
        </>
      ),
    },
    {
      number: "06",
      title: "Selection Process",
      icon: <FaGavel />,
      content: (
        <>
          <p>
            Every film will be viewed by an independent programming committee
            consisting of experienced filmmakers, critics, academics and
            cinema professionals.
          </p>

          <p className="mt-5 font-semibold text-slate-900">
            Selection is based upon:
          </p>

          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "Artistic quality",
              "Originality",
              "Storytelling",
              "Technical excellence",
              "Cultural relevance",
              "Audience engagement",
            ].map((item, index) => (
              <li
                key={index}
                className="flex items-center gap-3 text-slate-700"
              >
                <FaCheckCircle className="shrink-0 text-slate-700" />
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-5 font-medium text-slate-900">
            The decision of the Programming Committee shall be final.
          </p>
        </>
      ),
    },
    {
      number: "07",
      title: "Official Selection",
      icon: <FaFilm />,
      content: (
        <>
          <p>
            Selected filmmakers will receive an official invitation from BIFF.
          </p>

          <p className="mt-5 font-semibold text-slate-900">
            After confirmation:
          </p>

          <ul className="mt-4 space-y-3">
            {[
              "Films cannot be withdrawn.",
              "Screening materials must be submitted before the prescribed deadline.",
              "Screening schedule shall be decided solely by the Festival Management.",
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <FaCheckCircle className="mt-1 shrink-0 text-slate-700" />
                {item}
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      number: "08",
      title: "Festival Screening Policy",
      icon: <FaFilm />,
      content: (
        <>
          <p>Selected films will be screened only during the official festival schedule.</p>

          <p className="mt-5 font-semibold text-slate-900">BIFF will:</p>

          <ul className="mt-4 space-y-3">
            {[
              "Respect the artistic integrity of every film.",
              "Never edit or modify any submitted film.",
              "Screen films only in their approved version.",
              "Ensure professional projection and sound standards.",
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <FaCheckCircle className="mt-1 shrink-0 text-slate-700" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      number: "09",
      title: "Jury & Awards",
      icon: <FaTrophy />,
      content: (
        <>
          <p>
            Independent international juries appointed by BIFF will evaluate
            films in the competition sections.
          </p>

          <p className="mt-4 font-medium text-slate-900">
            The Jury's decision shall be final.
          </p>

          <p className="mt-5 font-semibold text-slate-900">
            Awards may include:
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Best International Feature",
              "Best Indian Feature",
              "Best Odia Film",
              "Best Director",
              "Best Screenplay",
              "Best Actor",
              "Best Actress",
              "Best Documentary",
              "Best Short Film",
              "Best Student Film",
              "Jury Special Award",
              "Audience Choice Award",
              "Lifetime Achievement Award",
              "Excellence in Cinema Award",
            ].map((award, index) => (
              <div
                key={index}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700"
              >
                <FaTrophy className="shrink-0 text-slate-500" />
                {award}
              </div>
            ))}
          </div>
        </>
      ),
    },
    {
      number: "10",
      title: "Rights & Permissions",
      icon: <FaGavel />,
      content: (
        <>
          <p>By submitting a film, the entrant confirms that:</p>

          <ul className="mt-5 space-y-3">
            {[
              "They legally own the screening rights.",
              "All copyright permissions have been obtained.",
              "BIFF may use trailers, posters and promotional materials for publicity.",
              "Full copyright remains with the filmmaker.",
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <FaCheckCircle className="mt-1 shrink-0 text-slate-700" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-700">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#223336]">
        <div className="absolute inset-0">
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-slate-700/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-10 text-center lg:px-8 lg:py-15">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-2xl text-white shadow-xl backdrop-blur">
            <FaFilm />
          </div>

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
            Festival Regulations
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Bhubaneswar International
            <span className="block text-slate-300">Film Festival</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Festival Regulations &amp; Participation Guidelines
          </p>
        </div>
      </section>

      {/* Content */}
      <main className="mx-auto max-w-5xl px-6 py-12 lg:px-8 lg:py-20">
        <div className="space-y-6">
          {sections.map((section) => (
            <section
              key={section.number}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:shadow-lg"
            >
              <div className="flex flex-col gap-5 border-b border-slate-100 px-6 py-6 sm:flex-row sm:items-center sm:px-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#223336] text-white">
                    {section.icon}
                  </div>

                  <div>
                    {/* <span className="text-xs font-bold tracking-[0.2em] text-slate-400">
                      SECTION {section.number}
                    </span> */}

                    <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
                      {section.title}
                    </h2>
                  </div>
                </div>
              </div>

              <div className="px-6 py-7 text-sm leading-7 text-slate-600 sm:px-8 sm:py-8 sm:text-base">
                {section.content}
              </div>
            </section>
          ))}
        </div>

        {/* Bottom Notice */}
        <div className="mt-10 rounded-3xl bg-slate-900 p-7 text-center shadow-xl sm:p-10">
          <FaFilm className="mx-auto mb-4 text-2xl text-white" />

          <h3 className="text-xl font-bold text-white sm:text-2xl">
            Celebrate the Universal Language of Cinema
          </h3>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
            BIFF welcomes filmmakers from around the world to share their
            stories, creativity, and vision with a global audience.
          </p>
        </div>
      </main>
    </div>
  );
}

export default SubmissionForm;