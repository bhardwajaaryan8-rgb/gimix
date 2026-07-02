const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database/giveaways.db");

db.serialize(() => {

    db.run(`
        CREATE TABLE IF NOT EXISTS giveaways (
            id INTEGER PRIMARY KEY AUTOINCREMENT,

            messageId TEXT,
            channelId TEXT,
            guildId TEXT,

            prize TEXT,

            winners INTEGER,

            endTime INTEGER,

            ended INTEGER DEFAULT 0
        )
    `);

});

module.exports = db;