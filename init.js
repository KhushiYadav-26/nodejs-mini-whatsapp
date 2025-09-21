const mongoose=require("mongoose");
const Chat=require("./models/chat.js");
main()
.then(()=>{
    console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}
let allChats=[{
    from:"neha",
    to:"priyanka",
    msg:"send me your assignment",
    created_at:new Date()
},{
    from:"khushi",
    to:"payal",
    msg:"teach me JS callbacks",
    created_at:new Date(),
},{
    from:"Ashish",
    to:"Abhishek",
    msg:"Lets go for a trip",
    created_at:new Date(),
},{
    from:"khushbu",
    to:"Reeta",
    msg:"Your profile photo is awesome!",
    created_at:new Date(),
}]

Chat.insertMany(allChats);