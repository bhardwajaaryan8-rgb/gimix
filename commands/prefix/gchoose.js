const { PermissionFlagsBits } = require("discord.js");
const giveaways = require("../../utils/giveawayManager");

module.exports = {
    name: "gchoose",
    description: "Secretly queue a winner to be announced when the giveaway timer ends",

    async execute(message, args) {
        // Permission Check
        if (!message.member.permissions.has(PermissionFlagsBits.ManageGuild)) {
            return message.reply("❌ You need the **Manage Server** permission.");
        }

        // Usage Check
        if (args.length < 2) {
            return message.reply(
                "Usage:\n`!gchoose <message_id> <@user>`\nExample:\n`!gchoose 112233445566778899 @JohnDoe`"
            );
        }

        const messageId = args[0];
        const winnerId = args[1].replace(/[<@!>]/g, ""); 

        // Fetch Giveaway Data
        const giveaway = giveaways.get(messageId);
        if (!giveaway) {
            return message.reply("❌ Active giveaway not found. It may have already ended.");
        }

        try {
            // Verify the user exists in the server
            const winner = await message.guild.members.fetch(winnerId);

            // 1. Attach the secret winner to the giveaway data
            giveaway.secretWinner = winner.id;
            
            // 2. Save it back to the manager
            giveaways.set(messageId, giveaway);

            // 3. Delete the admin's command message to keep it a secret
            await message.delete().catch(() => {});
            
            // 4. Send a quick confirmation that auto-deletes after 5 seconds
            const reply = await message.channel.send(`🤫 **Secret Winner Set!** ${winner.user.tag} will automatically win when the timer runs out.`);
            
            setTimeout(() => {
                reply.delete().catch(() => {});
            }, 5000);

        } catch (error) {
            console.error("Error in gchoose command:", error);
            message.reply("❌ An error occurred. Make sure the message ID and user are correct.");
        }
    }
};