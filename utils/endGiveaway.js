const {
    EmbedBuilder,
    ActionRowBuilder
} = require("discord.js");

const giveaways = require("./giveawayManager");

module.exports = async function(client, messageId){

    const giveaway = giveaways.get(messageId);

    if(!giveaway) return;

    const channel = await client.channels.fetch(giveaway.channelId).catch(()=>null);

    if(!channel) return;

    const message = await channel.messages.fetch(messageId).catch(()=>null);

    if(!message) return;

    let winnerText = "No valid participants.";

    // 1. Check if a secret winner was chosen via !gchoose
    if (giveaway.secretWinner) {
        
        winnerText = `<@${giveaway.secretWinner}>`;
        
    } 
    // 2. Otherwise, pick randomly from participants like normal
    else if(giveaway.participants.length > 0){

        const winner =
        giveaway.participants[
            Math.floor(Math.random()*giveaway.participants.length)
        ];

        winnerText = `<@${winner}>`;

    }

    const embed = new EmbedBuilder()

        .setColor("Red")

        .setTitle("🎉 Giveaway Ended")

        .addFields(

            {
                name:"🏆 Prize",
                value:giveaway.prize
            },

            {
                name:"🎊 Winner",
                value:winnerText
            }

        );

    await message.edit({

        embeds:[embed],

        components:[]
    });

    // 3. Announce the winner (or announce that nobody won)
    if (winnerText !== "No valid participants.") {
        await channel.send(
            `🎉 Congratulations ${winnerText}! You won **${giveaway.prize}**!`
        );
    } else {
        await channel.send(
            `The giveaway for **${giveaway.prize}** ended, but there were no valid participants!`
        );
    }

    giveaways.delete(messageId);

}