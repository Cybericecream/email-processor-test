import { webAdapter } from "./adapters/web"

export default {
	fetch: webAdapter,

	async email(message: ForwardableEmailMessage, env: Env, ctx: ExecutionContext): Promise<void> {
		const sender = message.from;
		const recipient = message.to;
		const subject = message.headers.get('subject') || '';
		const body = await new Response(message.raw).text();

		await env.DB.prepare(
			'INSERT INTO emails (sender, recipient, subject, body, received_at) VALUES (?, ?, ?, ?, ?)'
		).bind(sender, recipient, subject, body, new Date().toISOString()).run();

		console.log(`Stored email from ${sender} to ${recipient} with subject ${subject}`);
	},
} satisfies ExportedHandler<Env>;
