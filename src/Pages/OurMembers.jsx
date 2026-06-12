"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import apurbaImg from "../assets/akbir.jpg";
import sukantImg from "../assets/sukant.png";
import manasImg from "../assets/manas.png";
import himadriImg from "../assets/himadri.jpg";

import birenjyotiImg from "../assets/biren.png";
import sukumarImg from "../assets/sukumar.avif";
import arjunJenaImg from "../assets/arjun.png";
import anilDhirImg from "../assets/anil.png";
import subasRathImg from "../assets/subas.png";
import subasisImg from "../assets/subasis.jpeg";
import preethaImg from "../assets/pretha.jpeg";
import amritamshuImg from "../assets/amritansu.jpeg";
const membersData = [
  {
    name: "APURBA KISHORE BIR",
    image: apurbaImg,

    role: "Chairman, BIFF",
    short: "Legendary cinematographer & director shaping Indian parallel cinema.",
    full: `Apurba Kishore Bir (A. K. Bir) (born 1948) is one of India’s most distinguished cinematographers and film directors, widely recognized for his contributions to parallel cinema, children’s cinema, and socially meaningful filmmaking. He currently serves as the Chairman of the Bhubaneswar International Film Festival (BIFF), where he provides visionary leadership to strengthen Odisha’s presence on the global cinematic map.
An alumnus of the Film and Television Institute of India, Pune, A.K. Bir began his career working on advertising films and documentaries before making his landmark debut as cinematographer in 27 Down, for which he received the National Film Award for Best Cinematography at the 21st National Film Awards. Notably, nearly 70% of the film was shot using a handheld camera—an innovative approach at the time that redefined visual storytelling in Indian cinema.
He later served as one of the first-unit cameramen for Gandhi directed by Richard Attenborough, further strengthening his international cinematic credentials.
Over his distinguished career, A.K. Bir has received nine National Film Awards, including three for Best Cinematography, notably for Daasi and Aadi Mimansa. His directorial debut Aadi Mimansa also won the Nargis Dutt Award for Best Feature Film on National Integration, marking his strong emergence as a filmmaker of national importance.
As a director associated with India’s parallel cinema movement, he created films rooted in social sensitivity and human values. His acclaimed children’s films Lavanya Preeti and Baaja received the National Film Award for Best Children’s Film. Lavanya Preeti additionally won Best Asian Film at the Osaka International Film Festival and received the International Jury Critics Award, along with a screening at the Berlin International Film Festival.
His later film Hamari Beti—for which he served as writer, cinematographer, and director—was screened in the competitive World Film Section at the Chicago International Film Festival.
Born in Balikuti village, Odisha, A.K. Bir initially nurtured a strong passion for painting before entering cinema. His artistic sensibility continues to influence his visual storytelling style, characterized by realism, emotional depth, and compositional precision.
In 2012, he was appointed as a Director of the National Film Development Corporation of India, where he contributed to policy and institutional development in Indian cinema. He also chaired the Technical Sub-Committee and served as Chairman of the Feature Film Jury at the International Film Festival of India (45th edition, 2014).
As Chairman of BIFF, A.K. Bir continues to guide the festival with his vast national and international experience, supporting its mission to promote Odia cinema globally, nurture emerging filmmakers, and establish Bhubaneswar as a major center for cinematic dialogue and cultural exchange.
`
  },
  {
    name: "Sukant Panigrahi",
   image: sukantImg,

    role: "Festival Director",
    short: "Art Director bridging Bollywood aesthetics with BIFF vision.",
    full: `Sukant Panigrahi is an Indian Art Director associated with Bollywood cinema and currently serves as the Festival Director of the Bhubaneswar International Film Festival (BIFF). With extensive experience in production design and visual storytelling for Hindi film projects, he has contributed to creating cinematic environments that strengthen narrative realism and aesthetic impact on screen.
As Festival Director of BIFF, he plays a central leadership role in planning and executing festival operations, curating professional collaborations, coordinating with filmmakers and institutions, and shaping the festival’s international standards. His combined expertise in art direction and cultural event management supports BIFF’s vision of positioning Odisha and Odia cinema within the global film festival network.
Through his creative and administrative contributions, Sukant Panigrahi continues to strengthen the bridge between regional cinematic identity and international visual culture.
`
  },
  {
    name: "Manas Sahoo",
       image: manasImg,
    role: "Founder & President",
    short: "Filmmaker and founder of Maskman Laboratory of Acting.",
    full: `Manas Sahoo is an Indian filmmaker, theatre activist, and cultural organizer, best known as the Founder and President of the Bhubaneswar International Film Festival (BIFF). With a strong foundation in theatre direction and performance training, he has dedicated his career to developing acting methodology, cinematic storytelling, and institutional platforms for emerging artists.
As a film director, he has directed officially released feature films including Antarleena, The Tale of Kolha Lohar, Rangatrushna, and Manaska, contributing to socially rooted and culturally conscious cinema. His work reflects a deep engagement with regional narratives, human values, and experimental storytelling approaches.
Beyond filmmaking, Manas Sahoo is the founder of “Maskman Laboratory of Acting”, an initiative focused on professional acting training, performance psychology, and screen-oriented actor development. Through this platform, he promotes structured acting education integrating theatre discipline with contemporary film techniques.
As President of BIFF, he is leading a major cultural initiative to position Odisha on the global cinematic map by creating an international-standard festival that promotes Odia cinema, encourages cross-cultural collaboration, and builds industry networks for filmmakers from Eastern India His long-term vision is to establish Bhubaneswar as a recognized hub of international film dialogue and creative exchange.
`
  },
  {
    name: "Himadri Tanaya Das",
     image: himadriImg,
    role: "Secretary & Co-Founder",
    short: "Producer and cultural organizer strengthening Odia cinema.",
    full: `Himadri Tanaya Das is an Indian film producer and cultural organizer, serving as the Secretary and Co-Founder of the Bhubaneswar International Film Festival (BIFF). He is the founder of the production house Camera Queen, through which he contributes to the development of regional cinema and independent film initiatives in Odisha.
As a producer, he is associated with notable Odia films including Kuhudi and Char Dham, supporting meaningful storytelling rooted in cultural identity and social themes. His work reflects a strong commitment to strengthening the visibility and professional structure of Odia cinema.
She plays a vital role in shaping the festival’s administrative framework, program coordination, institutional partnerships, and cultural outreach initiatives aimed at positioning Odisha within the global film festival landscape.
In her leadership role at BIFF, Himadri Tanaya Das supports strategic planning, coordination with filmmakers and institutions, and the development of international cultural exchange platforms. Through her combined contributions as a producer and festival administrator, she continues to play an important role in advancing Odisha’s cinematic identity at both national and global levels
`
  },
  {
    name: "Birenjyoti Mohanty",
    image: birenjyotiImg,
    role: "Executive Trustee",
    short: "Editor & director with 20+ years in multilingual cinema.",
    full: `Birenjyoti Mohanty is an Indian film editor and director with over two decades of experience in multilingual cinema, television, and documentary filmmaking. He began his formal training in Theatre Direction (2000–2005) in Bhubaneswar, Odisha, where he simultaneously pursued multimedia editing and received his first professional break in 2003 as an independent editor for a non-fiction tourism program, followed by the fiction television drama Tulasi in 2004.
In 2005, he moved to Mumbai to expand his exposure to national and international cinema. He gained recognition as an independent editor in Luck (2008 release phase work), followed by major projects including Jodi Breakers, Sona Spa, Kaun Kitne Pani Mein, and numerous films across four Indian languages. Over the years, he has edited more than 20 feature films, establishing himself as a versatile editor with strong narrative rhythm and visual storytelling sensitivity.
In 2015, he expanded his creative journey into direction, beginning with a government documentary and later directing the devotional music video Aahe Nila Saila, along with several commercials, short documentaries, and cultural media works. To date, he has directed more than 10 short documentaries, 7 music videos, and multiple commissioned visual projects, including Anthony and Fateh.
Alongside his filmmaking career, Birenjyoti Mohanty has demonstrated strong leadership in talent coordination and creative management. He currently serves as Executive Trustee of the Bhubaneswar International Film Festival (BIFF), contributing to the festival’s vision of strengthening Odisha’s presence in the global cinematic landscape and promoting Odia cinema internationally
`
  },
   {
    name: "Sukumar Mani",
      image: sukumarImg,
    role: "Executive Trustee",
    short: "Odia film editor & director known for technical precision.",
    full: `Sukumar Mani is an Indian film editor and director associated primarily with the Odia film industry, known for his contribution to contemporary Ollywood cinema through both technical craftsmanship and storytelling. He began his professional journey as an editor with the film Sanju Aau Sanjana (2010) and went on to work on several notable Odia films including Dosti (2011), ACP Sagarika (2013), Smile Please (2014), Ishq Tu Hi Tu (2015), and Suna Pila Tike Screw Dhila (2017). 
Over the years, he expanded his role into direction, gaining recognition for projects such as Simli, where he served as both editor and director. He is also known for his editorial work in films like Mane Rahiba E Prema Kahani and Shapath. 
With a career spanning multiple genres including romance, action, devotional drama, and suspense cinema, Sukumar Mani has contributed to films such as From Me to You (2019), Sesa Rati (2022), and Shri Jagannath Nka Nabakalebara (2025). His work reflects a strong commitment to technical precision and narrative rhythm, making him a respected creative professional in Odia cinema.
`
  },
  {
  name: "Arjun Jena",
  image: arjunJenaImg,
  role: "Honorary Festival Guide",
  short: "Award-winning cinematographer known for poetic visuals and expressive lighting.",
  full: `Arjun Jena is an acclaimed Indian cinematographer from Haripur, Keonjhar, Odisha, currently based in Chennai. He is recognized for his refined visual language, expressive lighting techniques, and strong command over digital intermediate (DI) aesthetics that bring emotional depth and cinematic elegance to storytelling.

He received formal training in cinematography at the MGR Government Film and Television Training Institute, Chennai, where he topped the entrance examination in 1989. During his early career, he trained under legendary cinematographer P. C. Sreeram, contributing to major milestone films such as Thevar Magan and Thiruda Thiruda, which helped shape his technical foundation and cinematic vision.

He later collaborated with noted cinematographer Jeeva on several landmark Tamil and Hindi films, further expanding his experience across diverse visual styles and commercial cinema formats.

Arjun Jena made his independent debut as cinematographer with Kadhal Virus, earning a National Award nomination along with the Tamil Nadu State Award for Best Cinematographer. His achievement established him as one of the most respected visual storytellers of his generation.

Over the years, his notable works have included Ala Modalaindi, Aegan, and Tulasi Apa. His cinematography in Tulasi Apa received the Odisha State Government Award and the Chalchitra Jagat Award for Best Cinematography, earning recognition for its emotional richness and artistic composition.

As Honorary Festival Guide of the Bhubaneswar International Film Festival (BIFF), Arjun Jena brings national-level expertise and cinematic excellence to the institution, helping guide its creative vision while strengthening Odisha’s presence in the international film community.
`
},
{
  name: "Dr. Anil Dhir",
  image: anilDhirImg,
  role: "Adviser - Heritage & Indigenous Cinema Promotion",
  short: "Historian, heritage researcher, and cultural documentarian from Odisha.",
  full: `Dr. Anil Dhir (born 1961, Cuttack) is a distinguished Indian historian, heritage researcher, author, and cultural documentarian from Odisha, widely respected for his lifelong contribution to the study of Indian history, cultural landscapes, and civilizational heritage.

He completed his higher education at Utkal University, earning Master’s degrees in both English and History. In addition to his academic pursuits, he also underwent flying training at the Bhubaneswar Flying Club toward a Private Pilot’s Licence, reflecting his diverse interests and adventurous spirit.

Dr. Dhir serves as the Convener of the Bhubaneswar Chapter of the Indian National Trust for Art and Cultural Heritage (INTACH) and is also a member of its Governing Council. Through these roles, he has led several landmark heritage documentation and preservation initiatives across Odisha.

Among his most notable projects are the retracing of the historic Jagannath Sadak from Kolkata to Puri by bullock cart, extensive documentation of monuments in the Prachi Valley, and cultural mapping of the entire Mahanadi Valley from its source to the sea. These works have significantly contributed to preserving and understanding Odisha’s rich historical identity.

An intrepid traveler who has visited all Indian states, Dr. Dhir has written nearly 300 scholarly articles on heritage, history, and culture. His pioneering research on Netaji Subhas Chandra Bose and the Indian National Army includes interviews with more than 175 INA veterans, making it an important archival contribution to modern Indian history.

He has authored several influential books on Odisha’s history, indigenous traditions, and national heritage, earning recognition as one of the leading cultural scholars of the region.

As Adviser - Heritage & Indigenous Cinema Promotion for the Bhubaneswar International Film Festival (BIFF), Dr. Anil Dhir contributes his vast historical knowledge and cultural expertise to strengthen the festival’s commitment to heritage storytelling, indigenous narratives, and the preservation of Odisha’s civilizational identity through cinema.
`
},
{
  name: "Dr. Subas Chandra Rath",
  image: subasRathImg,
  role: "Honorary Chief Advisor",
  short: "Veteran producer, director, actor, and cultural heritage activist from Odisha.",
  full: `Dr. Subas Chandra Rath is a distinguished Indian film producer, director, actor, and cultural heritage activist from Bhubaneswar, Odisha, with decades of dedicated contribution to socially meaningful cinema and the preservation of traditional arts, heritage, and cultural identity.

Deeply committed to promoting indigenous culture through audiovisual media, he has consistently worked to strengthen public awareness of heritage values through feature films, documentaries, television productions, and community-based cultural initiatives. His career reflects a rare combination of cinematic creativity and cultural service.

Over the years, Dr. Rath has acted in more than 20 feature films and telefilms, while also serving as Associate Director in 10 feature films. His experience across performance and direction has made him a respected figure in Odisha’s film and television industry.

As a producer, his notable works include the Odisha State Award-winning film To Binu Any Gati Nahin, the feature film Kalachakra, the nationally telecast Hindi mega serial Samrat Kharvel (26 episodes), and Manthan (52 episodes). He has also produced numerous documentaries on socio-economic development, heritage, and cultural themes for the Government of Odisha and the Government of India.

Dr. Rath is empanelled with Doordarshan Kendra, New Delhi, and remains actively associated with several cultural institutions. He is a Life Member of INTACH, Secretary of Library–Ekamraka, and Vice-President of the Pramod Pati Trust, contributing significantly to literary, archival, and heritage initiatives.

His remarkable contributions have been recognized through multiple honours, including the Odisha State Film Award, Pramod Pati Lifetime Achievement Award, Konark Ratna Samman, and Srikhetra Ratna Samman (2026).

As Honorary Chief Advisor of the Bhubaneswar International Film Festival (BIFF), Dr. Subas Chandra Rath brings decades of cinematic wisdom, institutional leadership, and cultural vision, helping guide the festival’s mission to celebrate meaningful cinema while preserving Odisha’s artistic and civilizational heritage.
`
},
{
  name: "Subasis Pattanayak",
  image: subasisImg,
  role: "Festival Event and Projection Chief",
  short: "International VFX compositor behind major Hollywood blockbusters.",
  full: `Subasis Pattanayak is an accomplished Indian visual effects artist and creative professional serving as the Festival Event and Projection Chief of the Bhubaneswar International Film Festival (BIFF). With a strong background in fine arts and advanced digital compositing, he has built an impressive career at the intersection of artistic imagination and cinematic technology.

A graduate in Fine Arts, Subasis transformed his passion for visual storytelling into a successful international career as a VFX Compositor. Over more than a decade in the visual effects industry, he has contributed to numerous globally acclaimed productions, working on complex cinematic sequences that demand both technical precision and artistic excellence.

His professional credits include some of the world’s most celebrated Hollywood blockbusters, including the Academy Award-winning films The Lion King, 1917, and Avatar: The Way of Water. His involvement in such landmark projects reflects his expertise in high-end compositing, photorealistic integration, and modern cinematic post-production workflows.

Known for continuously evolving with emerging technologies, Subasis is actively expanding his creative and technical capabilities through Generative AI tools and Machine Learning applications. He explores innovative methods to enhance modern VFX pipelines, automate creative tasks, and push the boundaries of visual storytelling in the digital era.

As Festival Event and Projection Chief at BIFF, he plays a key leadership role in managing projection quality, screening technology, venue presentation standards, and technical event execution. His international production experience helps ensure that the festival delivers world-class cinematic presentation and seamless audience experiences.

Through his blend of artistic sensibility, global industry exposure, and technological innovation, Subasis Pattanayak contributes significantly to BIFF’s ambition of becoming a premier international film festival rooted in Odisha.
`
},
{
  name: "Dr. R. Preetha",
  image: preethaImg,
  role: "Festival Cinema Management Chief",
  short: "Media academic and film education specialist with 17+ years of experience.",
  full: `Dr. R. Preetha is a distinguished Indian media academic, researcher, and curriculum specialist serving as the Festival Cinema Management Chief of the Bhubaneswar International Film Festival (BIFF). With more than 17 years of experience in Film, Television, and Communication Studies, she is widely respected for her contributions to academic leadership, film education, and media research.

She currently serves as Head of the Department and Associate Professor, BFA Filmmaking, at L. V. Prasad College of Media Studies, Chennai, where she plays a central role in shaping future filmmakers and media professionals through industry-oriented education and curriculum innovation.

Dr. Preetha holds a Ph.D. in Electronic Media and Educational Technology from Bharathiar University and has also qualified UGC-NET in Mass Communication and Journalism. Her strong academic foundation combines communication theory, media practice, and educational strategy.

Her core areas of expertise include Film Studies, Media Aesthetics, Educational Communication, curriculum design, film appreciation, and contemporary digital pedagogy. She has presented scholarly research at numerous national and international seminars and conferences on subjects such as communication research, AI in media education, digital communication strategies, and social transformation through media.

In 2022, she represented M.O.P. Community Radio at the UNESCO–SMART Civic Games Lab Radio Festival, where she received recognition as a “Fake News – Fake to Fact Warrior” for her contribution to responsible communication and media literacy.

Dr. Preetha has received several honors, including the Best Academician Award and Best Teacher Award. She was also granted a University Research Fellowship for her doctoral studies. In addition, she holds a registered UK design patent for an innovative audio-visual training solution, highlighting her commitment to educational innovation.

As Festival Cinema Management Chief at BIFF, Dr. R. Preetha contributes her expertise in film education, institutional planning, audience engagement, and cinema administration. Her leadership strengthens the festival’s academic and operational standards while helping build BIFF as a globally respected platform for cinematic excellence.
`
},
{
  name: "Amritamshu Bisoi",
  image: amritamshuImg,
  role: "Youth and Student Relation Executive",
  short: "Young actor, anchor, theatre performer, and cinematography student.",
  full: `Amritamshu Bisoi (born 28 August 2007) is a promising young Indian actor, anchor, theatre performer, and student cinematographer from Rourkela, Odisha. Representing a new generation of creative talent, he has already built a diverse profile across acting, hosting, theatre, and visual storytelling at an early stage of his career.

He gained statewide recognition as the Runner-Up in Odisha Best Dramebaaz on Zee Sarthak TV, where his performance abilities and screen presence earned public appreciation. He further established himself as a confident presenter by working as an anchor for popular television programs such as SaReGaMaPa Little Champs and Aisi Mantra Kaisi Mantra Chhoo.

As a screen actor, Amritamshu has appeared in several Odia films including Galpa Nuhen Alpa Dinara, Rasogolla, Selfish Dil, and Manaska. He has also featured in the Hindi film Prachand, along with multiple stage productions and music albums, showcasing his versatility across mediums.

A trained theatre artist, he has performed in more than 40 plays across Hindi, Odia, Sambalpuri, and mime formats. His theatre background has helped shape his discipline, expressive range, and strong understanding of performance craft.

Currently, he is pursuing cinematography studies at L. V. Prasad Film School, Chennai, where he is developing professional expertise in camera language, lighting, and visual composition. He has hands-on experience working with digital cinema and mirrorless camera systems, served as an assistant cinematographer on feature films, and worked as head cinematographer for Tamil short-format projects.

Beyond formal productions, he is also actively engaged in creative street photography, reflecting his passion for observational storytelling and visual art.

As Youth and Student Relation Executive of the Bhubaneswar International Film Festival (BIFF), Amritamshu Bisoi plays an important role in connecting young audiences, students, and emerging artists with the festival ecosystem, helping inspire the next generation of filmmakers and performers.
`
}
];



