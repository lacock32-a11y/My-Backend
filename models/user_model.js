const mongoose = require('mongoose');

const userschema = new mongoose.Schema({
    name: {type: String, required: true},
    age: {type: Number},
    Occupation: {type: String},
    isOnline: {type: Boolean, default: false},
    timestamp: {type:Date, default: Date.now}
},{
    collection: 'usersrun'
})

const model = mongoose.model('usersrun', userschema)

module.exports = model