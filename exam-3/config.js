/* Settings for the "Ask Claude" tab. Both values are public and safe to commit.
 * The tab stays hidden until both are filled in (see SETUP.md). */
window.ASK_CONFIG = {
  // OAuth client ID from Google Cloud, ending in .apps.googleusercontent.com
  googleClientId: "782562035216-k9locj4v844dhgsldkjjt4nv2jo7qm04.apps.googleusercontent.com",
  // Address of the Cloudflare Worker, like https://chem-exam-2-ask.NAME.workers.dev
  workerUrl: "https://chem-exam-2-ask.ohrbyte-dev.workers.dev",
  // Which exam this copy of the site is for; the server keeps progress and the tutor's notes per exam
  site: "exam3"
};
