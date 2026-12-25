// Drawn previews for apps that don't have a public screenshot yet.
// To use a real screenshot instead, save it as public/work/<slug>.jpg: the page picks it up automatically.

function Phone({ children, tone }: { children: React.ReactNode; tone: string }) {
  return (
    <div className="relative mx-auto w-[262px] max-w-full rounded-[38px] border-[7px] border-deep bg-deep shadow-[0_30px_60px_-25px_rgba(15,21,64,.55)]">
      <div className="absolute left-1/2 top-2 z-10 h-[18px] w-[78px] -translate-x-1/2 rounded-full bg-deep" />
      <div className={`overflow-hidden rounded-[31px] ${tone}`} style={{ aspectRatio: '9 / 16' }}>{children}</div>
    </div>
  );
}

export function HubMock() {
  const days = [
    { d: 'Mon', t: 'Christmas teaser', k: 'Feature video', s: 'Ready', c: 'bg-emerald-500' },
    { d: 'Tue', t: '3 gift ideas under ₦5k', k: 'Idea post', s: 'Waiting on media', c: 'bg-amber-400' },
    { d: 'Wed', t: 'How Tunza works', k: 'Straight info', s: 'Posted', c: 'bg-sky-500' },
    { d: 'Thu', t: 'Poll: best gift?', k: 'Story', s: 'Ready', c: 'bg-emerald-500' },
  ];
  return (
    <Phone tone="bg-[#F5F6FB]">
      <div className="px-4 pb-4 pt-9 text-[11px] text-[#151A3D]">
        <p className="text-[10px] text-[#151A3D]/60">Tunza Social</p>
        <p className="text-[19px] font-[750] leading-tight">This week</p>
        <div className="mt-2 flex gap-1.5">
          {['Plan', 'Media', 'Stories', 'School'].map((x, i) => (
            <span key={x} className={`rounded-full px-2 py-0.5 text-[9.5px] ${i === 0 ? 'bg-[#1A2263] text-white' : 'bg-white text-[#151A3D]/70'}`}>{x}</span>
          ))}
        </div>
        <ul className="mt-3 space-y-2">
          {days.map((x) => (
            <li key={x.d} className="rounded-xl bg-white p-2.5 shadow-[0_1px_0_rgba(21,26,61,.06)]">
              <div className="flex items-center justify-between text-[9.5px] text-[#151A3D]/55"><span>{x.d} · {x.k}</span>
                <span className="flex items-center gap-1"><span className={`h-1.5 w-1.5 rounded-full ${x.c}`} />{x.s}</span></div>
              <p className="mt-0.5 text-[12px] font-semibold">{x.t}</p>
            </li>
          ))}
        </ul>
        <div className="mt-3 rounded-xl bg-[#1A2263] p-2.5 text-white">
          <p className="text-[9.5px] text-white/70">AI tutor</p>
          <p className="text-[11px]">“Step 1: write the matrix as rows…”</p>
        </div>
      </div>
    </Phone>
  );
}

export function TunzaMock() {
  return (
    <Phone tone="bg-[#FFF1EC]">
      <div className="flex h-full flex-col items-center px-5 pb-6 pt-12 text-center text-[#3B1420]">
        <p className="text-[11px] text-[#3B1420]/60">A gift for you</p>
        <p className="mt-1 text-[22px] font-[800] leading-tight">Happy birthday, Ada</p>
        <div className="relative mt-6 h-[118px] w-[150px]">
          <div className="absolute inset-x-0 bottom-0 h-[86px] rounded-lg bg-[#E0475B]" />
          <div className="absolute inset-x-[-6px] top-[18px] h-[26px] rounded-md bg-[#C2304A]" />
          <div className="absolute left-1/2 top-[18px] h-[100px] w-[18px] -translate-x-1/2 bg-[#F2B705]" />
          <div className="absolute left-1/2 top-0 h-[24px] w-[56px] -translate-x-1/2 rounded-t-full border-[6px] border-b-0 border-[#F2B705]" />
        </div>
        <p className="mt-6 text-[11.5px] leading-snug text-[#3B1420]/75">12 photos, 8 notes from friends and a letter from Tolu are inside.</p>
        <span className="mt-auto w-full rounded-full bg-[#3B1420] py-2.5 text-[12px] font-semibold text-white">Open your gift</span>
      </div>
    </Phone>
  );
}

export function MenuMock() {
  const items = [
    ['Jollof rice and chicken', '₦4,500'],
    ['Asun', '₦3,000'],
    ['Pounded yam and egusi', '₦5,200'],
    ['Chapman', '₦1,800'],
  ];
  return (
    <Phone tone="bg-[#FFFDF6]">
      <div className="flex h-full flex-col px-4 pb-5 pt-10 text-[#1F1A14]">
        <div className="flex items-center justify-between">
          <p className="text-[17px] font-[800]">Mama Put Bistro</p>
          <span className="rounded-full bg-[#1F1A14] px-2 py-0.5 text-[9.5px] text-white">Table 4</span>
        </div>
        <div className="mt-3 flex gap-1.5 text-[9.5px]">
          {['Mains', 'Grills', 'Drinks'].map((x, i) => (
            <span key={x} className={`rounded-full px-2 py-0.5 ${i === 0 ? 'bg-[#F2B705] font-semibold' : 'bg-[#1F1A14]/5'}`}>{x}</span>
          ))}
        </div>
        <ul className="mt-3 divide-y divide-[#1F1A14]/10">
          {items.map(([n, p], i) => (
            <li key={n} className="flex items-center justify-between py-2.5 text-[11.5px]">
              <span>{n}<span className="block text-[10px] text-[#1F1A14]/55">{p}</span></span>
              <span className={`grid h-6 w-6 place-items-center rounded-full text-[13px] ${i < 2 ? 'bg-[#1F1A14] text-white' : 'border border-[#1F1A14]/25'}`}>{i < 2 ? '1' : '+'}</span>
            </li>
          ))}
        </ul>
        <span className="mt-auto flex justify-between rounded-xl bg-[#1F1A14] px-3 py-2.5 text-[11.5px] font-semibold text-white">
          <span>Place order · 2 items</span><span>₦7,500</span>
        </span>
      </div>
    </Phone>
  );
}

export const mocks: Record<string, () => JSX.Element> = { hub: HubMock, tunza: TunzaMock, menu: MenuMock };
