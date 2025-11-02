const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI)
    .then((res) => {
        console.log('Connection Successfully');
    })
    .catch((error => {
        console.log('Connection Failed');
        console.log('error', error)
    }))