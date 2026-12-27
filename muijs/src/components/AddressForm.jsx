
import * as React from 'react';
import {
  Box,
  TextField,
  Typography,
  FormControlLabel,
  Checkbox
} from '@mui/material';

export default function AddressForm() {
  return (
    <Box
      component="form"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2
      }}
    >
      <Typography variant="h5">
        Առաքման տվյալներ
      </Typography>

      <Box sx={{ display: 'flex', gap: 2 }}>
        <TextField
          label="Անուն"
          required
          fullWidth
        />

        <TextField
          label="Ազգանուն"
          required
          fullWidth
        />
      </Box>

      <TextField
        label="Հասցե"
        required
        fullWidth
      />

      <TextField
        label="Լրացուցիչ հասցե (ըստ ցանկության)"
        fullWidth
      />

      <Box sx={{ display: 'flex', gap: 2 }}>
        <TextField
          label="Քաղաք"
          required
          fullWidth
          defaultValue="Երևան"
        />

        <TextField
          label="Մարզ"
          fullWidth
        />
      </Box>

      <Box sx={{ display: 'flex', gap: 2 }}>
        <TextField
          label="Փոստային ինդեքս"
          required
          fullWidth
        />

        <TextField
          label="Երկիր"
          required
          fullWidth
          defaultValue="Հայաստան"
        />
      </Box>

      <FormControlLabel
        control={<Checkbox defaultChecked />}
        label="Օգտագործել այս հասցեն նաև վճարման տվյալների համար"
      />
    </Box>
  );
}
