import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Briefcase,
  Download,
  FolderGit2,
  GraduationCap,
  Printer,
  User,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface ResumePageProps {
  onNavigateHome: () => void;
}

function SectionHeading({
  icon: Icon,
  title,
}: {
  icon: typeof User;
  title: string;
}) {
  return (
    <div className="mb-3 flex items-center gap-2.5">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-600 print:bg-slate-200">
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <h2 className="shrink-0 text-[15px] font-bold tracking-tight text-gray-900">
        {title}
      </h2>
      <div className="h-px flex-1 bg-gray-900" />
    </div>
  );
}

export function ResumePage({ onNavigateHome }: ResumePageProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const prevTitle = document.title;
    document.title = `${portfolioData.name} — Resume`;
    window.scrollTo(0, 0);
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const emailText = mounted
    ? `${portfolioData.emailUser}@${portfolioData.emailDomain}`
    : portfolioData.emailDisplay;

  return (
    <div className="min-h-screen bg-gray-100 py-6 text-gray-900 antialiased sm:py-10 print:min-h-0 print:bg-white print:py-0">
      {/* Top Action Bar (hidden when printing) */}
      <div className="mx-auto mb-6 flex max-w-[210mm] flex-wrap items-center justify-between gap-3 px-4 print:hidden">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-800 shadow-xs transition-colors hover:bg-gray-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Portfolio
        </a>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={portfolioData.staticResumeUrl}
            download="Kshitij_Singh_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-zinc-800"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-800 shadow-xs transition-colors hover:bg-gray-50"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Print
          </button>
        </div>
      </div>

      {/* Printable A4 Sheet */}
      <article className="resume-sheet mx-auto max-w-[210mm] bg-white px-6 py-8 shadow-lg sm:px-12 sm:py-10 print:max-w-none print:px-0 print:py-0 print:shadow-none">
        {/* Header */}
        <header className="mb-6 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            {portfolioData.name}
          </h1>

          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[12px] text-gray-700">
            <span>
              <strong className="font-semibold text-gray-900">Address:</strong>{' '}
              {portfolioData.location}
            </span>
            <span>
              <strong className="font-semibold text-gray-900">
                Phone number:
              </strong>{' '}
              {portfolioData.phone}
            </span>
            <span>
              <strong className="font-semibold text-gray-900">
                Email address:
              </strong>{' '}
              {mounted ? (
                <a
                  href={`mailto:${emailText}`}
                  className="text-gray-800 hover:underline"
                >
                  {emailText}
                </a>
              ) : (
                <span className="text-gray-800">{emailText}</span>
              )}
            </span>
            <span>
              <strong className="font-semibold text-gray-900">Web:</strong>{' '}
              <a
                href={portfolioData.website}
                className="text-gray-800 hover:underline"
              >
                ikshitij.com
              </a>
            </span>
          </div>
        </header>

        {/* Profile */}
        <section className="mb-5">
          <SectionHeading icon={User} title="Profile" />
          <p className="text-[12.5px] leading-relaxed text-gray-800">
            {portfolioData.summary}
          </p>
        </section>

        {/* Experience */}
        <section className="mb-5">
          <SectionHeading icon={Briefcase} title="Experience" />
          <div className="space-y-4">
            {portfolioData.experience.map((exp, idx) => {
              const tools =
                idx === 0 ? portfolioData.skills : exp.skills;
              return (
                <div
                  key={`${exp.company}-${exp.title}`}
                  className="break-inside-avoid flex flex-col gap-1 sm:flex-row sm:gap-6 print:flex-row print:gap-6"
                >
                  <div className="w-full shrink-0 text-[12px] text-gray-700 sm:w-36 print:w-36">
                    <div>{exp.resumeDateRange}</div>
                    {idx !== 1 && idx !== 2 && <div>{exp.location}</div>}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[13.5px] font-bold text-gray-900">
                      {exp.title}
                    </h3>
                    <div className="mb-1 text-[13px] font-semibold text-gray-900">
                      {exp.company}
                    </div>
                    <ul className="list-disc space-y-0.5 pl-4 text-[12px] leading-snug text-gray-800">
                      {exp.resumeBullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                      {tools.length > 0 && (
                        <li>
                          <strong className="font-semibold text-gray-900">
                            Tools and Technologies:
                          </strong>{' '}
                          {tools.join(', ')}.
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Education */}
        <section className="mb-5">
          <SectionHeading icon={GraduationCap} title="Education" />
          <div className="space-y-3">
            {portfolioData.education.map((edu) => (
              <div
                key={edu.degree}
                className="break-inside-avoid flex flex-col gap-1 sm:flex-row sm:gap-6 print:flex-row print:gap-6"
              >
                <div className="w-full shrink-0 text-[12px] text-gray-700 sm:w-36 print:w-36">
                  {edu.location ?? edu.dateRange}
                </div>
                <div className="min-w-0 flex-1 text-[12.5px] leading-snug">
                  <div className="font-bold text-gray-900">
                    {edu.field} | {edu.degree}
                  </div>
                  <div className="font-semibold text-gray-800">
                    {edu.institution}
                  </div>
                  {edu.grade && (
                    <div className="text-[12px] text-gray-700">
                      GPA: {edu.grade}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Side projects */}
        <section className="mb-5">
          <SectionHeading icon={FolderGit2} title="Side projects" />
          <div className="space-y-2.5">
            {portfolioData.projects.map((proj) => (
              <div
                key={proj.title}
                className="break-inside-avoid flex flex-col gap-1 sm:flex-row sm:gap-6 print:flex-row print:gap-6"
              >
                <div className="w-full shrink-0 truncate text-[12px] text-gray-700 sm:w-36 print:w-36">
                  {proj.liveUrl
                    ? proj.liveUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
                    : proj.dateRange}
                </div>
                <div className="min-w-0 flex-1 text-[12px] leading-snug text-gray-800">
                  <div className="text-[13px] font-bold text-gray-900">
                    {proj.title}
                  </div>
                  <p>{proj.description}</p>
                  {(proj.liveUrl || proj.codeUrl) && (
                    <div className="mt-0.5 text-[11.5px] text-gray-700">
                      <strong className="font-semibold text-gray-900">
                        Link:
                      </strong>{' '}
                      <a
                        href={proj.codeUrl ?? proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                      >
                        {proj.codeUrl ?? proj.liveUrl}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Highlights (Publications & Certifications) */}
        <section>
          <SectionHeading icon={Award} title="Highlights" />
          <div className="space-y-3">
            {portfolioData.publications.slice(0, 2).map((pub) => (
              <div
                key={pub.title}
                className="break-inside-avoid flex flex-col gap-1 sm:flex-row sm:gap-6 print:flex-row print:gap-6"
              >
                <div className="w-full shrink-0 text-[12px] text-gray-700 sm:w-36 print:w-36">
                  {pub.resumeDate ?? pub.date}
                </div>
                <div className="min-w-0 flex-1 text-[12px] leading-snug text-gray-800">
                  <div className="text-[13px] font-bold text-gray-900">
                    {pub.title}
                  </div>
                  {pub.description && <p>{pub.description}</p>}
                  {pub.videoUrl && (
                    <div>
                      <strong className="font-semibold text-gray-900">
                        Video:
                      </strong>{' '}
                      <a
                        href={pub.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all underline"
                      >
                        {pub.videoUrl}
                      </a>
                    </div>
                  )}
                  <div>
                    <strong className="font-semibold text-gray-900">
                      Blog:
                    </strong>{' '}
                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all underline"
                    >
                      {pub.url}
                    </a>
                  </div>
                </div>
              </div>
            ))}

            {portfolioData.certifications.map((cert) => (
              <div
                key={cert.name}
                className="break-inside-avoid flex flex-col gap-1 sm:flex-row sm:gap-6 print:flex-row print:gap-6"
              >
                <div className="w-full shrink-0 text-[12px] text-gray-700 sm:w-36 print:w-36">
                  {cert.resumeDate ?? cert.issueDate}
                </div>
                <div className="min-w-0 flex-1 text-[12px] leading-snug text-gray-800">
                  <div className="text-[13px] font-bold text-gray-900">
                    {cert.name}
                  </div>
                  <div className="font-semibold text-gray-800">
                    {cert.issuer}
                  </div>
                  {cert.description && <p>{cert.description}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
