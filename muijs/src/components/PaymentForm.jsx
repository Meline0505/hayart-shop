import * as React from 'react';
import {
  Box,
  Typography,
  TextField,
  FormControlLabel,
  Checkbox,
  Divider,
  Radio,
  RadioGroup,
  FormControl,
  FormLabel,
  Paper,
  Stack
} from '@mui/material';

export default function PaymentForm({
  totalAmount = 0,
  formattedTotal,
  paymentMethod = 'card',
  onPaymentMethodChange
}) {
  const [localMethod, setLocalMethod] = React.useState(paymentMethod);
  const method = onPaymentMethodChange ? paymentMethod : localMethod;

  const handleMethodChange = (event) => {
    const nextMethod = event.target.value;
    setLocalMethod(nextMethod);
    if (onPaymentMethodChange) {
      onPaymentMethodChange(nextMethod);
    }
  };

  const displayTotal =
    formattedTotal ?? `${Number(totalAmount || 0).toLocaleString('hy-AM')} ֏`;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography variant="h5">Վճարման տվյալներ</Typography>

      <Typography variant="body2" color="text.secondary">
        Մուտքագրեք ձեր վճարման տվյալները։
      </Typography>

      <Paper
        variant="outlined"
        sx={{
          p: 2,
          borderRadius: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <Typography variant="body2" color="text.secondary">
          Վճարման ենթակա գումար
        </Typography>
        <Typography variant="h6" color="primary.main" sx={{ fontWeight: 700 }}>
          {displayTotal}
        </Typography>
      </Paper>

      <FormControl>
        <FormLabel>Վճարման եղանակ</FormLabel>
        <RadioGroup row value={method} onChange={handleMethodChange}>
          <FormControlLabel value="card" control={<Radio />} label="Բանկային քարտ" />
          <FormControlLabel
            value="cash"
            control={<Radio />}
            label="Կանխիկ (առաքման պահին)"
          />
        </RadioGroup>
      </FormControl>

      {method === 'card' ? (
        <Stack spacing={2}>
          <TextField
            label="Քարտապանի անունը"
            required
            fullWidth
            autoComplete="cc-name"
          />

          <TextField
            label="Բանկային քարտի համար"
            required
            fullWidth
            placeholder="0000 0000 0000 0000"
            autoComplete="cc-number"
          />

          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              label="Գործողության ժամկետը"
              required
              fullWidth
              placeholder="ԱԱ/ՏՏ"
              autoComplete="cc-exp"
            />

            <TextField
              label="Անվտանգության կոդ (CVV)"
              required
              fullWidth
              autoComplete="cc-csc"
            />
          </Box>
        </Stack>
      ) : (
        <Typography variant="body2" color="text.secondary">
          Կվճարեք {displayTotal} առաքիչին՝ պատվերը ստանալիս։
        </Typography>
      )}

      <Divider sx={{ my: 1 }} />

      <FormControlLabel
        control={<Checkbox defaultChecked />}
        label="Վճարման հասցեն նույնն է, ինչ առաքման հասցեն"
      />

      <Typography variant="caption" color="text.secondary">
       
      </Typography>
    </Box>
  );
}