import cuteAngryNewImgSrc from "@/assets/her-cute-angry.jpg.jpeg";
import her1ImgSrc from "@/assets/her-1.png";
import her2ImgSrc from "@/assets/her-2.png";
import her3ImgSrc from "@/assets/her-3.png";
import prayingTogetherImgSrc from "@/assets/praying-together.jpg";
import firstDateImgSrc from "@/assets/first-date.jpg.jpeg";
import momentFeltRealImgSrc from "@/assets/moment-felt-real.jpeg";
import phoneCallImgSrc from "@/assets/phone-call.png";
import dosaCoffeeImgSrc from "@/assets/dosa-coffee.png";
import theDayIKnewImgSrc from "@/assets/the-day-i-knew.jpg";
import nehruPlanetariumImgSrc from "@/assets/nehru-planetarium.jpg";
import secretHugImgSrc from "@/assets/me-you.jpeg";
import pastaImgSrc from "@/assets/pasta.png";
import clayPottyImgSrc from "@/assets/clay-potty.jpg";
import ourLittleWorldImgSrc from "@/assets/our-little-world.jpeg";
import theSnoredLaughingImgSrc from "@/assets/the-snored-laughing.jpeg";
import badmintonDateImgSrc from "@/assets/image.png";
import cuteImgSrc from "@/assets/cute.jpeg";
import banglesImgSrc from "@/assets/bangles.jpeg";
import theartImgSrc from "@/assets/theart.jpeg";
import bubuGifSrc from "@/assets/bubu.gif";
import mandirimgSrc from "@/assets/hanuman-mandir-cp-scaled.jpg";
import whatsappImgSrc from "@/assets/WhatsApp Image 2026-06-10 at 00.40.03.jpeg";
import earringsImgSrc from "@/assets/WhatsApp Image 2026-06-20 at 16.48.08.jpeg";
import parkImgSrc from "@/assets/WhatsApp Image 2026-06-20 at 16.41.13.jpeg";
import dosaCoffeeImg2Src from "@/assets/thumb__1200_0_0_0_auto.jpg";

const prayingTogetherImg = { url: prayingTogetherImgSrc };
const mandir = { url: mandirimgSrc };
const whatsappImg = { url: whatsappImgSrc };
const earringsImg2 = { url: earringsImgSrc };
const parkImg = { url: parkImgSrc };
const cuteAngryNewImg = { url: cuteAngryNewImgSrc };
const firstDateImg = { url: firstDateImgSrc };
const momentFeltRealImg = { url: momentFeltRealImgSrc };
const phoneCallImg = { url: phoneCallImgSrc };
const dosaCoffeeImg = { url: dosaCoffeeImgSrc };
const dosaCoffeeImg2 = { url: dosaCoffeeImg2Src };
const theDayIKnewImg = { url: theDayIKnewImgSrc };
const nehruPlanetariumImg = { url: nehruPlanetariumImgSrc };
const secretHugImg = { url: secretHugImgSrc };
const pastaImg = { url: pastaImgSrc };
const clayPottyImg = { url: clayPottyImgSrc };
const ourLittleWorldImg = { url: ourLittleWorldImgSrc };
const theSnoredLaughingImg = { url: theSnoredLaughingImgSrc };
const badmintonDateImg = { url: badmintonDateImgSrc };
const cuteImg = { url: cuteImgSrc };
const banglesImg = { url: banglesImgSrc };
const theartImg = { url: theartImgSrc };
const bubuGif = { url: bubuGifSrc };
const her1Img = { url: her1ImgSrc };
const her2Img = { url: her2ImgSrc };
const her3Img = { url: her3ImgSrc };

export type Memory = {
  id: string;
  title: string;
  date: string;
  caption: string;
  story: string;
  image: string;
  imagePosition?: string;
  video?: string;
  rank?: number;
  rating?: string;
  duration?: string;
};

