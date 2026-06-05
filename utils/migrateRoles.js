const User = require("../Models/UserModel");

/**
 * Backfills role:"user" on any existing documents that are missing the field.
 * Runs once on server startup and is a no-op once all docs are updated.
 */
const migrateRoles = async () => {
    try {
        const result = await User.updateMany(
            { role: { $exists: false } },   // only docs missing the field
            { $set: { role: "user" } }
        );
        if (result.modifiedCount > 0) {
            console.log(`[migration] Backfilled role:"user" on ${result.modifiedCount} existing user(s).`);
        }
    } catch (err) {
        console.error("[migration] Failed to backfill roles:", err.message);
    }
};

module.exports = migrateRoles;
