# GitHub and Vercel
1. Check npm ci, npm test, npm run typecheck and npm run build locally.
2. Create an empty GitHub repository named scorecoach-app. Skip the README, license and ignore templates. Replace YOUR_USERNAME below.
```bash
git remote add origin https://github.com/YOUR_USERNAME/scorecoach-app.git
git push -u origin main
```
3. In [Vercel](https://vercel.com/new), connect GitHub, grant access to this repository and select Import. Use Next.js, repository root, main, default npm install and build settings, and no environment variables. Deploy.
4. Visit the HTTPS production URL. Test both languages, 57 to 75, saves across reload and deletion. Inspect headers with curl -I followed by the URL. Check mobile before sharing.
5. If needed, use [Instant Rollback](https://vercel.com/docs/instant-rollback) to restore an eligible known-good production deployment. Revert the faulty commit in Git, verify the fix and promote the corrected deployment.
