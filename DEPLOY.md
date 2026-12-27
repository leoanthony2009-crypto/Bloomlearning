# Publishing

Nothing on this branch is live. Two Netlify sites deploy from `main` in this repository, bloomlearninglab.netlify.app and bloomlearninglabs.netlify.app, so **merging to `main` changes both**.

## Before merging
1. The founder approves the preview.
2. Run both test files.
3. Push this branch and open its Netlify deploy preview. Check `/`, `/verify`, an old `/certificate?id=…` link and a download. Previews send nothing.

## Going live
1. Merge to `main`. `netlify.toml` sets the publish folder to `site`. If a publish folder is also set in Netlify's own settings, the file wins.
2. Confirm that Netlify still lists the form `course-rating`.
3. With the founder's approval, register one certificate for "Test Educator", scan its QR code, then revoke it.
4. If a custom domain is added, add it to `LIVE_HOSTS` in `site/js/config.js`. Without that, registering and feedback stay switched off there.

## Going back
In Netlify, open Deploys, choose the last deploy before the merge and publish it. Learners keep their progress, because both versions read the same saved data.

## The certificate register
- Records are in Netlify Blobs, in the store `credentials`. Feedback is in Netlify Forms, under `course-rating`.
- Registration is shut. To open it, fill in `REGISTER` in `site/js/config.js` and set `REGISTRATION_OPEN` to `true` in Netlify's environment variables. Both are needed.
- `ADMIN_KEY` is set in Netlify's environment variables. To revoke a certificate:

```
curl -X POST https://<address>/api/revoke -H "content-type: application/json" -H "x-admin-key: <ADMIN_KEY>" -d '{"id":"BLL01-7K3M9Q","reason":"issued in error"}'
```

A registered certificate shows that this site recorded that name on that date. It does not prove who the person is. The register accepts any name sent to it, as it did before.
