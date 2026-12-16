"use strict";

const SRC = "https://lomenanalytics.com/api/public/track.js";

/**
 * Adds the Lomen Analytics script to every page of a Docusaurus site.
 * It runs in production builds only, so `docusaurus start` is never counted.
 *
 * @param {unknown} _context
 * @param {{ siteId: string }} options The `data-site-id` value from your Lomen snippet.
 */
module.exports = function lomen(_context, options) {
  return {
    name: "docusaurus-plugin-lomen",
    injectHtmlTags() {
      if (process.env.NODE_ENV !== "production") return {};
      return {
        headTags: [
          { tagName: "link", attributes: { rel: "preconnect", href: "https://lomenanalytics.com" } },
          {
            tagName: "script",
            attributes: { async: true, defer: true, src: SRC, "data-site-id": options.siteId },
          },
        ],
      };
    },
  };
};

module.exports.validateOptions = function validateOptions({ options }) {
  const siteId = options && options.siteId;
  if (typeof siteId !== "string" || !/^[\w-]+$/.test(siteId)) {
    throw new Error(
      "[docusaurus-plugin-lomen] Set siteId to the data-site-id value from your Lomen snippet.",
    );
  }
  return options;
};
