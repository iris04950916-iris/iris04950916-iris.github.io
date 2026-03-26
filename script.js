const storyData = {
    start: {
        text: "新學期的第一天，你因為睡過頭而在街道上狂奔。眼看就要遲到了，在下一個轉角，你決定...",
        choices: [
            { text: "閉上眼睛，全速衝刺！", next: "student" },
            { text: "放慢腳步，小心通過", next: "careful" },
            { text: "抄旁邊的神秘小巷子", next: "alley" }
        ]
    },
    student: {
        text: "「碰！」你撞到了一個咬著吐司的轉學生！轉學生的筆記本掉在地上...",
        choices: [
            { text: "幫忙撿起來，並真誠道歉", next: "help" },
            { text: "驚慌失措地逃跑", next: "run_away" }
        ]
    },
    careful: {
        text: "你小心翼翼地走過轉角，完美避開了一隻衝出來的橘貓。橘貓看了你一眼，似乎對你有些讚賞。牠走到你腳邊喵了一聲...",
        choices: [
            { text: "蹲下來摸摸牠的頭", next: "pet_cat" },
            { text: "怕遲到，繼續往學校走", next: "ignore_cat" }
        ]
    },
    alley: {
        text: "你衝進小巷子，發現這裡有一家散發著迷人香氣的古董咖啡廳。店長微笑著看著你...",
        choices: [
            { text: "進去喝杯咖啡（雖然會遲到）", next: "cafe" },
            { text: "強忍誘惑，趕去學校", next: "run_away" }
        ]
    },
    help: {
        text: "轉學生紅著臉向你道謝。你們一起走到學校，發現竟然是同班同學。放學後，你決定...",
        choices: [
            { text: "約對方一起去吃冰淇淋", next: "ending_sweet" },
            { text: "默默陪對方走到車站", next: "ending_sweet" }
        ]
    },
    run_away: {
        text: "你一路狂奔到了學校，氣喘吁吁但剛好趕上！躲過了遲到的命運。",
        choices: [
            { text: "回想今天的驚險，鬆了一口氣", next: "ending_normal" },
            { text: "打開課本準備上課", next: "ending_study" }
        ]
    },
    pet_cat: {
        text: "橘貓突然開口說話了：「少年，我看你骨骼精奇，這副可以看透緣分的魔法眼鏡就送你吧！」",
        choices: [
            { text: "戴上魔法眼鏡去學校", next: "ending_magic" },
            { text: "覺得太可疑了，委婉拒絕", next: "ending_normal" }
        ]
    },
    ignore_cat: {
        text: "橘貓似乎有些失望。你順利抵達學校，今天又是個平凡的一天。",
        choices: [
            { text: "開始認真上課", next: "ending_study" }
        ]
    },
    cafe: {
        text: "你度過了一個悠閒的早晨，咖啡廳老闆還請你吃了一塊手工蛋糕。",
        choices: [
            { text: "悠閒地享受美味的蛋糕", next: "ending_cafe" }
        ]
    },
    // Endings
    ending_sweet: {
        isEnding: true,
        title: "結局：甜蜜的日常",
        text: "這就是青春啊！你們度過了一個開心的下午，一段浪漫的校園戀情似乎正在悄悄萌芽。"
    },
    ending_normal: {
        isEnding: true,
        title: "結局：平凡的日常",
        text: "你完美的避開了所有意外，但也錯過了一段可能的邂逅。平凡但平靜的一天過去了。"
    },
    ending_magic: {
        isEnding: true,
        title: "結局：魔法使的誕生",
        text: "戴上眼鏡的你發現學校充滿了魔法生物！你的奇幻校園生活就此展開，說不定還會遇到魔法少女？"
    },
    ending_study: {
        isEnding: true,
        title: "結局：學霸之路",
        text: "雖然沒有遇到浪漫邂逅，但你今天上課吸收極佳，考試考了一百分！朝著學霸之路邁進吧！"
    },
    ending_cafe: {
        isEnding: true,
        title: "結局：佛系人生",
        text: "遲到什麼的都無所謂了，人生最重要的是享受當下。你成為了這家古董咖啡店的常客。"
    }
};

let currentNode = "start";

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function updateStory() {
    const node = storyData[currentNode];
    
    if (node.isEnding) {
        document.getElementById("ending-title").innerText = node.title;
        document.getElementById("ending-text").innerText = node.text;
        showScreen("ending-screen");
    } else {
        document.getElementById("story-text").innerText = node.text;
        
        const choicesContainer = document.getElementById("choices-container");
        choicesContainer.innerHTML = "";
        
        node.choices.forEach(choice => {
            const button = document.createElement("button");
            button.className = "btn choice-btn fade-in";
            button.innerText = choice.text;
            button.onclick = () => makeChoice(choice.next);
            choicesContainer.appendChild(button);
        });

        // Trigger animation
        const storyCard = document.querySelector("#story-screen .story-card");
        storyCard.classList.remove("fade-in");
        void storyCard.offsetWidth; // Trigger reflow
        storyCard.classList.add("fade-in");
        
        showScreen("story-screen");
    }
}

function startGame() {
    currentNode = "start";
    updateStory();
}

function makeChoice(nextNodeId) {
    currentNode = nextNodeId;
    updateStory();
}

function restartGame() {
    currentNode = "start";
    showScreen("home-screen");
}
