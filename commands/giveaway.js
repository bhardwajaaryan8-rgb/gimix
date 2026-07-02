const {
    SlashCommandBuilder,
    PermissionFlagsBits
} = require("discord.js");

module.exports = {

    data: new SlashCommandBuilder()

        .setName("giveaway")
        .setDescription("Giveaway commands")

        .addSubcommand(sub =>
            sub

                .setName("create")

                .setDescription("Create a giveaway")

                .addStringOption(option =>
                    option

                        .setName("prize")

                        .setDescription("Prize")

                        .setRequired(true)
                )

                .addIntegerOption(option =>
                    option

                        .setName("minutes")

                        .setDescription("Duration in minutes")

                        .setRequired(true)
                )

                .addIntegerOption(option =>
                    option

                        .setName("winners")

                        .setDescription("Number of winners")

                        .setRequired(true)
                )

        )

        .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

    async execute(interaction) {

        const sub = interaction.options.getSubcommand();

        if (sub === "create") {

            const prize = interaction.options.getString("prize");

            const minutes = interaction.options.getInteger("minutes");

            const winners = interaction.options.getInteger("winners");

            await interaction.reply({

                content:
`Prize: ${prize}
Minutes: ${minutes}
Winners: ${winners}`

            });

        }

    }

}