# bealerted.github.io

Website of [bealerted](https://github.com/bealerted/bealerted), open source
alerting for Prometheus, VictoriaMetrics and VictoriaLogs.

The documentation is in `docs/`. It describes the `main` branch of bealerted: update
both together. Each program around bealerted has its own page, even before it exists. The navigation is repeated in each page.

Plain HTML and CSS: no build step, no external resources, and no JavaScript except in the API
reference. This page shows `docs/openapi.yaml`, to update with the API of bealerted, with
[Swagger UI](https://github.com/swagger-api/swagger-ui) 5.36.0. Its files in `docs/swagger-ui/`
come from the npm package `swagger-ui-dist`, without the links to the source maps.

Preview it locally, then open <http://localhost:8000>:

```sh
python3 -m http.server --bind 127.0.0.1 8000
```
