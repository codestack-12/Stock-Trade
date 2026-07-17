const { model } = require("mongoose");

const { PositionsSchema, PositionsSchemas } = require("../schemas/PositionsSchemas");

const PositionsModel = new model("position", PositionsSchemas);

module.exports = { PositionsModel };