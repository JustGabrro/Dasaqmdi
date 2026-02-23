const mongoose = require('mongoose');

const connectMongoDatabase = async () => {
	mongoose.set('strictQuery', true);

	const connected = await mongoose.connect(
		'mongodb+srv://idea:ofidea001@cluster0.u4h04cl.mongodb.net/'
	);

	console.log((`Mongo Connected: ${connected.connection.host}`));
};

module.exports = connectMongoDatabase;