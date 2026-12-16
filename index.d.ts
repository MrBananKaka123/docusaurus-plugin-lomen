import type { LoadContext, Plugin } from "@docusaurus/types";

export interface LomenOptions {
  /** The `data-site-id` value from your Lomen snippet. */
  siteId: string;
}

/** Adds the Lomen Analytics script to every page in production builds. */
declare function lomen(context: LoadContext, options: LomenOptions): Plugin;
export = lomen;
