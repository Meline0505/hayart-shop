import * as React from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  CssBaseline,
  Grid,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Typography
} from '@mui/material';

import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';

import AddressForm from './components/AddressForm';
import Info from './components/Info';
import InfoMobile from './components/InfoMobile';
import PaymentForm from './components/PaymentForm';
import Review from './components/Review';
import SitemarkIcon from './components/SitemarkIcon';
import AppTheme from './theme/AppTheme';
import ColorModeIconDropdown from './theme/ColorModeIconDropdown';
import HandicraftGallery from './components/HandicraftGallery';

const steps = [
  'Առաքման տվյալներ',
  'Վճարման տվյալներ',
  'Պատվերի ամփոփում'
];

const SHIPPING_FEE = 2000; // ֏

function formatAMD(amount) {
  return `${Number(amount || 0).toLocaleString('hy-AM')} ֏`;
}

export default function Checkout(props) {
  const [activeStep, setActiveStep] = React.useState(0);
  const [cart, setCart] = React.useState([]);

  const handleAddToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.id === id
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const itemsTotal = cart.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  const totalItemsCount = cart.reduce(
    (sum, item) => sum + Number(item.quantity || 1),
    0
  );

  const shippingFee = cart.length > 0 && activeStep >= 2 ? SHIPPING_FEE : 0;
  const totalAmount = itemsTotal + shippingFee;
  const formattedTotal = formatAMD(totalAmount);

  const handleNext = () => {
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleNewOrder = () => {
    setCart([]);
    setActiveStep(0);
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return <AddressForm />;
      case 1:
        return (
          <PaymentForm
            totalAmount={totalAmount}
            formattedTotal={formattedTotal}
          />
        );
      case 2:
        return (
          <Review
            cart={cart}
            itemsTotal={itemsTotal}
            shippingFee={shippingFee}
            totalAmount={totalAmount}
          />
        );
      default:
        throw new Error('Անհայտ քայլ');
    }
  };

  return (
    <AppTheme {...props}>
      <CssBaseline enableColorScheme />

      <Box
        sx={{
          minHeight: '100vh',
          backgroundColor: 'background.default',
          color: 'text.primary',
          py: { xs: 3, md: 5 },
          px: { xs: 2, md: 5 }
        }}
      >
        <Box
          sx={{
            maxWidth: 1200,
            mx: 'auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 5,
            pb: 2,
            borderBottom: '2px solid',
            borderColor: 'secondary.main'
          }}
        >
          <Box>
            <Typography
              variant="h4"
              sx={{
                color: 'primary.main',
                fontWeight: 800,
                letterSpacing: 1
              }}
            >
              ՀայԱրտ
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Հայկական ձեռարվեստը՝ քո տանը
            </Typography>
          </Box>

          <ColorModeIconDropdown />
        </Box>

        <Box sx={{ maxWidth: 1200, mx: 'auto', mb: 4 }}>
          <HandicraftGallery
            cart={cart}
            onAddToCart={handleAddToCart}
            onUpdateQuantity={handleUpdateQuantity}
          />
        </Box>

        <Grid container spacing={4} sx={{ maxWidth: 1200, mx: 'auto' }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              sx={{
                backgroundColor: 'background.paper',
                borderRadius: 4,
                p: { xs: 2, md: 4 },
                border: '1px solid',
                borderColor: 'secondary.main'
              }}
            >
              <SitemarkIcon cartCount={totalItemsCount} />

              <Typography
                variant="h5"
                sx={{ mt: 2, mb: 1, color: 'primary.main' }}
              >
                Ձեր ընտրությունը
              </Typography>

              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Յուրաքանչյուր ձեռագործ իր իր մեջ պահում է հայկական
                ավանդույթի մի մասնիկ։
              </Typography>

              <Info
                items={cart}
                shippingFee={shippingFee}
                totalPrice={formattedTotal}
                onUpdateQuantity={handleUpdateQuantity}
              />
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <Box
              sx={{
                backgroundColor: 'background.paper',
                borderRadius: 4,
                p: { xs: 2, md: 4 },
                border: '1px solid',
                borderColor: 'secondary.main'
              }}
            >
              <Typography variant="h5" sx={{ mb: 3, color: 'primary.main' }}>
                Պատվերի ձևակերպում
              </Typography>

              <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
                {steps.map((label) => (
                  <Step key={label}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                ))}
              </Stepper>

              {activeStep === steps.length ? (
                <Stack spacing={2}>
                  <Typography variant="h3">📦</Typography>

                  <Typography variant="h5" color="primary.main">
                    Շնորհակալություն պատվերի համար։
                  </Typography>

                  <Typography color="text.secondary">
                    Ձեր պատվերը ձևակերպված է ({formattedTotal})։ Շնորհակալ
                    ենք, որ ընտրել եք «ՀայԱրտ»-ը և աջակցում եք հայկական
                    ձեռարվեստին։
                  </Typography>

                  <Button
                    variant="contained"
                    onClick={handleNewOrder}
                    sx={{ alignSelf: 'start' }}
                  >
                    Նոր պատվեր
                  </Button>
                </Stack>
              ) : (
                <>
                  {getStepContent(activeStep)}

                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 2,
                      mt: 4
                    }}
                  >
                    <Button
                      startIcon={<ChevronLeftRoundedIcon />}
                      onClick={handleBack}
                      disabled={activeStep === 0}
                      variant="outlined"
                    >
                      Հետ
                    </Button>

                    <Button
                      variant="contained"
                      endIcon={<ChevronRightRoundedIcon />}
                      onClick={handleNext}
                      disabled={cart.length === 0}
                    >
                      {activeStep === steps.length - 1
                        ? 'Հաստատել պատվերը'
                        : 'Շարունակել'}
                    </Button>
                  </Box>
                </>
              )}
            </Box>

            <Card sx={{ display: { xs: 'block', md: 'none' }, mt: 3 }}>
              <CardContent>
                <Typography variant="subtitle1" sx={{ mb: 1 }}>
                  Պատվերի արժեքը
                </Typography>

                <InfoMobile
                  items={cart}
                  shippingFee={shippingFee}
                  totalPrice={formattedTotal}
                />
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ textAlign: 'center', mt: 5 }}
        >
          ՀայԱրտ © Հայկական ձեռարվեստի աշխարհ
        </Typography>
      </Box>
    </AppTheme>
  );
}