const express = require('express');
const uuid = require('uuid');
const user = require('../Users');
const Router = express.Router();

const users = require('../models/user_model');

//Endpoints go here

//Read all users
Router.get('/users', async (req,res) => {

    try {
        //using the find method to query the database for all members

    const allusers = await usersrun.find().lean()

    res.status(200).send({msg: 'Users Fecthed Successfully', users: allusers});

    } catch (error) {
        console.error('Error fetching users', error);
        return res.status(500).send({ msg: 'Internal Server error'});
    }




    // let msg = 'success';
    // let count = users.length;
    // if (count=== 0) {
    //     msg = 'There are no users'
    // }

    //  //let status = 200

    //  res.status(200).send({msg,count,users});

});


//Add a member
Router.post('/add', async (req,res) => {
    //object destructuring
    const {name, occupation, age} = req.body;

    if (!name || !occupation || !age) 
        return res.status(400).send({status: 'error', msg:'All fields required'})



try {
    //create a new user instance

    const newuser = new users();
    newuser.name = name;
    newuser.occupation = occupation;
    newuser.age = age;

    //save new user

await  newuser.save()

res.status(201).send({msg: 'User added successfully', usersrun: newuser})


} catch (err) {
 console.error(res.status(500).send({msg:'internal server error'}))
}
})
    // const count = users.push({
    //     id: uuid.v1(),
    //     name,
    //     occupation,
    //     age,
    //     is_online:false
    // });

    // res.status(200).send({status: 'ok', msg: 'success', count, members})



//\update a member
Router.put('/edit', async (req,res) => {
    const {name, occupation, age, is_online,id} = req.body;

    //Check for any id by user
    if(!id) {
        return res.status(400).send({status: 'error', msg: 'please enter a valid id'});
    }

try {
    //find the member by id and update their details
    const doc = await users.findOne({_id: id});
if(!doc) {
    return res.status(400).send({msg: "user with id does not exist"})

} users.name = name ? name: users.name;
  users.occupation = occupation ? occupation : users.occupation;
  users.age = age ? age : users.age;
  users.is_online = is_online ? is_online : users.is_online;
    await users.save();
  users.index = users;

  return res.status(200).send({status: 'ok', msg: 'success', users})
} 

catch (error) {
    console.error("Error updating member", error);
    return res.status(500).send({msg: "Internal Server Error"})

}





//     let index = -1

//     // check for valid id by user
//     let user = users.find((user)=>{
//     index ++
//     return (user.id === id)
// })

// if(!user){
//     return res.status(400).send({status: 'error', msg: `user with ${id} not found`});
//     }

  /*
  const [user] = users.filter((user) => {
    return user.id ===id;
  });
   */ 
  
  
});

// delete a user
Router.delete('/delete', (req,res) => {
    const {id} = req.body;

    //check for any id sent by user
    if (!id)
        return res.status(400).send({status: 'error', msg: 'please enter id'});

    //check for user existence
    let index =-1
    const found = users.some((users) => {
        index++
        return user.id === id
});

if(!found)
    return res.status(400).send({status: 'error', msg: 'user not found'});


// delete user 
users.splice(index, 1);
return res.status(200).send({status: 'ok', msg: 'successfully deleted', users});
});


//get a single user by id
Router.post('/single_users', (req, res) => {
    const {id} = req.body;
    //check for any id sent by user
    if (!id)
        return res.status(400).send({status: 'error', msg: 'please enter id'});

    const nUsers =users.filter((user) => user.id === id);
     if(nUsers.lenght === 0)
        return res.status(400).send({status: 'error', msg: `please enter ${id}`});

    res.status(400).send({status: 'error', msg: 'successful.', users: mUsers[0]});  
})






module.exports = Router;