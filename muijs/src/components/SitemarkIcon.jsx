import * as React from 'react';
import { Box, Typography, Chip } from '@mui/material';

export default function SitemarkIcon({ cartCount = 0 }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 1.5
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            width: 52,
            height: 52,
            border: '2px solid',
            borderColor: 'primary.main',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'primary.main',
            fontSize: 30,
            fontWeight: 800
          }}
        >
          Մ
        </Box>

        <Typography
          variant="h5"
          sx={{
            color: 'primary.main',
            fontWeight: 800,
            letterSpacing: 1
          }}
        >
          Մելինե
        </Typography>
      </Box>

      {cartCount > 0 && (
        <Chip
          size="small"
          color="primary"
          label={`Զամբյուղ՝ ${cartCount}`}
          sx={{ fontWeight: 700 }}
        />
      )}
    </Box>
  );
}