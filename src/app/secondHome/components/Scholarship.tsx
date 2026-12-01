import { Award, GraduationCap, Sparkles, Trophy } from 'lucide-react'

const meritTiers = [
  ['Tier I', '80+', '1–1,000', '775+', '1–200', '₹4,00,000'],
  ['Tier II', '70–79', '1,001–2,000', '750–774', '201–400', '₹3,00,000'],
  ['Tier III', '60–69', '2,001–3,000', '700–749', '401–600', '₹2,00,000'],
  ['Tier IV', '50–59', '3,001–4,000', '650–699', '601–800', '₹1,00,000'],
  ['Tier V', '45–49', '4,001–5,000', '600–649', '801–1,000', '₹50,000'],
]

const academicAwards = [
  { rank: 'Rank 1', amount: '₹30,000', tone: 'from-amber-300 to-yellow-500' },
  { rank: 'Rank 2', amount: '₹20,000', tone: 'from-slate-200 to-slate-400' },
  { rank: 'Rank 3', amount: '₹10,000', tone: 'from-orange-200 to-orange-400' },
]

const topTierCriteria = [
  ['CAT / XAT', '80+ %ile'],
  ['CMAT', 'Rank 1–1,000'],
  ['MAT / ATMA', '775+ score'],
  ['ICET', 'Rank 1–200'],
]

export default function Scholarship() {
  return (
    <section id="admissions" className="relative overflow-hidden bg-gradient-to-b from-purple-50 via-white to-white px-4 py-16 sm:py-20 lg:px-[60px]">
      <div aria-hidden="true" className="absolute -left-28 top-16 h-72 w-72 rounded-full bg-purple-300/20 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-24 bottom-8 h-80 w-80 rounded-full bg-amber-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-4 py-2 text-sm font-bold uppercase tracking-[0.14em] text-brandPurple shadow-sm">
            <Sparkles className="h-4 w-4 text-amber-500" />
            Scholarships · Batch 2027–29
          </span>
          <h2 className="mt-5 font-playfair text-4xl leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Your merit deserves a <span className="text-brandPurple">bigger reward</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Turn your entrance-exam performance into meaningful financial support and continue earning through academic excellence at SSIM.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="relative flex min-h-[440px] flex-col overflow-hidden rounded-[28px] bg-gradient-to-br from-brandPurple via-purple-800 to-[#240735] p-6 text-white shadow-[0_28px_70px_rgba(64,15,96,0.28)] sm:p-8">
            <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[38px] border-white/5" />
            <div aria-hidden="true" className="absolute bottom-0 right-0 h-44 w-44 bg-[radial-gradient(circle_at_bottom_right,rgba(251,191,36,0.28),transparent_68%)]" />

            <div className="relative flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/20">
                <Award className="h-6 w-6 text-amber-300" />
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-purple-100">Highest merit award</p>
                <p className="text-sm text-white/70">Admission scholarship</p>
              </div>
            </div>

            <div className="relative my-auto py-8">
              <p className="text-lg font-medium text-purple-100">Earn up to</p>
              <p className="mt-1 whitespace-nowrap font-playfair text-[clamp(3rem,5vw,4.5rem)] font-bold leading-none tracking-tight text-amber-300">₹4,00,000</p>
              <p className="mt-4 max-w-md text-base leading-7 text-white/80">Awarded to top-performing applicants who meet any one of the Tier I entrance-exam criteria.</p>
            </div>

            <div className="relative grid grid-cols-2 gap-2.5">
              {topTierCriteria.map(([exam, score]) => (
                <div key={exam} className="rounded-xl border border-white/10 bg-white/[0.08] px-3 py-3 backdrop-blur-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-purple-200">{exam}</p>
                  <p className="mt-1 text-sm font-bold text-white sm:text-base">{score}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[28px] border border-purple-100 bg-white shadow-[0_20px_60px_rgba(64,15,96,0.10)]">
            <div className="flex flex-col gap-3 border-b border-purple-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-purple-100 text-brandPurple">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-slate-950">Admission Merit Scholarships</h3>
                  <p className="text-sm text-slate-500">Find your qualifying award tier</p>
                </div>
              </div>
              <span className="w-fit rounded-full bg-amber-100 px-3 py-1.5 text-sm font-bold text-amber-800">Up to ₹4 Lakhs</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="bg-purple-50/80">
                    {['Tier', 'CAT / XAT %ile', 'CMAT rank', 'MAT / ATMA score', 'ICET rank', 'Award'].map((header) => (
                      <th key={header} className="px-4 py-4 text-sm font-bold text-slate-700">{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {meritTiers.map((row, rowIndex) => (
                    <tr key={row[0]} className={`border-t border-slate-100 ${rowIndex === 0 ? 'bg-amber-50/70' : 'transition-colors hover:bg-purple-50/40'}`}>
                      {row.map((cell, cellIndex) => (
                        <td key={`${row[0]}-${cellIndex}`} className={`px-4 py-4 text-sm ${cellIndex === 0 ? 'font-bold text-brandPurple' : 'text-slate-700'} ${cellIndex === row.length - 1 ? 'text-base font-extrabold text-brandPurple' : ''}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="border-t border-slate-100 px-5 py-4 text-sm leading-6 text-slate-500 sm:px-7">
              CAT/XAT figures are percentiles; MAT/ATMA figures are scores; CMAT and ICET figures are ranks. Amounts are in INR.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-[28px] border border-purple-100 bg-white p-5 shadow-[0_16px_50px_rgba(64,15,96,0.08)] sm:p-7">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brandPurple text-white">
                  <Trophy className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.13em] text-brandPurple">Keep achieving</p>
                  <h3 className="text-2xl font-bold text-slate-950">Academic Excellence Awards</h3>
                </div>
              </div>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">Top performers can earn an additional award in each of the first three terms. Your success continues to be recognized after admission.</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {academicAwards.map((award) => (
                <div key={award.rank} className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:bg-white hover:shadow-lg">
                  <span className={`absolute right-4 top-4 h-3 w-3 rounded-full bg-gradient-to-br ${award.tone}`} />
                  <p className="text-sm font-bold uppercase tracking-wider text-slate-500">{award.rank}</p>
                  <p className="mt-3 text-3xl font-extrabold text-brandPurple">{award.amount}</p>
                  <p className="mt-1 text-sm font-medium text-slate-500">in each term</p>
                  <div className="mt-4 flex gap-1.5">
                    {['Term 1', 'Term 2', 'Term 3'].map((term) => (
                      <span key={term} className="rounded-full bg-purple-100 px-2 py-1 text-xs font-semibold text-purple-800">{term}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-5 border-t border-slate-100 pt-4 text-sm text-slate-500">Scholarship awards are subject to institute policy.</p>
        </div>
      </div>
    </section>
  )
}
