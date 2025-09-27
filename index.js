require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildInvites
  ]
});

const token = process.env.TOKEN;

// Your specific invite code and role ID
const inviteCode = "Wz5fKtNnjg"; // the part after discord.gg/
const roleId = "1421451088976019506"; // role ID for 𝗳𝗮𝗺𝗶𝗹𝘆

client.once("ready", () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

client.on("guildMemberAdd", async (member) => {
  try {
    // Fetch all invites from the server
    const invites = await member.guild.invites.fetch();
    const usedInvite = invites.find(inv => inv.code === inviteCode);

    if (!usedInvite) return; // user didn't join using this invite

    // Assign the role
    const role = member.guild.roles.cache.get(roleId);
    if (!role) return;

    await member.roles.add(role);
    console.log(`🎉 Assigned ${role.name} to ${member.user.tag}`);
  } catch (err) {
    console.error("❌ Error assigning role:", err.message);
  }
});

client.login(token);