const img = (seed: string, w = 800, h = 450) =>
  `https://images.unsplash.com/photo-${seed}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const memories: Record<string, Memory[]> = {
  continueWatching: [
    { id: "cw1", title: "The Day We Met", date: "Episode 01 · 52 min left", caption: "Where it all began.", story: "I still remember the first time I saw you. I didn't know then that you would become the most important person in my life. Something about you felt different from everyone else — quieter, brighter, harder to look away from. A whole story started in a single glance, and I've been writing it in my head ever since.", image: momentFeltRealImg.url, imagePosition: "center", rating: "TV-MA", duration: "1h 42m" },
    { id: "cw2", title: "Our First Date", date: "Episode 02 · 38 min left", caption: "Nervous hands, easy laughter.", story: "I was nervous in a way I hadn't been in years — checking the time, rehearsing nothing. Then you smiled and the whole evening softened. We talked about everything and nothing. I remember thinking, somewhere between the laughter and the long pauses, that I didn't want the night to end. It didn't really, did it. It just kept going, in every day after.", image: firstDateImg.url, imagePosition: "center", rating: "TV-14", duration: "2h 10m" },
    { id: "cw4", title: "Your Cute Angry Face", date: "Episode 06 · 4 min left", caption: "Even your fury is adorable.", story: "Every time you look at me like this, my heart slows down in the best way possible. There is something so beautifully real about you — the way your eyes hold an entire world of softness even when you are trying to be mad. I honestly forget what we were ever arguing about. I just stand there, quietly falling for you all over again. You are the only person who can make my soul feel this calm and this alive at the same time. I adore you, completely and gently, always.", image: cuteAngryNewImg.url, imagePosition: "center 20%", rating: "TV-PG", duration: "0h 18m" },
  ],
  classics: [
    { id: "rc1", title: "First Long Call", date: "March 14, 2025", caption: "5 hours felt like 5 minutes.", story: "I was mid-match in Valorant when your call came through. I didn't even hesitate — I left the game right there, abandoned my team without a second thought. And the moment I heard your voice, I completely forgot what I was even doing before that. I got so lost in you, in every little thing you said, in the way you laughed, in the way you paused when you were thinking. I didn't care about the game, I didn't care about winning — I just wanted to hear you forever. That was the afternoon I realized your voice is my favourite sound in the entire world.", image: phoneCallImg.url, imagePosition: "center" },
    { id: "rc2", title: "Favorite Cafe Together", date: "April 02, 2025", caption: "Dosa, idli, and you.", story: "That little corner at Dosa Coffee became ours the first time we walked in. You made me try idli for the first time — I pretended I didn't like it, but honestly, I would've eaten anything you put in front of me just to keep watching you talk. Then the dosa came, crispy and golden, and you stole a bite from my plate before I even touched it. I didn't complain. I never complain when it's you. That table, that chai, the way you smiled with crumbs on your lip — that's the taste I remember. Not the food. You.", image: dosaCoffeeImg.url },
    { id: "rc3", title: "Nehru Planetarium 🌌", date: "April 21, 2025", caption: "Stars above, you beside me.", story: "I thought the light show would be the best part. I was wrong. The stars on the ceiling were beautiful, the projections were magical, the whole dome glowing in colours I'd never seen — but none of it compared to the way your face lit up every time something new appeared above us. You kept squeezing my hand and whispering “look, look!” and honestly, I was looking. I just wasn't looking up. I was looking at you. In that dark, quiet dome, surrounded by fake galaxies, I found my real one — sitting right next to me, eyes wide like a little kid, completely stealing every moment from the sky.", image: nehruPlanetariumImg.url },
    { id: "rc4", title: "The Day I Knew I Loved You", date: "May 08, 2025", caption: "Ruchu, the day I knew I loved you still gives me goosebumps.", story: "Ruchu, I still get goosebumps thinking about the exact moment I knew I loved you. It wasn't loud, it wasn't planned — you were just being you, laughing at something silly, your eyes doing that little crinkle thing they do, and suddenly my whole chest went quiet. Like the world finally made sense. From that second onwards, something inside me shifted — every time you texted, my heart jumped a little higher; every time you called, I forgot whatever I was doing; every time you smiled, I wanted to protect that smile from the entire world. My care for you didn't grow slowly after that, it doubled, tripled, multiplied — into wanting to know if you ate, if you slept, if your day was kind to you, if you needed me to just sit quietly on call while you fell asleep. That day didn't just teach me I loved you, Ruchu — it taught me how to love someone properly. And I've been loving you a little more every single day since.", image: theDayIKnewImg.url, imagePosition: "center" },
  ],
  adventures: [
    { id: "pr1", title: "Aapki Aankhein 👁️", date: "An Ode · Her Eyes", caption: "Do aankhein, aur usme meri puri duniya.", story: "Honestly, main jab bhi aapki aankhon mein dekhta hoon na, ek second ke liye sab kuch ruk jata hai. Itni shaant, itni gehri — jaise koi purani kahani chup chap reh rahi ho unme. Aap hasti hain toh aapki aankhein pehle hasti hain, aur main wahin haar jata hoon. I swear, I could read your eyes for hours and still not finish the chapter.", image: her1Img.url, imagePosition: "center" },
    { id: "pr2", title: "Aapki Choti Si Ungliyan 🤍", date: "An Ode · Her Hands", caption: "Itne pyare haath, jaise rab ne sabse pyaar se banaye hon.", story: "Aapke haath itne chote aur soft hain ki jab aap meri hatheli mein apni ungliyan rakhti hain, toh lagta hai koi pyaari si pari ne apna haath diya ho. Woh choti-choti ungliyan, woh gentle sa touch — bas yahi chahiye mujhe har raat sone se pehle. In haathon ko pakad ke main har darr bhool jata hoon. Rab ne sach mein sabse pyaar se aapke haath banaye hain, aur main kitna lucky hoon ki woh haath mere haathon mein aate hain.", image: her2Img.url, imagePosition: "center" },
    { id: "pr3", title: "Aapke Baal ✨", date: "An Ode · Her Hair", caption: "Jaise koi pyaari si ghata, jisme main khoya rehta hoon.", story: "Jab aap apne baal kholti hain na, toh lagta hai jaise shaam ki ek halki si roshni aa gayi ho kamre mein. Woh baal jab aapke chehre pe aate hain, toh aap aur bhi khoobsurat lagti hain — jaise koi painting ho jisme thodi si shyaanata bhi ho. Main kabhi kabhi sochta hoon ki kitna sukoon hoga jab main in baalon ko sahlate hue aapko sone deun. Aapke baal sirf baal nahi, ek feeling hain jo dil ko bohot sukoon deti hai.", image: her3Img.url, imagePosition: "center" },
    { id: "pr4", title: "Aapki Art 🎨", date: "An Ode · Her Craft", caption: "Aap jo bhi banati hain, usme thoda sa aap hoti hain.", story: "Aapki art dekh ke main har baar soch mein pad jata hoon — itni patience, itni feeling kaise daal leti hain aap ek paper pe? Aapke colors, aapki lines, aapka focus jab aap kuch bana rahi hoti hain — sab kuch ek alag duniya feel hota hai. I genuinely think your hands were made to create. Aur main lucky hoon ki unhi haathon ne mera haath bhi pakda hai.", image: img("1513364776144-60967b0f800f") },
    { id: "pr5", title: "Aapki Presence 🌙", date: "An Ode · Just Her", caption: "Aap paas ho toh kamre ka mausam badal jata hai.", story: "Aap kuch na bhi karein, bas paas baith jaayein — toh bhi sab kuch theek lagne lagta hai. Aapka hona hi ek feeling hai. Shor mein bhi aap sukoon lagti hain, aur akele mein bhi aap hi yaad aati hain. I don't know how to explain it properly — bas itna jaanta hoon ki meri sabse favourite jagah ab koi shehar nahi, aapke paas wali kursi hai.", image: img("1517242027094-631f8c218a0f") },
  ],
  funny: [
    { id: "fn1", title: "That Time You Snorted Laughing", date: "October 09, 2025", caption: "Iconic. Replayed.", story: "I will be telling this story at our 50th anniversary. I'm sorry. I'm not sorry.", image: theSnoredLaughingImg.url },
    { id: "fn2", title: "The Badminton Date 🏸", date: "A Sunny Afternoon", caption: "I fell. You laughed. I fell harder for you.", story: "We were at the badminton court and I genuinely thought I was going to impress you with my moves. Spoiler alert: I tripped over absolutely nothing and went down like a sack of potatoes. And you — you didn't even ask if I was okay. You just stood there laughing, hand over your mouth, eyes squeezed shut, that whole-body laugh that makes my heart skip. I laid there on the ground pretending to be hurt just so you'd come closer, and when you did, kneeling down still giggling, I forgot I was even on the floor. I would've fallen a hundred times if it meant hearing that laugh every single time.", image: badmintonDateImg.url, imagePosition: "center", rating: "TV-PG", duration: "1h 05m" },
    { id: "fn3", title: "Our Little World 🎮", date: "Late Nights Together", caption: "Guessing games, Minecraft, movies, pasta, fights, and the best hugs after.", story: "We had this whole routine that nobody else would understand. We'd start with that silly 1-100 guessing game — you'd always cheat somehow and I'd pretend not to notice. Then Minecraft for hours, you building cute little houses while I tried (and failed) to protect you from zombies. Then a movie, some pasta you'd insist on sharing even though we both knew it was mostly mine, and somewhere in between we'd find something tiny to fight about. But the best part? The fight never lasted. It always ended the same way — you walking over, pouting just a little, and then that hug. That hug that made everything quiet again. That hug that felt like home. Every single time.", image: ourLittleWorldImg.url, imagePosition: "center", rating: "TV-14", duration: "3h 30m" },
  ],
  lilHabits: [
    { id: "lh2", title: "Our Secret Hugs 🤍", date: "When No One's Watching", caption: "The hugs that belong only to us.", story: "Those hugs we sneak in when nobody's around — God, those are something else. The way you just melt into me, the way I hold you a little tighter than I should, the way the whole world goes quiet for those few seconds. No words, no rush, just you in my arms like you were always meant to fit there. Those stolen hugs are honestly my favourite kind of safe.", image: secretHugImg.url, imagePosition: "center" },
    { id: "lh3", title: "Idiotic Laughs 🤪", date: "Stupid, Loud, Ours", caption: "Laughing at nothing and roasting everyone.", story: "We laugh at the dumbest things. Truly. One look, one weird sound, and we're both gone for ten minutes. Then somehow the topic shifts to our families and we start cracking jokes about them like two little troublemakers — and don't even get me started on that clay potty we made. Like… who does that?? We literally sat there shaping a clay potty and laughing like absolute idiots. That moment is permanently saved in my brain. We're not normal and I love it.", image: clayPottyImg.url, imagePosition: "center" },
    { id: "lh4", title: "Your Pasta 🍝", date: "The Pasta That Ruined All Other Pasta", caption: "Chef's kiss. Literally.", story: "Okay listen — your pasta? Uff. Genuinely uff. I don't know what you put in it, love, magic, extra cheese, a sprinkle of “only for him” — but it hits different every single time. The smell alone is enough to make me show up. And the way you serve it with that little proud smile, waiting for my reaction… baby, you already know. I'd eat your pasta every day of my life and still ask for seconds. You cooked your way straight into my heart.", image: pastaImg.url, imagePosition: "center" },
  ],
  comingSoon: [
    { id: "cs1", title: "The Trip We've Been Planning", date: "Coming Summer 2026", caption: "Passports ready.", story: "The pins on our map are forming a story we haven't lived yet.", image: img("1488646953014-85cb44e25828") },
    { id: "cs2", title: "Our First Apartment", date: "Coming Soon", caption: "A door with both our names.", story: "Mismatched mugs. A plant we'll forget to water. Home.", image: img("1502672023488-70e25813eb80") },
    { id: "cs3", title: "Season 2", date: "Renewing forever", caption: "More everything.", story: "More mornings. More mistakes. More laughing until we cry. More you.", image: img("1518621736915-f3b1c41bfd00") },
  ],
};

export const top10: Memory[] = [
  { id: "t1", rank: 1, title: "Conjuring 4 Together 🎬", date: "Top Rated Tonight", caption: "I wasn’t even watching the movie. I was watching you.", story: "Honestly, I don’t remember half the scenes. I just remember your hand finding mine without looking, the way you’d hide behind my shoulder and then peek with that tiny laugh. The screen was loud, but my heart was louder. I kept thinking — God, I’m so lucky I get to be scared of something silly with you. That dark theatre felt safer than anywhere I’ve ever been, because you were right there.", image: img("1489599849927-2ee91cede3ba"), rating: "TV-MA", duration: "2h 12m" },
  { id: "t2", rank: 2, title: "The Park Moment ❤️", date: "Unforgettable", caption: "An ordinary bench. A feeling I'll carry forever.", story: "Nothing special was supposed to happen that day. Just a walk, just a park, just us. But somewhere between your laugh and the wind messing up your hair, I forgot how to breathe properly. You were talking about something small and I was sitting there thinking — this is it, this is the kind of moment people write songs about. And then... then came our first kiss. The world went completely still. Everything else just faded away, and there was only you and me and this feeling I can't even describe. I didn't want that moment to end. I just wanted to memorise your face exactly like that, frozen in time forever.", image: parkImg.url, rating: "TV-14", duration: "0h 47m" },
  { id: "t3", rank: 3, title: "Praying Together 🙏", date: "Hanuman Mandir", caption: "I prayed for everything I already had — you.", story: "Standing next to you with my eyes closed, I couldn't even think of what to ask for. Because you were already standing right there. I just kept whispering thank you, thank you, thank you. There was something so quietly powerful about folding our hands together — like we were promising God and each other at the same time. I don't think I'll ever forget how peaceful your face looked that day.", image: mandir.url, rating: "TV-G", duration: "0h 32m" },
  { id: "t4", rank: 4, title: "The Moment Everything Felt Real ❤️", date: "Our First Makeout", caption: "The world went quiet. Only you were loud.", story: "I remember the silence more than anything — like the whole world had politely stepped out of the room. My heart was doing somersaults but my hands were so sure. When I held your face, you closed your eyes like you trusted me with something delicate, and that broke me in the best way. It wasn't just a kiss. It was every unsaid feeling finally finding a place to land. I've relived that moment a thousand times since.", image: whatsappImg.url, imagePosition: "center", rating: "TV-MA", duration: "0h 18m" },
  { id: "t5", rank: 5, title: "The Art Date 🎨", date: "Painted Afternoon", caption: "We made a mess. I'd frame it anyway.", story: "Your paintbrush was crooked, mine was worse, and somehow that made it perfect. I kept stealing glances at you concentrating with that little tongue-out focus face — and honestly, that's the only masterpiece I cared about that day. We laughed at our terrible art, swapped colours, smudged each other's hands. I didn't want to be a better artist. I just wanted more afternoons exactly like that one, with you sitting across from me.", image: theartImg.url, rating: "TV-PG", duration: "1h 24m" },
  { id: "t6", rank: 6, title: "Your World 🏡", date: "First Time at Your House", caption: "Every corner of it whispered your name.", story: "Walking into your home felt like opening a book I had only ever heard people talk about. The smell, the small things on your shelf, the corner where you sit and scroll, the spot where you've probably cried, laughed, danced alone. I was nervous, yes — but mostly I was honoured. You let me into the place where you're just you. And every little detail of it made me fall a little harder.", image: cuteImg.url, rating: "TV-PG", duration: "1h 02m" },
  { id: "t7", rank: 7, title: "The Earrings ✨", date: "Kamla Nagar", caption: "I bought earrings. I left with a memory.", story: "You stood in front of that tiny mirror, holding them up to your ears. The way those earrings framed your face made my heart skip — but honestly, they could've been anything. What I really saw was your smile, that genuine joy in your eyes. You turned to me with that look, asking silently if they were perfect. They were, because you were wearing them. Every time I see you wear them now, my heart does that same little jump. That day taught me that true beauty isn't about the thing — it's about who's wearing it and how their light makes everything shine.", image: earringsImg2.url, rating: "TV-G", duration: "0h 38m" },
  { id: "t8", rank: 8, title: "Dosa Date 🌮", date: "First Dosa Together", caption: "Cheap food. Priceless conversation.", story: "It was just a dosa. But for some reason, I remember it like a 5-course meal at a fancy place I'll never afford. You were laughing with your mouth half-full, telling me some random story, and I was sitting there thinking — I could eat the worst food in the world if it meant sitting across from this face. We talked about silly things, deep things, future things. That table felt like ours. I'd go back to that exact moment a hundred times.", image: dosaCoffeeImg2.url, rating: "TV-G", duration: "1h 15m" },
  { id: "t9", rank: 9, title: "The Fight, The Care, The Solve 💕", date: "Our Beautiful Cycle", caption: "Ruchu, every argument is just love learning to speak.", story: "Ruchu, every time we fight, I realize something — your anger is just care wearing a different mask. We say harsh things, feel the silence of those painful hours. But then comes that moment when one of us breaks it first, sending that message or making that call. Suddenly we're solving it. That's when I see it clearly: we don't just fight because we care, we solve because we love. We don't let the distance or the silence settle in. We message, we call, we talk it out, we laugh about why we were even angry, and somehow we end up closer through the screen, holding onto each other's words. That's what makes us, Ruchu — not that we never fight, but that we always find our way back. Every argument becomes a memory of how much we choose each other, every single time. You're my favorite person to fight with, because you're also my favorite person to make up with. 🤍", image: bubuGif.url, rating: "TV-PG", duration: "1h 30m" },
  { id: "t10", rank: 10, title: "The Bangles I'll Never Forget 💕", date: "Choodiyan Day", caption: "Glass bangles on your wrist. A smile that still haunts my heart.", story: "We were at that little shop surrounded by rows of colorful glass bangles. You were trying them on, one after another — red, green, gold — the sound of them clinking together every time you moved your hand. And then you turned toward me, your wrists full of choodiyan, and smiled. That smile. The way the bangles caught the light while your eyes caught me. I honestly forgot how to breathe. Every clink since then reminds me of that moment. I don't care about the bangles. I care that you wore them like they were made for your skin, and smiled at me like I was the only person in that crowded place. That sound, that smile — that's what I'll carry with me forever.", image: banglesImg.url, rating: "TV-G", duration: "0h 26m" },
];

export const timeline = [
  { date: "June 2025", title: "First Hello", text: "The pilot episode of us. One message changed everything." },
  { date: "June 2025", title: "First 'I Love You'", text: "Three words I had never meant more in my life." },
  { date: "Sep 2025", title: "First Date (Movie)", text: "A dark theatre. Your hand in mine. I didn't watch the screen." },
  { date: "Sep 2025", title: "First Kiss", text: "The world went quiet. Only you were loud." },
  { date: "Oct 2025", title: "First Shopping", text: "Watching you pick things out was better than buying anything for myself." },
  { date: "Nov 2025", title: "First Visit Near Your Home", text: "Every corner whispered your name. I finally saw where my favorite person lives." },
  { date: "Jan 2026", title: "First Food Date", text: "Cheap food. Priceless conversation. The table felt like ours." },
  { date: "April 2026", title: "First Aesthetic Date", text: "Art, colors, and you across from me. The only masterpiece I cared about." },
  { date: "June 2026", title: "One Year — Season One Ends", text: "365 days. One entire season of us. And it was perfect." },
  { date: "June 2026", title: "Season 2 Begins", text: "Renewed for forever. More episodes. More us." },
];

export const stats = [
  { label: "Days Together", value: "2025–present" },
  { label: "Calls Made", value: "∞" },
  { label: "Songs Shared", value: "∞" },
  { label: "Inside Jokes", value: "∞" },
  { label: "Love Meter", value: "Infinity%" },
];

export const trending = [
  { rank: "#1", title: "Holding Your Hand", note: "Trending in our relationship" },
  { rank: "#2", title: "Your Laugh", note: "Critically acclaimed" },
  { rank: "#3", title: "Forehead Kisses", note: "Top rated" },
  { rank: "#4", title: "Late Night Texts", note: "New episodes weekly" },
];
