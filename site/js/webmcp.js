(function initWebMcp() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const hasToolManager = window.toolManager && typeof window.toolManager.registerTool === "function";
  const hasModelContext = document.modelContext && typeof document.modelContext.registerTool === "function";
  if (!hasToolManager && !hasModelContext) return;

  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const cache = {};
  async function fetchJson(url) {
    if (cache[url]) return cache[url];
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(`Failed to fetch ${url}: HTTP ${res.status}`);
    const data = await res.json();
    cache[url] = data;
    return data;
  }

  const tools = [
    {
      name: "get_products_overview",
      title: "Get Semantics & SenseGraph Overview",
      description: "Retrieve 4-plane Semantics, 6-stage SenseGraph, 7 ontology starter packs, and 13-port infra details.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      annotations: { readOnlyHint: true },
      execute: async () => fetchJson("/api/products.json"),
    },
    {
      name: "list_claim_receipts",
      title: "Get Binding Usage Principle & Claim Links",
      description: "Retrieve Open AGI Stack binding usage principle and verifiable receipt URLs.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      annotations: { readOnlyHint: true },
      execute: async () => fetchJson("/api/claims.json"),
    },
  ];

  const options = controller ? { signal: controller.signal } : undefined;
  const registrations = tools.map((tool) => {
    try {
      if (hasToolManager) {
        return Promise.resolve(
          window.toolManager.registerTool(
            {
              name: tool.name,
              naturalLanguageProperties: {
                title: tool.title,
                description: tool.description,
                inputSchema: tool.inputSchema,
                annotations: tool.annotations,
              },
              execute: tool.execute,
            },
            options
          )
        );
      }
      return Promise.resolve(
        document.modelContext.registerTool(
          {
            name: tool.name,
            title: tool.title,
            description: tool.description,
            inputSchema: tool.inputSchema,
            annotations: tool.annotations,
            execute: tool.execute,
          },
          options
        )
      );
    } catch (err) {
      return Promise.reject(err);
    }
  });
  Promise.allSettled(registrations);
  if (controller) window.addEventListener("pagehide", () => controller.abort(), { once: true });
})();
