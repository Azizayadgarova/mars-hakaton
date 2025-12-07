/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
    theme: {
        extend: {
            colors: {
                brand: "#3aa8ff",
                accent: "#2ea0ff",
                line: "#e5e7eb",
                muted: "#6b7280",
                banner: "#f8fbff",
            },
            boxShadow: {
                soft: "0 2px 8px rgba(15,23,42,.08)",
            },
            borderRadius: {
                xl2: "1rem",
            }
        },
    },
    
    plugins: [],
}

