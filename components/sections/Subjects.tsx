import Image from "next/image";
import Link from "next/link";
import { subjects, subjectsColors } from "@/constants";
import { ROUTES } from "@/constants/navigation";

const subjectBlurbs: Record<string, string> = {
  maths: "From fractions to calculus, step by step.",
  language: "Practise speaking, grammar and vocabulary.",
  science: "Explore physics, chemistry and biology.",
  history: "Relive the events that shaped our world.",
  coding: "Learn logic and code by talking it through.",
  economics: "Markets, money and how the world trades.",
};

// Landing-page showcase of what visitors can learn (target of "/#subjects").
const Subjects = () => {
  return (
    <section id="subjects" className="subjects-section">
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="hero-eyebrow">✦ Pick your subject</span>
        <h2 className="cta-heading">
          A tutor for <span className="hero-accent">every class</span>
        </h2>
        <p className="cta-tagline">
          Build a voice companion for the subject you&apos;re studying — and
          talk it through until it clicks.
        </p>
      </div>

      <ul className="subjects-grid">
        {subjects.map((subject) => (
          <li
            key={subject}
            className="subject-tile"
            style={{
              backgroundColor:
                subjectsColors[subject as keyof typeof subjectsColors],
            }}
          >
            <span className="subject-tile-icon">
              <Image
                src={`/icons/${subject}.svg`}
                alt=""
                width={26}
                height={26}
              />
            </span>
            <p className="subject-tile-title">{subject}</p>
            <p className="subject-tile-text">{subjectBlurbs[subject]}</p>
          </li>
        ))}
      </ul>

      <Link href={ROUTES.signUp} className="hero-cta">
        Start learning free <span className="hero-cta-arrow">→</span>
      </Link>
    </section>
  );
};

export default Subjects;
