# Video storage on Cloudflare R2
Why: GitHub Pages sites may not exceed 1 GB. The app stays on GitHub; videos live in the R2 bucket `medpath-videos`, served by the worker
`medpath-videos` (dev/cloud/worker.js) at https://medpath-videos.sanaullahsafi.workers.dev/v/<name>.
Status check: `curl -s "https://medpath-videos.sanaullahsafi.workers.dev/have?f=x"` answers {"size":0} when it is live.

If it is not live, set it up with the Cloudflare connector (`execute`):
1. GET /accounts/{id}/r2/buckets. Error 10042 = the owner has not switched on R2 in his dashboard. That is his step (billing); tell him, never subscribe for him.
2. POST /accounts/{id}/r2/buckets {"name":"medpath-videos"}.
3. PUT /accounts/{id}/workers/scripts/medpath-videos as multipart: metadata {"main_module":"worker.js","compatibility_date":"2026-12-01","observability":{"enabled":true},
   "bindings":[{"type":"r2_bucket","name":"B","bucket_name":"medpath-videos"},{"type":"plain_text","name":"INBOX","text":"https://raw.githubusercontent.com/Learnecho/MedPath-Academy/video-inbox/"}]} + worker.js (application/javascript+module).
4. POST /accounts/{id}/workers/scripts/medpath-videos/subdomain {"enabled":true}; PUT .../schedules [{"cron":"*/5 * * * *"}].
Adding a video: dev/video/anime/add.py does it (pushes to the throwaway branch `video-inbox`, asks the worker to pull, checks the size).
Cost: 10 GB free, then about $0.0185 per GB a month (checked Dec 24, 2026); no charge for viewing. Never touch the owner's other Cloudflare project (spi-practice).
