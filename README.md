# docusaurus-plugin-lomen

Adds [Lomen Analytics](https://lomenanalytics.com/?utm_source=docusaurus&utm_medium=referral&utm_campaign=launch-directories) to a Docusaurus 3 site. We make Lomen, a hosted web analytics tool that sets no cookies.

## Install

```bash
npm install github:MrBananKaka123/docusaurus-plugin-lomen
```

It isn't on npm yet, so the command installs it from this repository.

```js
// docusaurus.config.js
module.exports = {
  plugins: [["docusaurus-plugin-lomen", { siteId: "your-site-id" }]],
};
```

`siteId` is the `data-site-id` value in the snippet you get when you add your site in Lomen.

## What it does

- Adds the Lomen script to the head of every page in `docusaurus build`.
- Adds nothing in `docusaurus start`, so local previews aren't counted.
- Page changes without a reload are counted automatically.

The script sets no cookies, stores nothing in the reader's browser, and IP addresses are never stored.

If your site has a Content-Security-Policy, allow `https://lomenanalytics.com` in `script-src` and `connect-src`.

## Good to know

You need a Lomen account. Lomen is a hosted service and not open source; this plugin is MIT. It's free during the public beta, and paid plans will follow.
