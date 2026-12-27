import * as React from 'react';
import {
  Box,
  Button,
  Collapse,
  Typography,
  Divider,
  Stack
} from '@mui/material';

function formatAMD(amount) {
  return `${Number(amount || 0).toLocaleString('hy-AM')} ֏`;
}

export default function InfoMobile({
  items = [],
  shippingFee = 0,
  taxAmount = 0,
  totalPrice
}) {
  const [open, setOpen] = React.useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );
  const computedTotal =
    subtotal + Number(shippingFee || 0) + Number(taxAmount || 0);

  const displayTotal =
    totalPrice !== undefined && items.length === 0 && shippingFee === 0
      ? typeof totalPrice === 'number'
        ? formatAMD(totalPrice)
        : totalPrice
      : formatAMD(computedTotal);

  return (
    <Box>
      <Button onClick={() => setOpen(!open)} size="small">
        {open ? 'Թաքցնել մանրամասները' : 'Տեսնել մանրամասները'}
      </Button>

      <Collapse in={open}>
        <Box sx={{ mt: 2, minWidth: 180 }}>
          <Divider sx={{ mb: 2 }} />

          {items.length > 0 && (
            <Stack spacing={1} sx={{ mb: 2 }}>
              {items.map((item) => (
                <Box
                  key={item.id}
                  sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}
                >
                  <Typography variant="body2" noWrap>
                    {item.title} × {item.quantity}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {formatAMD(item.price * item.quantity)}
                  </Typography>
                </Box>
              ))}
            </Stack>
          )}

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography color="text.secondary">Ենթագումար</Typography>
            <Typography>{formatAMD(subtotal)}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography color="text.secondary">Առաքում</Typography>
            <Typography>{formatAMD(shippingFee)}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography color="text.secondary">Հարկեր</Typography>
            <Typography>{formatAMD(taxAmount)}</Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Typography fontWeight="bold">Ընդամենը՝ {displayTotal}</Typography>
        </Box>
      </Collapse>
    </Box>
  );
}