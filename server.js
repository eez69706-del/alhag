const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

// الاتصال بـ MongoDB
const uri = "mongodb+srv://eez69706_db_user:rawadezo@cluster0.1kbiveq.mongodb.net/?appName=Cluster0";

mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => console.log('✅ Connected to MongoDB'))
.catch((err) => console.log('❌ MongoDB connection error:', err));

// موديل الحدث
const eventSchema = new mongoose.Schema({
    type: String, // login, logout, leave, resignation
    user: String,
    date: { type: Date, default: Date.now }
});
const Event = mongoose.model('Event', eventSchema);

// إعداد سيرفر Express
const app = express();
app.use(bodyParser.json());

// إضافة حدث جديد
app.post('/event', async (req, res) => {
    const { type, user } = req.body;
    try {
        const newEvent = new Event({ type, user });
        await newEvent.save();
        res.status(200).send({ message: 'تم حفظ الحدث' });
    } catch (err) {
        res.status(500).send({ error: 'حدث خطأ' });
    }
});

// جلب كل الأحداث
app.get('/events', async (req, res) => {
    try {
        const events = await Event.find().sort({ date: -1 });
        res.status(200).send(events);
    } catch (err) {
        res.status(500).send({ error: 'حدث خطأ' });
    }
});

app.listen(3000, () => console.log('Server running on port 3000'));
