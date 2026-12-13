import type { APIRoute } from "astro";
import { docs, repository } from "../site";

export const GET: APIRoute = ({ site }) =>
  new Response(`# Orilla

> Orilla Core is a self-hosted, open-source video platform. It encodes on-demand video with FFmpeg, delivers adaptive HLS and records playback analytics.

Each installation has its own dashboard and API address. Ask the operator for access.

## Project

- [Orilla](${new URL("/", site)}): Features and use cases.
- [Core source](${repository}): Installation, recovery and licenses.
- [Releases](${repository}/releases): Published versions and notes.

## Documentation

- [Documentation](${docs}/): Guides for operators and developers.
- [Deployment](${docs}/deployment/): Run Orilla with Docker Compose.
- [Quickstart](${docs}/quickstart/): Import and embed a video with the TypeScript SDK.
- [Player](${docs}/player/): React, HTML and iframe embeds.
- [OpenAPI](${docs}/openapi.json): Current reference schema.
`);
