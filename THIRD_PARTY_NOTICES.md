# Avisos de terceros — TrailCraft

> Inventario auditado 01/09/2026. Lista todas las librerías Python,
> binarios y modelos que usa TrailCraft, su licencia y si permite
> distribuir el .exe cerrado y vender los vídeos generados.
> Regla: la licencia del programa no se extiende al MP4 que creas.

> **Nota de distribución:** las versiones exactas de las dependencias pueden
> cambiar entre entregas. Los textos completos de las licencias viajan en el
> paquete y en la documentación de la aplicación; este documento es el
> inventario de referencia del repositorio.

## Cómo leer esta tabla

- **Verde** = permisiva (MIT/BSD/Apache-2.0/LGPL) → puedes distribuir el .exe cerrado y uso comercial del vídeo sin pedir permiso.
- **Rojo** = copyleft fuerte (GPL/AGPL) → si la empaquetas, debes entregar código. En migración a alternativa verde.
- **Amarillo** = NC (no comercial) → no empaquetar por defecto; si la instalas tú, no uses su salida con fines comerciales sin permiso.

## 1. Librerías Python directas (requirements.txt / pyproject.toml)

| Paquete | Versión en repo | Licencia | Comercial .exe cerrado | Notas |
|---|---|---|---|---|
| PySide6 + shiboken6 | 6.11.2 | **LGPL v3** 🟢 | Sí | Migración Fase 5 completada (antes PyQt6 GPL) |
| pypdfium2 | 4.30.0+ | **BSD** 🟢 | Sí | Migración Fase 3 completada (antes PyMuPDF AGPL, solo fallback manual) |
| edge-tts | 7.2.8 | **LGPL v3** 🟢 | Sí | El paquete Python es LGPL (corregido 04/11/2026; antes figuraba MIT por error); servicio Microsoft sin SLA (requiere internet) |
| faster-whisper + ctranslate2 | 1.2.1 / 4.8.1 | MIT 🟢 | Sí | Whisper turbo local (modelo mobiuslabsgmbh, MIT) |
| onnxruntime | 1.29.0 | MIT 🟢 | Sí | |
| torch + torchaudio (CPU) | 2.13.0 / 2.11.0 | BSD 🟢 | Sí | Solo en el entorno aislado de las voces de clonación pesadas (no va en el ZIP) |
| opencv-python-headless | 4.8+ | Apache-2.0 🟢 | Sí | |
| Pillow | 11.3.0 | MIT 🟢 | Sí | |
| numpy / scipy | 2.5.1 / 1.11+ | BSD 🟢 | Sí | |
| pydantic / pydantic_core | 2.13 | MIT 🟢 | Sí | |
| python-pptx / lxml | 1.0.2 / 6.1.1 | MIT/BSD 🟢 | Sí | Import PPTX |
| DOCX/EPUB (stdlib zipfile+xml+html + Pillow) | — | MIT 🟢 | Sí | Import DOCX/EPUB por imagen + MD, sin dependencias nuevas |
| sounddevice / soundfile | 0.5+ | MIT/BSD 🟢 | Sí | Grabación micrófono |
| SoundCard | 0.4.6 | **BSD-3** 🟢 | Sí | Captura opcional del sonido del sistema (bucle WASAPI); rueda en ZIP offline |
| pedalboard | — | GPL 🔴 | No | **Excluido**: fuera de requirements y del .exe (EXCLUDES en TrailCraft.spec); extra opcional solo en desarrollo; el código degrada sin él (decodificación por FFmpeg LGPL) |
| moviepy + proglog + imageio + imageio-ffmpeg | 2.2.1 | MIT/BSD 🟢 | Sí | El binario GPL de imageio-ffmpeg se EXCLUYE del .exe; la app usa el FFmpeg LGPL de `assets/bin` (variable `IMAGEIO_FFMPEG_EXE`) |
| PyAV (`av`) | 18.1.0 | BSD-3 (paquete) | No | NO se empaqueta: su rueda incluye DLL de FFmpeg con `libx264`/`libx265` (GPL). La app decodifica con el FFmpeg LGPL embebido y entrega la onda ya preparada a faster-whisper (`core/utils/av_compat.py` registra un sustituto mínimo). El build avisa si reaparecen esas DLL. |
| requests / aiohttp / certifi / charset-normalizer / attrs / etc. | varias | MIT/BSD/Apache 🟢 | Sí | Dependencias transitivas |
| watchdog | 6.0 | Apache-2.0 🟢 | Sí | Hot-reload |
| noisereduce | 3.0+ | MIT 🟢 | Sí | |
| rapidocr-onnxruntime + pyclipper + Shapely | 1.2.3 / 1.4.0 / 2.1.2 | **Apache-2.0 / MIT / BSD-3** 🟢 | Sí | OCR de Marcas (Estudio de vídeo); CPU con onnxruntime del stack, modelos incluidos en la rueda; ruedas en ZIP offline (`assets/ocr/wheels`); se instala con `--no-deps` para no sustituir opencv-headless |
| easyocr (respaldo, no instalado por defecto) | — | Apache-2.0 + CRAFT MIT 🟢 | Sí (código y modelos) | Respaldo si ya estaba instalado (pide torch); el camino feliz es RapidOCR; modelos en `~/.EasyOCR` |
| python-dotenv / packaging / tqdm / etc. | varias | MIT/BSD 🟢 | Sí | |

* pedalboard de Spotify es GPL y queda excluido del .exe (no está en requirements; EXCLUDES en TrailCraft.spec). Solo como extra opcional en desarrollo.

## 2. Binarios embebidos

