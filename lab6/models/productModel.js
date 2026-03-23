const dynamodb = require("../config/dynamodb");

const table = "Products";

exports.getAll = async() => {
    const params = { TableName: table };
    const data = await dynamodb.scan(params).promise();
    return data.Items;
};

exports.create = async(product) => {
    const params = {
        TableName: table,
        Item: product
    };
    return dynamodb.put(params).promise();
};

exports.delete = async(id) => {
    const params = {
        TableName: "Products",
        Key: { id }
    };

    return dynamodb.delete(params).promise();
};
exports.getById = async(id) => {

    const params = {
        TableName: "Products",
        Key: { id }
    };

    const data = await dynamodb.get(params).promise();

    return data.Item;

};