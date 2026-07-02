const giveaways = require("../utils/giveawayManager");
const { EmbedBuilder } = require("discord.js");
module.exports = {

    name: "interactionCreate",

    async execute(interaction) {

        if (!interaction.isButton()) return;

        if (interaction.customId !== "join_giveaway") return;

        const giveaway = giveaways.get(interaction.message.id);

        if (!giveaway) {
            return interaction.reply({
                content: "❌ Giveaway not found.",
                ephemeral: true
            });
        }

        if (giveaway.participants.includes(interaction.user.id)) {
            return interaction.reply({
                content: "❌ You already joined this giveaway.",
                ephemeral: true
            });
        }

        giveaway.participants.push(interaction.user.id);

        const embed = EmbedBuilder.from(interaction.message.embeds[0]);

        embed.spliceFields(
            3,
            1,
            {
                name: "🎊 Entries",
                value: giveaway.participants.length.toString(),
                inline: true
            }
        );

        await interaction.update({
            embeds: [embed]
        });
    }

};