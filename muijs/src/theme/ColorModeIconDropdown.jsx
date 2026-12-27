
import * as React from 'react';
import {
  IconButton, Tooltip
} from '@mui/material';
import {
  LightModeRounded,
  DarkModeRounded
} from '@mui/icons-material';
import { ColorModeContext } from './AppTheme';

export default function ColorModeIconDropdown() {
  const { mode, toggleColorMode } =
    React.useContext(ColorModeContext);

  return (
    <Tooltip title="Change theme">
      <IconButton
        onClick={toggleColorMode}
        color="inherit"
        aria-label="Change color theme"
      >
        {mode === 'light'
          ? <DarkModeRounded />
          : <LightModeRounded />}
      </IconButton>
    </Tooltip>
  );
}
