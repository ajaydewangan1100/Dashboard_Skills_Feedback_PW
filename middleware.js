// Asks for a username and password before showing the page or the data
export default function middleware(request) {
  const { DASHBOARD_USER, DASHBOARD_PASSWORD } = process.env;
  if (DASHBOARD_USER && DASHBOARD_PASSWORD) {
    const expected = 'Basic ' + btoa(DASHBOARD_USER + ':' + DASHBOARD_PASSWORD);
    if (request.headers.get('authorization') === expected) return;
  }
  return new Response('Login required', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Feedback dashboard"' } });
}
