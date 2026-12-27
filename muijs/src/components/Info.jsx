import * as React from 'react';
import {
  Box,
  Button,
  Divider,
  Stack,
  Typography
} from '@mui/material';

function formatAMD(amount) {
  return `${Number(amount || 0).toLocaleString('hy-AM')} ֏`;
}

export default function Info({
  items = [],
  shippingFee = 0,
  taxAmount = 0,
  totalPrice,
  onUpdateQuantity
}) {
  const itemsTotal = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  const computedTotal =
    itemsTotal + Number(shippingFee || 0) + Number(taxAmount || 0);

  const displayTotal =
    totalPrice !== undefined && items.length === 0 && shippingFee === 0
      ? typeof totalPrice === 'number'
        ? formatAMD(totalPrice)
        : totalPrice
      : formatAMD(computedTotal);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography variant="h6" sx={{ fontWeight: 700 }}>
        Պատվերի ամփոփում
      </Typography>

      <Typography
        variant="h4"
        sx={{ color: 'primary.main', fontWeight: 800 }}
      >
        {displayTotal}
      </Typography>

      <Divider />

      {items.length > 0 ? (
        <Stack spacing={1.5}>
          {items.map((item) => (
            <Box
              key={item.id}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 1.5
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
                  {item.title}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {formatAMD(item.price)} × {item.quantity}
                </Typography>
              </Box>

              <Stack direction="row" spacing={0.5} alignItems="center">
                {onUpdateQuantity && (
                  <>
                    <Button
                      size="small"
                      variant="outlined"
                      sx={{ minWidth: 28, px: 0.5 }}
                      onClick={() => onUpdateQuantity(item.id, -1)}
                    >
                      -
                    </Button>
                    <Typography
                      variant="body2"
                      sx={{ minWidth: 18, textAlign: 'center' }}
                    >
                      {item.quantity}
                    </Typography>
                    <Button
                      size="small"
                      variant="outlined"
                      sx={{ minWidth: 28, px: 0.5 }}
                      onClick={() => onUpdateQuantity(item.id, 1)}
                    >
                      +
                    </Button>
                  </>
                )}
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 700, minWidth: 72, textAlign: 'right' }}
                >
                  {formatAMD(item.price * item.quantity)}
                </Typography>
              </Stack>
            </Box>
          ))}
        </Stack>
      ) : (
        <Typography variant="body2" color="text.secondary">
          Զամբյուղը դեռ դատարկ է․ ընտրեք իր վերևի ցուցադրությունից։
        </Typography>
      )}

      <Divider />

      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography color="text.secondary">Ապրանքների արժեքը</Typography>
        <Typography>{formatAMD(itemsTotal)}</Typography>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography color="text.secondary">Առաքում</Typography>
        <Typography>{formatAMD(shippingFee)}</Typography>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography color="text.secondary">Հարկեր</Typography>
        <Typography>{formatAMD(taxAmount)}</Typography>
      </Box>

      <Divider />

      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          Ընդհանուր գումար
        </Typography>
        <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
          {displayTotal}
        </Typography>
      </Box>
    </Box>
  );
}