# Despliegue y publicación — Integra Shop

Sitio estático (HTML, CSS y JavaScript). No necesita servidor de aplicaciones
ni proceso de compilación: se publica tal cual.

## 1. Subir el proyecto a GitHub

```bash
cd IntegraShop_2_0
git init
git add .
git commit -m "Publica el sitio Integra Shop"
git branch -M main
git remote add origin https://github.com/USUARIO/integra-shop.git
git push -u origin main
```

Sube el **contenido** de `IntegraShop_2_0`, no la carpeta dentro de otra:
`index.html` debe quedar en la raíz del repositorio.

## 2. Publicar con GitHub Pages

1. En el repositorio: **Settings → Pages**.
2. En *Source*, elige **Deploy from a branch**.
3. Branch: `main`, carpeta `/ (root)`. Guarda.
4. En uno o dos minutos la URL aparece en la misma pantalla:
   `https://USUARIO.github.io/integra-shop/`

El archivo `.nojekyll` ya está incluido: le indica a GitHub Pages que sirva los
archivos tal cual, sin pasarlos por Jekyll.

## 3. Por qué funciona en Pages y no con doble clic

`componentes.js` descarga el navbar y el pie con `fetch()`. Esa función exige el
protocolo HTTP o HTTPS; con `file://` el navegador la bloquea por seguridad.
GitHub Pages sirve el sitio por HTTPS, así que funciona igual que con Live Server.

Todas las rutas del proyecto son **relativas** (`./` en la raíz y `../` en
`paginas/`), por eso el sitio funciona dentro de un subdirectorio como
`/integra-shop/` sin cambiar una sola línea.

## 4. Alternativas de nube equivalentes

| Servicio | Cómo se publica | Nota |
|---|---|---|
| **GitHub Pages** | Settings → Pages, rama `main` | Gratuito, HTTPS incluido |
| **Netlify** | Conectar el repositorio; *build command* vacío, *publish directory* `/` | Despliegue en cada push |
| **Vercel** | Importar el repositorio; preset *Other* | Despliegue en cada push |
| **Cloudflare Pages** | Conectar el repositorio; sin comando de build | Red de distribución global |

En los cuatro casos no hay comando de compilación: el sitio ya es estático.

## 5. Comprobaciones después de publicar

- [ ] El menú y el pie aparecen en las cinco páginas (si no, falló el `fetch`).
- [ ] La navegación entre páginas funciona con las rutas relativas.
- [ ] El catálogo muestra los seis productos.
- [ ] El carrito conserva los productos al cambiar de página.
- [ ] El formulario valida los campos.
- [ ] La consola del navegador (F12) no muestra errores en rojo.
