# bealerted.github.io

Website of [bealerted](https://github.com/bealerted/bealerted), open source
alerting for Prometheus, VictoriaMetrics and VictoriaLogs.

The documentation is in `docs/`. It describes the `main` branch of bealerted: update
both together. It is split by program: the menu, which is
repeated in each page, lists the programs and the pages of the current one. A program has at least
one page, even before it exists. Do not change the address of a page: bealerted and other sites link to them.

Plain HTML and CSS: no build step, no external resources, and JavaScript in three places only.
`github.js` reads the version, stars, forks and downloads of the home page from the public API of
GitHub, which also hosts this site. `roadmap.js` reads the ideas of the roadmap in the same way: the
open issues with the label `roadmap`, with the most 👍 first. To add an idea to the page, add this
label to its issue. The declined ideas are written in the page itself, with the reason. The API
reference shows `docs/openapi.yaml`, to update with the API of bealerted, with [Swagger
UI](https://github.com/swagger-api/swagger-ui) 5.36.0. Its files in `docs/swagger-ui/` come from the
npm package `swagger-ui-dist`, without the links to the source maps.

Preview it locally, then open <http://localhost:8000>:

```sh
python3 -m http.server --bind 127.0.0.1 8000
```
