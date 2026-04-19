import styles from '../styles.dist.css';

function escapeHtml(s: string): string {
	return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

type EmailRow = { id: number; sender: string; recipient: string; subject: string | null; received_at: string };

function renderRow(email: EmailRow): string {
	return `<tr class="border-b border-gray-100">
			<td class="px-4 py-2 text-sm text-gray-500">${escapeHtml(email.received_at)}</td>
			<td class="px-4 py-2 text-sm">${escapeHtml(email.sender)}</td>
			<td class="px-4 py-2 text-sm">${escapeHtml(email.recipient)}</td>
			<td class="px-4 py-2 text-sm">${escapeHtml(email.subject ?? '')}</td>
		</tr>`;
}

export const webAdapter = async (request: Request, env: Env): Promise<Response> => {
    
		const url = new URL(request.url);

		if (url.pathname === '/styles.css') {
			return new Response(styles, { headers: { 'Content-Type': 'text/css' } });
		}

		if (url.pathname === '/') {
			const { results } = await env.DB.prepare(
				'SELECT id, sender, recipient, subject, received_at FROM emails ORDER BY received_at DESC LIMIT 10'
			).all<EmailRow>();

			const rows = results.length
				? results.map(renderRow).join('')
				: '<tr><td colspan="4" class="px-4 py-8 text-center text-gray-400">No emails yet</td></tr>';

			const html = `<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>Email Processor</title>
	<link rel="stylesheet" href="/styles.css">
</head>
<body class="min-h-screen bg-white p-8">
	<h1 class="text-2xl font-bold mb-6">Email Routing Worker</h1>
    <p>Send me an email and I'll display it here! <a href="mailto:worker@loneouthouse.com">worker@loneouthouse.com</a></p>
    <h1 class="text-xl font-bold mb-6">Received Emails</h1>
	<div class="overflow-x-auto">
		<table class="w-full border-collapse border border-gray-200">
			<thead class="bg-gray-50">
				<tr>
					<th class="px-4 py-2 text-left text-sm font-semibold text-gray-700 border-b border-gray-200">Received At</th>
					<th class="px-4 py-2 text-left text-sm font-semibold text-gray-700 border-b border-gray-200">Sender</th>
					<th class="px-4 py-2 text-left text-sm font-semibold text-gray-700 border-b border-gray-200">Recipient</th>
					<th class="px-4 py-2 text-left text-sm font-semibold text-gray-700 border-b border-gray-200">Subject</th>
				</tr>
			</thead>
			<tbody>${rows}</tbody>
		</table>
	</div>
</body>
</html>`;

			return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
		}

		return new Response('Not Found', { status: 404 });
	
}