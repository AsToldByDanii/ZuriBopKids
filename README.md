# ZuriBop Kids — GitHub Pages website

A responsive static website using the approved ZuriBop Kids branding, cast images and Kairo's Big Hop artwork. It includes a local color-matching game, a separate adult-facing parent area, and a starter privacy notice. No build step, paid hosting, API keys, analytics or video embeds are required.

## 1. Publish on GitHub Pages

This package is configured for `zuribopkids.com` and `zuribopkids@gmail.com`. Before uploading the included CNAME file, confirm that you control the domain and verify it in your GitHub account settings. If you have not secured the domain, omit CNAME until ready.

1. Sign in at https://github.com/ and create a new repository named `zuribop-kids` (public if using the free public-repository Pages option). Do not initialize with additional files if uploading this complete package.
2. Unzip the download. Open the `zuribop-kids-website` folder. Upload its **contents**, including the `assets` folder, CSS, JS, HTML and `.nojekyll` file, to the root of the repository. On GitHub, choose **Add file → Upload files** and commit the files. If your file browser hides dotfiles, `.nojekyll` is optional for this simple static site.
3. Go to **Settings → Pages → Build and deployment**. Select **Deploy from a branch**, branch `main`, folder `/(root)`, and Save.
4. When deployment succeeds, GitHub shows the public address. A typical project URL is `https://YOUR-USERNAME.github.io/zuribop-kids/` (replace YOUR-USERNAME with your account name).
5. Check the home, parents, privacy and color game pages on both desktop and mobile.

Official GitHub Pages instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## 2. Connect the adult newsletter

**Not connected by default.** GitHub Pages is static and cannot securely receive, manage or send newsletters on its own. The site never pretends a subscription succeeded. It does not contain a live email collection field or private API keys.

Recommended provider: Brevo, using a separately hosted form with double opt-in. Keep the subscription form adult-facing and separate from the children's play area.

1. Create or sign into Brevo. Create a separate contact list named `ZuriBop Kids - Adult Newsletter`.
2. In Brevo, create a signup form. Include an email field for the adult's own email address and clear consent language. Do not request children's information, names, ages, photos, birthdays or other personal details. Add appropriate privacy information and a required adult-only confirmation to the hosted form. Confirm the actual provider's collection and tracking practices.
3. Select double opt-in so the adult confirms via email, and test the unsubscribe process. Use a verified sender and include the required business mailing address in commercial newsletter emails. Do not place a home address on the site unless you have decided it is appropriate.
4. Copy the public **share URL** for the form (not an API key, admin URL or embed snippet).
5. Open `config.js` and replace the empty `newsletterUrl` with your real public signup URL. `contactEmail` is already set to `zuribopkids@gmail.com`. For example, `newsletterUrl: 'YOUR_PUBLIC_HTTPS_FORM_URL'` (replace the entire placeholder). Do not add any secret values. Both settings must be configured for the adult signup button to appear.
6. Review and update `privacy.html` with the actual operator identity, privacy contact, provider's name and policies, collection practices, retention/deletion information and other legally required disclosures before launch. Have the children's privacy and adult signup design reviewed for COPPA and applicable laws. A parent checkbox and double opt-in do **not** by themselves establish COPPA compliance.
7. Commit the changes. Test that the adult confirmation gates the link, that the hosted form works, and that your own test email is confirmed and added to the correct list.

Official Brevo guide: https://help.brevo.com/hc/en-us/articles/208771869-Create-a-sign-up-form-in-Brevo
FTC COPPA guidance: https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions

## 3. Link your first episode

The channel is already linked to `https://www.youtube.com/@ZuriBopKids`. Since the direct watch URL wasn't supplied, the episode card links to that channel. Once Kairo's Big Hop is public, edit `config.js` and paste its full `https://www.youtube.com/watch?v=...` URL into `episodeOneUrl`. Commit. The episode card automatically changes to a direct watch link.

## 4. Connect zuribopkids.com

1. Verify the domain in your GitHub account settings under Pages using the TXT record GitHub supplies. Keep that verification record.
2. In the repository, go to Settings → Pages and set the custom domain to `zuribopkids.com`. The included CNAME file already contains this value.
3. In your domain provider's DNS settings, set four A records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`. Set a CNAME for `www` pointing to `YOUR-GITHUB-USERNAME.github.io` (replace the placeholder with your actual GitHub username, without a repository path). Resolve any conflicting web-hosting records for these hosts; preserve unrelated MX and TXT records. If using Cloudflare, use DNS only during setup.
4. When GitHub confirms the DNS configuration and HTTPS certificate, enable Enforce HTTPS. Test both https://zuribopkids.com/ and https://www.zuribopkids.com/.
5. The site includes canonical URLs, Open Graph sharing metadata, robots.txt and sitemap.xml for the root domain. Submit https://zuribopkids.com/sitemap.xml to Google Search Console after verifying ownership and confirming the site is live.

Official guide: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## 5. Future updates

- Add new episode cards in `index.html`, with original images in `assets/`. The next planned episode is Brushy Brush Bop; update the teaser when it is released.
- Update the copyright date and privacy notice when relevant.
- To use a custom domain, configure the DNS records and custom domain in GitHub Pages settings. The site uses relative asset paths, so it also works under a GitHub project subpath.
- Keep children’s pages free of tracking, personal-data collection and third-party embeds unless you have reviewed the privacy and legal implications. GitHub hosting and outbound services have their own privacy practices.
- Confirm your rights to the ZuriBop name, artwork, songs, voices and other materials before public commercial use. This package is a technical starter, not a formal trademark or privacy compliance review.

## File guide

- `index.html`: homepage, episode, characters, game and parent-area link
- `parents.html`: adult-facing newsletter and contact area
- `privacy.html`: starter privacy notice; review before activation
- `style.css`: responsive design and colors
- `script.js`: local game and link configuration
- `config.js`: public URLs and business email
- `assets/`: locally served optimized WebP images and favicon
