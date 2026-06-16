import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

export function LoadingSpinner({ text = 'กำลังโหลด...' }: { text?: string }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 12, gap: 2.5 }}>
      <Box sx={{
        width: 44,
        height: 44,
        borderRadius: '50%',
        border: '3px solid #e2eaf3',
        borderTopColor: '#1a6fd4',
        animation: 'spin 0.75s linear infinite',
        '@keyframes spin': {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
      }} />
      <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500, letterSpacing: '0.01em' }}>
        {text}
      </Typography>
    </Box>
  )
}
