console.log("Hello World")

let button = document.getElementsByClassName("dugme")[0];
let mainText = document.getElementsByClassName("glavni-tekst")[0];
let instructions = document.getElementsByClassName("instrukcije")[0];
let prosekTekst = document.getElementById("prosek-red");
let brIzmerenihTekst = document.getElementById("br-izmerenih");
let macka = document.getElementById("macka");
let play = document.getElementById("PLAY");

play.addEventListener("click", createForm);
button.addEventListener("click", Start)
// *********************** P L A Y ***********************

let container;
let announcement;
let form;
let submit;
let label;
let input;
let username;
let playTraje = false;
let brFailed = 0;
let announcPostoji = false;
let profile;
let dobijenaMacka;

function createForm()
{
    container = document.querySelector(".prosek");

    form = document.createElement("form");
    form.action = "/submit";
    form.method = "POST";
    
    
    submit = document.createElement("button");
    submit.type = "submit";
    submit.textContent ="Submit";

    label = document.createElement("label");
    label.setAttribute("for", "name");
    label.textContent = "Enter username: ";

    input = document.createElement("input");
    input.type = "text";
    input.name = "username";
    input.placeholder = "Username";


    form.appendChild(label);
    form.appendChild(input);
    form.appendChild(submit);

    container.appendChild(form);

    submit.addEventListener("click", (event) =>
{
    event.preventDefault();
    username=input.value;
    status = 0;
    start = 0;
    suma = 0;
    brIzmerenih = 0;
    playTraje = true;
    formaPostoji = true;
    createAnnouncement(username);
});
}

function createAnnouncement(username)
{
    if(announcPostoji) announcement.remove();

    announcPostoji = true;
    announcement = document.createElement("div");
    announcement.style.backgroundColor = "purple";
   

    announcement.style.alignContent = "center";
    announcement.style.borderBottomRightRadius = "15px";

    announcement.style.display = "inline-block";
    announcement.style.width = "300px";
    announcement.style.height = "50px";

    announcement.innerText = username + ": ONGOING TEST!";
    announcement.style.color = "white";
    announcement.style.fontSize = "15px";
    announcement.style.fontWeight = "900";

    mainText.innerText = "TEST: Which cat are you?"
    button.style.backgroundColor = "rgba(81, 22, 231, 0.8)";
    

    let referenca = document.getElementById("prosek-red");
    container.insertBefore(announcement, referenca);
}


function prekiniPlay()
{
    announcement.remove();

    form.removeChild(submit);
    form.removeChild(input);
    form.removeChild(label);
    form.remove();
    
    mainText.innerText = "Reaction Time Test"
    instructions.innerText = "Mozete se testirati opet, ili klikom nastaviti vezbu"
   
    announcPostoji = false;
    playTraje = false;
    status = 0;
    start = 0;
    suma = 0;
    brIzmerenih = 0;
}

function createProfile(username, rezultat)
{
    profile = document.createElement("div");
    let profilePic = document.createElement("img");
    let profileDesc = document.createElement("p");
    profileDesc.innerText = username + ': ' + rezultat + "ms";
    if (brFailed >= 2)
        { 
            profilePic.src ="macke/mackasracka.jpg";
        }
        else if(rezultat >= 500)
        { 
            profilePic.src ="macke/sporamacka.jpg";
        }
        else if(rezultat <=350)
        { 
            profilePic.src ="macke/mackakornjaca.jpg";
        }
        else
        {
            profilePic.src ="macke/kulmacka.jpg"
        };

    profile.style.display = "flex";
    profile.style.alignItems = "center";
    profile.style.gap = "10px";

    profilePic.style.width = "50px";
    profilePic.style.borderRadius = "50%";

    profileDesc.style.display = "inline-block";
    profileDesc.style.verticalAlign = "top";
    profileDesc.style.color = "yellow";
    profileDesc.style.fontWeight = "bold";
    
    profile.appendChild(profilePic);
    profile.appendChild(profileDesc);
    container.appendChild(profile);
}


// ********************** S T A R T **********************
let status = 0;
let start = 0;
let suma = 0;
let brIzmerenih = 0;


function Start()
{   
    
    switch (status) 
    {
        case -1:
            prekiniPlay();
            console.log("status = " + status + ": prekiniPlay")
            break;
        case 0:
            anticipate();
            console.log("status = " + status + ": anticipate")
            break;
        case 1:
            failed();
            console.log("status = " + status +": failed")
            break;
        case 2:
            succeded();
            console.log("status = " + status + ": succeded")
            break;
        default:
            anticipate();
            console.log("status = " +status +": anticipate, DEFAULT");
            break;
    }

}


