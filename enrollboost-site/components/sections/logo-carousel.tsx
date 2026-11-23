/* eslint-disable @next/next/no-img-element */
import { cn } from "@/lib/utils";

type School = { name: string; src: string; invert?: boolean };

// Schools and districts EnrollBoost and Elvira Media have worked with.
const SCHOOLS: School[] = [
  { name: "Manhattan Charter School", src: "https://manhattancharterschool.org/wp-content/uploads/2023/06/MCS-Logo-230x186-1.svg" },
  { name: "Granada Hills Charter", src: "https://resources.finalsite.net/images/v1609680403/ghchscom/cwjkm631z0zlak6ucvvf/headerLogo.svg", invert: true },
  { name: "Aliso Viejo Christian School", src: "/logos/avcs.png" },
  { name: "Bedford Stuyvesant New Beginnings Charter", src: "https://resources.finalsite.net/images/f_auto,q_auto/v1746520015/bsnbcsorg/zhs8jddiirkf76yb9fyg/Logo1.png" },
  { name: "Fenton Charter Public Schools", src: "https://resources.finalsite.net/images/f_auto,q_auto/v1721873782/fentoncharternet/csz5iafajj0gwzirpmgb/FentonLogoBubble.png" },
  { name: "Pacoima Charter Elementary", src: "/logos/pacoima.png" },
  { name: "AeroSTEM Academy", src: "https://aerostem.org/wp-content/uploads/2025/03/cropped-AA-SEAL-1.png" },
  { name: "ISANA Academies", src: "https://isana.org/wp-content/uploads/2020/03/Achernar-Logo-2022-smallest.png" },
  { name: "Copperas Cove ISD", src: "/logos/ccisd.png" },
  { name: "ACE Amandla Charter", src: "https://www.aceamandla.org/shared/logo.png" },
  { name: "East End Prep", src: "https://www.eastendprep.org/wp-content/themes/eastendprep/images/logo-main.png" },
  { name: "Elba Public Schools", src: "/logos/elba.png" },
  { name: "Summit Public Schools", src: "https://summitps.org/wp-content/themes/summit/resources/assets/images/footer-logo.svg", invert: true },
  { name: "Academy of Arts & Knowledge", src: "https://static.mywebsites360.com/cde5a6bc2b0444cba2f712286579bc6c/i/d1f8aacd54ae4f80800db1f46f35c741/1/5feFb8zhrk/TPAAK-newlogo-5981dc81e18c0.png" },
  { name: "New World Preparatory Charter", src: "/logos/nwp.png" },
  { name: "Banning Unified School District", src: "https://resources.finalsite.net/images/f_auto,q_auto,t_image_size_5/v1750268177/banningk12caus/etwt3pqzb1uax4f8frdd/Banning-FullColor.png" },
  { name: "CHIME Institute", src: "https://chimeinstitute.org/wp-content/uploads/brizy/imgs/chime_35th_horiz_reverse_screen-294x106x0x0x294x106x1759347176.png", invert: true },
  { name: "Balboa Magnet", src: "/logos/balboa.png" },
  { name: "Advent School Boca Raton", src: "https://adventschoolboca.org/wp-content/uploads/2025/09/Advent-School-Boca-Logo.webp" },
  { name: "Trinity Christian School", src: "https://tcssac.org/wp-content/uploads/2019/08/Edited-School-PNG-3.png" },
  { name: "Foothill Oaks Academy", src: "https://foothilloaksacademy.org/wp-content/uploads/2022/10/logo-e1685645559708.jpeg" },
];

function Tile({ school, hidden = false }: { school: School; hidden?: boolean }) {
  return (
    <figure
      aria-hidden={hidden || undefined}
      className="m-0 flex h-[130px] w-[190px] shrink-0 flex-col items-center justify-center gap-2.5 rounded-2xl border border-ink/10 bg-white p-3.5 shadow-soft"
    >
      <img
        src={school.src}
        alt={hidden ? "" : `${school.name} logo`}
        loading="lazy"
        className={cn("max-h-16 max-w-[150px] object-contain", school.invert && "opacity-80 brightness-0")}
      />
      <figcaption className="text-center text-xs font-semibold leading-tight text-ink-muted">{school.name}</figcaption>
    </figure>
  );
}

export function LogoCarousel() {
  return (
    <section className="pb-20 md:pb-24">
      <div className="container text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Schools we&apos;ve worked with</p>
        <div className="logo-marquee mt-6 overflow-hidden">
          <div className="logo-track flex w-max gap-[18px]">
            {SCHOOLS.map((s) => (
              <Tile key={s.name} school={s} />
            ))}
            {SCHOOLS.map((s) => (
              <Tile key={`${s.name}-dup`} school={s} hidden />
            ))}
          </div>
        </div>
        <p className="mt-4 text-sm text-ink-muted">
          Schools and districts we&apos;ve partnered with through EnrollBoost and our production company, Elvira Media.
        </p>
      </div>
    </section>
  );
}
