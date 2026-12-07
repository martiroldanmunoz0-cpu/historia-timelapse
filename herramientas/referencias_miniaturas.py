#!/usr/bin/env python3
"""Descarga las miniaturas de los vídeos de historia MÁS VISTOS (últimos ~2 años) para analizarlas.

Lo ejecuta .github/workflows/referencias-miniaturas.yml (desde la sesión de Claude no se llega a YouTube).
Guarda referencias/miniaturas/<n>.jpg + datos.json (título, canal, vistas, fecha, duración).
"""
import json, os, urllib.request
from pathlib import Path

from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "referencias/miniaturas"; OUT.mkdir(parents=True, exist_ok=True)
creds = Credentials(None, refresh_token=os.environ["YT_REFRESH_TOKEN"], token_uri="https://oauth2.googleapis.com/token",
                    client_id=os.environ["YT_CLIENT_ID"], client_secret=os.environ["YT_CLIENT_SECRET"])
yt = build("youtube", "v3", credentials=creds, cache_discovery=False)
Q = ["history documentary", "ancient history", "medieval history", "history explained animated",
     "ancient egypt", "roman empire history", "history mystery", "what life was like history"]
ids = set()
for q in Q:
    r = yt.search().list(part="id", q=q, type="video", order="viewCount", videoDuration="long",
                         publishedAfter="2024-06-01T00:00:00Z", relevanceLanguage="en", maxResults=15).execute()
    ids |= {i["id"]["videoId"] for i in r.get("items", [])}
ids = list(ids); vids = []
for i in range(0, len(ids), 50):
    vids += yt.videos().list(part="snippet,statistics,contentDetails", id=",".join(ids[i:i + 50])).execute()["items"]
vids.sort(key=lambda v: -int(v["statistics"].get("viewCount", 0)))
datos = []
for n, v in enumerate(vids[:60]):
    th = v["snippet"]["thumbnails"]; url = (th.get("maxres") or th.get("high"))["url"]
    try: urllib.request.urlretrieve(url, OUT / f"{n:02d}.jpg")
    except Exception as e: print("fallo", url, e); continue
    datos.append({"n": n, "id": v["id"], "titulo": v["snippet"]["title"], "canal": v["snippet"]["channelTitle"],
                  "vistas": int(v["statistics"].get("viewCount", 0)), "fecha": v["snippet"]["publishedAt"][:10],
                  "duracion": v["contentDetails"]["duration"]})
(OUT / "datos.json").write_text(json.dumps(datos, ensure_ascii=False, indent=1), encoding="utf-8")
print(len(datos), "miniaturas")
