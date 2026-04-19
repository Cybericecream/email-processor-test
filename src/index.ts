export default {
  async email(message, env, ctx): Promise<void> {
    const sender = message.from;
    const recipient = message.to;
    const subject = message.headers.get("subject") || "";

    console.log(
      `Processing email from ${sender} to ${recipient} with subject ${subject}`,
    );
  },
} satisfies ExportedHandler<Env>;