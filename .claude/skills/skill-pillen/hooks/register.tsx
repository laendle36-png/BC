import type { Register } from 'claude-code'

const SKILLS = [
  'buero',
  'ausstattung',
  'rene-finanzen',
  'vera-angebote',
  'finn-content',
  'sven-website',
  'nils-kontakte',
  'dirk-sparring',
  'cornelius-methodik',
  'anna-ausbildung',
]

export const register: Register = on => {
  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) {
      return next(e)
    }

    const { Box, Button } = $.ui.resolve(e)

    return (
      <Box flexDirection="row" flexWrap="wrap" gap="sm">
        {SKILLS.map(name => (
          <Button
            key={name}
            label={name}
            onPress={async () => {
              await $.prompt.fill({ text: `/${name} ` })
            }}
          />
        ))}
      </Box>
    )
  })
}
