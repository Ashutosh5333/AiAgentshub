// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";
// import tailwindcss from "@tailwindcss/vite";
// import path from "path";
// import { viteStaticCopy } from "vite-plugin-static-copy";

// export default defineConfig({
//   base: "/voice/", // ✅ REQUIRED for IIS sub-path
//   plugins: [
//     tailwindcss(),
//     react({
//       babel: {
//         plugins: [["babel-plugin-react-compiler"]],
//       },
//     }),
//     viteStaticCopy({
//       targets: [
//         {
//           src: "web.config",
//           dest: "." // ✅ copy directly into dist root
//         }
//       ]
//     })
//   ],
//   resolve: {
//     alias: {
//       "@": path.resolve(__dirname, "src"),
//     },
//   },
// });

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [
    tailwindcss(),
    react({
      babel: {
        plugins: [["babel-plugin-react-compiler"]],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
