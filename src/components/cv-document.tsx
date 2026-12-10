import { CV_DATA, type CvTextPart } from "@/data/cv";
import { CvToolbar } from "@/components/cv-toolbar";

function SectionHeading({ title }: { title: string }) {
  return (
    <h2 className="mb-2 border-b border-black pb-0.5 text-[12.5px] font-bold uppercase tracking-[0.02em] text-black print:text-[10.5pt]">
      {title}
    </h2>
  );
}

function RichParts({ parts }: { parts: CvTextPart[] }) {
  return (
    <>
      {parts.map((part, idx) => {
        if (part.href) {
          return (
            <a
              key={idx}
              href={part.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1155cc] underline underline-offset-2"
            >
              {part.text}
            </a>
          );
        }
        if (part.bold) {
          return (
            <strong key={idx} className="font-bold text-black">
              {part.text}
            </strong>
          );
        }
        return <span key={idx}>{part.text}</span>;
      })}
    </>
  );
}

export function CvDocument() {
  return (
    <div className="min-h-screen bg-[#f5f5f7] px-3 py-4 text-[#111827] sm:px-6 sm:py-8 print:min-h-0 print:bg-white print:p-0">
      <CvToolbar pdfUrl={CV_DATA.pdfUrl} />

      <main
        className="cv-sheet mx-auto max-w-[794px] bg-white px-6 py-7 shadow-[0_2px_16px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.06] sm:px-[58px] sm:py-[46px] print:max-w-none print:px-0 print:py-0 print:shadow-none print:ring-0"
        style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
      >
        {/* CENTERED CLASSIC ATS HEADER */}
        <header className="text-center">
          <h1 className="text-[26px] font-bold leading-tight text-black print:text-[20pt]">
            {CV_DATA.name}
          </h1>
          <p className="mt-0.5 text-[13.5px] font-bold text-black print:text-[10.5pt]">
            {CV_DATA.headline}
          </p>
          <p className="mt-1 text-[11.5px] leading-[1.45] text-[#1f2937] print:text-[8.7pt]">
            {CV_DATA.location} | {CV_DATA.phone} |{" "}
            <a
              href={`mailto:${CV_DATA.email}`}
              className="text-[#1155cc] underline underline-offset-2"
            >
              {CV_DATA.email}
            </a>
          </p>
          <p className="text-[11.5px] leading-[1.45] text-[#1f2937] print:text-[8.7pt]">
            {CV_DATA.links.map((link, idx) => (
              <span key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1155cc] underline underline-offset-2"
                >
                  {link.display}
                </a>
                {idx < CV_DATA.links.length - 1 && " | "}
              </span>
            ))}
          </p>
        </header>

        {/* SUMMARY */}
        <section className="mt-3.5">
          <SectionHeading title="SUMMARY" />
          <p className="text-[11.5px] leading-[1.42] text-[#1f2937] print:text-[8.7pt]">
            {CV_DATA.summary}
          </p>
        </section>

        {/* EXPERIENCE */}
        <section className="mt-3.5">
          <SectionHeading title="EXPERIENCE" />
          <div className="space-y-2.5">
            {CV_DATA.experiences.map((exp) => (
              <article key={exp.company} className="break-inside-avoid">
                <h3 className="text-[12px] font-bold leading-snug text-black print:text-[9.2pt]">
                  {exp.company}
                </h3>
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline print:flex-row print:items-baseline">
                  <p className="text-[11.5px] leading-snug text-[#374151] print:text-[8.7pt]">
                    {exp.roleLocation}
                  </p>
                  <p className="shrink-0 text-[11.5px] leading-snug text-[#1f2937] print:text-[8.6pt]">
                    {exp.period}
                  </p>
                </div>

                <ul className="mt-0.5 space-y-0.5 text-[11.5px] leading-[1.38] text-[#1f2937] print:text-[8.6pt]">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex gap-1.5 pl-2.5">
                      <span aria-hidden="true" className="shrink-0">
                        -
                      </span>
                      <span>
                        <RichParts parts={bullet} />
                      </span>
                    </li>
                  ))}
                  {exp.tech && (
                    <li className="flex gap-1.5 pl-2.5">
                      <span aria-hidden="true" className="shrink-0">
                        -
                      </span>
                      <span>Tech: {exp.tech}</span>
                    </li>
                  )}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* SELECTED PROJECTS */}
        <section className="mt-3.5">
          <SectionHeading title="SELECTED PROJECTS" />
          <div className="space-y-2">
            {CV_DATA.projects.map((project) => (
              <article key={project.title} className="break-inside-avoid">
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline sm:gap-3 print:flex-row print:items-baseline print:gap-3">
                  <h3 className="text-[12px] font-bold leading-snug text-black print:text-[9.1pt]">
                    {project.title}
                  </h3>
                  <a
                    href={project.urlHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 whitespace-nowrap text-[11.5px] leading-snug text-[#1155cc] underline underline-offset-2 print:text-[8.6pt]"
                  >
                    {project.urlDisplay}
                  </a>
                </div>

                <ul className="mt-0.5 space-y-0.5 text-[11.5px] leading-[1.38] text-[#1f2937] print:text-[8.6pt]">
                  {project.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex gap-1.5 pl-2.5">
                      <span aria-hidden="true" className="shrink-0">
                        -
                      </span>
                      <span>
                        <RichParts parts={bullet} />
                      </span>
                    </li>
                  ))}
                  <li className="flex gap-1.5 pl-2.5">
                    <span aria-hidden="true" className="shrink-0">
                      -
                    </span>
                    <span>Tech: {project.tech}</span>
                  </li>
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section className="mt-3.5">
          <SectionHeading title="EDUCATION" />
          <div className="space-y-2">
            {CV_DATA.education.map((edu) => (
              <article key={edu.school} className="break-inside-avoid">
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline print:flex-row print:items-baseline">
                  <h3 className="text-[12px] font-bold leading-snug text-black print:text-[9.1pt]">
                    {edu.school}
                  </h3>
                  <p className="shrink-0 text-[11.5px] leading-snug text-[#1f2937] print:text-[8.6pt]">
                    {edu.period}
                  </p>
                </div>
                <p className="text-[11.5px] leading-snug text-[#374151] print:text-[8.7pt]">
                  {edu.degreePrefix}
                  <strong className="font-bold text-black">{edu.metric}</strong>
                </p>
                <p className="mt-0.5 text-[11.5px] leading-[1.38] text-[#1f2937] print:text-[8.6pt]">
                  {edu.coursework}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* COMPETITIONS & CERTIFICATIONS */}
        <section className="mt-3.5 break-inside-avoid">
          <SectionHeading title="COMPETITIONS & CERTIFICATIONS" />
          <ul className="space-y-0.5 text-[11.5px] leading-[1.38] text-[#1f2937] print:text-[8.6pt]">
            {CV_DATA.competitionsAndCertifications.map((item, idx) => (
              <li key={idx} className="flex gap-1.5 pl-2.5">
                <span aria-hidden="true" className="shrink-0">
                  -
                </span>
                <span>
                  <strong className="font-bold text-black">{item.lead}</strong>
                  {" - "}
                  {item.detail}
                  {item.links && item.links.length > 0 && (
                    <>
                      {" "}
                      {item.links.map((link, linkIdx) => (
                        <span key={link.href}>
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#1155cc] underline underline-offset-2"
                          >
                            {link.label}
                          </a>
                          {linkIdx < item.links!.length - 1 && " "}
                        </span>
                      ))}
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* SKILLS */}
        <section className="mt-3.5 break-inside-avoid">
          <SectionHeading title="SKILLS" />
          <div className="space-y-1 text-[11.5px] leading-[1.38] print:text-[8.7pt]">
            {CV_DATA.skills.map((row) => (
              <div
                key={row.category}
                className="grid grid-cols-1 gap-0.5 sm:grid-cols-[144px_minmax(0,1fr)] print:grid-cols-[120px_minmax(0,1fr)]"
              >
                <p className="font-bold text-black">{row.category}</p>
                <p className="text-[#1f2937]">{row.items}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
