import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event("member_joined_channel", async ({ event, say }) => {
     if (event.channel === process.env.CHANNEL_ID) {
        await say(`You only have one shot, <@${event.user}> 💡`)
     }
    });

    app.message(/^!roll$/i, async ({ say }) => {
        const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
        const roll = Math.floor(Math.random() * 6) + 1;
        const dieEmoji = dceFaces[roll - 1];
        
        await say(`You rolled a *${roll}* ${dieEmoji}`);
    });

    app.message(/^!coinflip$/i, async ({ say }) => {
        const coin = Math.random() < 0.5 ? "Heads" : "Tails";
        await say(`It landed on *${result}* 🪙!`);
    });
    
    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();
