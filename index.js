const express = require('express');
const { use } = require('react');
const cors= require('cors');

const app = express();

//middleware
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 8000;

app.get('/', (req, res)=>{
    res.send("Hello from Express server");
})

const users=[
    {id: 1, name:"Abdur rahman", age:12},
    {id: 2, name:"Ramim hasan", age:13},
    {id: 3, name:"Sagor Hossain", age:15},

]

app.get('/users', (req,res)=>{
    res.send(users);
})

app.post('/users', (req,res)=>{
    console.log("New User created.", req.body);

    const newUser= req.body;
    newUser.id= users.length+1;
    users.push(newUser);

    res.send({success:true, data: newUser, message:"Successfully new user created"});
})

app.listen(port, ()=>{
    console.log(`Server is running on ${port}`);
})