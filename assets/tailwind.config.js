// Rebuild after adding new Tailwind classes (run in the site folder):
//   npx tailwindcss@3.4.17 -c assets/tailwind.config.js -o assets/tailwind.css --minify
const cfgs=[{
            theme: {
                extend: {
                    colors: {
                        'warm-beige': '#f5e9da',
                        'warm-brown': '#8b5a2b',
                        'warm-gold': '#d4af37',
                        'cream': '#fdf1d6',
                        'dark-brown': '#5d4037'
                    },
                    fontFamily: {
                        'heading': ['Playfair Display', 'serif'],
                        'body': ['Poppins', 'sans-serif']
                    }
                }
            }
        }];
function merge(a,b){for(const k in b){if(b[k]&&typeof b[k]==="object"&&!Array.isArray(b[k])){a[k]=merge(a[k]||{},b[k])}else a[k]=b[k]}return a}
module.exports=cfgs.reduce(merge,{});
module.exports.content=["./*.html","./*/*.html","./js/**/*.js","./*.js"];
