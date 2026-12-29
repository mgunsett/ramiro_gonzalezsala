import { useEffect, useState } from 'react'
import { getDoc } from 'firebase/firestore'
import { isFirebaseConfigured, playerStatsDoc } from '../lib/firebase'

// Números del equipo desde que asumió el DT (stats/coach). Los carga el panel con los
// partidos de API-Football. null si todavía no hay datos: el bloque no se muestra.
export default function useCoachStats() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    if (!isFirebaseConfigured) return
    getDoc(playerStatsDoc('coach'))
      .then((snap) => { if (snap.exists() && snap.data().pj > 0) setStats(snap.data()) })
      .catch(() => {})
  }, [])

  return stats
}
