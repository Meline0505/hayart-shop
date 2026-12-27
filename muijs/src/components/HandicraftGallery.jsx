import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import ImageListItemBar from '@mui/material/ImageListItemBar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFlip, Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-flip';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const itemData = [
  {
    id: 'cat-clay',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkbVp7MM0KXfB8YcAbndgcti73tjLQbAcuzV6hG8LraA&s=10',
    title: 'Կավե իրեր',
    author: 'Հայկական ձեռարվեստ',
    startingPrice: 12000
  },
  {
    id: 'cat-jewelry',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrDkfjVSLq9AoJAixAbi8uhmksuX1FBX5FT2E6n5Ue7g&s',
    title: 'Ձեռագործ զարդեր',
    author: 'Յուրահատուկ ոճ',
    startingPrice: 18500
  },
  {
    id: 'cat-carpets',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7UHLeBrvxbtzNffBzspQTu1FWuy4jOEW2QCbM-7DBBQ&s=10',
    title: 'Գորգեր',
    author: 'Ավանդույթ և գեղեցկություն',
    startingPrice: 65000
  },
  {
    id: 'cat-wood',
    img: '9d55fead-8591-47d5-98c9-cc76e958a19a.webp',
    title: 'Փայտե իրեր',
    author: 'Բնական նյութեր',
    startingPrice: 15000
  },
  {
    id: 'cat-art',
    img: '0a6cff5e-303b-45c2-8746-4d2f5973a125.png',
    title: 'Արվեստ',
    author: 'Գույների ներդաշնակություն',
    startingPrice: 32000
  },
  {
    id: 'cat-gifts',
    img: '2d189161-b9a8-4387-951d-c5e85ca41bbb.png',
    title: 'Նվերներ',
    author: 'Սիրով՝ ձեռագործ',
    startingPrice: 4500
  },
  {
    id: 'cat-taraz',
    img: 'e2837fd0-62ff-4ccc-ba43-e861916d3f33.png',
    title: 'Տարազներ',
    author: 'Հայկական շունչ',
    startingPrice: 48000
  },
  {
    id: 'cat-wine',
    img: '29f525bf-164a-4b38-824a-4761ff8b7191.webp',
    title: 'Գինիներ',
    author: 'Հայկական համ և բույր',
    startingPrice: 14000
  }
];

