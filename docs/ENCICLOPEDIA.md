# Enciclopedia (separata dal blog)
- Voci: `_enciclopedia/<id>/*.md` (EN: `_enciclopedia/en/<id>/`, con `lang: en`). Front matter: `enc`, `ref`, `title`, `date`, `permalink`, `excerpt`, `header.teaser`. NON in `_posts/`.
- Elenco enciclopedie (unica fonte): `_data/enciclopedie.json`. Nuova = riga JSON + `_pages/enc-<id>.md` + `en/enc-<id>.md` (lo fa admin > Enciclopedia) + voce in `sottomenu.yml`.
- Grafica: `_includes/enciclopedia.html`, STESSO stile a pillole del blog (CSS di `lista-categoria.html`). Ogni nuovo elenco deve avere questo stile.
- Config: collection `enciclopedia` + defaults `layout: single` in `_config.yml`. Admin: `admin/js/enciclopedia-admin.js`.
- Portare in un altro sito: copiare include, js admin, riga `<script>` in `admin/index.html`, collection nel config; vedi `automation/crea_enciclopedia.py` (repo crypto).

NOTA template: il codice NON e' ancora qui, copiarlo dalla repo `crypto`.
