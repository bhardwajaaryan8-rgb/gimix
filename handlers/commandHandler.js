const fs = require("fs");
const path = require("path");

module.exports = (client) => {

    client.prefixCommands = new Map();

    const prefixPath = path.join(__dirname, "..", "commands", "prefix");

    if (!fs.existsSync(prefixPath)) {
        fs.mkdirSync(prefixPath, { recursive: true });
    }

    const commandFiles = fs.readdirSync(prefixPath).filter(file => file.endsWith(".js"));

    for (const file of commandFiles) {

        const command = require(path.join(prefixPath, file));

        client.prefixCommands.set(command.name, command);

    }

    console.log(`Loaded ${client.prefixCommands.size} prefix commands.`);

};