const categoryImages = {
  'Կավե իրեր': [
    {
      id: 'clay-1',
      title: 'Կավե սափոր',
      price: 12000,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQujbQA4l3F9QPL_T6I6_WTleMEvU7qkg2010x1tjuvxg&s=10'
    },
    {
      id: 'clay-2',
      title: 'Ձեռագործ սպասք',
      price: 14500,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLG323lGrlPkvNT8CEKMCNY1xA8t4gS3Zpg87szRNLsQ&s=10'
    },
    {
      id: 'clay-3',
      title: 'Կավե հավաքածու',
      price: 16000,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvL-bqwOsS7FdUUfHcDyj3D-Yav_H8dzadFNyEsDJOZw&s=10'
    },
    {
      id: 'clay-4',
      title: 'Դեկորատիվ ափսե',
      price: 19500,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqq2iXTy9OVwN_YNvq_XfG3f1DHL24iWF4BfyXHheWidJYo06KzBAsx0Y&s=10'
    }
  ],
  'Ձեռագործ զարդեր': [
    {
      id: 'jewelry-1',
      title: 'Մատանի " Երևան"',
      price: 22000,
      img: 'https://armroot.com/storage/products/01M1RTT2GH2EV5CT3TNW70QZ67.png'
    },
    {
      id: 'jewelry-2',
      title: 'Հավաքածու "Արև"',
      price: 18500,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlOmVszWtAVBuDoybm8lA-LhIHy1GaJj3cacseVWy4EA&s=10'
    },
    {
      id: 'jewelry-3',
      title: 'Ձեռագործ արծաթյա ականջօղ',
      price: 26000,
      img: 'https://www.ishhaara.com/cdn/shop/files/ishhaara-german-silver-oxidized-drop-tribal-long-earrings-67831343100152.jpg?v=1728562274&width=1445'
    },
    {
      id: 'jewelry-4',
      title: 'Ականջօղեր "Արարատ"',
      price: 21000,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3_VjnunKuSJ-lj7H9KY2a3WrlswYuAWR7_yPNlar70Q&s=10'
    },
    {
      id: 'jewelry-5',
      title: 'Խաչ «Անի»',
      price: 34000,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkLm8w7Uf2RYo9bPJPZq90QFqhhJF8fo0oRVoW8GKKpQ&s=10'
    }
  ],
  'Գորգեր': [
    {
      id: 'carpet-1',
      title: '«Թագ» ձեռագործ գորգ',
      price: 85000,
      img: 'https://artsakhcarpet.com/media/product_images/Traditional%20Armenian%20handmade%20rug%3A%20Tag%20gorg%20/Crown_carpet-bc1d2494-263f-_OXafYYV.webp'
    },
    {
      id: 'carpet-2',
      title: 'Ավանդական հայկական կարպետ',
      price: 65000,
      img: 'https://machanents.com/media/product/RGSO0350-3.jpg'
    },
    {
      id: 'carpet-3',
      title: 'Նախշազարդ  գորգ',
      price: 78000,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeEslkQYk-l8t9z72KwjgCN5MITj08vayr03thrg7_-g&s=10'
    },
    {
      id: 'carpet-4',
      title: '«Աստղահավք» ձեռագործ գորգ',
      price: 92000,
      img: 'https://artsakhcarpet.com/media/product_images/Astgh_Havk_handmade_rug-d623a6c8-dd34-4482-ade7-61f545ac6b44.webp'
    }
  ],
  'Փայտե իրեր': [
    {
      id: 'wood-1',
      title: 'Հայկական դուդուկ',
      price: 20000,
      img: 'https://www.notemote.am/wp-content/uploads/2026/09/ChatGPT-Image-Sep-20-2026-03_01_50-PM.png'
    },
    {
      id: 'wood-1',
      title: 'Փայտե հուշանվեր «Արարատ»',
      price: 15000,
      img: 'https://www.notemote.am/wp-content/uploads/2026/08/ChatGPT-Image-Aug-20-2026-04_37_19-PM.png'
    },
    {
      id: 'wood-2',
      title: '"Խաչելություն"',
      price: 17500,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVxTc07pav43841LXNAzCFckhHw0k6fzkOpYMgaKOubw&s=10'
    },
    {
      id: 'wood-3',
      title: '"Կենաց ծառ"',
      price: 42000,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQwNlgjRK0iTgbThW0W2hh19WsPT5gEQpwmaczKXruBw&s=10'
    },
    {
      id: 'wood-4',
      title: 'Դեկորատիվ նուռ՝ 3 չափսով',
      price: 19000,
      img: 'https://www.notemote.am/wp-content/uploads/2026/08/7468F176-73D8-4776-A3AF-C67CF5D14B59.jpeg'
    }
  ],
  'Արվեստ': [
    {
      id: 'art-1',
      title: ' «Երևանը»',
      price: 45000,
      img: 'https://i.etsystatic.com/64404366/r/il/e57958/8726394657/il_600x600.8726394657_spyl.jpg'
    },
    {
      id: 'art-2',
      title: '«Իմ հայրենիքը»',
      price: 32000,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc6dlx47FgVEK7o0RVxd9w04UOTBAgz7ixWR_9EC2BpSfSBQbvCoMYjrg&s=10'
    },
    {
      id: 'art-3',
      title: '«ԵՍ և ՆԱ»',
      price: 38000,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq9KtafKeo7n0pcVzBya6TPHsb1YpWVZqk3KjKmR8vtw&s=10'
    },
    {
      id: 'art-4',
      title: '«Երեկոյան մարդիկ»',
      price: 55000,
      img: 'https://armenianart.am/wp-content/uploads/2024/10/after-the-rain-oil-painting-by-knkush-yesoyan-1c-500x667.webp'
    },
    {
      id: 'art-5',
      title: '«ՍԵՐևանը»',
      price: 40000,
      img: 'https://i.etsystatic.com/46868703/r/il/9c4acf/8223045632/il_600x600.8223045632_jqyl.jpg'
    }
  ],
  'Նվերներ': [
    {
      id: 'gift-1',
      title: 'Մագնիս «Հայկական լավաշ» ',
      price: 4500,
      img: 'https://www.notemote.am/wp-content/uploads/2026/12/haykakan-lavash-magnis-dzerqov-nkarvats.jpg'
    },
    {
      id: 'gift-1',
      title: 'Մագնիս «Գեղարդի գաթա» ',
      price: 5500,
      img: 'https://www.notemote.am/wp-content/uploads/2026/12/geghardi-gata-magnis-dzerqov-nkarvats.jpg'
    },
    {
      id: 'gift-1',
      title: '«Հայ մեծեր» մուգ շոկոլադ՝ նուշով',
      price: 8500,
      img: 'https://www.notemote.am/wp-content/uploads/2026/09/ChatGPT-Image-Sep-3-2026-02_50_34-PM.png'
    },
    {
      id: 'gift-1',
      title: 'Տոնական նվեր-տուփ',
      price: 16500,
      img: 'https://static.4u.am/origin/product/1024/GwGIPHWXyTaC8hyb.jpg'
    },
    {
      id: 'gift-2',
      title: 'Հայկական նվերների հավաքածու',
      price: 24000,
      img: 'https://hyggeart.am/_next/image?url=https%3A%2F%2Fhyggeart.am%2Fstorage%2Fv1%2Fobject%2Fpublic%2Fproduct-images%2F1787745623802-44.jpg&w=3840&q=75'
    },
    {
      id: 'gift-3',
      title: '<<Մեղրաբույր>>',
      price: 9500,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzObVYPNhu5Q7EgdvJXEf6syNiIsNZvae4GPU5V7NFNQ&s=10'
    },
    {
      id: 'gift-4',
      title: 'Ամանորյա մոմերի հավաքածու',
      price: 18000,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2nM7KOsj32koiax1D0Eytzzcf8xvahWTMGThxyTK0rw&s=10'
    },
    {
      id: 'gift-5',
      title: 'Hrashq Tea բնական թեյերի և չրերի հավաքածու',
      price: 7000,
      img: 'https://www.notemote.am/wp-content/uploads/2026/09/ChatGPT-Image-Sep-3-2026-01_03_33-PM-600x600.png'
    },
    {
      id: 'gift-5',
      title: 'Թեյի և սուրճի հավաքածու',
      price: 13500,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXV1F_ZgMgjcGq_K4BWJsIeBKF_aObz1B7WKmapSf4Qw&s=10'
    },
    {
      id: 'gift-6',
      title: 'Արևահամ չրեր',
      price: 21500,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReEQlRwdzpqhv6-FSu4sGLcV6YHKU39pe5fN853LeuDQ&s=10'
    },
    {
      id: 'gift-7',
      title: 'Քաղցրահամ չրերի հավաքածու',
      price: 29000,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3nryj2m9DZju3sgZZdf0HCgWVHdbKNq_F20VIO5CMcw&s=10'
    }
  ],
  'Տարազներ': [
    {
      id: 'taraz-1',
      title: 'Սյունիք-Արցախյան ազգային տարազ',
      price: 58000,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLQ3gbdBxOwkyYOQQyO27udopNArD23U47uoowAynj4KJiOoejVzoJdlQ&s=10'
    },
    {
      id: 'taraz-2',
      title: 'Հարսանեկան տարազ',
      price: 48000,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeKm_8b8a_9w5N2vJoRLLPSooR_3aUfqCNCyROnNkp4w&s=10'
    },
    {
      id: 'taraz-3',
      title: 'Ընտանեկան տարազներ',
      price: 64000,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRD9N09QGE1y660_Jg43pQ80E8VXZfiqviaN2NjBWASZp5tvLSmo3Q3MLo&s=10'
    },
    {
      id: 'taraz-4',
      title: 'Ժամանակակից լուծումներ',
      price: 52000,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgso3riuzxucrOIE5MpKwqqMW4fNrZOfAFw2YgWe5MrQ&s=10'
    },
    {
      id: 'taraz-5',
      title: 'Նոր շունչ',
      price: 48000,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdstLSjCCKD_tYC340R-ru0SMqEIEEJcCxCyIgKoh2uw&s=10'
    },
    {
      id: 'taraz-6',
      title: 'Մանկական հավաքածու',
      price: 60000,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5EqmQg1wGQl5qNTqwoQG8NZC0YLbBng1sQYtrPD2KpA&s=10'
    }
  ],
  'Գինիներ': [
    {
      id: 'wine-1',
      title: 'Մեհրաբյան գինի',
      price: 20000,
      img: '/mehrapyan-wine.png'
    },
    {
      id: 'wine-2',
      title: 'Կիսաքաղցր գինի',
      price: 16500,
      img: '020b1832-1121-45ec-958a-dabd59461f2f.webp'
    },
    {
      id: 'wine-3',
      title: 'Հնեցված կարմիր գինի',
      price: 22000,
      img: '84a31496-047f-4532-b389-4eb45dcc106e.webp'
    },
    {
      id: 'wine-4',
      title: ' Անապակ գինի',
      price: 19000,
      img: 'ca88a2f0-7b1e-4e91-9249-e6b360a65f43.webp'
    }
  ]
};

