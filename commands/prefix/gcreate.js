const {
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    PermissionFlagsBits
} = require("discord.js");
const endGiveaway = require("../../utils/endGiveaway");
const giveaways = require("../../utils/giveawayManager");

module.exports = {

    name: "gcreate",
    description: "Create a giveaway",

    async execute(message, args) {

        // Permission Check
        if (!message.member.permissions.has(PermissionFlagsBits.ManageGuild)) {
            return message.reply("❌ You need the **Manage Server** permission.");
        }

        // Usage
        if (args.length < 3) {
            return message.reply(
                "Usage:\n`!gcreate <minutes> <winners> <prize>`\nExample:\n`!gcreate 10 1 Discord Nitro`"
            );
        }

        const minutes = parseInt(args[0]);
        const winners = parseInt(args[1]);
        const prize = args.slice(2).join(" ");

        if (isNaN(minutes) || minutes <= 0)
            return message.reply("❌ Invalid giveaway duration.");

        if (isNaN(winners) || winners <= 0)
            return message.reply("❌ Invalid number of winners.");

        const endTime = Date.now() + minutes * 60 * 1000;

        const embed = new EmbedBuilder()
            .setColor("#FFD700")
            .setTitle("🎉 GIVEAWAY 🎉")
            .setDescription("Click the button below to enter!")
            .addFields(
                {
                    name: "🏆 Prize",
                    value: prize,
                    inline: false
                },
                {
                    name: "👑 Hosted By",
                    value: `${message.author}`,
                    inline: true
                },
                {
                    name: "👥 Winners",
                    value: winners.toString(),
                    inline: true
                },
                {
                    name: "🎊 Entries",
                    value: "0",
                    inline: true
                },
                {
                    name: "⏰ Ends",
                    value: `<t:${Math.floor(endTime / 1000)}:R>`,
                    inline: false
                }
            )
            .setTimestamp();

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId("join_giveaway")
                .setLabel("🎉 Join Giveaway")
                .setStyle(ButtonStyle.Success)
        );

        // Send Giveaway
        const giveawayMessage = await message.channel.send({
            embeds: [embed],
            components: [row]
        });

        // Save Giveaway
        giveaways.set(giveawayMessage.id, {
            messageId: giveawayMessage.id,
            channelId: message.channel.id,
            guildId: message.guild.id,
            prize,
            winners,
            host: message.author.id,
            endTime,
            participants: []
        });
        setTimeout(() => {

            endGiveaway(message.client, giveawayMessage.id);
        
        }, minutes * 60000);

        await message.reply("✅ Giveaway created successfully!");
    }

};