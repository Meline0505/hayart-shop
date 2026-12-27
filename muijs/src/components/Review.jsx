import * as React from 'react';
import {
  Box,
  Typography,
  Divider,
  List,
  ListItem,
  ListItemText
} from '@mui/material';

function formatAMD(amount) {
  return `${Number(amount || 0).toLocaleString('hy-AM')} ֏`;
}

export default function Review({
  cart = [],
  itemsTotal,
  shippingFee = 0,
  taxAmount = 0,
  totalAmount
}) {
  const computedItemsTotal =
    itemsTotal !== undefined
      ? Number(itemsTotal)
      : cart.reduce(
          (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
          0
        );

  const computedTotal =
    totalAmount !== undefined
      ? Number(totalAmount)
      : computedItemsTotal + Number(shippingFee || 0) + Number(taxAmount || 0);

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Ստուգեք ձեր պատվերը
      </Typography>

      {cart.length === 0 ? (
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          Զամբյուղը դատարկ է․ ավելացրեք իրեր վերևի պատկերասրահից։
        </Typography>
      ) : (
        <List disablePadding>
          {cart.map((item) => {
            const qty = Number(item.quantity || 1);
            const lineTotal = Number(item.price || 0) * qty;

            return (
              <React.Fragment key={item.id}>
                <ListItem sx={{ py: 1, px: 0 }}>
                  <ListItemText
                    primary={item.title}
                    secondary={`${item.category ? `${item.category} • ` : ''}${formatAMD(item.price)} × ${qty}`}
                  />
                  <Typography sx={{ fontWeight: 700 }}>
                    {formatAMD(lineTotal)}
                  </Typography>
                </ListItem>
                <Divider />
              </React.Fragment>
            );
          })}
        </List>
      )}

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
        <Typography color="text.secondary">Ապրանքների արժեքը</Typography>
        <Typography>{formatAMD(computedItemsTotal)}</Typography>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
        <Typography color="text.secondary">Առաքման վճար</Typography>
        <Typography>{formatAMD(shippingFee)}</Typography>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
        <Typography color="text.secondary">Հարկ</Typography>
        <Typography>{formatAMD(taxAmount)}</Typography>
      </Box>

      <Divider sx={{ my: 2 }} />

      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="h6">Ընդհանուր գումար</Typography>
        <Typography variant="h6" color="primary.main" sx={{ fontWeight: 800 }}>
          {formatAMD(computedTotal)}
        </Typography>
      </Box>
    </Box>
  );
}