| Binario | Origen | Licencia | Comercial |
|---|---|---|---|
| FFmpeg + ffprobe (build LGPL BtbN + OpenH264 BSD) en `assets/bin` | BtbN | **LGPL** 🟢 | Sí | Migración Fase 4 completada (sin libx264) |
| Piper `piper.exe` + voces `es_ES` (carlfm/sharvard/davefx) | rhasspy/piper + rhasspy/piper-voices | **MIT** 🟢 | Sí | Se conserva (Fase 2) |
| OpenH264 (Cisco) — futuro | cisco/openh264 | **BSD** 🟢 | Sí | Sustituye a libx264 |

## 3. Modelos y pesos

| Modelo | Archivo / URL | Licencia | Comercial |
|---|---|---|---|
| faster-whisper turbo (`mobiuslabsgmbh/faster-whisper-large-v3-turbo`) | `assets/models/faster-whisper-turbo` | MIT 🟢 | Sí |
| ~~Silero VAD~~ (descartado: transcripción siempre con `vad_filter=False` + filtro de energía propio) | — | — | — |
| depth-anything-v2-small.onnx | `onnx-community/depth-anything-v2-small` | Apache-2.0 🟢 | Sí |
| PP-OCRv3 det/rec + cls (`PaddlePaddle/PaddleOCR`) | rueda `rapidocr_onnxruntime` (`models/*.onnx`) | **Apache-2.0** 🟢 | Sí |
| RVC hubert_base.pt | `lj1995/VoiceConversionWebUI` | MIT 🟢 | Sí |
| Piper voces ES | `rhasspy/piper-voices` | MIT 🟢 | Sí |
| Kokoro ES ONNX (`model.onnx` + `tokenizer.json`) | `juangonp/kokoro-spanish-onnx` + `onnx-community/Kokoro-82M-ONNX` (tokenizador) | **Apache-2.0** 🟢 | Sí | Variedad local CPU (3 voces ES), inferencia `onnxruntime` CPU |
| Kokoro estilos ES (`ef_dora/em_alex/em_santa`) | `hexgrad/Kokoro-82M` (voces, convertidas a `.npy` en build) | **Apache-2.0** 🟢 | Sí | Estilos [510,256] por voz |
| OpenVoice V2 ONNX (`tone_extract/tone_color.onnx`) | `Hinotsuba/OpenVoice-ONNX-v2` (conv. de `myshell-ai/OpenVoice`) | **MIT** 🟢 | Sí | Clonación local CPU (fonética propia ES sin espeak-GPL) |
| VoxCPM2 (clonación fiel, 2B) | `openbmb/VoxCPM2` en `assets/voxcpm` | **Apache-2.0** 🟢 | Sí | Entorno aislado propio (`config/voxcpm-env`): torch CPU + voxcpm; salida 48 kHz |
| Chatterbox Multilingual V3 (0,5B) | `ResembleAI/chatterbox` en `assets/chatterbox` | **MIT** 🟢 | Sí | Entorno aislado propio; español es-ES/es-MX; salida con marca de agua propia (PerTh) |
| Audio8 TTS 0.6B | `Audio8/Audio8-TTS-Preview-0.6b` en `assets/audio8` | **Apache-2.0** 🟢 | Sí | Entorno aislado propio con `transformers` + código remoto; clona con transcripción exacta |
| Coqui XTTS v2 (`tts_models/.../xtts_v2`) | Coqui | **CPML / NC** 🟡 | No comercial sin permiso | **No empaquetar** (congelado en Fase 2) |
| GPT-SoVITS v2 ckpts (`s1/s2bert`) | `GPT-SoVITS/GPT-SoVITS` | **NC** 🟡 | No comercial | **No empaquetar**, repo gated (congelado en Fase 2) |
| Fuentes Google Fonts (25 familias: 14 clásicas + 11 display) | `assets/fonts` (+ `assets/fonts/licenses/*.txt`) | **OFL** 🟢 | Sí | Display: Anton, Orbitron, Cinzel, Russo One, Audiowide, Monoton, Righteous, Bungee, Press Start 2P, Creepster, Rye |

## 4. Lo que cambia con el plan por fases

- **Fase 1 (hecha):** este archivo + `LICENSE` dejan constancia y permiten uso comercial transparente del stack verde.
- **Fase 2:** el ZIP/hiddenimports dejan de incluir Coqui/GPT-SoVITS NC; solo `edge-tts` + `Piper`.
- **Fase 3:** `PyMuPDF` → `pypdfium2` elimina el bloque AGPL.
- **Fase 4:** FFmpeg GPL → LGPL+OpenH264 elimina el bloque GPL del vídeo.
- **Fase 5:** `PyQt6` → `PySide6` elimina el bloque GPL de la interfaz y permite .exe cerrado sin entregar código.
- **Clonación de voces (21/10/2026):** se añaden tres motores de síntesis directa con muestra corta, todos con licencia permisiva (Apache-2.0/MIT) y en entornos aislados (`config/*-env`) con pesos en `assets/`: **VoxCPM2**, **Chatterbox Multilingual V3** y **Audio8 TTS 0.6B**. `transformers` (Apache-2.0), `huggingface_hub` (Apache-2.0) y `soundfile`/`librosa` (MIT/BSD) entran solo en esos entornos aislados, nunca en el `.exe`. Se mantienen fuera **Kitten TTS**, **NeuTTS** e **IndexTTS2** por licencia no libre.

## 5. Vídeos generados

Los MP4 que exporta TrailCraft son obra del usuario. Ninguna de las licencias anteriores reclama derechos sobre ellos. Puedes venderlos sin entregar código del programa. Si usas una voz/peso NC (Coqui/GPT-SoVITS) para generar la narración, respeta la NC de ese peso para la explotación comercial del audio.

---
*Si añades una dependencia nueva, añade aquí su fila con versión y licencia (SPDX) antes de distribuir el .exe.*
