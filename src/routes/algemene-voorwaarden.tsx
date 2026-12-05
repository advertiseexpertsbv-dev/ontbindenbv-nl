import { createFileRoute } from '@tanstack/react-router'
import { seo } from '../lib/seo'
import { paginas } from '../content/paginas'
import { algemeneVoorwaardenPagina } from '../content/juridisch'
import JuridischePagina from '../components/sections/JuridischePagina'

export const Route = createFileRoute('/algemene-voorwaarden')({
  head: () => seo(paginas.algemeneVoorwaarden),
  component: () => <JuridischePagina titel="Algemene voorwaarden" html={algemeneVoorwaardenPagina} />,
})
