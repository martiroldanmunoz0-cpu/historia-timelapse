# Conectar el panel con YouTube (una sola vez, ~30 min)

> ⚠️ **Nunca pegues el secreto del cliente, el refresh token ni el token de GitHub en el chat.**
> Van solo en los *Secrets* de GitHub (paso 4) y en el panel (paso 5).

Hecho ya: repo público + panel en https://martiroldanmunoz0-cpu.github.io/historia-timelapse/ (GitHub Pages).

## 1. Crear el canal
YouTube → tu foto → **Configuración → Añadir o gestionar tus canales → Crear un canal** (cuenta de marca).
Nombre **The Ledger of Ages**, idioma inglés. Verifica por teléfono: https://www.youtube.com/verify

## 2. Credenciales de Google (ID y secreto del cliente)
**Atajo:** si ya tienes el proyecto de Google Cloud del canal de clipping, reutiliza ese mismo ID y secreto
y salta al paso 3 (el refresh token es lo que elige el canal).
1. https://console.cloud.google.com → **Nuevo proyecto** `the-ledger-of-ages`.
2. **APIs y servicios → Biblioteca → YouTube Data API v3 → Habilitar**.
3. **Google Auth Platform / Pantalla de consentimiento**: tipo **Externo**, nombre "The Ledger of Ages Publisher", tu email.
   Página principal, privacidad y términos: `https://martiroldanmunoz0-cpu.github.io/historia-timelapse/`,
   `…/privacidad.html`, `…/terminos.html`. **Público → Publicar app** (si se queda en *Prueba*, el permiso caduca a los 7 días).
4. **Clientes → Crear cliente → Aplicación web** → URI de redireccionamiento autorizado:
   `https://developers.google.com/oauthplayground` → guarda el **ID de cliente** y el **secreto**.

## 3. Refresh token (el permiso para TU canal nuevo)
1. https://developers.google.com/oauthplayground → ⚙️ → **Use your own OAuth credentials** → pega ID y secreto.
2. Abajo a la izquierda, en *Input your own scopes*, pega y pulsa **Authorize APIs**:
   `https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube`
3. Elige tu cuenta → **elige el canal The Ledger of Ages** → "app no verificada" → *Configuración avanzada → Ir a…* → Permitir.
4. **Exchange authorization code for tokens** → copia el **Refresh token**.

## 4. Guardar los 3 secretos en GitHub
https://github.com/martiroldanmunoz0-cpu/historia-timelapse/settings/secrets/actions/new → uno por fila:

| Name | Secret |
|---|---|
| `YT_CLIENT_ID` | ID de cliente |
| `YT_CLIENT_SECRET` | Secreto del cliente |
| `YT_REFRESH_TOKEN` | Refresh token |

## 5. Token de GitHub para el panel
El panel usa un token guardado solo en tu navegador. **El de clipping no sirve** (está limitado a ese repo):
https://github.com/settings/personal-access-tokens/new → *Repository access: Only select repositories* → `historia-timelapse`
→ *Permissions*: **Actions: Read and write**, **Contents: Read and write** → *Generate*.
En el panel: **⚙︎ Conectar** → pégalo. (O edita el token de clipping y añádele este repo.)

## 6. Prueba de conexión
GitHub → **Actions → «Diagnóstico del canal» → Run workflow**. Si sale ✅, la conexión funciona:
Claude lee `data/diagnostico.json` y confirma el nombre del canal.

## 7. Auditoría de la API (para que los vídeos salgan públicos solos)
Un proyecto sin auditar sube los vídeos por API en **privado**. Formulario gratis (días o semanas):
https://support.google.com/youtube/contact/yt_api_form — mientras tanto, en YouTube Studio → Contenido
se pasa a *Programado* en dos toques.

---
# Uso diario (todo desde el panel)
1. Claude escribe el guion (`guiones/shorts/NNN-tema.json`, con `"animacion"`) y lo sube.
2. **Producir** → GitHub hace voces + animación (≈ 10-60 min según haya que clonar voz) → sale en «Aprobar».
3. **Publicar** → fecha y hora → se sube a YouTube programado.
4. **Cambiar hora** / **Eliminar** → cambia la hora o borra el vídeo del canal.