function formatAMD(amount) {
  return `${Number(amount || 0).toLocaleString('hy-AM')} ֏`;
}

export default function HandicraftGallery({
  cart = [],
  onAddToCart,
  onUpdateQuantity
}) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const isMedium = useMediaQuery(theme.breakpoints.between('md', 'lg'));

  const cols = isMobile ? 1 : isTablet ? 2 : isMedium ? 3 : 4;
  const gap = isMobile ? 12 : 18;

  const [activeCategory, setActiveCategory] = React.useState(null);
  const [localCart, setLocalCart] = React.useState([]);
  const [zoomedImage, setZoomedImage] = React.useState(null);

  const activeCart = onAddToCart ? cart : localCart;

  const handleAdd = (slide) => {
    const product = {
      id: slide.id,
      title: slide.title,
      price: slide.price,
      image: slide.img,
      category: activeCategory
    };

    if (onAddToCart) {
      onAddToCart(product);
      return;
    }

    setLocalCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleQuantityChange = (id, delta) => {
    if (onUpdateQuantity) {
      onUpdateQuantity(id, delta);
      return;
    }

    setLocalCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const getQuantity = (id) => {
    const found = activeCart.find((item) => item.id === id);
    return found ? found.quantity : 0;
  };

  const renderZoomDialog = () => (
    <Dialog
      open={Boolean(zoomedImage)}
      onClose={() => setZoomedImage(null)}
      fullScreen={isMobile}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          backgroundColor: 'background.paper',
          borderRadius: isMobile ? 0 : 3,
          overflow: 'hidden',
          position: 'relative',
          '@media (max-width:600px)': {
            m: 0
          }
        }
      }}
    >
      <IconButton
        onClick={() => setZoomedImage(null)}
        aria-label="Փակել"
        sx={{
          position: 'absolute',
          top: 10,
          right: 10,
          zIndex: 2,
          backgroundColor: 'rgba(0, 0, 0, 0.55)',
          color: '#fff',
          '&:hover': {
            backgroundColor: 'rgba(0, 0, 0, 0.8)'
          }
        }}
      >
        <CloseRoundedIcon />
      </IconButton>

      {zoomedImage && (
        <Box
          sx={{
            p: { xs: 1.5, sm: 2.5 },
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
            height: isMobile ? '100%' : 'auto',
            justifyContent: isMobile ? 'space-between' : 'center'
          }}
        >
          <Box
            sx={{
              width: '100%',
              backgroundColor: 'background.default',
              borderRadius: 2,
              p: 1,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flex: isMobile ? 1 : 'unset'
            }}
          >
            <img
              src={zoomedImage.img}
              alt={zoomedImage.title}
              style={{
                maxWidth: '100%',
                maxHeight: isMobile ? '68vh' : '72vh',
                objectFit: 'contain',
                display: 'block',
                borderRadius: 8
              }}
            />
          </Box>

          <Box
            sx={{
              width: '100%',
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-between',
              alignItems: { xs: 'stretch', sm: 'center' },
              gap: 1.5
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                fontSize: { xs: '1rem', sm: '1.25rem' }
              }}
            >
              {zoomedImage.title} — {formatAMD(zoomedImage.price)}
            </Typography>

            {zoomedImage.id &&
              (getQuantity(zoomedImage.id) === 0 ? (
                <Button
                  variant="contained"
                  fullWidth={isMobile}
                  onClick={() => handleAdd(zoomedImage)}
                >
                  Ավելացնել զամբյուղ
                </Button>
              ) : (
                <Stack direction="row" spacing={1} alignItems="center">
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => handleQuantityChange(zoomedImage.id, -1)}
                  >
                    -
                  </Button>
                  <Typography
                    sx={{ fontWeight: 700, minWidth: 24, textAlign: 'center' }}
                  >
                    {getQuantity(zoomedImage.id)}
                  </Typography>
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => handleQuantityChange(zoomedImage.id, 1)}
                  >
                    +
                  </Button>
                </Stack>
              ))}
          </Box>
        </Box>
      )}
    </Dialog>
  );

  if (activeCategory) {
    const slides = categoryImages[activeCategory] || [];

    return (
      <Box sx={{ width: '100%', mt: { xs: 2, sm: 4 }, px: { xs: 0.5, sm: 0 } }}>
        <Button
          variant="outlined"
          onClick={() => setActiveCategory(null)}
          sx={{ mb: 2 }}
        >
          ← Հետ
        </Button>

        <Typography
          variant="h5"
          sx={{
            color: 'primary.main',
            fontWeight: 800,
            mb: { xs: 2, sm: 3 },
            fontSize: { xs: '1.25rem', sm: '1.5rem' }
          }}
        >
          {activeCategory}
        </Typography>

        {slides.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            Այս բաժնում դեռ նկարներ ավելացված չեն։
          </Typography>
        ) : (
          <Box
            sx={{
              maxWidth: { xs: '100%', sm: 520 },
              mx: 'auto',
              '& .swiper-button-next, & .swiper-button-prev': {
                color: 'primary.main',
                transform: isMobile ? 'scale(0.7)' : 'scale(1)'
              }
            }}
          >
            <Swiper
              effect="flip"
              grabCursor={true}
              pagination={{ clickable: true }}
              navigation={true}
              modules={[EffectFlip, Pagination, Navigation]}
              className="mySwiper"
            >
              {slides.map((slide, index) => {
                const qty = getQuantity(slide.id);

                return (
                  <SwiperSlide key={`${slide.id}-${index}`}>
                    <Box
                      sx={{
                        backgroundColor: 'background.paper',
                        borderRadius: 3,
                        overflow: 'hidden',
                        border: '1px solid',
                        borderColor: 'secondary.main'
                      }}
                    >
                      <Box
                        onClick={() => setZoomedImage(slide)}
                        sx={{
                          width: '100%',
                          height: { xs: 230, sm: 280, md: 320 },
                          backgroundColor: 'background.default',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          p: 1
                        }}
                      >
                        <img
                          src={slide.img}
                          alt={slide.title || `${activeCategory} ${index + 1}`}
                          style={{
                            maxWidth: '100%',
                            maxHeight: '100%',
                            objectFit: 'contain',
                            display: 'block'
                          }}
                        />
                      </Box>

                      <Box
                        sx={{
                          p: { xs: 1.75, sm: 2.5 },
                          display: 'flex',
                          flexDirection: { xs: 'column', sm: 'row' },
                          justifyContent: 'space-between',
                          alignItems: { xs: 'stretch', sm: 'center' },
                          gap: 1.5
                        }}
                      >
                        <Box>
                          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                            {slide.title}
                          </Typography>
                          <Typography
                            variant="h6"
                            color="primary.main"
                            sx={{ fontWeight: 800 }}
                          >
                            {formatAMD(slide.price)}
                          </Typography>
                        </Box>

                        {qty === 0 ? (
                          <Button
                            variant="contained"
                            fullWidth={isMobile}
                            onClick={() => handleAdd(slide)}
                          >
                            Ավելացնել զամբյուղ
                          </Button>
                        ) : (
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={() => handleQuantityChange(slide.id, -1)}
                            >
                              -
                            </Button>
                            <Typography
                              sx={{ fontWeight: 700, minWidth: 24, textAlign: 'center' }}
                            >
                              {qty}
                            </Typography>
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={() => handleQuantityChange(slide.id, 1)}
                            >
                              +
                            </Button>
                          </Stack>
                        )}
                      </Box>
                    </Box>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </Box>
        )}

        {renderZoomDialog()}
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%', mt: { xs: 2, sm: 4 } }}>
      <Typography
        variant="h5"
        sx={{
          color: 'primary.main',
          fontWeight: 800,
          mb: 1,
          fontSize: { xs: '1.25rem', sm: '1.5rem' }
        }}
      >
        Բացահայտիր հայկական ձեռարվեստը
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Յուրաքանչյուր իր պատմում է իր պատմությունը։
      </Typography>

      <ImageList sx={{ width: '100%', height: 'auto', m: 0 }} cols={cols} gap={gap}>
        {itemData.map((item) => (
          <ImageListItem
            key={item.id}
            onClick={() => setActiveCategory(item.title)}
            sx={{
              overflow: 'hidden',
              borderRadius: 2,
              border: '1px solid',
              borderColor: 'secondary.main',
              cursor: 'pointer'
            }}
          >
            <Box
              sx={{
                width: '100%',
                height: { xs: 170, sm: 185 },
                backgroundColor: 'background.default',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: 0.75
              }}
            >
              <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                style={{
                  maxWidth: '100%',
                  maxHeight: '100%',
                  objectFit: 'contain',
                  display: 'block'
                }}
              />
            </Box>

            <ImageListItemBar
              title={item.title}
              subtitle={
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  justifyContent="space-between"
                  alignItems={{ xs: 'flex-start', sm: 'center' }}
                  spacing={0.5}
                  sx={{ mt: 0.5 }}
                >
                  <Typography variant="caption" color="text.secondary">
                    {item.author}
                  </Typography>
                  <Chip
                    size="small"
                    label={`սկսած ${formatAMD(item.startingPrice)}`}
                    color="primary"
                    variant="outlined"
                  />
                </Stack>
              }
              position="below"
              sx={{
                color: 'text.primary',
                '& .MuiImageListItemBar-title': {
                  fontWeight: 700
                }
              }}
            />
          </ImageListItem>
        ))}
      </ImageList>

      {renderZoomDialog()}
    </Box>
  );
}