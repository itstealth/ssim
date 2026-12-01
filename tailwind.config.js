const colors = require("tailwindcss/colors")

/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: false,
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			screens: {
				'xs': { 'min': '370px' },
				'sx': { 'min': '1367px' },
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			colors: {
				navy:  { DEFAULT:'#6B21A8', light:'#9333ea', deep:'#4A1D6E' },
				gold:  { DEFAULT:'#C9971A', light:'#E8B931', pale:'#FDF8EE' },
				ssred: { DEFAULT:'#C0392B', dark:'#A93226' },
				mist:  '#F4F6FB',
				mainBlue: '#400F60',
				brandPurple: '#400F60',
				'brand-blue': '#1B50EC',
				// Second Home Purple Color Scheme
				purple: {
					DEFAULT: '#6B21A8',
					50: '#FAF5FF',
					100: '#F3E8FF',
					200: '#E9D5FF',
					300: '#D8B4FE',
					400: '#C084FC',
					500: '#A855F7',
					600: '#7C3AED',
					700: '#6B21A8',
					800: '#581C87',
					900: '#4A1D6E',
				},
				// Whites and cool tones for backgrounds
				white: {
					DEFAULT: '#FFFFFF',
					cool: '#F8FAFC',
					grayish: '#F1F5F9',
					bluish: '#EEF4FF',
					warm: '#FFFBF7',
				},
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				chart: {
					'1': 'hsl(var(--chart-1))',
					'2': 'hsl(var(--chart-2))',
					'3': 'hsl(var(--chart-3))',
					'4': 'hsl(var(--chart-4))',
					'5': 'hsl(var(--chart-5))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				sky:    { ...colors.sky, DEFAULT: '#D5E7FF' },
				dark:   '#29355E',
				blue:   { ...colors.blue, DEFAULT: '#1B50EC' },
				red:    { ...colors.red, DEFAULT: '#DC2626' },
				light:  '#f4f8ff',
				gray:   { ...colors.gray, DEFAULT: '#6B7A99' },
				border: '#dde8f8'
			},
			fontFamily: {
				display: ['"Playfair Display"','serif'],
				body:    ['"DM Sans"','sans-serif'],
				playfair: ['Playfair Display', 'serif'],
				dm: ['DM Sans', 'sans-serif'],
			},
			animation: {
				orbit: 'orbit calc(var(--duration)*1s) linear infinite',
				gradient: 'gradient 8s linear infinite',
				marquee: 'marquee var(--duration) infinite linear',
				'marquee-vertical': 'marquee-vertical var(--duration) linear infinite',
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				float: 'float 6s ease-in-out infinite',
				'fade-up': 'fadeUp 0.8s ease-out forwards',
				ticker: 'ticker 32s linear infinite',
				'scroll-logos': 'scroll-logos 22s linear infinite'
			},
			keyframes: {
				orbit: {
					'0%': {
						transform: 'rotate(0deg) translateY(calc(var(--radius) * 1px)) rotate(0deg)'
					},
					'100%': {
						transform: 'rotate(360deg) translateY(calc(var(--radius) * 1px)) rotate(-360deg)'
					}
				},
				gradient: {
					to: {
						backgroundPosition: 'var(--bg-size) 0'
					}
				},
				marquee: {
					from: {
						transform: 'translateX(0)'
					},
					to: {
						transform: 'translateX(calc(-100% - var(--gap)))'
					}
				},
				'marquee-vertical': {
					from: {
						transform: 'translateY(0)'
					},
					to: {
						transform: 'translateY(calc(-100% - var(--gap)))'
					}
				},
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				},
				float: {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-20px)' }
				},
				fadeUp: {
					'0%': { opacity: '0', transform: 'translateY(20px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				ticker: {
					from: { transform: 'translateX(0)' },
					to:   { transform: 'translateX(-50%)' },
				},
				'scroll-logos': {
					from: { transform: 'translateX(0)' },
					to:   { transform: 'translateX(-50%)' },
				}
			},
			rotate: {
				'360': '360deg'
			},
			transitionDelay: {
				'0': '0ms',
				'1': '100ms',
				'2': '200ms',
				'3': '300ms',
				'4': '400ms',
				'5': '500ms',
				'6': '600ms',
				'7': '700ms',
				'8': '800ms',
				'9': '900ms'
			}
		}
	},
	plugins: [],
};

