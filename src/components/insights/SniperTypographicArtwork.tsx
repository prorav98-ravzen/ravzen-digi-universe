export default function SniperTypographicArtwork() {
  const art = String.raw`·                         THE SILENT SHADOWS                         ·

                         .-------------------.
                         |   .---------.     |
                         '---|  SCOPE  |-----'
                             '---------'
                                  ||
       ___________________________||________________________________________
  ____/  _________________________||___                                      \
 /______/     [ STOCK ]          /====\\____[ RECEIVER ]=====================\\\\\\\\\\>
 \\______\\_____________________/______\\___[__________]=====================////////
                                        \\       ||
                                         \\______||____
                                          /      ||   /
                                         /_______||__/

              • HISTORY  • PATIENCE  • HUMANITY •

                         RAVZEN TYPOGRAPHIC ART`;
  return (
    <figure
      aria-label="ස්නයිපර් රයිෆලයක පැති පෙනුම අකුරු සහ සංකේතවලින් නිර්මාණය කළ රූපය"
      className="my-10 overflow-hidden rounded-3xl border border-[#D88A4E]/30 bg-[radial-gradient(ellipse_at_center,rgba(216,138,78,.12),transparent_68%),#090910] px-2 py-8 shadow-[0_20px_60px_rgba(0,0,0,.28)] sm:px-5 sm:py-10"
    >
      <pre
        role="img"
        aria-label="Side-profile typographic illustration of a precision sniper rifle, including scope, stock, receiver, long barrel and bipod"
        className="mx-auto w-full overflow-x-auto whitespace-pre text-center font-mono text-[clamp(5px,1.55vw,10px)] font-semibold leading-[1.65] tracking-[-.055em] text-[#E9A46B] [text-shadow:0_0_14px_rgba(233,164,107,.22)]"
      >{art}</pre>
      <figcaption className="mt-6 text-center text-[10px] font-bold uppercase tracking-[.3em] text-white/45">
        A typographic artwork · RAVZEN
      </figcaption>
    </figure>
  );
}
