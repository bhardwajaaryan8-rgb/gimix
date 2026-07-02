module.exports = {

    name: "messageCreate",

    async execute(message, client) {

        if (message.author.bot) return;

        const prefix = process.env.PREFIX;

        if (!message.content.startsWith(prefix)) return;

        const args = message.content.slice(prefix.length).trim().split(/ +/);

        const commandName = args.shift().toLowerCase();

        const command = client.prefixCommands.get(commandName);
        console.log("Command typed:", commandName);
console.log("Command object:", command);

        if (!command) return;

        try {

            command.execute(message, args);

        } catch (err) {

            console.error(err);

            message.reply("Something went wrong.");

        }

    }

};