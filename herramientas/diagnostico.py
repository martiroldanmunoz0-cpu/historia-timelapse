#!/usr/bin/env python3
"""Estado REAL de los vídeos subidos en YouTube (lo ejecuta .github/workflows/diagnostico.yml).

Lee data/publicados.json y pregunta a la API: privacidad (¿privado bloqueado?), si está procesado o rechazado,
"hecho para niños", vistas/likes/comentarios y datos del canal. Escribe data/diagnostico.json.
"""
import datetime as dt, json, os
from pathlib import Path

from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build

ROOT = Path(__file__).resolve().parent.parent
creds = Credentials(None, refresh_token=os.environ["YT_REFRESH_TOKEN"], token_uri="https://oauth2.googleapis.com/token",
                    client_id=os.environ["YT_CLIENT_ID"], client_secret=os.environ["YT_CLIENT_SECRET"])
yt = build("youtube", "v3", credentials=creds, cache_discovery=False)
reg = json.loads((ROOT / "data/publicados.json").read_text(encoding="utf-8"))
ahora = dt.datetime.now(dt.timezone.utc)
out = {"fecha": ahora.isoformat(), "canal": None, "videos": []}

ch = yt.channels().list(part="snippet,statistics,status,contentDetails", mine=True).execute().get("items", [])
if ch:
    c = ch[0]
    out["canal"] = {"id": c["id"], "titulo": c["snippet"]["title"], "estadisticas": c.get("statistics"),
                    "status": c.get("status")}

ids = [r["video_id"] for r in reg]
vids = {}
for i in range(0, len(ids), 50):
    for v in yt.videos().list(part="snippet,status,statistics,contentDetails,processingDetails",
                              id=",".join(ids[i:i + 50])).execute().get("items", []):
        vids[v["id"]] = v
for r in reg:
    v = vids.get(r["video_id"])
    if not v:
        out["videos"].append({"guion": r["guion"], "video_id": r["video_id"], "problema": "NO EXISTE en YouTube (borrado)"})
        continue
    st = v["status"]
    pub = r.get("publica")
    pasado = pub and dt.datetime.fromisoformat(pub) < ahora
    problemas = []
    if st.get("privacyStatus") != "public" and pasado:
        problemas.append("sigue PRIVADO aunque ya pasó la fecha → nadie puede verlo (¿API sin auditar = privado bloqueado?)")
    if st.get("uploadStatus") not in ("processed", None):
        problemas.append(f"uploadStatus={st.get('uploadStatus')} rejection={st.get('rejectionReason')} failure={st.get('failureReason')}")
    if st.get("madeForKids"):
        problemas.append("marcado como HECHO PARA NIÑOS (sin recomendaciones ni comentarios)")
    out["videos"].append({"guion": r["guion"], "video_id": v["id"], "titulo": v["snippet"]["title"],
                          "privacidad": st.get("privacyStatus"), "publishAt": st.get("publishAt"),
                          "uploadStatus": st.get("uploadStatus"), "madeForKids": st.get("madeForKids"),
                          "embeddable": st.get("embeddable"), "duracion": v["contentDetails"].get("duration"),
                          "publicado": v["snippet"].get("publishedAt"), "estadisticas": v.get("statistics"),
                          "problemas": problemas, "status_completo": st, "region": v["contentDetails"].get("regionRestriction"),
                          "contentRating": v["contentDetails"].get("contentRating"), "tags": v["snippet"].get("tags"), "categoria": v["snippet"].get("categoryId"),
                          "idioma": v["snippet"].get("defaultAudioLanguage"), "descripcion": v["snippet"].get("description")})
# --- Analítica (retención). Necesita la YouTube Analytics API habilitada; si falla, se apunta el error. ---
try:
    ya = build("youtubeAnalytics", "v2", credentials=creds, cache_discovery=False)
    hoy = ahora.date().isoformat()
    for v in out["videos"]:
        if v.get("privacidad") != "public":
            continue
        f = f"video=={v['video_id']}"
        try:
            r = ya.reports().query(ids="channel==MINE", startDate="2026-12-01", endDate=hoy, filters=f,
                                   metrics="views,engagedViews,averageViewDuration,averageViewPercentage,likes,comments,shares,subscribersGained").execute()
            v["analitica"] = dict(zip([c["name"] for c in r["columnHeaders"]], (r.get("rows") or [[None] * 8])[0]))
            c = ya.reports().query(ids="channel==MINE", startDate="2026-12-01", endDate=hoy, filters=f,
                                   dimensions="elapsedVideoTimeRatio", metrics="audienceWatchRatio,relativeRetentionPerformance").execute()
            v["curva"] = c.get("rows")
            t = ya.reports().query(ids="channel==MINE", startDate="2026-12-01", endDate=hoy, filters=f,
                                   dimensions="insightTrafficSourceType", metrics="views").execute()
            v["trafico"] = t.get("rows")
        except Exception as e:
            v["analitica_error"] = str(e)[:400]
except Exception as e:
    out["analitica_error"] = str(e)[:400]
p = ROOT / "data/diagnostico.json"
p.write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(p.read_text())
