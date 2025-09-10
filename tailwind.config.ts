import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}'
    ],
    theme: {
        extend: {
            colors: {
                brandGreen: '#10b981', // emerald-500
                brandGray: '#666666',
                tableHeader: '#059669', // emerald-600
                tableAlt: '#ecfdf5' // emerald-50
            },
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
            }
        }
    },
    plugins: []
}

export default config
