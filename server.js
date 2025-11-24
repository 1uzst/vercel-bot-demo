const express = require('express');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(express.json());

app.post('/api/send', async (req, res) => {
   try {
      const userQuestion = req.body.text;
      const response = await axios({
         method: 'post',
         url: 'https://api.openai.com/v1/completions',
         headers: {
            Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
            'Content-Type': 'application/json'
         },
         data: {
            model: 'text-davinci-003',
            prompt: userQuestion,
            max_tokens: 100
         }
      });

      res.json({ answer: response.data.choices[0].text });
   } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
   }
});

app.listen(process.env.PORT || 3000, () => console.log('Server started.'));
