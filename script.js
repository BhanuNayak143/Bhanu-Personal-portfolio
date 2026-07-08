const text = [
"Full Stack Developer",
"AI Enthusiast",
"Web Designer"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

if(count === text.length){
count = 0;
}

currentText = text[count];

letter = currentText.slice(0, ++index);

document.getElementById("typing")
.innerText = letter;

if(letter.length === currentText.length){

count++;
index = 0;

setTimeout(type,1000);

}
else{

setTimeout(type,100);

}

})();
function toggleChat(){
    let box=document.getElementById("chatBox");

    if(box.style.display==="flex"){
        box.style.display="none";
    }else{
        box.style.display="flex";
    }
}

function chatBot(){

let input=document.getElementById("userInput");
let msg=input.value.trim().toLowerCase();

if(msg==="") return;

let body=document.getElementById("chatBody");

body.innerHTML+=`
<div class="user">${msg}</div>
`;

let reply="";

if(msg.includes("about")){
reply="👨 Bhanu Prakash.SR is a Frontend Developer (Fresher) passionate about building responsive and modern web applications.";
}

else if(msg.includes("skill")){
reply="💻 Skills:<br>HTML<br>CSS<br>JavaScript<br>React<br>Java<br>SQL<br>Git & GitHub";
}

else if(msg.includes("project")){
reply="🚀 Projects:<br>✔ E-commerce Website (MERN)<br>✔ Job Listing Portal<br>✔ BMI Calculator<br>✔ Portfolio Website";
}

else if(msg.includes("education")){
reply="🎓 MCA (Pursuing)<br>Bsc Graduate";
}



else if(msg.includes("contact")){
reply="📧 Email: bhanuchandusr143@gmail.com<br>📱 Phone: +91 9945761472";
}

else if(msg.includes("github")){
reply='<a style="color:cyan" href="https://github.com/BhanuNayak143.git" target="_blank">Open GitHub</a>';
}

else if(msg.includes("linkedin")){
reply='<a style="color:cyan" href="https://linkedin.com/in/bhanunayak-143r" target="_blank">Open LinkedIn</a>';
}

else if(msg.includes("resume")){
reply='<a style="color:cyan" href="Frontend.pdf" target="_blank">Download Resume</a>';
}

else if(msg.includes("hello") || msg.includes("hi")){
reply="👋 Hello! Nice to meet you. Ask me about my skills, projects, education or contact.";
}

else if(msg.includes("location")){
    reply="Simpadipura,Madhure(H),DB pur(T),Bengaluru Rural,Karnataka";
}

else if(msg.includes("thanks")){
    reply="you're welcome!";
}

else if(msg.includes("hobbies")){
    reply = "🎯 My hobbies are coding, learning new technologies, and solving programming problems.";
}

else if(msg.includes("goal")){
    reply = "🎯 My goal is to become a Full Stack Developer.";
}

else if(msg.includes("strength")){
    reply = "💪 My strengths are quick learning, problem-solving, and teamwork.";
}

else if(msg.includes("experience")){
    reply = "💼 Although I am a fresher,I have gained hands-on experience by devoloping multiple frontend and full-stack projects using modern web technologies.";
}

else if(msg.includes("internship")){
    reply = "📚 Built the fullstack for a job listing portal during a 3-month internship at Amdox Technologies,enabling job seekers to browse,search,and filter job openings.";
}

else if(msg.includes("hello") || msg.includes("hi")){
    reply="👋 Hello! Welcome to my portfolio. How can I help you today?";
}

else if(msg.includes("how are you")){
    reply="😊 I'm doing great! Thanks for asking. How are you?";
}

else if(msg.includes("good morning")){
    reply="🌞 Good morning! Hope you have a wonderful day.";
}

else if(msg.includes("good afternoon")){
    reply="☀️ Good afternoon! How can I help you today?";
}

else if(msg.includes("good evening")){
    reply="🌆 Good evening! Welcome to my portfolio.";
}

else if(msg.includes("good night")){
    reply="🌙 Good night! Have a restful sleep.";
}

else if(msg.includes("what's your name") || msg.includes("who are you")){
    reply="🤖 I'm Bhanu's AI Assistant. I'm here to answer questions about his portfolio.";
}

else if(msg.includes("thank you") || msg.includes("thanks")){
    reply="😊 You're welcome! Happy to help.";
}

else if(msg.includes("bye")){
    reply="👋 Goodbye! Thanks for visiting my portfolio. Have a great day!";
}

else if(msg.includes("nice")){
    reply="😊 Thank you! I'm glad you like it.";
}

else if(msg.includes("help")){
    reply="🤖 You can ask me about Bhanu's skills, projects, education, resume, GitHub, LinkedIn, experience, or contact details.";
}

else if(msg.includes("joke")){
    reply="😄 Why do programmers prefer dark mode? Because light attracts bugs!";
}

else if(msg.includes("favorite language")){
    reply="💻 Bhanu enjoys working with JavaScript and React for building modern web applications.";
}

else if(msg.includes("can you help me")){
    reply="😊 Of course! Ask me anything about Bhanu's portfolio.";
}

else if(msg.includes("who made you")){
    reply="🤖 I was created by Bhanu Prakash as part of his AI-powered portfolio project.";
}




else{
reply="🤖 >• Sorry! I didn't understand. Try asking about skills, projects, education,experience,strength,internship, resume, GitHub, LinkedIn, contact,";
}

setTimeout(()=>{
body.innerHTML+=`
<div class="bot">${reply}</div>
`;

body.scrollTop=body.scrollHeight;

},500);

input.value="";
}

particlesJS("particles-js", {

particles:{

number:{
value:100
},

color:{
value:"#00bfff"
},

shape:{
type:"circle"
},

opacity:{
value:0.5
},

size:{
value:3
},

line_linked:{
enable:true,
distance:150,
color:"#00bfff",
opacity:0.4
},

move:{
enable:true,
speed:3
}

}

});