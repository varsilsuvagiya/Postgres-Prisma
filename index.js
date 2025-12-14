import express from 'express';
import "dotenv/config";
import routes from './routes/index.js';

const app = express();

// ** Router Setup **
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(routes);


app.get('/', (req, res) => {
    res.send('Hello World!');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});


