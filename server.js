import 'dotenv/config'
import express from 'express'

// bring in the MongoClient to help with the connection
import { MongoClient } from 'mongodb'

// assign the connection string to a variable
const connectionString = process.env.MONGO_URI

const app = express()
const port = 3001;



// create an instance of the client for the initial connection
const client = new MongoClient(connectionString)

app.get('/', async(req, res) => {
// make an async function to handle the connection (and any errors)
    try {
        // connect client to the server
        await client.connect()
        // Establish and verify connection
        await client.db("admin").command({ ping: 1 });
        console.log("Connected successfully to MongoDB!");
        res.send({message: "Successfuly connected to the database!!"})
    }catch(error){
        res.status(500).json({message})
    } finally {
    // Ensures that the client will close when you finish/error
        await client.close();
    }
})
app.listen(port, () => {
    console.log('Listening on port: ' + port)
})