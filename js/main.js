
var buuton = document.getElementById('bot')
var qouts = [
    "“Be yourself; everyone else is already taken.”― Oscar Wilde",
    "“So many books, so little time.”― Frank Zappa",
    "“A room without books is like a body without a soul.”― Marcus Tullius Cicero",
    "“Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.”― Bernard M.Baruch",
    "“You know you're in love when you can't fall asleep because reality is finally better than your dreams.”― Dr. Seuss",
];


function clickbot() {
    var random = Math.floor(Math.random() * qouts.length);
    document.getElementById('qoutsss').textContent = qouts[random]
}


