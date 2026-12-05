import PaginaKop from './PaginaKop'
import { Container } from '../ui'

/**
 * Privacyverklaring, algemene voorwaarden en cookiebeleid: titelbalk plus tekst links uitgelijnd in een kolom van 800px, met de compacte opmaak van de
 * oude (Complianz-)pagina's: tekst 14px, tussenkoppen 22px in merkblauw, lijsten met bolletjes. De oude pagina's hadden geen
 * titelbalk en geen h1; hier wel, zoals de andere pagina's. De HTML komt uit src/content/juridisch.ts.
 */
const tekst = [
  'max-w-[800px] text-[14px] leading-[1.6]',
  '[&_p]:mb-[14px]',
  '[&_h2]:mt-[15px] [&_h2]:mb-[10px] [&_h2]:pb-[10px] [&_h2]:text-[22px] [&_h2]:leading-[1.3] [&_h2]:text-brand-700',
  '[&_h3]:mt-[15px] [&_h3]:mb-[6px] [&_h3]:text-[17px] [&_h3]:font-bold [&_h3]:leading-[1.3] [&_h3]:text-brand-700',
  '[&_ul]:mt-[14px] [&_ul]:mb-[15px] [&_ul]:ml-[15px] [&_ul]:list-disc [&_ul]:pl-10',
  '[&_ol]:mt-[14px] [&_ol]:mb-[15px] [&_ol]:ml-[15px] [&_ol]:list-decimal [&_ol]:pl-10 [&_ol_li]:mb-[6px]',
  /* Tabellen (privacyverklaring, kernbegrippen): op smalle schermen horizontaal scrollbaar in plaats van uit de kolom te lopen */
  '[&_table]:mb-[15px] [&_table]:block [&_table]:w-full [&_table]:overflow-x-auto [&_table]:border-collapse',
  '[&_th]:border [&_th]:border-black/15 [&_th]:bg-black/5 [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:align-top',
  '[&_td]:border [&_td]:border-black/15 [&_td]:px-3 [&_td]:py-2 [&_td]:align-top',
  '[&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-brand-700',
].join(' ')

export default function JuridischePagina({ titel, html }: { titel: string; html: string }) {
  return (
    <>
      <PaginaKop titel={titel} kruimels={[{ label: titel }]} />
      <section className="py-sectie">
        <Container>
          <div className={tekst} dangerouslySetInnerHTML={{ __html: html }} />
        </Container>
      </section>
    </>
  )
}
