import { createTheme, rem, alpha } from '@mantine/core';

// Volt/Lime Spectrum
const neonAccent = [
    '#f5fcda',
    '#eaf9b0',
    '#dff685',
    '#d4f35b',
    '#c9f030',
    '#b9f830', // Primary Volt
    '#91cc18',
    '#6fa00c',
    '#4e7304',
    '#2d4600',
];

export const theme = createTheme({
    primaryColor: 'neon',
    colors: {
        // We really only use neon and dark, but define gray to be safe
        neon: neonAccent,
        gray: [
            '#f8f9fa',
            '#f1f3f5',
            '#e9ecef',
            '#dee2e6',
            '#ced4da',
            '#adb5bd',
            '#868e96',
            '#495057',
            '#343a40',
            '#212529',
        ],
        dark: [
            '#C1C2C5',
            '#A6A7AB',
            '#909296',
            '#5C5F66',
            '#373A40',
            '#2C2E33',
            '#25262B',
            '#1A1D1E', // Darker slate
            '#121415',
            '#050605', // Deep matte black
        ],
    },
    fontFamily: 'Rajdhani, sans-serif',
    fontFamilyMonospace: 'IBM Plex Mono, monospace',
    headings: {
        fontFamily: 'Rajdhani, sans-serif',
        fontWeight: 700,
    },
    defaultRadius: 'md', // Professional rounded look

    components: {
        Card: {
            defaultProps: {
                radius: 'lg',
                withBorder: false, // We handle border in CSS
            },
            styles: (theme) => ({
                root: {
                    backgroundColor: alpha(theme.colors.dark[9], 0.7),
                    backdropFilter: 'blur(12px)',
                    color: theme.colors.gray[1],
                },
            }),
        },
        Button: {
            defaultProps: {
                radius: 'md',
                variant: 'filled',
            },
            styles: (theme) => ({
                root: {
                    fontFamily: 'IBM Plex Mono, monospace',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                        transform: 'translateY(-1px)',
                        boxShadow: `0 4px 12px ${alpha(theme.colors.neon[5], 0.3)}`,
                    },
                },
            }),
        },
        Badge: {
            defaultProps: {
                radius: 'sm',
                variant: 'light',
            },
            styles: {
                root: {
                    fontFamily: 'IBM Plex Mono, monospace',
                    fontWeight: 600,
                    letterSpacing: '0.5px',
                }
            }
        }
    },
});
