
const data = [
    {
        id: 1,
        paragraph: "Java is a powerful, object-oriented programming language widely used for building enterprise-level applications, Android apps, and large systems. It follows the principle of 'write once, run anywhere' using the Java Virtual Machine (JVM).",
        boxid: "box1",
        btn:"btn1"
    },
    {
        id: 2,
        paragraph: "Python is a high-level, easy-to-learn programming language known for its simple syntax and readability. It is widely used in web development, data science, artificial intelligence, automation, and scripting.",
        boxid: "box2",
        btn:"btn2"
    },
    {
        id: 3,
        paragraph: "JavaScript is a versatile programming language mainly used for web development. It allows developers to create interactive and dynamic web pages, and it runs directly in the browser as well as on servers using Node.js.",
        boxid: "box3",
        btn:"btn3"
    }
];
function displayData() {
    let trs = '';
    for (let item of data) {
        trs += `

            <div class="box">

            <div class="h1"><h1 class=${item.boxid}>${item.id}</h1></div>
            <p>${item.paragraph}</p>
            <button class="${item.btn}">Read More</button>

            </div>`
    }

    let element = document.getElementById('card');
    element.innerHTML = trs;
    console.log(trs);
}
displayData()