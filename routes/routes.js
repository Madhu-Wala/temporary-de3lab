import express from 'express';
import { fetch,fetchById,create,update,deleteRec,sortedStocks,groupedStocks,highClose,avgClose,top5,createIndex, fetchBySymbol } from '../Controller/niftyController.js';
// Route: niftyRoute.js

const route= express.Router();
//create record
route.post('/create',create);
route.get('/fetch',fetch);
route.get('/fetch/:id', fetchById);
//update record
route.put('/update/:id',update);
//delete record
route.delete('/delete/:id',deleteRec);
// Advanced Queries
route.get("/sorted", sortedStocks);
route.get("/grouped", groupedStocks);
route.get("/highClose", highClose);

// Aggregation Pipeline
route.get("/avgClose", avgClose);
route.get("/top5", top5);

// Indexing
route.get("/createIndex", createIndex);
route.get('/bySymbol', fetchBySymbol);
export default route;