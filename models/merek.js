'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Merek extends Model {
        static associate(models) {}
    }
    Merek.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: false
        }
    }, {
        sequelize,
        modelName: "Merek",
        paranoid: true, // Enable soft delete
        timestamps: true
    });
    return Merek;
};
