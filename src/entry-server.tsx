import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { getSeo, schemaFor } from "./lib/seo";

export function render(url: string) {
  const path = url.replace(/\/$/, "") || "/";
  const seo = getSeo(path);
  const html = renderToString(<StaticRouter location={path}><App /></StaticRouter>);
  const schema = JSON.stringify(schemaFor(path)).replace(/</g, "\\u003c");
  return { html, seo, schema };
}
