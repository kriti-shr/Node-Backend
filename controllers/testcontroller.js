// const hello = (request,response)=>{
//     response.send("Good Morning")
// }
// function hello2(request,response){
//     response.send("Hi there")
// }
exports.hello = (request,response)=>{
    response.send({Message:"Good Morning"})
}
exports.hello2=(request,response)=>{
    response.send("Hi there")
}