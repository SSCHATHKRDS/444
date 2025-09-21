# Chat Terminal

Proyecto completo con:
- Login, registro y verificación por email.
- Perfil de usuario.
- Chat global en tiempo real (Firestore).
- Cambio de tema: Verde consola, Ámbar retro, Azul neón.

## 🚀 Despliegue
1. Configura `firebase-config.js` con tus credenciales de Firebase.
2. Sube el repo a GitHub y activa GitHub Pages.
3. Opcional: despliega también en Firebase Hosting con `firebase deploy`.

## 🔒 Reglas Firestore recomendadas
```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /globalMessages/{doc} {
      allow read: if true;
      allow create: if request.auth != null && request.resource.data.text is string && request.resource.data.text.size() < 500;
    }
    match /rooms/{roomId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow delete: if request.auth != null && resource.data.ownerUid == request.auth.uid;
    }
    match /rooms/{roomId}/messages/{msg} {
      allow read: if true;
      allow create: if request.auth != null && request.resource.data.text is string && request.resource.data.text.size() < 500;
    }
    match /usernames/{id} {
      allow read: if true;
      allow create: if request.auth != null;
    }
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```
