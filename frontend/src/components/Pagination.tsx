import MuiPagination from '@mui/material/Pagination'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

interface PaginationProps {
  page: number
  totalPages: number
  totalItems: number
  pageSize: number
  onPageChange: (page: number) => void
}

export function Pagination({ page, totalPages, totalItems, pageSize, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null

  const start = (page - 1) * pageSize + 1
  const end = Math.min(page * pageSize, totalItems)

  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: 'center', justifyContent: 'space-between', gap: 2, py: 2.5 }}>
      <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.82rem' }}>
        แสดง{' '}
        <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>{start}–{end}</Box>
        {' '}จาก{' '}
        <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>{totalItems}</Box>
        {' '}รายการ
      </Typography>
      <MuiPagination
        count={totalPages}
        page={page}
        onChange={(_, p) => onPageChange(p)}
        color="primary"
        shape="rounded"
        size="small"
        sx={{
          '& .MuiPaginationItem-root': {
            fontSize: '0.82rem',
            fontWeight: 600,
            borderRadius: 2,
          },
          '& .Mui-selected': {
            background: 'linear-gradient(135deg, #1a6fd4, #2d88e8) !important',
            color: 'white',
            boxShadow: '0 2px 6px rgba(26, 111, 212, 0.3)',
          },
        }}
      />
      <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.82rem' }}>
        หน้า{' '}
        <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>{page}</Box>
        {' '}/ {totalPages}
      </Typography>
    </Box>
  )
}
