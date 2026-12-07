import React, { useState } from 'react';
import { Award, BookOpen, GraduationCap, Landmark, Layers } from 'lucide-react';
import Container from './Container';

const SOCIETY_ACHIEVEMENTS = [
  {
    id: 'foundation-1964',
    label: 'July 1964',
    title: 'Foundation of the Society',
    description:
      "Established by Mr. Ralph Stracey (ICS Retd.) as 'Stracey English School' with a single student at #52 St. Mark's Road, in loving memory of his parents Daniel Augustine & Ethel Henrietta Stracey.",
    backDescription:
      'Founded in July 1964 by Mr. Ralph Stracey (ICS Retd.), the institution began with a vision to provide quality English-medium education. Established in loving memory of Daniel Augustine and Ethel Henrietta Stracey, the society laid the foundation for a lasting educational legacy.',
    icon: Landmark,
  },
  {
    id: 'syllabus-1972',
    label: '1971–1972',
    title: 'Karnataka State Syllabus Transition',
    description:
      "Following the passing of the founder's mother in 1971, the institution was rechristened 'Stracey Memorial High School' and affiliated with the Karnataka State SSLC Board.",
    backDescription:
      'In 1972, the institution transitioned to the Karnataka State syllabus and affiliated with the Karnataka State SSLC Board, continuing its commitment to structured academic learning and educational development.',
    icon: BookOpen,
  },
  {
    id: 'divisions-growth',
    label: 'Educational Growth',
    title: 'Four Composite Educational Divisions',
    description:
      'Grew from humble beginnings into four composite educational divisions—Nursery, Primary, High School, and Pre-University—guiding students through every stage of learning.',
    backDescription:
      'The institution expanded its educational offerings across Nursery, Primary, High School and Pre-University divisions, supporting students through different stages of their academic journey.',
    icon: Layers,
  },
  {
    id: 'academic-contribution',
    label: 'Academic Contribution',
    title: 'SSLC & Pre-University Education',
    description:
      'Dedicated to strong academic foundations, disciplined SSLC board preparation, and Pre-University studies that equip students for higher education.',
    backDescription:
      'The society continues to emphasize strong academic foundations, disciplined learning and preparation for important academic milestones, helping students progress towards higher education.',
    icon: GraduationCap,
  },
  {
    id: 'lasting-legacy',
    label: 'Lasting Legacy',
    title: 'Educational Service Across Generations',
    description:
      'A long-standing commitment to academic excellence, character development, and accessible, values-driven education for generations of students in Bengaluru.',
    backDescription:
      'For generations, Stracey Memorial Education Society has remained committed to accessible education, character development, academic values and meaningful contributions to the Bengaluru community.',
    icon: Award,
  },
];

function AchievementFlipCard({ item }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const Icon = item.icon;

  const handleToggle = () => setIsFlipped((prev) => !prev);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggle();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
      aria-label={`${item.title}. ${isFlipped ? 'Showing details. Press Enter or tap to flip back.' : 'Press Enter or tap to read more.'}`}
      onClick={handleToggle}
      onKeyDown={handleKeyDown}
      className="group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] rounded-2xl [perspective:1200px]"
    >
      <div
        className={`relative w-full min-h-[245px] sm:min-h-[255px] transition-transform duration-700 ease-[cubic-bezier(0.4,0.2,0.2,1)] motion-reduce:transition-none [transform-style:preserve-3d] md:group-hover:[transform:rotateY(180deg)] ${
          isFlipped ? '[transform:rotateY(180deg)]' : ''
        }`}
      >
        {/* Front Side (Existing Design Preserved) */}
        <div className="absolute inset-0 bg-white rounded-2xl border border-gray-200/90 p-6 shadow-sm flex flex-col justify-between [backface-visibility:hidden] [transform:rotateY(0deg)]">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="md:hidden w-9 h-9 rounded-full bg-[#193B56]/5 border border-[#C9A66B]/50 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-[#193B56]" />
              </div>
              <span className="inline-block px-3 py-0.5 rounded-full bg-[#193B56]/8 text-[#193B56] text-[11px] font-bold uppercase tracking-wider border border-[#C9A66B]/40">
                {item.label}
              </span>
            </div>

            <h3 className="font-serif text-xl font-bold text-[#193B56] leading-snug">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-[#646B73] leading-relaxed">
              {item.description}
            </p>
          </div>

          <span className="md:hidden mt-3 text-[11px] font-semibold text-[#9A7B45]">
            Tap to read more →
          </span>
        </div>

        {/* Back Side */}
        <div className="absolute inset-0 bg-[#193B56] text-white rounded-2xl border border-[#C9A66B]/50 p-6 shadow-md flex flex-col justify-between [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <h3 className="font-serif text-xl font-bold text-white leading-snug">
                {item.title}
              </h3>
              <div className="w-8 h-8 rounded-full bg-white/10 border border-[#C9A66B]/50 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-[#C9A66B]" />
              </div>
            </div>
            <div className="w-12 h-0.5 bg-[#C9A66B] rounded-full mb-3" />
            <p className="text-sm text-[#FAFAF7]/90 leading-relaxed">
              {item.backDescription}
            </p>
          </div>

          <span className="md:hidden mt-3 text-[11px] font-semibold text-[#C9A66B]">
            Tap to flip back
          </span>
        </div>
      </div>
    </div>
  );
}

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="scroll-mt-24 py-16 sm:py-20 bg-[#FAFAF7] border-y border-gray-200"
    >
      <Container>
        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#C9A66B]/15 text-[#9A7B45] text-[11px] font-bold uppercase tracking-[0.18em]">
            OUR LEGACY &amp; MILESTONES
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-[#193B56]">
            Achievements of the Society
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#646B73] leading-relaxed">
            A journey of dedication, educational excellence and meaningful contributions to generations of students.
          </p>
          <div className="mt-5 mx-auto w-16 h-0.5 bg-[#C9A66B] rounded-full" />
        </div>

        {/* Alternating Timeline (Desktop) / Stacked Cards (Mobile) */}
        <div className="relative mt-12 sm:mt-16 max-w-5xl mx-auto">
          {/* Center vertical gold connector on desktop */}
          <div
            className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-[#C9A66B]/45"
            aria-hidden="true"
          />

          <div className="space-y-6 md:space-y-10">
            {SOCIETY_ACHIEVEMENTS.map((item, index) => {
              const Icon = item.icon;
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 items-center gap-4 md:gap-12"
                >
                  {/* Timeline node on desktop */}
                  <div
                    className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border-2 border-[#C9A66B] shadow-sm items-center justify-center z-10"
                    aria-hidden="true"
                  >
                    <Icon className="w-4 h-4 text-[#193B56]" />
                  </div>

                  {/* Flip Card */}
                  <div
                    className={`${
                      isLeft ? 'md:col-start-1 md:pr-4' : 'md:col-start-2 md:pl-4'
                    }`}
                  >
                    <AchievementFlipCard item={item} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Closing Highlight */}
        <div className="mt-14 sm:mt-16 max-w-3xl mx-auto text-center bg-white rounded-2xl border border-[#C9A66B]/40 px-6 py-8 sm:px-10 shadow-sm">
          <div className="w-10 h-0.5 bg-[#C9A66B] mx-auto mb-4 rounded-full" />
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#193B56]">
            Building a Legacy of Learning Since 1964
          </h3>
          <p className="mt-2 text-sm text-[#646B73]">
            Continuing our commitment to education, values and the future of every generation.
          </p>
        </div>
      </Container>
    </section>
  );
}
