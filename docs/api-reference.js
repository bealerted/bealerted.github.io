// Shows openapi.yaml with Swagger UI. A page of this site cannot send requests to the bealerted
// of the reader, as browsers block them: the descriptions have commands to copy instead.
const dark = matchMedia('(prefers-color-scheme: dark)')
const theme = () => document.documentElement.classList.toggle('dark-mode', dark.matches)
theme()
dark.addEventListener('change', theme)

SwaggerUIBundle({
  url: 'openapi.yaml',
  dom_id: '#reference',
  deepLinking: true,
  supportedSubmitMethods: [],
  validatorUrl: null,
  docExpansion: 'list',
  defaultModelsExpandDepth: 0,
  plugins: [() => ({
    wrapComponents: {
      // The page has its own title, and nothing is sent to a server.
      InfoContainer: () => () => null,
      ServersContainer: () => () => null,
      AuthorizeBtnContainer: () => () => null,
      authorizeOperationBtn: () => () => null,
    },
  })],
})
