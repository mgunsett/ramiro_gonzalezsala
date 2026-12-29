import { useEffect } from 'react'
import { Box, Grid, Text } from '@chakra-ui/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SubTitle } from './careerParts'
import useCoachStats from '../../hooks/useCoachStats'
import { useLang, useT } from '../../i18n/LanguageContext'

const TXT = {
  title: { es: 'NÚMEROS DEL EQUIPO', en: 'TEAM NUMBERS', it: 'NUMERI DELLA SQUADRA' },
  since: { es: 'Desde', en: 'Since', it: 'Da' },
  official: { es: 'partidos oficiales', en: 'official matches', it: 'partite ufficiali' },
  updated: { es: 'actualizado al', en: 'updated', it: 'aggiornato al' },
  pj: { es: 'partidos', en: 'matches', it: 'partite' },
  g: { es: 'ganados', en: 'won', it: 'vinte' },
  e: { es: 'empatados', en: 'drawn', it: 'pareggiate' },
  p: { es: 'perdidos', en: 'lost', it: 'perse' },
  gf: { es: 'goles a favor', en: 'goals for', it: 'gol fatti' },
  gc: { es: 'goles en contra', en: 'goals against', it: 'gol subiti' },
  vallasInvictas: { es: 'vallas invictas', en: 'clean sheets', it: 'porte inviolate' },
  pctPuntos: { es: 'de los puntos', en: 'of points won', it: 'dei punti' },
}
const KEYS = ['pj', 'g', 'e', 'p', 'gf', 'gc', 'vallasInvictas', 'pctPuntos']
const LOCALE = { es: 'es-AR', en: 'en-GB', it: 'it-IT' }

/* Partidos del equipo desde que asumió, actualizados solos después de cada fecha */
export default function TeamNumbers({ accent, subTitleProps }) {
  const stats = useCoachStats()
  const t = useT()
  const { lang } = useLang()

  // El bloque aparece cuando llegan los datos: las animaciones de abajo se recalculan
  useEffect(() => { if (stats) ScrollTrigger.refresh() }, [stats])

  if (!stats) return null
  const locale = LOCALE[lang] || LOCALE.es
  // Mediodía: con la fecha sola, en América el mes podría correrse al anterior
  const since = new Date(`${stats.desde}T12:00:00`).toLocaleDateString(locale, { month: 'long', year: 'numeric' })
  const updated = new Date(stats.updated_at).toLocaleDateString(locale)
  const value = (k) => (k === 'pctPuntos' ? `${stats[k].toLocaleString(locale)}%` : stats[k])

  return (
    <Box mt={{ base: 16, lg: '10vh' }}>
      <SubTitle {...subTitleProps}>{t(TXT.title)}</SubTitle>
      <Grid templateColumns={{ base: 'repeat(2, minmax(0,1fr))', md: 'repeat(4, minmax(0,1fr))' }} borderTop="1px solid" borderLeft="1px solid" borderColor="brand.linea">
        {KEYS.map((k) => (
          <Box key={k} px={{ base: 4, lg: '1.6vw' }} py={{ base: 4, lg: '2vh' }} bg="rgba(11,17,24,0.7)" borderRight="1px solid" borderBottom="1px solid" borderColor="brand.linea">
            <Text fontFamily="heading" fontSize={{ base: '42px', lg: 'clamp(34px, min(3.4vw, 6vh), 60px)' }} lineHeight={0.95}
              color={k === 'pctPuntos' || k === 'g' ? accent : 'brand.bone'} sx={{ fontVariantNumeric: 'tabular-nums' }}>
              {value(k)}
            </Text>
            <Text fontFamily="mono" fontWeight="600" fontSize={{ base: '14px', lg: 'clamp(13px, 1.1vw, 17px)' }} lineHeight={1.2} color="brand.gray" mt={1}>{t(TXT[k])}</Text>
          </Box>
        ))}
      </Grid>
      <Text fontFamily="mono" fontSize="13px" color="brand.gray" mt={3}>
        {t(TXT.since)} {since} · {t(TXT.official)} · API-Football, {t(TXT.updated)} {updated}
      </Text>
    </Box>
  )
}
