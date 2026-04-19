import styles from './styles.dist.css';

const html = `<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>Email Processor</title>
	<link rel="stylesheet" href="/styles.css">
</head>
<body class="min-h-screen bg-white">
</body>
</html>`;

export default {
	async fetch(request: Request): Promise<Response> {
		const url = new URL(request.url);

		if (url.pathname === '/styles.css') {
			return new Response(styles, { headers: { 'Content-Type': 'text/css' } });
		}

		if (url.pathname === '/') {
			return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
		}

		return new Response('Not Found', { status: 404 });
	},

	async email(message: ForwardableEmailMessage, env: Env, ctx: ExecutionContext): Promise<void> {
		const sender = message.from;
		const recipient = message.to;
		const subject = message.headers.get('subject') || '';

		console.log(
			`Processing email from ${sender} to ${recipient} with subject ${subject}`,
		);
	},
} satisfies ExportedHandler<Env>;