function OurMembers() {
  const [selected, setSelected] = useState(null);

  const Card = ({ item }) => (
    <motion.div
      whileHover={{ y: -8, scale: 1.03 }}
      className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition h-full flex flex-col"
    >
      {/* IMAGE */}
      <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] md:aspect-[4/5] overflow-hidden bg-[#1a2a2d]">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover object-top hover:scale-110 transition duration-500"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
      </div>

      {/* CONTENT */}
      <div className="p-6 flex flex-col flex-grow">
        <h2 className="text-lg md:text-xl font-bold mb-1 text-[#faf7f2] leading-snug">
          {item.name}
        </h2>

        <p className="text-[#d4b98a] text-sm mb-3">{item.role}</p>

        <p className="text-sm opacity-80 mb-5 flex-grow leading-relaxed">
          {item.short}
        </p>

        <button
          onClick={() => setSelected(item)}
          className="mt-auto px-4 py-2 rounded-lg bg-[#d4b98a] text-[#223336] font-medium hover:bg-[#c7a878] transition"
        >
          Read About {item.name}
        </button>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-[#0f1a1c] text-[#faf7f2] px-4 sm:px-6 lg:px-10 py-14">

      {/* TITLE */}
      <div className="text-center mb-14">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wide mb-4">
          Our Leadership
        </h1>

        <p className="opacity-70 max-w-2xl mx-auto text-sm sm:text-base">
          Meet the visionaries behind Bhubaneswar International Film Festival
        </p>
      </div>

      {/* MEMBERS */}
      <h2 className="text-xl sm:text-2xl font-semibold mb-6 border-l-4 border-[#d4b98a] pl-3">
        Core Members
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
        {membersData.map((m, i) => (
          <Card key={i} item={m} />
        ))}
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-[9999] p-3 sm:p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-[#faf7f2] text-[#223336] max-w-3xl w-full rounded-2xl shadow-2xl relative overflow-y-auto max-h-[92vh] p-5 sm:p-8"
              initial={{ scale: 0.85, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 30 }}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 text-xl font-bold hover:text-red-500"
              >
                ✕
              </button>

              {/* MODAL IMAGE */}
              <img
                src={selected.image}
                alt={selected.name}
                className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full object-cover object-top mx-auto mb-5 border-4 border-[#d4b98a] shadow-lg"
              />

              <h2 className="text-xl sm:text-2xl text-center font-bold mb-2 bg-gradient-to-r from-orange-700 via-amber-600 to-orange-700 bg-clip-text text-transparent">
                {selected.name}
              </h2>

              <p className="text-[#a35d38] text-center mb-5 text-sm sm:text-base">
                {selected.role}
              </p>

              <p className="text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {selected.full}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default OurMembers;