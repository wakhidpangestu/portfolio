import { CV_DATA } from "@/data/cv";
import { CvToolbar } from "@/components/cv-toolbar";

function SectionHeading({ title }: { title: string }) {
  return (
    <h2 className="mb-2.5 border-b border-[#e4e6eb] pb-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0052cc] print:mb-2 print:text-[9.5px]">
      {title}
    </h2>
  );
}

export function CvDocument() {
  return (
    <div className="min-h-screen bg-[#f5f5f7] px-3 py-4 text-[#111315] sm:px-6 sm:py-8 print:min-h-0 print:bg-white print:p-0">
      <CvToolbar pdfUrl={CV_DATA.pdfUrl} />

      <main className="cv-sheet mx-auto max-w-[820px] rounded-[20px] bg-white px-5 py-6 ring-1 ring-black/[0.06] shadow-[0_8px_30px_rgba(0,0,0,0.04)] sm:px-10 sm:py-9 print:max-w-none print:rounded-none print:px-0 print:py-0 print:ring-0 print:shadow-none">
        {/* HEADER */}
        <header className="border-b border-[#e4e6eb] pb-3.5 print:pb-3">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between print:flex-row print:items-baseline print:justify-between">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.025em] text-[#111315] print:text-[22px]">
                {CV_DATA.name}
              </h1>
              <span className="font-mono text-[12px] font-medium text-[#0052cc] print:text-[10.5px]">
                @{CV_DATA.handle}
              </span>
            </div>
            <p className="text-[12.5px] font-medium text-[#3a3d42] print:text-[10.5px]">
              {CV_DATA.location}
            </p>
          </div>

          <p className="mt-1 text-[14px] font-semibold tracking-[-0.01em] text-[#111315] print:mt-0.5 print:text-[12px]">
            {CV_DATA.headline}
          </p>
          <p className="mt-0.5 text-[12.5px] text-[#4b5563] print:text-[10.5px]">
            {CV_DATA.affiliation}
          </p>

          <nav
            aria-label="Contact links"
            className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] text-[#3a3d42] print:mt-2 print:gap-x-3 print:text-[9.3px]"
          >
            {CV_DATA.contacts.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  contact.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="font-medium text-[#0052cc] underline-offset-2 hover:underline print:no-underline"
              >
                {contact.display}
              </a>
            ))}
          </nav>
        </header>

        {/* EXECUTIVE SUMMARY & KEY METRICS */}
        <section className="mt-4 print:mt-3">
          <SectionHeading title="Summary" />
          <p className="text-[12.5px] leading-[1.52] text-[#2c2f34] print:text-[10.2px] print:leading-[1.42]">
            {CV_DATA.summary}
          </p>

          <div className="mt-3 grid grid-cols-2 divide-y divide-[#e4e6eb] rounded-lg border border-[#e4e6eb] bg-[#fafbfc] sm:grid-cols-4 sm:divide-x sm:divide-y-0 print:mt-2.5 print:grid-cols-4 print:divide-x print:divide-y-0">
            {CV_DATA.highlights.map((item) => (
              <div
                key={item.label}
                className="px-3 py-2 print:px-2.5 print:py-1.5"
              >
                <p className="text-[12.5px] font-semibold tabular-nums tracking-tight text-[#111315] print:text-[10.5px]">
                  {item.metric}
                </p>
                <p className="text-[11px] text-[#646870] print:text-[9px]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="mt-5 print:mt-3.5">
          <SectionHeading title="Experience" />
          <div className="space-y-3.5 print:space-y-2.5">
            {CV_DATA.experiences.map((exp) => (
              <article
                key={`${exp.company}-${exp.role}`}
                className="break-inside-avoid"
              >
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline print:flex-row print:items-baseline">
                  <div>
                    <h3 className="inline text-[13px] font-semibold text-[#111315] print:text-[11px]">
                      {exp.role}
                    </h3>
                    <span className="mx-1.5 text-[#9ca3af]">|</span>
                    {exp.companyUrl ? (
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[12.5px] font-medium text-[#0052cc] hover:underline print:text-[10.5px] print:no-underline"
                      >
                        {exp.company}
                      </a>
                    ) : (
                      <span className="text-[12.5px] font-medium text-[#3a3d42] print:text-[10.5px]">
                        {exp.company}
                      </span>
                    )}
                  </div>
                  <p className="shrink-0 text-[11.5px] tabular-nums text-[#646870] print:text-[9.5px]">
                    {exp.period} · {exp.location}
                  </p>
                </div>

                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[12px] leading-[1.46] text-[#2c2f34] marker:text-[#9ca3af] print:mt-0.5 print:space-y-0.5 print:text-[9.8px] print:leading-[1.36]">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>

                <p className="mt-1 text-[11px] text-[#646870] print:mt-0.5 print:text-[9px]">
                  <span className="font-medium text-[#3a3d42]">Stack:</span>{" "}
                  {exp.stack}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* SELECTED PROJECTS & HACKATHONS */}
        <section className="mt-5 print:mt-3.5">
          <SectionHeading title="Selected Projects & Hackathons" />
          <div className="space-y-3 print:space-y-2.5">
            {CV_DATA.projects.map((project) => (
              <article key={project.name} className="break-inside-avoid">
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline sm:gap-4 print:flex-row print:items-baseline print:gap-4">
                  <div className="min-w-0">
                    <h3 className="text-[13px] font-semibold text-[#111315] print:text-[11px]">
                      {project.name}
                    </h3>
                    <p className="text-[11.5px] font-medium text-[#0052cc] tabular-nums print:text-[9.4px]">
                      {project.badge}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-x-2.5 text-[11px] text-[#0052cc] print:text-[9px]">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="whitespace-nowrap hover:underline print:no-underline"
                      >
                        {link.display}
                      </a>
                    ))}
                  </div>
                </div>

                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[12px] leading-[1.46] text-[#2c2f34] marker:text-[#9ca3af] print:mt-0.5 print:space-y-0.5 print:text-[9.8px] print:leading-[1.36]">
                  {project.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>

                <p className="mt-1 text-[11px] text-[#646870] print:mt-0.5 print:text-[9px]">
                  <span className="font-medium text-[#3a3d42]">Tech:</span>{" "}
                  {project.stack}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section className="mt-5 print:mt-3.5">
          <SectionHeading title="Education" />
          <div className="space-y-2.5 print:space-y-2">
            {CV_DATA.education.map((edu) => (
              <article key={edu.school} className="break-inside-avoid">
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline print:flex-row print:items-baseline">
                  <div>
                    <h3 className="inline text-[13px] font-semibold text-[#111315] print:text-[11px]">
                      {edu.school}
                    </h3>
                    <span className="mx-1.5 text-[#9ca3af]">|</span>
                    <span className="text-[12px] font-medium text-[#0052cc] tabular-nums print:text-[10px]">
                      {edu.metric}
                    </span>
                  </div>
                  <p className="shrink-0 text-[11.5px] tabular-nums text-[#646870] print:text-[9.5px]">
                    {edu.period}
                  </p>
                </div>
                <p className="text-[12px] font-medium text-[#3a3d42] print:text-[10px]">
                  {edu.degree}
                </p>
                <p className="mt-0.5 text-[11.5px] text-[#646870] print:text-[9.2px]">
                  <span className="font-medium text-[#3a3d42]">
                    Coursework:
                  </span>{" "}
                  {edu.coursework}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section className="mt-5 break-inside-avoid print:mt-3.5">
          <SectionHeading title="Certifications" />
          <div className="space-y-1.5 print:space-y-1">
            {CV_DATA.certificationGroups.map((group) => (
              <div
                key={group.issuer}
                className="grid grid-cols-1 gap-0.5 text-[11.5px] sm:grid-cols-[110px_minmax(0,1fr)] print:grid-cols-[95px_minmax(0,1fr)] print:text-[9.5px]"
              >
                <p className="font-semibold text-[#111315]">{group.issuer}</p>
                <p className="text-[#2c2f34]">
                  {group.items.map((item, idx) => (
                    <span key={item.title}>
                      <span className="font-medium text-[#111315]">
                        {item.title}
                      </span>{" "}
                      <span className="text-[#646870]">({item.detail})</span>
                      {item.verifyUrl && (
                        <>
                          {" "}
                          <a
                            href={item.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#0052cc] hover:underline print:no-underline"
                          >
                            [Verify]
                          </a>
                        </>
                      )}
                      {idx < group.items.length - 1 && (
                        <span className="mx-1.5 text-[#9ca3af]">;</span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* TECHNICAL SKILLS */}
        <section className="mt-5 break-inside-avoid print:mt-3.5">
          <SectionHeading title="Technical Skills" />
          <div className="space-y-1.5 print:space-y-1">
            {CV_DATA.skills.map((row) => (
              <div
                key={row.category}
                className="grid grid-cols-1 gap-0.5 text-[11.5px] sm:grid-cols-[150px_minmax(0,1fr)] print:grid-cols-[130px_minmax(0,1fr)] print:text-[9.5px]"
              >
                <p className="font-semibold text-[#111315]">{row.category}</p>
                <p className="text-[#2c2f34]">{row.items}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
