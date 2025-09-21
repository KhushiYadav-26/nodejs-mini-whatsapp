# nodejs-mini-whatsapp
Mini WhatsApp – A simple Node.js + Express + MongoDB CRUD web app that mimics WhatsApp’s chat list. Add, view, edit, and delete chats with EJS templates.
# 📱 Mini WhatsApp

A minimal WhatsApp-like chat web application built with **Node.js**, **Express**, **MongoDB (Mongoose)** and **EJS** templates.  
It demonstrates full CRUD operations – create, read, update, and delete – on chat messages between users.

---

## 🚀 Features

- 📋 View all chats in a WhatsApp-style list.
- ➕ Create new chats (sender, receiver, message).
- ✏️ Edit existing messages.
- 🗑️ Delete chats.
- 🕒 Automatic timestamp for every chat.
- 🎨 Simple front-end using EJS and CSS.

---

## 🛠️ Tech Stack

| Layer          | Technology              |
|----------------|------------------------|
| Server         | Node.js + Express.js    |
| Database       | MongoDB (Mongoose)      |
| View Engine    | EJS Templates           |
| Styling        | CSS (public/style.css)  |

---


📝 Usage

Visit http://localhost:8080/chats to see all chats.

Click New Chat to create a message.

Click Edit to update a message.

Click Delete to remove a chat.

🧩 Mongoose Chat Model
const chatSchema = new mongoose.Schema({
  from: String,
  to: String,
  msg: String,
  created_at: Date
});

📸 Screenshots
<img width="960" height="484" alt="image" src="https://github.com/user-attachments/assets/73646dda-ada8-49d4-a993-434a053f6b6d" />

