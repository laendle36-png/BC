import type { Register } from 'claude-code'

// Werte aus dem freigegebenen Vorschlag 2026-12-27_helga_vorschlag_rollen-avatare.md
const ROLLEN: ReadonlyArray<{ kuerzel: string; farbe: string; name: string }> = [
  { kuerzel: 'T', farbe: '#1F3A93', name: 'Tim, Teamleiter' },
  { kuerzel: 'K', farbe: '#0E7C86', name: 'Kerstin, Zentrale' },
  { kuerzel: 'H', farbe: '#7B3FA0', name: 'Helga, HR' },
  { kuerzel: 'D', farbe: '#B3412D', name: 'Dirk, Sparring' },
  { kuerzel: 'A', farbe: '#5B6B1E', name: 'Anna, Ausbildung' },
  { kuerzel: 'Co', farbe: '#8A2D5E', name: 'Cornelius, Coaching-Content' },
  { kuerzel: 'F', farbe: '#B45309', name: 'Finn, Content' },
  { kuerzel: 'S', farbe: '#1D6FB8', name: 'Sven, SEO und Web' },
  { kuerzel: 'V', farbe: '#1B7F4B', name: 'Vera, Vertrieb' },
  { kuerzel: 'N', farbe: '#6D4C41', name: 'Nils, Netzwerk' },
  { kuerzel: 'R', farbe: '#475569', name: 'René, Finanzen' },
]

export const register: Register = on => {
  on('ui.render', { component: 'AbovePrompt' }, ($, e, next) => {
    if (e.props.hasSurvey) {
      return next(e)
    }

    const { Box, Text } = $.ui.resolve(e)

    return (
      <Box gap="sm">
        {ROLLEN.map(r => (
          <Box key={r.kuerzel} gap="xs">
            <Box backgroundColor={r.farbe} paddingX={1}>
              <Text color="#FFFFFF" bold>
                {r.kuerzel}
              </Text>
            </Box>
            <Text dimColor>{r.name.split(',')[0]}</Text>
          </Box>
        ))}
      </Box>
    )
  })
}
