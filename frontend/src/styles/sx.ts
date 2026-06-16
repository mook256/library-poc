import type { SxProps, Theme } from '@mui/material/styles'

export const sxPageWrapper: SxProps<Theme> = {
  minHeight: '100vh',
  bgcolor: 'background.default',
}

export const sxAppBar: SxProps<Theme> = {
  background: 'linear-gradient(135deg, #0f1e35 0%, #1b3464 100%)',
  boxShadow: '0 2px 20px rgba(15, 30, 53, 0.3)',
}

export const sxToolbarContainer: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
  gap: 2,
  px: { xs: 2, sm: 3 },
}

export const sxLogoBox: SxProps<Theme> = {
  width: 42,
  height: 42,
  background: 'linear-gradient(135deg, #1a6fd4 0%, #3b9de8 100%)',
  borderRadius: 2,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  boxShadow: '0 2px 10px rgba(26, 111, 212, 0.4)',
}

export const sxAppBarCaption: SxProps<Theme> = {
  color: 'rgba(255, 255, 255, 0.55)',
  display: 'block',
  fontSize: '0.68rem',
  letterSpacing: '0.03em',
  mt: 0.25,
}

export const sxBackButton: SxProps<Theme> = {
  color: 'rgba(255, 255, 255, 0.65)',
  transition: 'all 0.2s',
  '&:hover': {
    color: '#ffffff',
    bgcolor: 'rgba(255, 255, 255, 0.1)',
  },
}

export const sxWarningIconBox: SxProps<Theme> = {
  borderRadius: '50%',
  bgcolor: '#fef2f2',
  border: '1px solid #fecaca',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
}

export const sxRequestNumberBadge: SxProps<Theme> = {
  fontFamily: '"JetBrains Mono", "Courier New", monospace',
  fontWeight: 600,
  fontSize: '0.75rem',
  color: '#1e3a5f',
  whiteSpace: 'nowrap',
  letterSpacing: '0.04em',
  display: 'inline-block',
}

export const sxDialogActions: SxProps<Theme> = {
  px: 3,
  pb: 3,
  gap: 1.5,
}

export const sxDialogFlexButton: SxProps<Theme> = {
  flex: 1,
  py: 1.2,
}
