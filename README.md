# Kárdex Académico USFQ (demo)

Réplica estática del kárdex académico de la USFQ. No es un transcript oficial y no se conecta a Banner ni a ningún sistema de la universidad.

## Correr en local

```bash
npm install && npm run dev
```

La app queda en `http://localhost:5173`.

## Desplegar en Vercel

1. Subí este repositorio a GitHub.
2. En [vercel.com](https://vercel.com), importá el repositorio.
3. Dejá el comando de build en `npm run build` y el directorio de salida en `dist`.
4. Deploy. Vercel asigna una URL gratuita `*.vercel.app`.

`vercel.json` reescribe las rutas del cliente a `index.html`, así `/login` y `/kardex` funcionan al recargar.

## Credenciales demo

- Email: `eimy.manya@estud.usfq.edu.ec`
- Password: `123456`

El correo tiene que terminar en `@estud.usfq.edu.ec` y la contraseña debe tener al menos 6 caracteres.

## Aviso

Esta es una demo académica no oficial. Los datos salen de `reference.html` y de las capturas curriculares incluidas en el proyecto. No reemplaza el kárdex institucional.
