"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Film,
  Megaphone,
  Star,
  Ban,
  Gavel,
  Truck,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const TermCard = ({ icon: Icon, number, title, children }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    className="relative bg-white/5 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-7 md:p-9 shadow-[0_0_35px_rgba(255,215,0,0.08)]"
  >
    <div className="flex items-start gap-4 mb-4">
      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-yellow-500/10 text-yellow-400 font-bold">
        {number}
      </div>
      <div>
        <h3 className="text-xl font-semibold text-yellow-400 mb-2">
          {title}
        </h3>
        <div className="text-stone-300 leading-relaxed space-y-2">
          {children}
        </div>
      </div>
    </div>
    <Icon className="absolute top-6 right-6 w-6 h-6 text-yellow-500/20" />
  </motion.div>
);

const PolicySection = ({ title, children }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    className="max-w-5xl mx-auto mt-24"
  >
    <h2 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-4">
      {title}
    </h2>
    <p className="text-stone-400 mb-6 text-sm">
      Bhubaneswar International Film Festival (BIFF)
    </p>
    <p className="text-stone-300 leading-relaxed text-base">
      {children}
    </p>
  </motion.div>
);

function TermsandCondition() {
  return (
    <section className="relative bg-[#0e1c1f] text-white py-24 px-6 md:px-16 overflow-hidden">

      {/* Background glow */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-yellow-500/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-amber-400/10 blur-[120px] rounded-full" />

      {/* Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="relative z-10 text-center max-w-4xl mx-auto mb-20"
      >
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-yellow-400 via-amber-200 to-yellow-500 bg-clip-text text-transparent mb-6">
          Terms & Policies
        </h1>
        <p className="text-stone-300 text-lg">
          Bhubaneswar International Film Festival (BIFF)
        </p>
      </motion.div>

      {/* TERMS GRID */}
      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        <TermCard icon={ShieldCheck} number="01" title="Rights & Authorization">
          <p>The submitter must own all rights or have written permission.</p>
          <p>BIFF is not responsible for copyright disputes.</p>
        </TermCard>

        <TermCard icon={Film} number="02" title="Screening Rights">
          <p>Non-commercial screening license during festival dates.</p>
          <p>Maximum 2–3 screenings.</p>
        </TermCard>

        <TermCard icon={Megaphone} number="03" title="Promotional Use">
          <p>Use of posters, stills, trailers, and clips up to 2 minutes.</p>
        </TermCard>

        <TermCard icon={Star} number="04" title="Premiere Status">
          <p>Preferred but not compulsory unless specified.</p>
        </TermCard>

        <TermCard icon={Ban} number="05" title="No Screening Fees">
          <p>BIFF does not pay screening fees.</p>
        </TermCard>

        <TermCard icon={Gavel} number="06" title="Jury Process">
          <p>All jury decisions are final and binding.</p>
        </TermCard>

        <TermCard icon={AlertTriangle} number="07" title="Withdrawal">
          <p>Films cannot be withdrawn after selection.</p>
        </TermCard>

        <TermCard icon={Truck} number="08" title="Logistics">
          <p>Shipping costs borne by the submitter.</p>
        </TermCard>

        <TermCard icon={AlertTriangle} number="09" title="Disqualification">
          <ul className="list-disc pl-6">
            <li>Copyright violations</li>
            <li>False information</li>
            <li>Ineligible content</li>
          </ul>
        </TermCard>

        <TermCard icon={CheckCircle} number="10" title="Acceptance">
          <p>Submission implies acceptance of all BIFF rules.</p>
        </TermCard>
      </div>

      {/* PRIVACY POLICY */}
      <PolicySection title="Privacy Policy">
       Bhubaneswar International Film Festival (BIFF)
The Bhubaneswar International Film Festival (BIFF) is committed to safeguarding the privacy, confidentiality, and security of all individuals who interact with the festival, including filmmakers, delegates, media professionals, partners, volunteers, and website visitors. This Privacy Policy explains how BIFF collects, uses, stores, protects, and discloses personal information in accordance with applicable laws and ethical standards.
This policy applies to all information collected through the official BIFF website, film submission platforms, delegate and accreditation registrations, volunteer and internship applications, sponsorship communications, festival documentation, and any offline data collected during festival operations. By accessing BIFF services or participating in BIFF activities, users acknowledge and consent to the practices described in this policy.
BIFF may collect personal information such as name, email address, phone number, postal address, nationality, identification documents for verification or accreditation, educational or professional details, and photographs for badges and festival records. For filmmakers, BIFF may collect film-related information including film titles, synopses, screening links, passwords, posters, stills, trailers, director and producer details, and disclosures related to the use of Artificial Intelligence tools where applicable.
BIFF does not store sensitive financial information such as credit card or banking details. All payments related to submissions, delegate registration, or festival services are processed through secure third-party payment gateways. BIFF receives only transaction confirmation details necessary for accounting and verification purposes.
In addition to personal information, BIFF may automatically collect limited technical data such as IP address, browser type, device information, pages visited, and usage analytics through cookies or similar technologies. This data is used solely to improve website performance, user experience, and festival communication.
The personal information collected by BIFF is used strictly for legitimate festival-related purposes. These include processing film submissions, managing delegate and media accreditation, communicating festival updates, issuing passes and certificates, coordinating workshops and events, maintaining festival archives, fulfilling legal obligations, and promoting BIFF’s cultural and educational activities. BIFF does not collect or use personal data for commercial resale or unauthorized marketing.
BIFF may use cookies and tracking technologies to enhance website functionality and analyze visitor engagement. Users may choose to disable cookies through their browser settings; however, certain website features may not function optimally as a result.
BIFF does not sell, rent, or trade personal information to third parties. Personal data may be shared only with authorized BIFF staff, internal committees, trusted service providers such as website hosts or technical partners, payment gateway operators, or government authorities when required by law. Any third party granted access to personal data is bound by confidentiality and data protection obligations.
BIFF employs reasonable technical and organizational security measures to protect personal data, including secure hosting environments, restricted access to authorized personnel, and encrypted data transmission where applicable. While BIFF takes all reasonable precautions, no digital system can guarantee absolute security, and BIFF cannot be held responsible for unauthorized access beyond its control.
Personal data is retained only for as long as necessary to fulfill festival operations, legal requirements, and archival purposes. Film-related materials may be retained as part of BIFF’s cultural and historical archive for non-commercial educational, research, or documentation use. Individuals may request deletion of their personal data after festival completion, subject to legal and administrative requirements.
Users have the right to access their personal information, request correction of inaccurate data, request deletion of data where permissible, and withdraw consent for non-essential communications. Such requests may be made through BIFF’s official contact channels and will be addressed within a reasonable timeframe.
BIFF does not knowingly collect personal data from individuals under the age of 18 without parental or guardian consent. Student submissions or registrations may require institutional authorization where applicable.
For AI Cinema submissions, BIFF requires transparency regarding the use of Artificial Intelligence tools. BIFF does not claim ownership over AI workflows, datasets, or creative processes, and responsibility for ethical and lawful AI usage remains entirely with the submitter.
By participating in BIFF, including attending events or submitting films, participants consent to photography, videography, and media coverage conducted during the festival. BIFF may use images, video clips, names, and related content for promotional, archival, educational, and reporting purposes without additional compensation.
The BIFF website may contain links to third-party websites. BIFF is not responsible for the privacy practices, content, or security of external websites and encourages users to review their respective privacy policies.
BIFF reserves the right to update or modify this Privacy Policy at any time. Any changes will be published on the official BIFF website and will become effective immediately upon publication.
This Privacy Policy is governed by the Information Technology Act, 2000, and other applicable laws of India. Any disputes arising in relation to this policy shall be subject to the exclusive jurisdiction of the courts in Bhubaneswar, Odisha.
For questions, concerns, or requests related to privacy or data protection, individuals may contact the Bhubaneswar International Film Festival through the official website contact form.


      </PolicySection>

      {/* CODE OF CONDUCT */}
      <PolicySection title="Code of Conduct">
        Bhubaneswar International Film Festival (BIFF)
The Bhubaneswar International Film Festival (BIFF) is committed to creating a respectful, inclusive, safe, and professional environment for all participants, including filmmakers, delegates, jury members, guests, volunteers, staff, partners, media representatives, and audiences. This Code of Conduct sets out the standards of behaviour expected from all individuals associated with BIFF and applies to all festival venues, events, screenings, workshops, online platforms, and official communications.
All participants are expected to conduct themselves with integrity, dignity, and mutual respect. BIFF celebrates diversity of culture, language, gender, nationality, belief, and artistic expression, and does not tolerate discrimination, harassment, intimidation, or abuse of any kind. Any behaviour that undermines the safety, comfort, or dignity of others is strictly prohibited.
Harassment in any form is not permitted. This includes verbal, physical, visual, or written harassment; offensive or inappropriate comments; unwelcome advances; intimidation; stalking; or behaviour that creates a hostile or uncomfortable environment. Sexual harassment, bullying, threats, or coercive behaviour will result in immediate action.
Participants must respect cultural sensitivities, artistic freedom, and personal boundaries. Disruptive behaviour during film screenings, discussions, workshops, ceremonies, or cultural events is not acceptable. Use of mobile phones, recording devices, or photography inside screening halls is prohibited unless explicitly authorized by BIFF.
All attendees must comply with venue rules, safety instructions, and directions provided by BIFF staff, volunteers, or security personnel. Participants are expected to follow local laws and regulations throughout the festival period. Any damage to festival property, venues, or equipment may result in liability for repair or replacement.
BIFF strictly prohibits piracy, unauthorized recording, reproduction, or distribution of films or festival content. Intellectual property rights of filmmakers, artists, and creators must be respected at all times.
Delegates, media personnel, and accredited participants must wear their official BIFF badges at all times within festival venues. Badges are non-transferable and misuse may result in revocation of accreditation without refund.
Consumption of alcohol or substances must comply with local laws and venue regulations. Any behaviour under the influence that disrupts festival activities or endangers others will not be tolerated.
Participants are expected to communicate professionally and responsibly in all public statements, media interactions, and online platforms related to BIFF. Defamatory, misleading, or harmful statements about the festival, participants, or partners are discouraged and may invite disciplinary action.
Any individual who witnesses or experiences a violation of this Code of Conduct is encouraged to report the matter promptly to the BIFF Festival Office, designated coordinators, or through official communication channels. All complaints will be handled with confidentiality, fairness, and seriousness.
BIFF reserves the right to take appropriate action in response to any breach of this Code of Conduct. Actions may include verbal warnings, removal from an event or venue, suspension or cancellation of accreditation, disqualification from competition, or permanent exclusion from BIFF activities, without refund or compensation. In cases involving legal violations, BIFF may report the matter to appropriate authorities.
BIFF also reserves the right to amend or update this Code of Conduct at any time. Continued participation in BIFF activities constitutes acceptance of any updated terms.
This Code of Conduct shall be governed by and interpreted in accordance with the laws of India, and any disputes arising under it shall be subject to the exclusive jurisdiction of the courts in Bhubaneswar, Odisha


      </PolicySection>

      {/* MEDIA USAGE & COPYRIGHT */}
      <PolicySection title="Media Usage & Copyright Policy">
       Bhubaneswar International Film Festival (BIFF)
The Bhubaneswar International Film Festival (BIFF) respects and protects the intellectual property rights of filmmakers, artists, creators, media professionals, and all participants associated with the festival. This Media Usage & Copyright Policy defines the terms under which films, images, videos, texts, and other materials are used, published, archived, and promoted by BIFF.
All films submitted to BIFF remain the sole intellectual property of their respective rights holders, including directors, producers, or production companies. Submission of a film to BIFF does not transfer ownership or copyright to the festival. BIFF acquires only limited, non-exclusive, non-commercial rights for festival-related use as outlined in this policy.
By submitting a film to BIFF, the filmmaker grants BIFF permission to screen the film during the festival and related official events, including multiple screenings if required by programming needs. BIFF may also screen selected films for non-commercial educational, cultural, archival, or outreach purposes directly connected to the objectives of the festival. Such screenings shall not involve commercial exploitation.
BIFF reserves the right to use film-related promotional materials submitted by filmmakers, including but not limited to posters, still photographs, trailers, teasers, synopses, director biographies, and credits. BIFF may also use short excerpts or clips from submitted films, not exceeding two minutes in duration, solely for promotional, publicity, archival, and documentation purposes across its website, social media platforms, press materials, catalogs, and official publications.
No monetary compensation shall be payable for such promotional usage. BIFF undertakes that promotional materials will be used respectfully and only in connection with festival-related activities.
All copyright clearances for submitted films are the sole responsibility of the submitter. This includes rights related to story, screenplay, music, sound recordings, archival footage, visuals, performances, AI-generated content, datasets, and any third-party materials used in the film. BIFF shall not be held liable for any copyright infringement claims, legal disputes, or damages arising from the submitted content.
For films submitted under the AI Cinema category, filmmakers must transparently disclose the use of Artificial Intelligence tools, platforms, or datasets. Responsibility for ethical, lawful, and licensed use of AI-generated material rests entirely with the submitter. BIFF does not assume responsibility for disputes arising from AI tool usage or dataset ownership.
All photographs, videos, recordings, texts, designs, logos, graphics, catalogs, publications, and digital content produced by BIFF or commissioned by BIFF during the festival are the exclusive property of BIFF unless otherwise stated. Unauthorized reproduction, distribution, modification, or commercial use of BIFF-owned materials is strictly prohibited without prior written permission.
Accredited media personnel are permitted to use BIFF-provided media materials strictly for editorial and promotional coverage of the festival. Media use must include proper credit to “Bhubaneswar International Film Festival (BIFF).” Any commercial, misleading, or defamatory use of BIFF materials is prohibited.
Photography, audio recording, and video recording inside screening halls are strictly prohibited unless expressly authorized by BIFF. Unauthorized recording or distribution of films or festival content may result in revocation of accreditation, removal from festival venues, legal action, and permanent disqualification from future BIFF editions.
By attending BIFF events, participants consent to being photographed, filmed, or recorded by BIFF or its authorized media partners. BIFF may use such images, audio, or video recordings for promotional, archival, educational, reporting, and documentation purposes without additional consent or compensation.
BIFF may maintain an official digital and physical archive of festival-related materials, including films, photographs, videos, catalogs, and records, solely for non-commercial cultural, academic, historical, and documentation purposes.
Any request for permission to reuse BIFF-owned materials or to seek clarification regarding copyright and media usage must be made in writing through BIFF’s official contact channels. Unauthorized use of BIFF materials may invite legal action under applicable laws.
This Media Usage & Copyright Policy shall be governed by and interpreted in accordance with the laws of India. Any disputes arising under this policy shall be subject to the exclusive jurisdiction of the courts in Bhubaneswar, Odisha.
BIFF reserves the right to amend or update this policy at any time. Continued participation in BIFF activities constitutes acceptance of any revised terms.

      </PolicySection>

    </section>
  );
}

export default TermsandCondition;
