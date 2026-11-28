export default function CredentialsSection() {
  return (
    <section
      aria-label="Academic foundation and the person behind RAVZEN"
      className="relative border-y border-white/10 bg-white/[.025]"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10">
        <div className="rounded-2xl border border-white/15 bg-white/[.055] p-7 shadow-[0_12px_36px_rgba(0,0,0,0.18)] backdrop-blur-xl md:p-9">
          <p className="text-xs font-bold uppercase tracking-[.3em] text-orange-300">
            Academic foundation
          </p>
          <h2 className="mt-3 text-2xl font-bold text-white md:text-3xl">
            General Education Qualifications
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              {
                title: 'Grade 5 Scholarship Examination',
                description:
                  'Successfully passed the Sri Lankan Grade 5 Scholarship Examination.',
              },
              {
                title: 'G.C.E. Ordinary Level (O/L)',
                description:
                  'Successfully completed the General Certificate of Education Ordinary Level Examination with excellent results.',
              },
              {
                title: 'G.C.E. Advanced Level (A/L) — Commerce',
                description:
                  'Successfully passed the General Certificate of Education Advanced Level Examination in the Commerce stream.',
              },
            ].map((item) => (
              <div key={item.title} className="border-l border-orange-400/50 pl-5">
                <h3 className="font-semibold text-white/90">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-white/60">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-orange-400/20 bg-orange-400/[.045] p-7 md:p-9">
          <p className="text-xs font-bold uppercase tracking-[.25em] text-orange-300">
            The person behind RAVZEN
          </p>
          <p className="mt-4 max-w-4xl text-lg leading-9 text-white/80">
            More than a designer, the creator behind RAVZEN is a curious visual
            storyteller — equally drawn to the discipline of design, the
            possibilities of technology and the emotion of the written word.
            This blend of artistic sensitivity, hands-on learning and technical
            ambition shapes a studio focused on thoughtful, distinctive
            creative work.
          </p>
        </div>
      </div>
    </section>
  )
}
