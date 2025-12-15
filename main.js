// //                          part1
// // Q1:
// const path = require("node:path")
// const fs = require("node:fs")
// const filePath = path.resolve("./big.txt")

// const readStream=fs.createReadStream(filePath,{encoding:"utf-8"})
// readStream.on('data',(chunk)=>{
//     console.log(chunk);
// })

// ===============================================

// // Q2       l7d writeDest mzbota w 3mlt copy f el file el tany b3d kda lsa
// const path=require("node:path")
// const fs=require("node:fs")
// const fileSource=path.resolve("./source.txt")
// const fileDest=path.resolve("./dest.txt")
// const readSource=fs.createReadStream(fileSource,{encoding:"utf-8"})
// const writeDest=fs.createWriteStream(fileDest,{encoding:"utf-8"})
// const readDest=fs.createReadStream(fileDest,{encoding:"utf-8"})
// readSource.pipe(writeDest)
// writeDest.on("finish",(chunk)=>{
//     console.log("Done",chunk);
// })

// ===============================================
// // Q3
// const fs = require('fs');
// const zlib = require('zlib');

// const file = fs.createReadStream('./data.txt');
// const compress = fs.createWriteStream('./data.txt.gz');

// file.pipe(zlib.createGzip()).pipe(compress);

// ===============================================

// //                          part2
// // Q1

// const http=require("node:http")
// const fs = require("fs");
// let port=3000

// const server = http.createServer((req, res) => {
//   if (req.url === '/user' && req.method === 'POST') {
//     let body = '';

//     req.on('data', (chunk) => {
//         body += chunk});
    
//     req.on('end', () => {
//       const newUser = JSON.parse(body);
//       const users = JSON.parse(fs.readFileSync('users.json', 'utf8'));
//       const exists = users.find(emaiil => emaiil.email === newUser.email);
//       if (exists) {
//         res.end(JSON.stringify({
//              message: 'Email already exists.' }));
//       } else {
//         newUser.id = users.length + 1;
//         users.push(newUser);
//         fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
//         res.end(JSON.stringify({ message: 'User added successfully.' }));
//       }
//     });
//   }
// });

// server.listen(3000, (port) =>{
//      console.log(`Server running on port ${port}` )});
// ===============================================

// Q2
// const http=require("node:http")
// const fs = require("fs");
// let port=3000
// if (req.url.startsWith('/user/') && req.method === 'PATCH') {
//   const id = parseInt(req.url.split('/')[2]);
//   let body = '';
//   req.on('data', (chunk) =>{ body += chunk});
//   req.on('end', () => {
//     const updateData = JSON.parse(body);
//     const users = JSON.parse(fs.readFileSync('users.json', 'utf8'));
//     const user = users.find((abc) => {abc.id === id});

//     if (!user) {
//       res.end(JSON.stringify({ message: 'User ID not found.' }));
//     } else {
//       Object.assign(user, updateData);
//       fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
//       res.end(JSON.stringify({ message: 'User age updated successfully.' }));
//     }
//   });
// }
// ==============================================
// Q3
// const http=require("node:http")
// const fs = require("fs");
// let port=3000
// if (req.url.startsWith('/user/') && req.method === 'DELETE') {
    //   const id = parseInt(req.url.split('/')[2]);
    //   let users = JSON.parse(fs.readFileSync('users.json', 'utf8'));
//   const userIndex = users.findIndex(u => u.id === id);

//   if (userIndex === -1) {
//     res.end(JSON.stringify({ message: 'User ID not found.' }));
//   } else {
    //     users.splice(userIndex, 1);
    //     fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
    //     res.end(JSON.stringify({ message: 'User deleted successfully.' }));
    //   }
    // }
    // ================================================
    // Q4
//     const http=require("node:http")
//     const fs = require("fs");
//     let port=3000

// if (req.url === '/user' && req.method === 'GET') {
//   const users = JSON.parse(fs.readFileSync('users.json', 'utf8'));
//   res.end(JSON.stringify(users));
// }


// 
// //                          part3
// // Q1
// it is a mechanism that makes node handle asynchronous operations on a single thread.
// It checks for tasks, callbacks & promises without blocking the main thread.

// // Q2
// libuv is a "C library" that node uses to handle asynchronous operations, it provides low-level infrastructure that makes noed non-blocking.

// // Q3
// it handles asynchronous operations by using its single thread event loop, libuv & callback queues.

// // Q4
// callstack: it’s a last in, first out stack that tracks currently executing functions,every time a function runs, it goes to the stack, when it finishes, it pop off.
// Event Queue: it’s a first in, first out queue that holds events to be processed, when the call stack is empty, the event loop takes the first message from the queue and pushes its callback to the call stack.
// Event Loop: it’s a process that monitors the call stack and event queue, when the call stack is empty, it takes the first event from the queue and pushes its callback to the stack for execution.

// // Q5
// nodeJS thread pool is a pool of threads used to execute asynchronous operations in the background, allowing the main thread to continue processing other tasks. and this is managed by libuv .

// // Q6
// nodejS handles blocking and non-blocking code execution through its event-driven& single-threaded architecture. blocking operations are those that block the execution of subsequent code until they complete,
// while non-blocking operations allow the program to continue executing other code while waiting for an operation to finish. 
