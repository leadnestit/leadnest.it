# Deploy LeadNest IT to Hostinger

The included dist/ folder is the production build for https://leadnest.it/.

1. Extract this archive locally.
2. In Hostinger hPanel, open File Manager for leadnest.it.
3. Upload the contents of dist/ to the domain's document root (usually public_html).
   Put index.html directly in that directory. Keep the assets/ and work/ directories intact.
4. Open https://leadnest.it/ and check the navigation, portfolio images and inquiry form.
   The inquiry form hands off to WhatsApp or the visitor's email client.

To rebuild after editing the source, use Node.js 24 and run npm ci followed by npm run build.
Upload the refreshed contents of dist/. The site uses in-page navigation and static files.
