import { useLocation, useNavigate, Outlet } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded'
import ListAltRoundedIcon from '@mui/icons-material/ListAltRounded'
import AddRoundedIcon from '@mui/icons-material/AddRounded'

const NAV_ITEMS = [
  { label: 'รายการคำขอ', icon: <ListAltRoundedIcon sx={{ fontSize: 18 }} />, path: '/', matchFn: (p: string) => p === '/' || p.startsWith('/edit') },
  { label: 'เพิ่มคำขอใหม่', icon: <AddRoundedIcon sx={{ fontSize: 18 }} />, path: '/create', matchFn: (p: string) => p === '/create' },
]

export function DashboardLayout() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>

      {/* ── Top Navbar ────────────────────────────────── */}
      <Box component="nav" sx={{
        position: 'sticky',
        top: 0,
        zIndex: 1200,
        background: 'linear-gradient(90deg, #0a1628 0%, #0f1e35 50%, #162d52 100%)',
        boxShadow: '0 2px 20px rgba(8,18,36,0.5)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}>
        {/* Top accent line */}
        <Box sx={{ height: 3, background: 'linear-gradient(90deg, #1a6fd4 0%, #3b9de8 50%, #60a5fa 100%)' }} />

        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          px: 3,
          height: 56,
          gap: 2,
        }}>
          {/* Logo */}
          <Box
            sx={{ display: 'flex', alignItems: 'center', gap: 1.5, cursor: 'pointer', flexShrink: 0 }}
            onClick={() => navigate('/')}
          >
            <Box sx={{
              width: 36, height: 36,
              background: 'linear-gradient(135deg, #1a6fd4 0%, #3b9de8 100%)',
              borderRadius: 2,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 3px 12px rgba(26, 111, 212, 0.5)',
              flexShrink: 0,
            }}>
              <MenuBookRoundedIcon sx={{ color: 'white', fontSize: 20 }} />
            </Box>
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <Typography sx={{
                color: 'white', fontWeight: 700, fontSize: '0.95rem',
                lineHeight: 1.1, letterSpacing: '-0.01em',
                fontFamily: '"Noto Serif Thai", "Sarabun", sans-serif',
              }}>
                Find Fulltext 4U
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.6rem', lineHeight: 1.2 }}>
                ระบบคำขอบริการห้องสมุด
              </Typography>
            </Box>
          </Box>

          {/* Divider */}
          <Box sx={{ width: 1, height: 32, bgcolor: 'rgba(255,255,255,0.1)', flexShrink: 0, display: { xs: 'none', sm: 'block' } }} />

          {/* Nav items */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flex: 1 }}>
            {NAV_ITEMS.map(item => {
              const active = item.matchFn(pathname)
              return (
                <Button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  startIcon={item.icon}
                  sx={{
                    color: active ? '#fff' : 'rgba(255,255,255,0.55)',
                    bgcolor: active ? 'rgba(26, 111, 212, 0.22)' : 'transparent',
                    border: `1px solid ${active ? 'rgba(26, 111, 212, 0.45)' : 'transparent'}`,
                    borderRadius: 2,
                    px: 2,
                    py: 0.75,
                    fontSize: '0.85rem',
                    fontWeight: active ? 600 : 400,
                    textTransform: 'none',
                    position: 'relative',
                    overflow: 'hidden',
                    '&:hover': {
                      bgcolor: active ? 'rgba(26, 111, 212, 0.3)' : 'rgba(255,255,255,0.07)',
                      borderColor: active ? 'rgba(26, 111, 212, 0.6)' : 'rgba(255,255,255,0.1)',
                      color: '#fff',
                    },
                    transition: 'all 0.14s ease',
                    '& .MuiButton-startIcon': {
                      color: active ? '#60a5fa' : 'rgba(255,255,255,0.45)',
                    },
                    ...(active && {
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        bottom: 0,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 24,
                        height: 2.5,
                        bgcolor: '#60a5fa',
                        borderRadius: '3px 3px 0 0',
                      },
                    }),
                  }}
                >
                  {item.label}
                </Button>
              )
            })}
          </Box>

          {/* Org info (right side) */}
          <Box sx={{ display: { xs: 'none', md: 'block' }, textAlign: 'right', flexShrink: 0 }}>
            <Typography sx={{ color: 'rgba(255,255,255,0.22)', fontSize: '0.58rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>
              หน่วยงาน
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.42)', fontSize: '0.65rem', lineHeight: 1.3 }}>
              สำนักทรัพยากรการเรียนรู้ · มอ.
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* ── Main area ─────────────────────────────────── */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
        <Outlet />
      </Box>
    </Box>
  )
}
