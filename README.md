# Restaurante desamor con reservas

Aplicación web del restaurante temático "Corazón Roto", construida con React + Vite.

## Desarrollo local

1. Instala dependencias:

```bash
npm install
```

2. Crea tu archivo de entorno:

```bash
cp .env.example .env.local
```

3. Completa las variables de Firebase en `.env.local`.

4. Inicia el proyecto:

```bash
npm run dev
```

## Firebase

La autenticación de clientes usa Firebase Auth y guarda el perfil del usuario en Firestore (`users/{uid}`).

La cuenta admin demo sigue disponible localmente:

- `admin@corazonroto.com`
- `admin123`

## Hosting

El repo ya incluye:

- `firebase.json` para SPA en Firebase Hosting
- `.firebaserc` apuntando al proyecto `corazon-roto-b75a5`
- `.github/workflows/firebase-hosting.yml` para desplegar en cada push a `main`

### Secrets necesarios en GitHub

Configura estos secretos en tu repositorio:

- `FIREBASE_SERVICE_ACCOUNT_CORAZON_ROTO_B75A5`
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`

## Dominio propio

Una vez tu app esté publicada en Firebase Hosting, conecta tu dominio desde la consola de Firebase en `Hosting > Add custom domain` y sigue los registros DNS que te entregue Firebase.