function anticipate() //status = 1 ->changeToGreen
{
    status = 1;
    
    button.style.backgroundColor = "rgba(231, 26, 101, 0.8)";
    macka.src="macke/photo-1514888286974-6c03e2ca1dba.webp";
    mainText.innerText = "Wait for Green...";
    if(playTraje) instructions.innerText = "Channel your inner cat"
    else instructions.innerText = '';

    let randomTime = Math.random() * 5000 + 2000;

    setTimeout(changeToGreen, randomTime);
}


function changeToGreen() // ?status = 1 ->Click!
                         // ?status !=1 ->failed()
{
    if(status === 1)
    {
    macka.src="macke/pouncemacka.jpg";
    start = performance.now();
    status = 2;
    button.style.backgroundColor = "rgba(162, 220, 74, 0.8)";
    mainText.innerText = "Click!";
    }
    //else failed();
}
    

function succeded() //status = 0
{
    
    var end = performance.now();
    var reactiontime = end - start;
    
    if(reactiontime >= 500) macka.src="macke/sporamacka.jpg";
    else if(reactiontime <=350) macka.src="macke/mackakornjaca.jpg";
    else macka.src ="macke/kulmacka.jpg";

    button.style.backgroundColor = "rgba(2, 140, 225, 0.8)";
    mainText.innerText = reactiontime.toFixed(0) + "ms";
    instructions.innerText="Click to keep going";

    status = 0;

    suma += reactiontime;
    ++brIzmerenih;


    if (playTraje && brIzmerenih === 5)
    {
        let rezultat = (suma / brIzmerenih).toFixed(0);
        createProfile(username, rezultat);

        status = -1;
        if (brFailed >= 2)
        { 
            macka.src ="macke/mackasracka.jpg";
            mainText.innerText ="Vi ste Zoran?";
            instructions.innerText = "Ne trci pred rudu Zorane"
        }
        else if(rezultat >= 500)
        { 
            macka.src="macke/sporamacka.jpg";
            mainText.innerText="You are Geralt!"
            instructions.innerText="Read about yourself \u2193"
        }
        else if(rezultat <=350)
        { 
            macka.src="macke/mackakornjaca.jpg";
            mainText.innerText="You are Meowtello!"
            instructions.innerText="Read about yourself \u2193"
        }
        else
        {
            macka.src ="macke/kulmacka.jpg"
            mainText.innerText="You are SwagZilla!"
            instructions.innerText="Read about yourself \u2193"
        };

    }

    brIzmerenihTekst.innerText = "Times succeded: " + brIzmerenih;
    prosekTekst.innerText = "Average reaction time: " + (suma/brIzmerenih).toFixed(0);
}

function failed() //status = 0
{
    end = performance.now();
    macka.src="macke/mackasracka.jpg"
    button.style.backgroundColor = "rgba(232, 239, 29, 0.8)";
    mainText.innerText = "Too soon!";
    instructions.innerText = "Click to try again";
    status = 0;
    if (playTraje) ++brFailed;
}

//*******************PADAJUCI MENI************************* */

document.querySelectorAll(".dropdown-content button").forEach
(menubutton => {menubutton.addEventListener("click", (e) => {

    let opisGrid = document.getElementsByClassName("opis-macaka")[0];
    let targetMacka = document.getElementById("tekstualni-opis");
    let targetSlika = document.getElementById("slika-opis").getElementsByTagName("img")[0];
    targetMacka.style.paddingTop = "10px";
    targetMacka.style.paddingLeft = "10px";
    targetMacka.style.fontSize = "20px";
    targetMacka.style.lineHeight = "30px";
    switch (e.target.innerText)
    {
        case "Geralt":
            targetMacka.innerText = `Congratulations, you are Geralt!
You believe theres no need to work on trivial things like reflexes —
and thats your souls beauty. You live life to the fullest and dont bother with nonsense.
In the cat horoscope, you are a water sign, because you swim through life flawlessly.`;
           targetSlika.src = "macke/sporamacka.jpg";
            targetMacka.style.color = "yellow";
        break;

        case "SwagZilla":
            targetMacka.innerText = `Congratulations, you are SwagZilla!
You have excellent reflexes — and probably a lot of style, too.
You move through life effortlessly; things come easily to you.
In the cat horoscope, you are a fire sign.`;
             targetSlika.src = "macke/kulmacka.jpg";
             targetMacka.style.color = "pink";
        break;

        case "Macatello":
            targetMacka.innerText = `Congratulations, you are Meowtello!
Your reflexes are on a professional level, and you put effort into the things you love —
and you do them with joy.
In the cat horoscope, you are an air sign.`;
             targetSlika.src = "macke/mackakornjaca.jpg";
             targetMacka.style.color = "yellowgreen";
        break;
        
    }
}
)})