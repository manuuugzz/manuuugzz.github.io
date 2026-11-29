# manuuugzz.github.io

Portfolio personal de Manu. Se publica en **https://manuuugzz.github.io**.

## Estado

En arranque. El contenido (a qué se dedica, bio, proyectos, redes y contacto) y el diseño se definen en las próximas fases.

## Decisiones

- **GitHub Pages con un repositorio de usuario** (`<usuario>.github.io`): la web queda en la raíz de la dirección. `manugzz.github.io` no era posible porque ese usuario de GitHub es de otra persona. Si más adelante se compra un dominio propio, se conecta sin rehacer nada.
- **El repositorio es de la cuenta de Manu** (`manuuugzz`). Jorge (`j-gonzalezf`) trabaja como colaborador con su propia cuenta: nadie usa las credenciales de otro para programar.
- **Web estática, sin formulario:** el contacto será por correo y redes. No hace falta servidor ni se guardan datos personales.
- **Ramas:** `main` es lo publicado (cada push despliega con GitHub Actions); `develop` es donde se trabaja.

## Stack y por qué

- **Astro 7, salida estática.** GitHub Pages solo sirve archivos estáticos, y eso es justo lo que genera Astro al compilar. Coste: 0 €. Se usa en lugar de HTML a mano por tres motivos: componentes sin repetir código, textos y cifras en archivos de datos, y la versión en inglés prevista se podrá añadir sin duplicar páginas.
- **React solo donde haga falta** (islas): por ahora, la firma del pie. Viene de `C:\dev\_jefe`, la colección de componentes de Jorge.
- **Despliegue:** `.github/workflows/deploy.yml`, el flujo oficial de Astro. Cada push a `main` compila y publica.

## Uso

```bash
pnpm install
pnpm dev       # localhost:4321
pnpm check     # tipos
pnpm build     # web estática en dist/
```

## Colores

Provisionales: base casi negra y acento azul (`--brand-accent` en `src/styles/global.css`), guiño a su 🦈💙. La paleta definitiva se elegirá con Manu.
