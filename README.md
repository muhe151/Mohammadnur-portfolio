# Mohammednur Portfolio

## Persistent uploads with Cloudinary

Uploads use Cloudinary when all three Cloudinary settings are configured on the
server. This keeps profile photos, project screenshots, certificates, and the CV
on persistent public URLs, so visitors can load them after a server redeploy.

1. Create a Cloudinary account and copy the Cloud Name, API Key, and API Secret
   from the Cloudinary dashboard.
2. Add these environment variables to the backend's local `server/.env` and to
   the backend hosting provider's environment settings:

   ```env
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   ```

3. Restart/redeploy the backend, then upload the photo again from the Admin
   page and click **Save Profile**. The saved profile record contains the
   Cloudinary URL, which the public portfolio reads from the API.

The uploader keeps assets separate by purpose in Cloudinary folders:
`mohammednur-portfolio/profiles` for the profile photo,
`mohammednur-portfolio/about` for the separate About section image,
`mohammednur-portfolio/projects` for project screenshots,
`mohammednur-portfolio/certificates` for certificate files, and
`mohammednur-portfolio/cv` for the CV. The profile image is stored in
`profile.photo`; project images use each project's `image` field. The backend
signs uploads with the API secret, so that secret must only be set on the
backend and must never be added to the client environment.

If Cloudinary settings are absent, development uploads fall back to local disk
under `server/uploads`. Local disk may be temporary on hosted servers, so set
the Cloudinary values in the production backend environment for permanent
public images.
