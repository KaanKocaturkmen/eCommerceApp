import React from 'react';
import { Box, Container, Typography, IconButton, Divider } from '@mui/material';
import { 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedin,
  FaHeart,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope
} from 'react-icons/fa';

export default function Footer() {
    const contactInfo = [
        {
            icon: <FaMapMarkerAlt style={{ color: 'var(--accent-color)' }} />,
            title: '123 Shopping Street, City, Country',
        },
        {
            icon: <FaPhone style={{ color: 'var(--accent-color)' }} />,
            title: '+1 (555) 123-4567',
        },
        {
            icon: <FaEnvelope style={{ color: 'var(--accent-color)' }} />,
            title: 'info@sharpstore.com',
        }
    ];
    const socialMedia = [
        {
            icon: <FaFacebook />,
            title: 'Facebook',
        },
        {
            icon: <FaTwitter />,
            title: 'Twitter',
        },
        {
            icon: <FaInstagram />,
            title: 'Instagram',
        },
        {
            icon: <FaLinkedin />,
            title: 'Linkedin',
        }
    ];
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'var(--surface-color)',
        borderTop: '1px solid var(--border-color)',
        color: 'var(--text-primary)',
        mt: 'auto'
      }}
    >
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Main Footer Content */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(4, 1fr)'
            },
            gap: 3,
            mb: 3
          }}
        >
          {/* Company Info */}
          <Box>
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 'bold', 
                mb: 2,
                color: 'var(--accent-color)'
              }}
            >
              SharpStore
            </Typography>
            <Typography 
              variant="body2" 
              sx={{ 
                color: 'var(--text-secondary)',
                mb: 2,
                lineHeight: 1.6
              }}
            >
              Your one-stop destination for quality products at amazing prices. 
              We're committed to providing the best shopping experience.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {
                socialMedia.map((social) => (
                  <IconButton
                    key={social.title}
                    sx={{ 
                      color: 'var(--text-secondary)',
                      '&:hover': { color: 'var(--accent-color)' }
                    }}
                  >
                    {social.icon}
                  </IconButton>
                ))
              }
            </Box>
          </Box>

          {/* Quick Links */}
          <Box>
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 'bold', 
                mb: 2,
                color: 'var(--text-primary)'
              }}
            >
              Quick Links
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {['Home', 'Products', 'About Us', 'Contact'].map((link) => (
                <Typography
                  key={link}
                  variant="body2"
                  sx={{
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                    '&:hover': { 
                      color: 'var(--accent-color)',
                      textDecoration: 'underline'
                    }
                  }}
                >
                  {link}
                </Typography>
              ))}
            </Box>
          </Box>

          {/* Customer Service */}
          <Box>
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 'bold', 
                mb: 2,
                color: 'var(--text-primary)'
              }}
            >
              Customer Service
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {['Help Center', 'Shipping Info', 'Returns', 'Size Guide'].map((service) => (
                <Typography
                  key={service}
                  variant="body2"
                  sx={{
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                    '&:hover': { 
                      color: 'var(--accent-color)',
                      textDecoration: 'underline'
                    }
                  }}
                >
                  {service}
                </Typography>
              ))}
            </Box>
          </Box>

          {/* Contact Info */}
          <Box>
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 'bold', 
                mb: 2,
                color: 'var(--text-primary)'
              }}
            >
              Contact Info
            </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
               {
                contactInfo.map((contact) => (
                    <Box key={contact.title}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            {contact.icon}
                            <Typography variant="body2" sx={{ color: 'var(--text-secondary)' }}>{contact.title}</Typography>
                        </Box>
                    </Box>
                ))
                }
            </Box>
          </Box>
        </Box>

        <Divider sx={{ borderColor: 'var(--border-color)', my: 3 }} />

        {/* Bottom Footer */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2
          }}
        >
          <Typography 
            variant="body2" 
            sx={{ 
              color: 'var(--text-secondary)',
              textAlign: { xs: 'center', sm: 'left' }
            }}
          >
            © 2024 SharpStore. All rights reserved.
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography 
              variant="body2" 
              sx={{ color: 'var(--text-secondary)' }}
            >
              Made with
            </Typography>
            <FaHeart 
              style={{ 
                color: 'var(--accent-color)', 
                fontSize: '12px' 
              }} 
            />
            <Typography 
              variant="body2" 
              sx={{ color: 'var(--text-secondary)' }}
            >
              by SharpStore Team
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
