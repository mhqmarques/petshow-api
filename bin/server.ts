import "reflect-metadata";
import express from 'express';
import "../src/database"

const app = express();

app.use(express.json())

app.listen(3000, () => console.log('server is running!!'));