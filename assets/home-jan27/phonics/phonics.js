/* January 2027 · GMF 1 / Mimi 3. Build phonics.js with python3 -B build.py.
   Classroom clips and cue text are local. No network, pupil identifiers or storage here. */
(()=>{
'use strict';
const sets={"adv-0a":{"key":"adv-0a","title":"Буква y в конце","rule":"В конце слов <b>happy</b> и <b>puppy</b> буква <b>y</b> звучит как «и». Если видишь две одинаковые согласные рядом, произнеси их один раз.","focus":"end-y","guide":"adv-0","groups":[["s","a","t","i","p","n","c","k","e"],["h","r","m","d","g","o","u","l","f"],["b","j","v","w","x","y","z","qu"],["ai","oa","ie","ee","or","ue","ng","oo","short-oo"],["ch","sh","short-th","th","ou","oi","er","ar"]],"aliases":{"a":"s-a","ai":"s-ai","ar":"s-ar","b":"s-b","c":"s-c","ch":"s-ch","d":"s-d","dd":"s-d","e":"s-e","ee":"s-ee","end-y":"final-y","er":"s-er","f":"s-f","g":"s-g","h":"s-h","i":"s-i","ie":"s-ie","j":"s-j","k":"s-k","l":"s-l","ll":"s-l","m":"s-m","n":"s-n","ng":"s-ng","nn":"s-n","o":"s-o","oa":"s-oa","oi":"s-oi","oo":"s-oo","or":"s-or","ou":"s-ou","p":"s-p","pp":"s-p","qu":"s-qu","r":"s-r","s":"s-s","sh":"s-sh","short-oo":"short-book","short-th":"short-three","t":"s-t","th":"s-th","u":"s-u","ue":"s-oo","v":"s-v","w":"s-w","x":"s-x","y":"s-y","z":"s-z"},"glyphs":{"end-y":"y","short-oo":"oo","short-th":"th"},"examples":{"ar":"star","end-y":"happy","er":"fern","oi":"coin","oo":"moon","ou":"cloud","short-oo":"book","short-th":"three","th":"this","ue":"glue"},"warm":["fern","farm","coin","star"],"demo":["happy","puppy"],"checks":["sunny","funny"],"join":["happy","puppy","sunny"],"split":["muddy","jelly","funny"],"extra":"silly","parts":{"happy":["h","a","pp","end-y"],"puppy":["p","u","pp","end-y"],"sunny":["s","u","nn","end-y"],"muddy":["m","u","dd","end-y"],"jelly":["j","e","ll","end-y"],"funny":["f","u","nn","end-y"],"silly":["s","i","ll","end-y"]},"glossary":{"funny":"Забавный","happy":"Радостный","jelly":"Желе","muddy":"Грязный","puppy":"Щенок","silly":"Смешной","sunny":"Солнечно"},"patterns":{"coin":"oi","farm":"ar","fern":"er","funny":"y","happy":"y","jelly":"y","muddy":"y","puppy":"y","silly":"y","star":"ar","sunny":"y"},"story":[["advy_1","A happy puppy."],["advy_2","The puppy is funny."],["advy_3","The puppy is muddy!"],["advy_4","Daddy is not happy."],["advy_5","But the puppy is so happy!"]],"tricky":[["made","сделал"],["their","их"]],"questions":[["Кто главный герой?","A puppy","A cat",1,"Последнее слово в первой строчке заканчивается на y."],["Кто расстроился?","Daddy","The puppy",4,"Найди not happy. Кто назван в начале этой строчки?"]],"media":{"intro":"media/intro.mp3","review":"media/review.mp3","read":"media/read.mp3","blend":"media/blend.mp3","split":"media/split.mp3","adv-0":"media/adv-0.mp3","w-book":"media/w-book.mp3","w-cloud":"media/w-cloud.mp3","w-coin":"media/w-coin.mp3","w-farm":"media/w-farm.mp3","w-fern":"media/w-fern.mp3","w-funny":"media/w-funny.mp3","w-glue":"media/w-glue.mp3","w-happy":"media/w-happy.mp3","w-jelly":"media/w-jelly.mp3","w-made":"media/w-made.mp3","w-moon":"media/w-moon.mp3","w-muddy":"media/w-muddy.mp3","w-puppy":"media/w-puppy.mp3","w-silly":"media/w-silly.mp3","w-star":"media/w-star.mp3","w-sunny":"media/w-sunny.mp3","w-their":"media/w-their.mp3","w-this":"media/w-this.mp3","w-three":"media/w-three.mp3","p-funny":"media/p-funny.jpg","p-happy":"media/p-happy.jpg","p-jelly":"media/p-jelly.jpg","p-muddy":"media/p-muddy.jpg","p-puppy":"media/p-puppy.jpg","p-silly":"media/p-silly.jpg","p-sunny":"media/p-sunny.jpg","i-advy_1":"media/i-advy_1.jpg","l-advy_1":"media/l-advy_1.mp3","i-advy_2":"media/i-advy_2.jpg","l-advy_2":"media/l-advy_2.mp3","i-advy_3":"media/i-advy_3.jpg","l-advy_3":"media/l-advy_3.mp3","i-advy_4":"media/i-advy_4.jpg","l-advy_4":"media/l-advy_4.mp3","i-advy_5":"media/i-advy_5.jpg","l-advy_5":"media/l-advy_5.mp3","s-a":"media/s-a.m4a","s-ai":"media/s-ai.m4a","s-ar":"media/s-ar.m4a","s-b":"media/s-b.m4a","s-c":"media/s-c.m4a","s-ch":"media/s-ch.m4a","s-d":"media/s-d.m4a","s-e":"media/s-e.m4a","s-ee":"media/s-ee.m4a","final-y":"media/final-y.mp3","s-er":"media/s-er.m4a","s-f":"media/s-f.m4a","s-g":"media/s-g.m4a","s-h":"media/s-h.m4a","s-i":"media/s-i.m4a","s-ie":"media/s-ie.m4a","s-j":"media/s-j.m4a","s-k":"media/s-k.m4a","s-l":"media/s-l.m4a","s-m":"media/s-m.m4a","s-n":"media/s-n.m4a","s-ng":"media/s-ng.m4a","s-o":"media/s-o.m4a","s-oa":"media/s-oa.m4a","s-oi":"media/s-oi.m4a","s-oo":"media/s-oo.m4a","s-or":"media/s-or.m4a","s-ou":"media/s-ou.m4a","s-p":"media/s-p.m4a","s-qu":"media/s-qu.m4a","s-r":"media/s-r.m4a","s-s":"media/s-s.m4a","s-sh":"media/s-sh.m4a","short-book":"media/short-book.mp3","short-three":"media/short-three.mp3","s-t":"media/s-t.m4a","s-th":"media/s-th.m4a","s-u":"media/s-u.m4a","s-v":"media/s-v.m4a","s-w":"media/s-w.m4a","s-x":"media/s-x.m4a","s-y":"media/s-y.m4a","s-z":"media/s-z.m4a"}},"adv-0b":{"key":"adv-0b","title":"Буква y в конце","rule":"В конце слов <b>happy</b> и <b>puppy</b> буква <b>y</b> звучит как «и». Если видишь две одинаковые согласные рядом, произнеси их один раз.","focus":"end-y","guide":"adv-y","groups":[["s","a","t","i","p","n","c","k","e"],["h","r","m","d","g","o","u","l","f"],["b","j","v","w","x","y","z","qu"],["ai","oa","ie","ee","or","ue","ng","oo","short-oo"],["ch","sh","short-th","th","ou","oi","er","ar","end-y"]],"aliases":{"a":"s-a","ai":"s-ai","ar":"s-ar","b":"s-b","c":"s-c","ch":"s-ch","ck":"s-k","d":"s-d","dd":"s-d","e":"s-e","ee":"s-ee","end-y":"final-y","er":"s-er","f":"s-f","g":"s-g","h":"s-h","i":"s-i","ie":"s-ie","j":"s-j","k":"s-k","l":"s-l","ll":"s-l","m":"s-m","n":"s-n","ng":"s-ng","nn":"s-n","o":"s-o","oa":"s-oa","oi":"s-oi","oo":"s-oo","or":"s-or","ou":"s-ou","p":"s-p","pp":"s-p","qu":"s-qu","r":"s-r","s":"s-s","sh":"s-sh","short-oo":"short-book","short-th":"short-three","t":"s-t","th":"s-th","u":"s-u","ue":"s-oo","v":"s-v","w":"s-w","x":"s-x","y":"s-y","z":"s-z"},"glyphs":{"end-y":"y","short-oo":"oo","short-th":"th"},"examples":{"ar":"star","end-y":"happy","er":"fern","oi":"coin","oo":"moon","ou":"cloud","short-oo":"book","short-th":"three","th":"this","ue":"glue"},"warm":["happy","sunny","fern","car"],"demo":["jelly","muddy"],"checks":["puppy","silly"],"join":["silly","muddy","jelly"],"split":["puppy","lucky","sunny"],"extra":"happy","parts":{"silly":["s","i","ll","end-y"],"muddy":["m","u","dd","end-y"],"jelly":["j","e","ll","end-y"],"puppy":["p","u","pp","end-y"],"lucky":["l","u","ck","end-y"],"sunny":["s","u","nn","end-y"],"happy":["h","a","pp","end-y"]},"glossary":{"happy":"Радостный","jelly":"Желе","lucky":"Везучий","muddy":"Грязный","puppy":"Щенок","silly":"Смешной","sunny":"Солнечно"},"patterns":{"car":"ar","fern":"er","happy":"y","jelly":"y","lucky":"y","muddy":"y","puppy":"y","silly":"y","sunny":"y"},"story":[["advy_1","A happy puppy."],["advy_2","The puppy is funny."],["advy_3","The puppy is muddy!"],["advy_4","Daddy is not happy."],["advy_5","But the puppy is so happy!"]],"tricky":[["made","сделал"],["their","их"]],"questions":[["Каким стал щенок после игры?","Muddy","Red",3,"На третьей картинке щенок испачкался. Послушай слово после is."],["Как чувствует себя щенок в конце?","Happy","Not happy",5,"В четвёртой строчке речь о папе. Послушай последнюю строчку про щенка."]],"media":{"intro":"media/intro.mp3","review":"media/review.mp3","read":"media/read.mp3","blend":"media/blend.mp3","split":"media/split.mp3","adv-y":"media/adv-y.mp3","w-book":"media/w-book.mp3","w-car":"media/w-car.mp3","w-cloud":"media/w-cloud.mp3","w-coin":"media/w-coin.mp3","w-fern":"media/w-fern.mp3","w-glue":"media/w-glue.mp3","w-happy":"media/w-happy.mp3","w-jelly":"media/w-jelly.mp3","w-lucky":"media/w-lucky.mp3","w-made":"media/w-made.mp3","w-moon":"media/w-moon.mp3","w-muddy":"media/w-muddy.mp3","w-puppy":"media/w-puppy.mp3","w-silly":"media/w-silly.mp3","w-star":"media/w-star.mp3","w-sunny":"media/w-sunny.mp3","w-their":"media/w-their.mp3","w-this":"media/w-this.mp3","w-three":"media/w-three.mp3","p-happy":"media/p-happy.jpg","p-jelly":"media/p-jelly.jpg","p-lucky":"media/p-lucky.jpg","p-muddy":"media/p-muddy.jpg","p-puppy":"media/p-puppy.jpg","p-silly":"media/p-silly.jpg","p-sunny":"media/p-sunny.jpg","i-advy_1":"media/i-advy_1.jpg","l-advy_1":"media/l-advy_1.mp3","i-advy_2":"media/i-advy_2.jpg","l-advy_2":"media/l-advy_2.mp3","i-advy_3":"media/i-advy_3.jpg","l-advy_3":"media/l-advy_3.mp3","i-advy_4":"media/i-advy_4.jpg","l-advy_4":"media/l-advy_4.mp3","i-advy_5":"media/i-advy_5.jpg","l-advy_5":"media/l-advy_5.mp3","s-a":"media/s-a.m4a","s-ai":"media/s-ai.m4a","s-ar":"media/s-ar.m4a","s-b":"media/s-b.m4a","s-c":"media/s-c.m4a","s-ch":"media/s-ch.m4a","s-k":"media/s-k.m4a","s-d":"media/s-d.m4a","s-e":"media/s-e.m4a","s-ee":"media/s-ee.m4a","final-y":"media/final-y.mp3","s-er":"media/s-er.m4a","s-f":"media/s-f.m4a","s-g":"media/s-g.m4a","s-h":"media/s-h.m4a","s-i":"media/s-i.m4a","s-ie":"media/s-ie.m4a","s-j":"media/s-j.m4a","s-l":"media/s-l.m4a","s-m":"media/s-m.m4a","s-n":"media/s-n.m4a","s-ng":"media/s-ng.m4a","s-o":"media/s-o.m4a","s-oa":"media/s-oa.m4a","s-oi":"media/s-oi.m4a","s-oo":"media/s-oo.m4a","s-or":"media/s-or.m4a","s-ou":"media/s-ou.m4a","s-p":"media/s-p.m4a","s-qu":"media/s-qu.m4a","s-r":"media/s-r.m4a","s-s":"media/s-s.m4a","s-sh":"media/s-sh.m4a","short-book":"media/short-book.mp3","short-three":"media/short-three.mp3","s-t":"media/s-t.m4a","s-th":"media/s-th.m4a","s-u":"media/s-u.m4a","s-v":"media/s-v.m4a","s-w":"media/s-w.m4a","s-x":"media/s-x.m4a","s-y":"media/s-y.m4a","s-z":"media/s-z.m4a"}},"adv-1a":{"key":"adv-1a","title":"Волшебная e · a–e","rule":"Последняя <b>e</b> молчит. Она помогает букве <b>a</b> сказать своё имя — «эй». Между ними стоит согласная.","focus":"a-e","guide":"adv-1","groups":[["s","a","t","i","p","n","c","k","e"],["h","r","m","d","g","o","u","l","f"],["b","j","v","w","x","y","z","qu"],["ai","oa","ie","ee","or","ue","ng","oo","short-oo"],["ch","sh","short-th","th","ou","oi","er","ar","end-y"]],"aliases":{"a":"s-a","a-e":"s-ai","ai":"s-ai","ar":"s-ar","b":"s-b","c":"s-c","ch":"s-ch","d":"s-d","e":"s-e","ee":"s-ee","end-y":"final-y","er":"s-er","f":"s-f","g":"s-g","h":"s-h","i":"s-i","ie":"s-ie","j":"s-j","k":"s-k","l":"s-l","m":"s-m","n":"s-n","ng":"s-ng","o":"s-o","oa":"s-oa","oi":"s-oi","oo":"s-oo","or":"s-or","ou":"s-ou","p":"s-p","qu":"s-qu","r":"s-r","s":"s-s","sh":"s-sh","short-oo":"short-book","short-th":"short-three","t":"s-t","th":"s-th","u":"s-u","ue":"s-oo","v":"s-v","w":"s-w","x":"s-x","y":"s-y","z":"s-z"},"glyphs":{"a-e":"a_e","end-y":"y","short-oo":"oo","short-th":"th"},"examples":{"a-e":"cake","ar":"star","end-y":"happy","er":"fern","oi":"coin","oo":"moon","ou":"cloud","short-oo":"book","short-th":"three","th":"this","ue":"glue"},"warm":["happy","funny","car","farm"],"demo":["cake","game"],"checks":["wave","late"],"join":["cake","game","wave"],"split":["skate","plate","snake"],"extra":"late","parts":{"cake":["c","a-e","k"],"game":["g","a-e","m"],"wave":["w","a-e","v"],"skate":["s","k","a-e","t"],"plate":["p","l","a-e","t"],"snake":["s","n","a-e","k"],"late":["l","a-e","t"]},"glossary":{"cake":"Торт","game":"Игра","late":"Опоздать","plate":"Тарелка","skate":"Конёк","snake":"Змея","wave":"Волна"},"patterns":{"cake":"a-e","car":"ar","farm":"ar","funny":"y","game":"a-e","happy":"y","late":"a-e","plate":"a-e","skate":"a-e","snake":"a-e","wave":"a-e"},"story":[["adva_1","A cake!"],["adva_2","Jane made the cake."],["adva_3","It is a game to bake."],["adva_4","A snake is at the cake!"],["adva_5","No, snake! The cake is safe!"]],"tricky":[["does","делает"],["put","положить"]],"questions":[["Кто испёк торт?","Jane","Mike",2,"Какое имя стоит перед made во второй строчке?"],["Кто оказался рядом с тортом?","A snake","A puppy",4,"Найди слово перед is в четвёртой строчке. Слышишь в начале два звука, s и n?"]],"media":{"intro":"media/intro.mp3","review":"media/review.mp3","read":"media/read.mp3","blend":"media/blend.mp3","split":"media/split.mp3","adv-1":"media/adv-1.mp3","w-book":"media/w-book.mp3","w-cake":"media/w-cake.mp3","w-car":"media/w-car.mp3","w-cloud":"media/w-cloud.mp3","w-coin":"media/w-coin.mp3","w-does":"media/w-does.mp3","w-farm":"media/w-farm.mp3","w-fern":"media/w-fern.mp3","w-funny":"media/w-funny.mp3","w-game":"media/w-game.mp3","w-glue":"media/w-glue.mp3","w-happy":"media/w-happy.mp3","w-late":"media/w-late.mp3","w-moon":"media/w-moon.mp3","w-plate":"media/w-plate.mp3","w-put":"media/w-put.mp3","w-skate":"media/w-skate.mp3","w-snake":"media/w-snake.mp3","w-star":"media/w-star.mp3","w-this":"media/w-this.mp3","w-three":"media/w-three.mp3","w-wave":"media/w-wave.mp3","p-cake":"media/p-cake.jpg","p-game":"media/p-game.jpg","p-late":"media/p-late.jpg","p-plate":"media/p-plate.jpg","p-skate":"media/p-skate.jpg","p-snake":"media/p-snake.jpg","p-wave":"media/p-wave.jpg","i-adva_1":"media/i-adva_1.jpg","l-adva_1":"media/l-adva_1.mp3","i-adva_2":"media/i-adva_2.jpg","l-adva_2":"media/l-adva_2.mp3","i-adva_3":"media/i-adva_3.jpg","l-adva_3":"media/l-adva_3.mp3","i-adva_4":"media/i-adva_4.jpg","l-adva_4":"media/l-adva_4.mp3","i-adva_5":"media/i-adva_5.jpg","l-adva_5":"media/l-adva_5.mp3","s-a":"media/s-a.m4a","s-ai":"media/s-ai.m4a","s-ar":"media/s-ar.m4a","s-b":"media/s-b.m4a","s-c":"media/s-c.m4a","s-ch":"media/s-ch.m4a","s-d":"media/s-d.m4a","s-e":"media/s-e.m4a","s-ee":"media/s-ee.m4a","final-y":"media/final-y.mp3","s-er":"media/s-er.m4a","s-f":"media/s-f.m4a","s-g":"media/s-g.m4a","s-h":"media/s-h.m4a","s-i":"media/s-i.m4a","s-ie":"media/s-ie.m4a","s-j":"media/s-j.m4a","s-k":"media/s-k.m4a","s-l":"media/s-l.m4a","s-m":"media/s-m.m4a","s-n":"media/s-n.m4a","s-ng":"media/s-ng.m4a","s-o":"media/s-o.m4a","s-oa":"media/s-oa.m4a","s-oi":"media/s-oi.m4a","s-oo":"media/s-oo.m4a","s-or":"media/s-or.m4a","s-ou":"media/s-ou.m4a","s-p":"media/s-p.m4a","s-qu":"media/s-qu.m4a","s-r":"media/s-r.m4a","s-s":"media/s-s.m4a","s-sh":"media/s-sh.m4a","short-book":"media/short-book.mp3","short-three":"media/short-three.mp3","s-t":"media/s-t.m4a","s-th":"media/s-th.m4a","s-u":"media/s-u.m4a","s-v":"media/s-v.m4a","s-w":"media/s-w.m4a","s-x":"media/s-x.m4a","s-y":"media/s-y.m4a","s-z":"media/s-z.m4a"}},"adv-1b":{"key":"adv-1b","title":"Волшебная e · a–e","rule":"Последняя <b>e</b> молчит. Она помогает букве <b>a</b> сказать своё имя — «эй». Между ними стоит согласная.","focus":"a-e","guide":"adv-1","groups":[["s","a","t","i","p","n","c","k","e"],["h","r","m","d","g","o","u","l","f"],["b","j","v","w","x","y","z","qu"],["ai","oa","ie","ee","or","ue","ng","oo"],["short-oo","ch","sh","short-th","th","ou"],["oi","er","ar","end-y","a-e"]],"aliases":{"a":"s-a","a-e":"s-ai","ai":"s-ai","ar":"s-ar","b":"s-b","c":"s-c","ch":"s-ch","d":"s-d","e":"s-e","ee":"s-ee","end-y":"final-y","er":"s-er","f":"s-f","g":"s-g","h":"s-h","i":"s-i","ie":"s-ie","j":"s-j","k":"s-k","l":"s-l","m":"s-m","n":"s-n","ng":"s-ng","o":"s-o","oa":"s-oa","oi":"s-oi","oo":"s-oo","or":"s-or","ou":"s-ou","p":"s-p","qu":"s-qu","r":"s-r","s":"s-s","sh":"s-sh","short-oo":"short-book","short-th":"short-three","t":"s-t","th":"s-th","u":"s-u","ue":"s-oo","v":"s-v","w":"s-w","x":"s-x","y":"s-y","z":"s-z"},"glyphs":{"a-e":"a_e","end-y":"y","short-oo":"oo","short-th":"th"},"examples":{"a-e":"cake","ar":"star","end-y":"happy","er":"fern","oi":"coin","oo":"moon","ou":"cloud","short-oo":"book","short-th":"three","th":"this","ue":"glue"},"warm":["cake","game","puppy","sunny"],"demo":["plate","snake"],"checks":["game","skate"],"join":["snake","skate","plate"],"split":["wave","late","cake"],"extra":"game","parts":{"snake":["s","n","a-e","k"],"skate":["s","k","a-e","t"],"plate":["p","l","a-e","t"],"wave":["w","a-e","v"],"late":["l","a-e","t"],"cake":["c","a-e","k"],"game":["g","a-e","m"]},"glossary":{"cake":"Торт","game":"Игра","late":"Опоздать","plate":"Тарелка","skate":"Конёк","snake":"Змея","wave":"Волна"},"patterns":{"cake":"a-e","game":"a-e","late":"a-e","plate":"a-e","puppy":"y","skate":"a-e","snake":"a-e","sunny":"y","wave":"a-e"},"story":[["adva_1","A cake!"],["adva_2","Jane made the cake."],["adva_3","It is a game to bake."],["adva_4","A snake is at the cake!"],["adva_5","No, snake! The cake is safe!"]],"tricky":[["does","делает"],["put","положить"]],"questions":[["О чём эта история?","A cake","A kite",1,"В самом начале звучит «эй». Прочитай слово с a и немой e."],["Что сказано о торте в конце?","The cake is safe","The cake is red",5,"Последнее слово начинается с s. Получилось уберечь торт?"]],"media":{"intro":"media/intro.mp3","review":"media/review.mp3","read":"media/read.mp3","blend":"media/blend.mp3","split":"media/split.mp3","adv-1":"media/adv-1.mp3","w-book":"media/w-book.mp3","w-cake":"media/w-cake.mp3","w-cloud":"media/w-cloud.mp3","w-coin":"media/w-coin.mp3","w-does":"media/w-does.mp3","w-fern":"media/w-fern.mp3","w-game":"media/w-game.mp3","w-glue":"media/w-glue.mp3","w-happy":"media/w-happy.mp3","w-late":"media/w-late.mp3","w-moon":"media/w-moon.mp3","w-plate":"media/w-plate.mp3","w-puppy":"media/w-puppy.mp3","w-put":"media/w-put.mp3","w-skate":"media/w-skate.mp3","w-snake":"media/w-snake.mp3","w-star":"media/w-star.mp3","w-sunny":"media/w-sunny.mp3","w-this":"media/w-this.mp3","w-three":"media/w-three.mp3","w-wave":"media/w-wave.mp3","p-cake":"media/p-cake.jpg","p-game":"media/p-game.jpg","p-late":"media/p-late.jpg","p-plate":"media/p-plate.jpg","p-skate":"media/p-skate.jpg","p-snake":"media/p-snake.jpg","p-wave":"media/p-wave.jpg","i-adva_1":"media/i-adva_1.jpg","l-adva_1":"media/l-adva_1.mp3","i-adva_2":"media/i-adva_2.jpg","l-adva_2":"media/l-adva_2.mp3","i-adva_3":"media/i-adva_3.jpg","l-adva_3":"media/l-adva_3.mp3","i-adva_4":"media/i-adva_4.jpg","l-adva_4":"media/l-adva_4.mp3","i-adva_5":"media/i-adva_5.jpg","l-adva_5":"media/l-adva_5.mp3","s-a":"media/s-a.m4a","s-ai":"media/s-ai.m4a","s-ar":"media/s-ar.m4a","s-b":"media/s-b.m4a","s-c":"media/s-c.m4a","s-ch":"media/s-ch.m4a","s-d":"media/s-d.m4a","s-e":"media/s-e.m4a","s-ee":"media/s-ee.m4a","final-y":"media/final-y.mp3","s-er":"media/s-er.m4a","s-f":"media/s-f.m4a","s-g":"media/s-g.m4a","s-h":"media/s-h.m4a","s-i":"media/s-i.m4a","s-ie":"media/s-ie.m4a","s-j":"media/s-j.m4a","s-k":"media/s-k.m4a","s-l":"media/s-l.m4a","s-m":"media/s-m.m4a","s-n":"media/s-n.m4a","s-ng":"media/s-ng.m4a","s-o":"media/s-o.m4a","s-oa":"media/s-oa.m4a","s-oi":"media/s-oi.m4a","s-oo":"media/s-oo.m4a","s-or":"media/s-or.m4a","s-ou":"media/s-ou.m4a","s-p":"media/s-p.m4a","s-qu":"media/s-qu.m4a","s-r":"media/s-r.m4a","s-s":"media/s-s.m4a","s-sh":"media/s-sh.m4a","short-book":"media/short-book.mp3","short-three":"media/short-three.mp3","s-t":"media/s-t.m4a","s-th":"media/s-th.m4a","s-u":"media/s-u.m4a","s-v":"media/s-v.m4a","s-w":"media/s-w.m4a","s-x":"media/s-x.m4a","s-y":"media/s-y.m4a","s-z":"media/s-z.m4a"}},"adv-2a":{"key":"adv-2a","title":"Волшебная e · i–e","rule":"В конце слова <b>e</b> молчит. Буква <b>i</b> говорит своё имя — «ай». Согласную между ними читаем после «ай».","focus":"i-e","guide":"adv-2","groups":[["s","a","t","i","p","n","c","k","e"],["h","r","m","d","g","o","u","l","f"],["b","j","v","w","x","y","z","qu"],["ai","oa","ie","ee","or","ue","ng","oo"],["short-oo","ch","sh","short-th","th","ou"],["oi","er","ar","end-y","a-e"]],"aliases":{"a":"s-a","a-e":"s-ai","ai":"s-ai","ar":"s-ar","b":"s-b","c":"s-c","ch":"s-ch","d":"s-d","e":"s-e","ee":"s-ee","end-y":"final-y","er":"s-er","f":"s-f","g":"s-g","h":"s-h","i":"s-i","i-e":"s-ie","ie":"s-ie","j":"s-j","k":"s-k","l":"s-l","m":"s-m","n":"s-n","ng":"s-ng","o":"s-o","oa":"s-oa","oi":"s-oi","oo":"s-oo","or":"s-or","ou":"s-ou","p":"s-p","qu":"s-qu","r":"s-r","s":"s-s","sh":"s-sh","short-oo":"short-book","short-th":"short-three","t":"s-t","th":"s-th","u":"s-u","ue":"s-oo","v":"s-v","w":"s-w","x":"s-x","y":"s-y","z":"s-z"},"glyphs":{"a-e":"a_e","end-y":"y","i-e":"i_e","short-oo":"oo","short-th":"th"},"examples":{"a-e":"cake","ar":"star","end-y":"happy","er":"fern","i-e":"bike","oi":"coin","oo":"moon","ou":"cloud","short-oo":"book","short-th":"three","th":"this","ue":"glue"},"warm":["cake","game","happy","star"],"demo":["bike","kite"],"checks":["time","smile"],"join":["bike","kite","time"],"split":["ride","shine","slide"],"extra":"five","parts":{"bike":["b","i-e","k"],"kite":["k","i-e","t"],"time":["t","i-e","m"],"ride":["r","i-e","d"],"shine":["sh","i-e","n"],"slide":["s","l","i-e","d"],"five":["f","i-e","v"]},"glossary":{"bike":"Велосипед","five":"Пять","kite":"Воздушный змей","ride":"Кататься","shine":"Светить","slide":"Горка","time":"Время"},"patterns":{"bike":"i-e","cake":"a-e","five":"i-e","game":"a-e","happy":"y","kite":"i-e","ride":"i-e","shine":"i-e","slide":"i-e","smile":"i-e","star":"ar","time":"i-e"},"story":[["advi_1","A red bike."],["advi_2","Mike likes his bike."],["advi_3","Mike flies a kite."],["advi_4","The kite is up. Fine!"],["advi_5","Mike smiles. Fun time!"]],"tricky":[["saw","увидел"],["two","два"]],"questions":[["Какого цвета велосипед?","Red","Blue",1,"Найди короткое слово перед bike."],["Что запускает Майк?","A kite","A bike",3,"Flies a… Что там в конце? Посмотри на третью картинку."]],"media":{"intro":"media/intro.mp3","review":"media/review.mp3","read":"media/read.mp3","blend":"media/blend.mp3","split":"media/split.mp3","adv-2":"media/adv-2.mp3","w-bike":"media/w-bike.mp3","w-book":"media/w-book.mp3","w-cake":"media/w-cake.mp3","w-cloud":"media/w-cloud.mp3","w-coin":"media/w-coin.mp3","w-fern":"media/w-fern.mp3","w-five":"media/w-five.mp3","w-game":"media/w-game.mp3","w-glue":"media/w-glue.mp3","w-happy":"media/w-happy.mp3","w-kite":"media/w-kite.mp3","w-moon":"media/w-moon.mp3","w-ride":"media/w-ride.mp3","w-saw":"media/w-saw.mp3","w-shine":"media/w-shine.mp3","w-slide":"media/w-slide.mp3","w-smile":"media/w-smile.mp3","w-star":"media/w-star.mp3","w-this":"media/w-this.mp3","w-three":"media/w-three.mp3","w-time":"media/w-time.mp3","w-two":"media/w-two.mp3","p-bike":"media/p-bike.jpg","p-five":"media/p-five.jpg","p-kite":"media/p-kite.jpg","p-ride":"media/p-ride.jpg","p-shine":"media/p-shine.jpg","p-slide":"media/p-slide.jpg","p-time":"media/p-time.jpg","i-advi_1":"media/i-advi_1.jpg","l-advi_1":"media/l-advi_1.mp3","i-advi_2":"media/i-advi_2.jpg","l-advi_2":"media/l-advi_2.mp3","i-advi_3":"media/i-advi_3.jpg","l-advi_3":"media/l-advi_3.mp3","i-advi_4":"media/i-advi_4.jpg","l-advi_4":"media/l-advi_4.mp3","i-advi_5":"media/i-advi_5.jpg","l-advi_5":"media/l-advi_5.mp3","s-a":"media/s-a.m4a","s-ai":"media/s-ai.m4a","s-ar":"media/s-ar.m4a","s-b":"media/s-b.m4a","s-c":"media/s-c.m4a","s-ch":"media/s-ch.m4a","s-d":"media/s-d.m4a","s-e":"media/s-e.m4a","s-ee":"media/s-ee.m4a","final-y":"media/final-y.mp3","s-er":"media/s-er.m4a","s-f":"media/s-f.m4a","s-g":"media/s-g.m4a","s-h":"media/s-h.m4a","s-i":"media/s-i.m4a","s-ie":"media/s-ie.m4a","s-j":"media/s-j.m4a","s-k":"media/s-k.m4a","s-l":"media/s-l.m4a","s-m":"media/s-m.m4a","s-n":"media/s-n.m4a","s-ng":"media/s-ng.m4a","s-o":"media/s-o.m4a","s-oa":"media/s-oa.m4a","s-oi":"media/s-oi.m4a","s-oo":"media/s-oo.m4a","s-or":"media/s-or.m4a","s-ou":"media/s-ou.m4a","s-p":"media/s-p.m4a","s-qu":"media/s-qu.m4a","s-r":"media/s-r.m4a","s-s":"media/s-s.m4a","s-sh":"media/s-sh.m4a","short-book":"media/short-book.mp3","short-three":"media/short-three.mp3","s-t":"media/s-t.m4a","s-th":"media/s-th.m4a","s-u":"media/s-u.m4a","s-v":"media/s-v.m4a","s-w":"media/s-w.m4a","s-x":"media/s-x.m4a","s-y":"media/s-y.m4a","s-z":"media/s-z.m4a"}},"adv-2b":{"key":"adv-2b","title":"Волшебная e · i–e","rule":"В конце слова <b>e</b> молчит. Буква <b>i</b> говорит своё имя — «ай». Согласную между ними читаем после «ай».","focus":"i-e","guide":"adv-2","groups":[["s","a","t","i","p","n","c","k","e"],["h","r","m","d","g","o","u","l","f"],["b","j","v","w","x","y","z","qu"],["ai","oa","ie","ee","or","ue","ng","oo"],["short-oo","ch","sh","short-th","th","ou"],["oi","er","ar","end-y","a-e","i-e"]],"aliases":{"a":"s-a","a-e":"s-ai","ai":"s-ai","ar":"s-ar","b":"s-b","c":"s-c","ch":"s-ch","d":"s-d","e":"s-e","ee":"s-ee","end-y":"final-y","er":"s-er","f":"s-f","g":"s-g","h":"s-h","i":"s-i","i-e":"s-ie","ie":"s-ie","j":"s-j","k":"s-k","l":"s-l","m":"s-m","n":"s-n","ng":"s-ng","o":"s-o","oa":"s-oa","oi":"s-oi","oo":"s-oo","or":"s-or","ou":"s-ou","p":"s-p","qu":"s-qu","r":"s-r","s":"s-s","sh":"s-sh","short-oo":"short-book","short-th":"short-three","t":"s-t","th":"s-th","u":"s-u","ue":"s-oo","v":"s-v","w":"s-w","x":"s-x","y":"s-y","z":"s-z"},"glyphs":{"a-e":"a_e","end-y":"y","i-e":"i_e","short-oo":"oo","short-th":"th"},"examples":{"a-e":"cake","ar":"star","end-y":"happy","er":"fern","i-e":"bike","oi":"coin","oo":"moon","ou":"cloud","short-oo":"book","short-th":"three","th":"this","ue":"glue"},"warm":["bike","kite","cake","game"],"demo":["ride","smile"],"checks":["five","time"],"join":["smile","ride","slide"],"split":["five","kite","time"],"extra":"shine","parts":{"smile":["s","m","i-e","l"],"ride":["r","i-e","d"],"slide":["s","l","i-e","d"],"five":["f","i-e","v"],"kite":["k","i-e","t"],"time":["t","i-e","m"],"shine":["sh","i-e","n"]},"glossary":{"five":"Пять","kite":"Воздушный змей","ride":"Кататься","shine":"Светить","slide":"Горка","smile":"Улыбка","time":"Время"},"patterns":{"bike":"i-e","cake":"a-e","five":"i-e","game":"a-e","kite":"i-e","ride":"i-e","shine":"i-e","slide":"i-e","smile":"i-e","time":"i-e"},"story":[["advi_1","A red bike."],["advi_2","Mike likes his bike."],["advi_3","Mike flies a kite."],["advi_4","The kite is up. Fine!"],["advi_5","Mike smiles. Fun time!"]],"tricky":[["saw","увидел"],["two","два"]],"questions":[["Кому нравится велосипед?","Mike","Jane",2,"Имя героя стоит перед likes. Найди i и немую e в имени."],["Что делает Майк в конце?","Smiles","Naps",5,"Найди слово сразу после Mike в последней строчке. Посмотри на лицо мальчика."]],"media":{"intro":"media/intro.mp3","review":"media/review.mp3","read":"media/read.mp3","blend":"media/blend.mp3","split":"media/split.mp3","adv-2":"media/adv-2.mp3","w-bike":"media/w-bike.mp3","w-book":"media/w-book.mp3","w-cake":"media/w-cake.mp3","w-cloud":"media/w-cloud.mp3","w-coin":"media/w-coin.mp3","w-fern":"media/w-fern.mp3","w-five":"media/w-five.mp3","w-game":"media/w-game.mp3","w-glue":"media/w-glue.mp3","w-happy":"media/w-happy.mp3","w-kite":"media/w-kite.mp3","w-moon":"media/w-moon.mp3","w-ride":"media/w-ride.mp3","w-saw":"media/w-saw.mp3","w-shine":"media/w-shine.mp3","w-slide":"media/w-slide.mp3","w-smile":"media/w-smile.mp3","w-star":"media/w-star.mp3","w-this":"media/w-this.mp3","w-three":"media/w-three.mp3","w-time":"media/w-time.mp3","w-two":"media/w-two.mp3","p-five":"media/p-five.jpg","p-kite":"media/p-kite.jpg","p-ride":"media/p-ride.jpg","p-shine":"media/p-shine.jpg","p-slide":"media/p-slide.jpg","p-smile":"media/p-smile.jpg","p-time":"media/p-time.jpg","i-advi_1":"media/i-advi_1.jpg","l-advi_1":"media/l-advi_1.mp3","i-advi_2":"media/i-advi_2.jpg","l-advi_2":"media/l-advi_2.mp3","i-advi_3":"media/i-advi_3.jpg","l-advi_3":"media/l-advi_3.mp3","i-advi_4":"media/i-advi_4.jpg","l-advi_4":"media/l-advi_4.mp3","i-advi_5":"media/i-advi_5.jpg","l-advi_5":"media/l-advi_5.mp3","s-a":"media/s-a.m4a","s-ai":"media/s-ai.m4a","s-ar":"media/s-ar.m4a","s-b":"media/s-b.m4a","s-c":"media/s-c.m4a","s-ch":"media/s-ch.m4a","s-d":"media/s-d.m4a","s-e":"media/s-e.m4a","s-ee":"media/s-ee.m4a","final-y":"media/final-y.mp3","s-er":"media/s-er.m4a","s-f":"media/s-f.m4a","s-g":"media/s-g.m4a","s-h":"media/s-h.m4a","s-i":"media/s-i.m4a","s-ie":"media/s-ie.m4a","s-j":"media/s-j.m4a","s-k":"media/s-k.m4a","s-l":"media/s-l.m4a","s-m":"media/s-m.m4a","s-n":"media/s-n.m4a","s-ng":"media/s-ng.m4a","s-o":"media/s-o.m4a","s-oa":"media/s-oa.m4a","s-oi":"media/s-oi.m4a","s-oo":"media/s-oo.m4a","s-or":"media/s-or.m4a","s-ou":"media/s-ou.m4a","s-p":"media/s-p.m4a","s-qu":"media/s-qu.m4a","s-r":"media/s-r.m4a","s-s":"media/s-s.m4a","s-sh":"media/s-sh.m4a","short-book":"media/short-book.mp3","short-three":"media/short-three.mp3","s-t":"media/s-t.m4a","s-th":"media/s-th.m4a","s-u":"media/s-u.m4a","s-v":"media/s-v.m4a","s-w":"media/s-w.m4a","s-x":"media/s-x.m4a","s-y":"media/s-y.m4a","s-z":"media/s-z.m4a"}},"basics":{"key":"basics","title":"Короткий звук · a","rule":"Найди букву <b>a</b> между согласными. В обоих словах слышен один и тот же короткий гласный звук.","focus":"a","guide":"basics","groups":[["s","a","t","i","p","n","c","k","e"],["h","r","m","d","g","o","u","l","f"],["b","j","v","w","x","y","z","qu"]],"aliases":{"a":"s-a","b":"s-b","c":"s-c","d":"s-d","e":"s-e","f":"s-f","g":"s-g","h":"s-h","i":"s-i","j":"s-j","k":"s-k","l":"s-l","m":"s-m","n":"s-n","o":"s-o","p":"s-p","qu":"s-qu","r":"s-r","s":"s-s","t":"s-t","u":"s-u","v":"s-v","w":"s-w","x":"s-x","y":"s-y","z":"s-z"},"glyphs":{},"examples":{},"warm":["sat","tap","tip","pin"],"demo":["pan","hat"],"checks":["jam","cat"],"join":["cat","pan","tap"],"split":["rat","map","ham"],"extra":"van","parts":{"cat":["c","a","t"],"pan":["p","a","n"],"tap":["t","a","p"],"rat":["r","a","t"],"map":["m","a","p"],"ham":["h","a","m"],"van":["v","a","n"]},"glossary":{"cat":"Кот","ham":"Ветчина","hat":"Шляпа","map":"Карта","pan":"Сковорода","rat":"Крыса","tap":"Кран","van":"Фургон"},"patterns":{"cat":"a","ham":"a","hat":"a","jam":"a","map":"a","pan":"a","pin":"i","rat":"a","sat":"a","tap":"a","tip":"i","van":"a"},"story":[["satipn_1","A pan."],["satipn_2","An ant is in the pan."],["satipn_3","The ant naps."],["satipn_4","Pat taps the ant."],["satipn_5","The ant sits!"]],"tricky":[["the","перед знакомым предметом"],["is","есть, находится"]],"questions":[["Кто забрался в сковороду?","An ant","A cat",2,"Здесь рядом стоят an и ant. Найди слово с буквой n посередине."],["Что муравей делает в конце?","sits","naps",5,"В начале муравей дремал. Чем заканчивается последняя строчка?"]],"media":{"intro":"media/intro.mp3","review":"media/review.mp3","read":"media/read.mp3","blend":"media/blend.mp3","split":"media/split.mp3","basics":"media/basics.mp3","w-cat":"media/w-cat.mp3","w-ham":"media/w-ham.mp3","w-hat":"media/w-hat.mp3","w-is":"media/w-is.mp3","w-jam":"media/w-jam.mp3","w-map":"media/w-map.mp3","w-pan":"media/w-pan.mp3","w-pin":"media/w-pin.mp3","w-rat":"media/w-rat.mp3","w-sat":"media/w-sat.mp3","w-tap":"media/w-tap.mp3","w-the":"media/w-the.mp3","w-tip":"media/w-tip.mp3","w-van":"media/w-van.mp3","p-cat":"media/p-cat.jpg","p-ham":"media/p-ham.jpg","p-hat":"media/p-hat.jpg","p-map":"media/p-map.jpg","p-pan":"media/p-pan.jpg","p-rat":"media/p-rat.jpg","p-tap":"media/p-tap.jpg","p-van":"media/p-van.jpg","i-satipn_1":"media/i-satipn_1.jpg","l-satipn_1":"media/l-satipn_1.mp3","i-satipn_2":"media/i-satipn_2.jpg","l-satipn_2":"media/l-satipn_2.mp3","i-satipn_3":"media/i-satipn_3.jpg","l-satipn_3":"media/l-satipn_3.mp3","i-satipn_4":"media/i-satipn_4.jpg","l-satipn_4":"media/l-satipn_4.mp3","i-satipn_5":"media/i-satipn_5.jpg","l-satipn_5":"media/l-satipn_5.mp3","s-a":"media/s-a.m4a","s-b":"media/s-b.m4a","s-c":"media/s-c.m4a","s-d":"media/s-d.m4a","s-e":"media/s-e.m4a","s-f":"media/s-f.m4a","s-g":"media/s-g.m4a","s-h":"media/s-h.m4a","s-i":"media/s-i.m4a","s-j":"media/s-j.m4a","s-k":"media/s-k.m4a","s-l":"media/s-l.m4a","s-m":"media/s-m.m4a","s-n":"media/s-n.m4a","s-o":"media/s-o.m4a","s-p":"media/s-p.m4a","s-qu":"media/s-qu.m4a","s-r":"media/s-r.m4a","s-s":"media/s-s.m4a","s-t":"media/s-t.m4a","s-u":"media/s-u.m4a","s-v":"media/s-v.m4a","s-w":"media/s-w.m4a","s-x":"media/s-x.m4a","s-y":"media/s-y.m4a","s-z":"media/s-z.m4a"}},"basics-2":{"key":"basics-2","title":"Короткий звук · e","rule":"Найди букву <b>e</b> между согласными. В обоих словах слышен один и тот же короткий гласный звук.","focus":"e","guide":"basics","groups":[["s","a","t","i","p","n","c","k","e"],["h","r","m","d","g","o","u","l","f"],["b","j","v","w","x","y","z","qu"]],"aliases":{"a":"s-a","b":"s-b","c":"s-c","d":"s-d","e":"s-e","f":"s-f","g":"s-g","h":"s-h","i":"s-i","j":"s-j","k":"s-k","l":"s-l","m":"s-m","n":"s-n","o":"s-o","p":"s-p","qu":"s-qu","r":"s-r","s":"s-s","t":"s-t","u":"s-u","v":"s-v","w":"s-w","x":"s-x","y":"s-y","z":"s-z"},"glyphs":{},"examples":{},"warm":["pan","rat","ten","red"],"demo":["hen","pen"],"checks":["jet","bed"],"join":["hen","red","jet"],"split":["pen","web","bed"],"extra":"leg","parts":{"hen":["h","e","n"],"red":["r","e","d"],"jet":["j","e","t"],"pen":["p","e","n"],"web":["w","e","b"],"bed":["b","e","d"],"leg":["l","e","g"]},"glossary":{"bed":"Кровать","hen":"Курица","jet":"Самолёт","leg":"Нога","pen":"Ручка","red":"Красный","web":"Паутина"},"patterns":{"bed":"e","hen":"e","jet":"e","leg":"e","pan":"a","pen":"e","rat":"a","red":"e","ten":"e","web":"e"},"story":[["ckehrmd_1","Sam has a cat."],["ckehrmd_2","The cat sat in a hat."],["ckehrmd_3","The cat ran at a rat."],["ckehrmd_4","The rat ran! The cat ran!"],["ckehrmd_5","Sam pets the cat."]],"tricky":[["he","он"],["me","мне, меня"]],"questions":[["Кто живёт у Сэма?","A cat","A rat",1,"Послушай, как начинается последнее слово в первой строчке."],["В чём сидел кот?","A hat","A pan",2,"Найди слово после in a. Оно рифмуется со словом cat."]],"media":{"intro":"media/intro.mp3","review":"media/review.mp3","read":"media/read.mp3","blend":"media/blend.mp3","split":"media/split.mp3","basics":"media/basics.mp3","w-bed":"media/w-bed.mp3","w-he":"media/w-he.mp3","w-hen":"media/w-hen.mp3","w-jet":"media/w-jet.mp3","w-leg":"media/w-leg.mp3","w-me":"media/w-me.mp3","w-pan":"media/w-pan.mp3","w-pen":"media/w-pen.mp3","w-rat":"media/w-rat.mp3","w-red":"media/w-red.mp3","w-ten":"media/w-ten.mp3","w-web":"media/w-web.mp3","p-bed":"media/p-bed.jpg","p-hen":"media/p-hen.jpg","p-jet":"media/p-jet.jpg","p-leg":"media/p-leg.jpg","p-pen":"media/p-pen.jpg","p-red":"media/p-red.jpg","p-web":"media/p-web.jpg","i-ckehrmd_1":"media/i-ckehrmd_1.jpg","l-ckehrmd_1":"media/l-ckehrmd_1.mp3","i-ckehrmd_2":"media/i-ckehrmd_2.jpg","l-ckehrmd_2":"media/l-ckehrmd_2.mp3","i-ckehrmd_3":"media/i-ckehrmd_3.jpg","l-ckehrmd_3":"media/l-ckehrmd_3.mp3","i-ckehrmd_4":"media/i-ckehrmd_4.jpg","l-ckehrmd_4":"media/l-ckehrmd_4.mp3","i-ckehrmd_5":"media/i-ckehrmd_5.jpg","l-ckehrmd_5":"media/l-ckehrmd_5.mp3","s-a":"media/s-a.m4a","s-b":"media/s-b.m4a","s-c":"media/s-c.m4a","s-d":"media/s-d.m4a","s-e":"media/s-e.m4a","s-f":"media/s-f.m4a","s-g":"media/s-g.m4a","s-h":"media/s-h.m4a","s-i":"media/s-i.m4a","s-j":"media/s-j.m4a","s-k":"media/s-k.m4a","s-l":"media/s-l.m4a","s-m":"media/s-m.m4a","s-n":"media/s-n.m4a","s-o":"media/s-o.m4a","s-p":"media/s-p.m4a","s-qu":"media/s-qu.m4a","s-r":"media/s-r.m4a","s-s":"media/s-s.m4a","s-t":"media/s-t.m4a","s-u":"media/s-u.m4a","s-v":"media/s-v.m4a","s-w":"media/s-w.m4a","s-x":"media/s-x.m4a","s-y":"media/s-y.m4a","s-z":"media/s-z.m4a"}},"basics-3":{"key":"basics-3","title":"Короткий звук · i","rule":"Найди букву <b>i</b> между согласными. В обоих словах слышен один и тот же короткий гласный звук.","focus":"i","guide":"basics","groups":[["s","a","t","i","p","n","c","k","e"],["h","r","m","d","g","o","u","l","f"],["b","j","v","w","x","y","z","qu"]],"aliases":{"a":"s-a","b":"s-b","c":"s-c","d":"s-d","e":"s-e","f":"s-f","g":"s-g","h":"s-h","i":"s-i","j":"s-j","k":"s-k","l":"s-l","m":"s-m","n":"s-n","o":"s-o","p":"s-p","qu":"s-qu","r":"s-r","s":"s-s","t":"s-t","u":"s-u","v":"s-v","w":"s-w","x":"s-x","y":"s-y","z":"s-z"},"glyphs":{},"examples":{},"warm":["hat","pen","sit","tin"],"demo":["zip","pin"],"checks":["tin","wig"],"join":["pin","sit","wig"],"split":["big","tin","zip"],"extra":"tip","parts":{"pin":["p","i","n"],"sit":["s","i","t"],"wig":["w","i","g"],"big":["b","i","g"],"tin":["t","i","n"],"zip":["z","i","p"],"tip":["t","i","p"]},"glossary":{"big":"Большой","pin":"Булавка","sit":"Сидеть","tin":"Жестяная банка","tip":"Кончик","wig":"Парик","zip":"Молния"},"patterns":{"big":"i","hat":"a","pen":"e","pin":"i","sit":"i","tin":"i","tip":"i","wig":"i","zip":"i"},"story":[["satipn_1","A pan."],["satipn_2","An ant is in the pan."],["satipn_3","The ant naps."],["satipn_4","Pat taps the ant."],["satipn_5","The ant sits!"]],"tricky":[["the","перед знакомым предметом"],["is","есть, находится"]],"questions":[["С чего начинается история?","A pan","A hat",1,"Посмотри на первую картинку и послушай звук в начале слова."],["Кто стучит по муравью?","Pat","Sam",4,"Первые три буквы в этой строчке — имя героя."]],"media":{"intro":"media/intro.mp3","review":"media/review.mp3","read":"media/read.mp3","blend":"media/blend.mp3","split":"media/split.mp3","basics":"media/basics.mp3","w-big":"media/w-big.mp3","w-hat":"media/w-hat.mp3","w-is":"media/w-is.mp3","w-pen":"media/w-pen.mp3","w-pin":"media/w-pin.mp3","w-sit":"media/w-sit.mp3","w-the":"media/w-the.mp3","w-tin":"media/w-tin.mp3","w-tip":"media/w-tip.mp3","w-wig":"media/w-wig.mp3","w-zip":"media/w-zip.mp3","p-big":"media/p-big.jpg","p-pin":"media/p-pin.jpg","p-sit":"media/p-sit.jpg","p-tin":"media/p-tin.jpg","p-tip":"media/p-tip.jpg","p-wig":"media/p-wig.jpg","p-zip":"media/p-zip.jpg","i-satipn_1":"media/i-satipn_1.jpg","l-satipn_1":"media/l-satipn_1.mp3","i-satipn_2":"media/i-satipn_2.jpg","l-satipn_2":"media/l-satipn_2.mp3","i-satipn_3":"media/i-satipn_3.jpg","l-satipn_3":"media/l-satipn_3.mp3","i-satipn_4":"media/i-satipn_4.jpg","l-satipn_4":"media/l-satipn_4.mp3","i-satipn_5":"media/i-satipn_5.jpg","l-satipn_5":"media/l-satipn_5.mp3","s-a":"media/s-a.m4a","s-b":"media/s-b.m4a","s-c":"media/s-c.m4a","s-d":"media/s-d.m4a","s-e":"media/s-e.m4a","s-f":"media/s-f.m4a","s-g":"media/s-g.m4a","s-h":"media/s-h.m4a","s-i":"media/s-i.m4a","s-j":"media/s-j.m4a","s-k":"media/s-k.m4a","s-l":"media/s-l.m4a","s-m":"media/s-m.m4a","s-n":"media/s-n.m4a","s-o":"media/s-o.m4a","s-p":"media/s-p.m4a","s-qu":"media/s-qu.m4a","s-r":"media/s-r.m4a","s-s":"media/s-s.m4a","s-t":"media/s-t.m4a","s-u":"media/s-u.m4a","s-v":"media/s-v.m4a","s-w":"media/s-w.m4a","s-x":"media/s-x.m4a","s-y":"media/s-y.m4a","s-z":"media/s-z.m4a"}},"basics-4":{"key":"basics-4","title":"Короткий звук · o","rule":"Найди букву <b>o</b> между согласными. В обоих словах слышен один и тот же короткий гласный звук.","focus":"o","guide":"basics","groups":[["s","a","t","i","p","n","c","k","e"],["h","r","m","d","g","o","u","l","f"],["b","j","v","w","x","y","z","qu"]],"aliases":{"a":"s-a","b":"s-b","c":"s-c","d":"s-d","e":"s-e","f":"s-f","g":"s-g","h":"s-h","i":"s-i","j":"s-j","k":"s-k","l":"s-l","m":"s-m","n":"s-n","o":"s-o","p":"s-p","qu":"s-qu","r":"s-r","s":"s-s","t":"s-t","u":"s-u","v":"s-v","w":"s-w","x":"s-x","y":"s-y","z":"s-z"},"glyphs":{},"examples":{},"warm":["ten","big","dog","box"],"demo":["fox","dog"],"checks":["log","box"],"join":["dog","log","fox"],"split":["box","dog","log"],"extra":"fox","parts":{"dog":["d","o","g"],"log":["l","o","g"],"fox":["f","o","k","s"],"box":["b","o","k","s"]},"glossary":{"box":"Коробка","dog":"Пёс","fox":"Лиса","log":"Бревно"},"patterns":{"big":"i","box":"o","dog":"o","fox":"o","log":"o","ten":"e"},"story":[["jvwx_1","A red van."],["jvwx_2","A fox jumps in the van."],["jvwx_3","The fox has a big box."],["jvwx_4","Jam is in the box!"],["jvwx_5","The fox naps in the van."]],"tricky":[["we","мы"],["was","был, была"]],"questions":[["Кто запрыгнул в фургон?","A fox","A dog",2,"Посмотри, кто появляется во второй строчке. Слово начинается с f."],["Что лежит в коробке?","Jam","A pen",4,"Найди первое слово в четвёртой строчке. Оно начинается с j."]],"media":{"intro":"media/intro.mp3","review":"media/review.mp3","read":"media/read.mp3","blend":"media/blend.mp3","split":"media/split.mp3","basics":"media/basics.mp3","w-big":"media/w-big.mp3","w-box":"media/w-box.mp3","w-dog":"media/w-dog.mp3","w-fox":"media/w-fox.mp3","w-log":"media/w-log.mp3","w-ten":"media/w-ten.mp3","w-was":"media/w-was.mp3","w-we":"media/w-we.mp3","p-box":"media/p-box.jpg","p-dog":"media/p-dog.jpg","p-fox":"media/p-fox.jpg","p-log":"media/p-log.jpg","i-jvwx_1":"media/i-jvwx_1.jpg","l-jvwx_1":"media/l-jvwx_1.mp3","i-jvwx_2":"media/i-jvwx_2.jpg","l-jvwx_2":"media/l-jvwx_2.mp3","i-jvwx_3":"media/i-jvwx_3.jpg","l-jvwx_3":"media/l-jvwx_3.mp3","i-jvwx_4":"media/i-jvwx_4.jpg","l-jvwx_4":"media/l-jvwx_4.mp3","i-jvwx_5":"media/i-jvwx_5.jpg","l-jvwx_5":"media/l-jvwx_5.mp3","s-a":"media/s-a.m4a","s-b":"media/s-b.m4a","s-c":"media/s-c.m4a","s-d":"media/s-d.m4a","s-e":"media/s-e.m4a","s-f":"media/s-f.m4a","s-g":"media/s-g.m4a","s-h":"media/s-h.m4a","s-i":"media/s-i.m4a","s-j":"media/s-j.m4a","s-k":"media/s-k.m4a","s-l":"media/s-l.m4a","s-m":"media/s-m.m4a","s-n":"media/s-n.m4a","s-o":"media/s-o.m4a","s-p":"media/s-p.m4a","s-qu":"media/s-qu.m4a","s-r":"media/s-r.m4a","s-s":"media/s-s.m4a","s-t":"media/s-t.m4a","s-u":"media/s-u.m4a","s-v":"media/s-v.m4a","s-w":"media/s-w.m4a","s-x":"media/s-x.m4a","s-y":"media/s-y.m4a","s-z":"media/s-z.m4a"}},"basics-5":{"key":"basics-5","title":"Короткий звук · u","rule":"Найди букву <b>u</b> между согласными. В обоих словах слышен один и тот же короткий гласный звук.","focus":"u","guide":"basics","groups":[["s","a","t","i","p","n","c","k","e"],["h","r","m","d","g","o","u","l","f"],["b","j","v","w","x","y","z","qu"]],"aliases":{"a":"s-a","b":"s-b","c":"s-c","d":"s-d","e":"s-e","f":"s-f","g":"s-g","h":"s-h","i":"s-i","j":"s-j","k":"s-k","l":"s-l","m":"s-m","n":"s-n","o":"s-o","p":"s-p","qu":"s-qu","r":"s-r","s":"s-s","t":"s-t","u":"s-u","v":"s-v","w":"s-w","x":"s-x","y":"s-y","z":"s-z"},"glyphs":{},"examples":{},"warm":["dog","log","cat","bus"],"demo":["sun","bug"],"checks":["cup","bus"],"join":["sun","mug","bus"],"split":["bug","cup","sun"],"extra":"mug","parts":{"sun":["s","u","n"],"mug":["m","u","g"],"bus":["b","u","s"],"bug":["b","u","g"],"cup":["c","u","p"]},"glossary":{"bug":"Жук","bus":"Автобус","cup":"Чашка","mug":"Кружка","sun":"Солнце"},"patterns":{"bug":"u","bus":"u","cat":"a","cup":"u","dog":"o","log":"o","mug":"u","sun":"u"},"story":[["goulfb_1","Sam has a big dog."],["goulfb_2","The dog got a log."],["goulfb_3","The dog ran in the sun."],["goulfb_4","The dog naps on the log."],["goulfb_5","Fun! Sam pets the dog."]],"tricky":[["you","ты, вы"],["have","иметь"]],"questions":[["Что нашёл пёс?","A log","A hat",2,"Какое слово в конце второй строчки рифмуется с dog?"],["Где спит пёс?","On the log","In the van",4,"На четвёртой картинке посмотри, на чём лежит пёс."]],"media":{"intro":"media/intro.mp3","review":"media/review.mp3","read":"media/read.mp3","blend":"media/blend.mp3","split":"media/split.mp3","basics":"media/basics.mp3","w-bug":"media/w-bug.mp3","w-bus":"media/w-bus.mp3","w-cat":"media/w-cat.mp3","w-cup":"media/w-cup.mp3","w-dog":"media/w-dog.mp3","w-have":"media/w-have.mp3","w-log":"media/w-log.mp3","w-mug":"media/w-mug.mp3","w-sun":"media/w-sun.mp3","w-you":"media/w-you.mp3","p-bug":"media/p-bug.jpg","p-bus":"media/p-bus.jpg","p-cup":"media/p-cup.jpg","p-mug":"media/p-mug.jpg","p-sun":"media/p-sun.jpg","i-goulfb_1":"media/i-goulfb_1.jpg","l-goulfb_1":"media/l-goulfb_1.mp3","i-goulfb_2":"media/i-goulfb_2.jpg","l-goulfb_2":"media/l-goulfb_2.mp3","i-goulfb_3":"media/i-goulfb_3.jpg","l-goulfb_3":"media/l-goulfb_3.mp3","i-goulfb_4":"media/i-goulfb_4.jpg","l-goulfb_4":"media/l-goulfb_4.mp3","i-goulfb_5":"media/i-goulfb_5.jpg","l-goulfb_5":"media/l-goulfb_5.mp3","s-a":"media/s-a.m4a","s-b":"media/s-b.m4a","s-c":"media/s-c.m4a","s-d":"media/s-d.m4a","s-e":"media/s-e.m4a","s-f":"media/s-f.m4a","s-g":"media/s-g.m4a","s-h":"media/s-h.m4a","s-i":"media/s-i.m4a","s-j":"media/s-j.m4a","s-k":"media/s-k.m4a","s-l":"media/s-l.m4a","s-m":"media/s-m.m4a","s-n":"media/s-n.m4a","s-o":"media/s-o.m4a","s-p":"media/s-p.m4a","s-qu":"media/s-qu.m4a","s-r":"media/s-r.m4a","s-s":"media/s-s.m4a","s-t":"media/s-t.m4a","s-u":"media/s-u.m4a","s-v":"media/s-v.m4a","s-w":"media/s-w.m4a","s-x":"media/s-x.m4a","s-y":"media/s-y.m4a","s-z":"media/s-z.m4a"}},"basics-6":{"key":"basics-6","title":"Найди гласную","rule":"Послушай, как меняется серединка. Выделенная буква подсказывает, какой гласный звук нужно произнести.","focus":"mix","guide":"basics","groups":[["s","a","t","i","p","n","c","k","e"],["h","r","m","d","g","o","u","l","f"],["b","j","v","w","x","y","z","qu"]],"aliases":{"a":"s-a","b":"s-b","c":"s-c","d":"s-d","e":"s-e","f":"s-f","g":"s-g","h":"s-h","i":"s-i","j":"s-j","k":"s-k","l":"s-l","m":"s-m","n":"s-n","o":"s-o","p":"s-p","qu":"s-qu","r":"s-r","s":"s-s","t":"s-t","u":"s-u","v":"s-v","w":"s-w","x":"s-x","y":"s-y","z":"s-z"},"glyphs":{},"examples":{},"warm":["hat","ten","tin","dog"],"demo":["hat","hen"],"checks":["bug","pin"],"join":["van","leg","zip"],"split":["dog","sun","yak"],"extra":"jet","parts":{"van":["v","a","n"],"leg":["l","e","g"],"zip":["z","i","p"],"dog":["d","o","g"],"sun":["s","u","n"],"yak":["y","a","k"],"jet":["j","e","t"]},"glossary":{"dog":"Пёс","hat":"Шляпа","hen":"Курица","jet":"Самолёт","leg":"Нога","sun":"Солнце","van":"Фургон","yak":"Як","zip":"Молния"},"patterns":{"bug":"u","dog":"o","hat":"a","hen":"e","jet":"e","leg":"e","pin":"i","sun":"u","ten":"e","tin":"i","van":"a","yak":"a","zip":"i"},"story":[["yzqu_1","A big yak."],["yzqu_2","A red bug!"],["yzqu_3","The bug is on the yak."],["yzqu_4","The yak runs, quick, quick!"],["yzqu_5","The bug zips off. Yak naps."]],"tricky":[["my","мой"],["no","нет"]],"questions":[["Какого цвета жук?","Red","Big",2,"Big говорит о размере. Послушай вторую строчку и найди цвет."],["Кто убегает от жука?","The yak","The bug",4,"Поищи, кто стоит перед словом runs."]],"media":{"intro":"media/intro.mp3","review":"media/review.mp3","read":"media/read.mp3","blend":"media/blend.mp3","split":"media/split.mp3","basics":"media/basics.mp3","w-bug":"media/w-bug.mp3","w-dog":"media/w-dog.mp3","w-hat":"media/w-hat.mp3","w-hen":"media/w-hen.mp3","w-jet":"media/w-jet.mp3","w-leg":"media/w-leg.mp3","w-my":"media/w-my.mp3","w-no":"media/w-no.mp3","w-pin":"media/w-pin.mp3","w-sun":"media/w-sun.mp3","w-ten":"media/w-ten.mp3","w-tin":"media/w-tin.mp3","w-van":"media/w-van.mp3","w-yak":"media/w-yak.mp3","w-zip":"media/w-zip.mp3","p-dog":"media/p-dog.jpg","p-hat":"media/p-hat.jpg","p-hen":"media/p-hen.jpg","p-jet":"media/p-jet.jpg","p-leg":"media/p-leg.jpg","p-sun":"media/p-sun.jpg","p-van":"media/p-van.jpg","p-yak":"media/p-yak.jpg","p-zip":"media/p-zip.jpg","i-yzqu_1":"media/i-yzqu_1.jpg","l-yzqu_1":"media/l-yzqu_1.mp3","i-yzqu_2":"media/i-yzqu_2.jpg","l-yzqu_2":"media/l-yzqu_2.mp3","i-yzqu_3":"media/i-yzqu_3.jpg","l-yzqu_3":"media/l-yzqu_3.mp3","i-yzqu_4":"media/i-yzqu_4.jpg","l-yzqu_4":"media/l-yzqu_4.mp3","i-yzqu_5":"media/i-yzqu_5.jpg","l-yzqu_5":"media/l-yzqu_5.mp3","s-a":"media/s-a.m4a","s-b":"media/s-b.m4a","s-c":"media/s-c.m4a","s-d":"media/s-d.m4a","s-e":"media/s-e.m4a","s-f":"media/s-f.m4a","s-g":"media/s-g.m4a","s-h":"media/s-h.m4a","s-i":"media/s-i.m4a","s-j":"media/s-j.m4a","s-k":"media/s-k.m4a","s-l":"media/s-l.m4a","s-m":"media/s-m.m4a","s-n":"media/s-n.m4a","s-o":"media/s-o.m4a","s-p":"media/s-p.m4a","s-qu":"media/s-qu.m4a","s-r":"media/s-r.m4a","s-s":"media/s-s.m4a","s-t":"media/s-t.m4a","s-u":"media/s-u.m4a","s-v":"media/s-v.m4a","s-w":"media/s-w.m4a","s-x":"media/s-x.m4a","s-y":"media/s-y.m4a","s-z":"media/s-z.m4a"}}};
window.JanMonthPhonics=function mount(root, {key,progress:p={},save=()=>{},finish=()=>{},asset=path=>path}){
  if(!Object.prototype.hasOwnProperty.call(sets,key))throw new Error('Unknown January phonics track');
  const lesson=sets[key], {groups,warm,demo,checks,parts,story,questions,tricky,join,split,aliases,focus}=lesson;
  const cards=groups.flat(), base=j=>groups.slice(0,j).reduce((n,a)=>n+a.length,0);
  const names=['Повтори звуки',lesson.title,'Соедини звуки','Разложи по звукам','Прочитай сам'];
  const vc=['review',lesson.guide,'blend','split','read'];
  const media=id=>{
    if(!Object.prototype.hasOwnProperty.call(lesson.media,id))throw Error('No recording for '+id);
    return asset(lesson.media[id]);
  };
  const glyph=v=>lesson.glyphs[v]||v;
  const sound=v=>aliases[v];
  const read=w=>'w-'+w;
  const yes='ph-yes';
  const main='ph-main';
  const player=new Audio();
  let closed=false,serial=0,timer=0,auto=false,replay=false,lit=-1,message='',ok=false;
  const blank=()=>({syllabus:key,step:0,series:0,checked:{},words:false,unlocked:0,cleared:[false,false,false,false,false],
    done:0,help:false,hit:{},errors:{},example:0,merged:0,piece:0,joined:false,solved:0,splitPos:0,
    extra:false,listened:false,line:0,answered:0});
  if(p.syllabus!==key||!Array.isArray(p.cleared)||!p.hit||!p.errors||!p.checked)Object.assign(p,blank());
  const mark=id=>p.hit[id]===true;
  const heard=i=>p.checked[i]===true;
  const reviewed=()=>cards.every((_,i)=>heard(i));
  if(!Number.isInteger(p.series)||!groups[p.series])p.series=0;
  if(!reviewed()){p.step=0;p.words=false;}
  const grid=()=>p.step===0&&!p.words;
  const guide=()=>grid()?'intro':vc[p.step];
  const splitWords=()=>p.extra?split.concat(lesson.extra):split;
  const at=()=>splitWords()[Math.min(p.solved,splitWords().length-1)];
  const onBlend=()=>join[Math.min(p.merged,join.length-1)];
  const introDone=()=>demo.every(w=>mark('demo:'+w))&&mark('model');
  const complete=()=>[
    reviewed()&&p.words&&warm.every(w=>mark('warm:'+w)),
    introDone()&&mark('check'),
    p.merged===join.length,
    p.solved===splitWords().length,
    p.answered===questions.length&&tricky.every(([w])=>mark('trick:'+w))
  ][p.step];
  function stop(){
    serial++;auto=false;lit=-1;
    clearTimeout(timer);timer=0;
    player.onerror=player.onended=null;player.pause();
  }
  function play(id,after=null,inSeries=false){
    if(closed)return;
    if(!inSeries)stop();
    const token=++serial;
    const failure=()=>{
      if(closed||token!==serial)return;
      stop();if(inSeries)render();
      const flag=root.querySelector('.ph-audio');
      if(flag)flag.textContent='Звук не загрузился. Нажми ещё раз.';
    };
    player.onended=()=>{
      if(!closed&&token===serial){player.onended=player.onerror=null;after?.();}
    };
    player.onerror=failure;player.src=media(id);
    player.play().catch(failure);
  }
  function top(){
    const parent=root.closest('#janPlan,[data-phonics-scroll]');
    if(parent)parent.scrollTop=0;
    if(root.getBoundingClientRect().top<-8)root.scrollIntoView({block:'start'});
  }
  function cue(text,correct=false){message=text;ok=correct;}
  function miss(k,text){
    p.errors[k]=(p.errors[k]||0)+1;
    if(!p.done)p.help=true;
    cue(text);
    return p.errors[k];
  }
  function soundCard(index,run){
    stop();
    if(closed||!grid()||!cards[index])return;
    const group=groups.findIndex((arr,j)=>index<base(j)+arr.length);
    const token=cards[index],example=lesson.examples[token];
    if(group!==p.series)top();
    lit=index;auto=run;p.series=group;commit();
    function done(){
      if(closed||!grid()||lit!==index)return;
      p.checked[index]=true;lit=-1;
      const next=cards.findIndex((_,i)=>!heard(i));
      const pos=run&&auto?(next<0&&replay&&index<cards.length-1?index+1:next):-1;
      if(pos<0)auto=false;
      commit();
      if(auto)timer=setTimeout(()=>soundCard(pos,true),430);
    }
    function reveal(){
      if(closed||lit!==index)return;
      play(sound(token),()=>{
        if(example)play(read(example),done,true);else done();
      },true);
    }
    if(run)timer=setTimeout(reveal,900);else reveal();
  }
  function btn(id,label,cls='',extra=''){
    return '<button type="button" data-ph="'+id+'" class="'+cls+'" '+extra+'>'+label+'</button>';
  }
  const row=html=>'<div class="ph-row">'+html+'</div>';
  const task=text=>'<p class="ph-task">'+text+'</p>';
  const pic=(id,alt)=>'<img class="ph-pic" src="'+media(id)+'" alt="'+alt+'">';
  const image=w=>pic('p-'+w,lesson.glossary[w]);
  function highlight(w){
    const pattern=lesson.patterns[w];
    if(!pattern)return w;
    let positions=pattern.includes('-')?[w.length-3,w.length-1]:[w.indexOf(pattern)];
    if(pattern.length===2&&!pattern.includes('-'))positions.push(positions[0]+1);
    return Array.from(w).map((c,n)=>positions.includes(n)?'<em>'+c+'</em>':c).join('');
  }
  const visited=(id,label,style='')=>btn(id,(mark(id)?'<span aria-hidden="true">✓ </span>':'')+label,
    style+(mark(id)?' ph-yes':''),'aria-pressed="'+mark(id)+'"');
  function soundGrid(){
    const j=p.series,pos=base(j),n=cards.filter((_,i)=>heard(i)).length;
    const items=groups[j].map((s,i)=>{
      const index=pos+i,done=heard(index),word=lesson.examples[s];
      const caption=glyph(s)+(word?' · '+word:'')+(done?' · прослушано':'');
      return btn('sound:'+index,(done?'<span aria-hidden="true">✓</span>':'')+
        '<b>'+glyph(s)+'</b>'+(word?'<small>'+word+'</small>':''),
        'ph-flash'+(done?' ph-yes':'')+(lit===index?' ph-lit':''),'aria-label="'+caption+'"');
    }).join('');
    return task('Произнеси звук. Нажми на карточку и проверь себя.')+
      '<div class="ph-count" aria-live="polite"><b>Серия '+(j+1)+' из '+groups.length+'</b><span>'+n+' из '+cards.length+'</span></div>'+
      '<progress class="ph-meter" aria-label="Прослушано карточек" max="'+cards.length+'" value="'+n+'"></progress>'+
      '<div class="ph-cards">'+items+'</div>'+
      row(btn('run',auto?'Ⅱ Пауза':reviewed()?'▶ С самого начала':n?'▶ Продолжить по порядку':'▶ Все по порядку',main))+
      '<div class="ph-pages">'+(j>0?btn('series:'+(j-1),'← Назад'):'')+
      (j+1<groups.length&&groups[j].every((_,i)=>heard(pos+i))?btn('series:'+(j+1),'Дальше →'):'')+'</div>'+
      (reviewed()&&!auto?row(btn('words','К словам →',main)):'');
  }
  function warmup(){
    if(grid())return soundGrid();
    return row(btn('back-sounds','← Все звуки'))+task('Прочитай вслух. Нажми на каждое слово и проверь, как оно звучит.')+
      '<div class="ph-grid">'+warm.map(w=>visited('warm:'+w,highlight(w))).join('')+'</div>'+
      task('Прослушано слов · '+warm.filter(w=>mark('warm:'+w)).length+' из '+warm.length);
  }
  const expected=word=>lesson.patterns[word]==='y'?'end-y':lesson.patterns[word];
  function testOptions(word){
    const correct=expected(word);
    if(focus==='end-y')return ['i','end-y','y'];
    if(focus==='a-e')return ['a','a-e','ai'];
    if(focus==='i-e')return ['i-e','a-e','i'];
    const i='aeiou'.indexOf(correct);
    return [correct,'aeiou'[(i+1)%5],'aeiou'[(i+3)%5]];
  }
  function displayOption(v){
    if(focus==='end-y')return v==='end-y'?'«и» · happy':v==='y'?'как в yes':'как в sit';
    return glyph(v);
  }
  const mask=word=>{
    if(focus==='end-y')return word;
    if(focus.includes('-'))return word.slice(0,-3)+'_'+word.at(-2)+'_';
    return word[0]+'_'+word.slice(2);
  };
  function rotate(options,n){
    const offset=n%options.length;
    return options.slice(offset).concat(options.slice(0,offset));
  }
  function teach(){
    const sample=focus==='mix'?expected(demo[0]):focus;
    const word=checks[p.example],answer=expected(word);
    const prompt=focus==='end-y'?'Как звучит <b>y</b> на конце слова?':
      focus.includes('-')?'Какие две буквы пропущены?':'Какой буквы не хватает?';
    const opts=rotate(testOptions(word),word.charCodeAt(0)+p.example);
    return task(lesson.rule)+
      '<div class="ph-grid">'+demo.map(w=>visited('demo:'+w,image(w)+'<br>'+highlight(w),'ph-model')).join('')+'</div>'+
      (focus==='mix'?task('Сравни гласные в словах.'):task('Нажми на обе картинки и на кнопку со звуком.'))+
      row(visited('model','▶ '+glyph(sample)+(focus==='mix'?' в '+demo[0]:'')))+
      (introDone()?'<div class="ph-mini">'+task((p.example?'Теперь сам. ':'')+prompt)+
        row(btn('sample','▶ '+(mark('check')?highlight(word):mask(word)),'ph-ink'))+
        (mark('sample:'+p.example)?row(opts.map(v=>btn('answer:'+v,displayOption(v),mark('check')&&answer===v?yes:'',
             mark('check')?'disabled':'')).join('')):task('Сначала нажми на слово и послушай.'))+'</div>':'');
  }
  function cueParts(word,seq){
    if(seq.some(x=>x.includes('-')))return task('На карточке с чертой две буквы дают один звук. В окошко между ними встанет следующая согласная.');
    if(seq.some(x=>x==='end-y'))return task('Две соседние согласные на одной карточке читаем одним звуком. На конце y звучит как «и».');
    if(word.endsWith('x'))return task('Буква x в конце прячет два звука. Найди сначала k, потом s.');
    return '';
  }
  function blend(){
    const done=p.merged===join.length,word=onBlend(),seq=parts[word],n=done?seq.length:p.piece;
    return task('Слово '+Math.min(p.merged+1,join.length)+' из '+join.length+'. Нажимай на звуки слева направо.')+
      '<div class="ph-sounds">'+seq.map((v,i)=>btn('part:'+i,glyph(v),i<n?yes:i===n?'ph-target':'')).join('')+'</div>'+
      cueParts(word,seq)+
      (n<seq.length?'':p.joined||done?
        '<div class="ph-word">'+image(word)+'<b>'+highlight(word)+'</b></div>'+
        row(btn('merge','▶ Ещё раз')+(done?'':btn('advance','Получилось →',main))):
        task('Произнеси слово слитно. Теперь сверь с записью.')+row(btn('merge','▶ Слушать слово',main)));
  }
  function pool(seq){
    let choices=[...new Set(seq)];
    const extras=focus==='end-y'?['i','a','u']:focus==='i-e'?['a-e','i']:focus==='a-e'?['a','i']:['a','o','u','e'];
    choices.push(extras.find(s=>!choices.includes(s)));
    return rotate(choices,1+(p.solved%Math.max(1,choices.length-2)));
  }
  function segment(){
    const w=at(),seq=parts[w],n=p.solved===splitWords().length?seq.length:p.splitPos;
    return task((p.solved===3&&p.extra?'Ещё один пример. ':p.extra&&p.solved===4?'Последнее слово. ':'Слово '+Math.min(p.solved+1,split.length)+' из '+split.length+'. ')+
      'Послушай, назови звуки по порядку и собери слово.')+
      '<div class="ph-word">'+image(w)+btn('whole','▶ Слушать слово',main)+'</div>'+
      '<div class="ph-sounds">'+seq.map((v,i)=>'<span class="'+(i<n?yes:'')+'">'+(i<n?glyph(v):'·')+'</span>').join('')+'</div>'+
      (n===seq.length?task('<b>'+highlight(w)+'</b> · '+seq.length+' звука')+
        (p.solved<splitWords().length?row(btn('nextword','Следующее слово →',main)):''):
        p.listened?row(pool(seq).map(v=>btn('add:'+v,glyph(v))).join(''))+cueParts(w,seq):task('Нажми «Слушать слово».'));
  }
  function book(){
    const i=p.line,[id,line]=story[i];
    const has=tricky.every(([w])=>mark('trick:'+w));
    const q=p.answered,qs=questions[q];
    const turn=mark('line:'+i);
    return task('Особые слова. Прочитай и послушай, как они звучат.')+
      row(tricky.map(([w,label])=>visited('trick:'+w,w+' · '+label,'ph-trick')).join(''))+
      '<div class="ph-story">'+pic('i-'+id,'Картинка '+(i+1)+' из '+story.length)+'<strong>'+line+'</strong></div>'+
      row((i?btn('prevline','←','','aria-label="Предыдущая строка"'):'')+
        visited('line:'+i,'▶ '+(i+1)+' из '+story.length)+
        (i<story.length-1&&turn?btn('nextline','Дальше →',main):''))+
      (!turn?task('Прочитай, потом нажми ▶ для проверки.'):
       i<story.length-1?'':!has?task('Послушай оба особых слова сверху.'):
       qs?'<div class="ph-mini">'+task('Вопрос '+(q+1)+' из '+questions.length+'. '+qs[0])+
         row(rotate([0,1],q+key.charCodeAt(key.length-1)).map(n=>btn('reply:'+n,qs[n+1])).join(''))+'</div>':'');
  }
  function render(){
    root.innerHTML='<div class="ph-box"><div class="ph-caption">Фониксы · '+(p.step+1)+' из 5</div>'+
      '<h2>'+(p.step===0&&!grid()?'Прочитай слова':names[p.step])+'</h2>'+
      '<div class="ph-dots">'+names.map((s,i)=>btn('stage:'+i,p.cleared[i]?'✓':i+1,'',
        'aria-label="'+s+'" '+(p.step===i?'aria-current="step"':'')+(i>0&&(!reviewed()||i>p.unlocked)?' disabled':''))).join('')+'</div>'+
      btn('voice','▶ Объяснение','ph-guide')+[warmup,teach,blend,segment,book][p.step]()+
      '<div class="ph-audio" role="status"></div>'+
      '<div aria-live="polite">'+(message?'<p class="ph-note '+(ok?yes:'')+'">'+message+'</p>':'')+'</div>'+
      (complete()?row(btn('next',p.step===4?'Готово ✓':names[p.step+1]+' →',main)):'')+'</div>';
  }
  function commit(){render();save();}
  function go(i){
    stop();p.step=i;if(i===0)p.words=false;
    top();play(guide());
  }
  function answer(v){
    const w=checks[p.example],right=expected(w);
    if(!mark('sample:'+p.example)||mark('check'))return;
    if(v===right){
      const needed=p.example===0&&p.errors['check-'+w]>0;
      if(needed){p.example=1;cue('Верно! Прочитай '+highlight(w)+'. Теперь послушай другое слово.',true);}
      else{p.hit.check=true;cue('Получилось! Прочитай слово целиком — '+highlight(w)+'.',true);}
      play(read(w));return;
    }
    const help=focus==='end-y'?(v==='y'?'В yes буква y стоит в начале. А здесь она в самом конце.':'В sit гласная стоит посередине. Сравни конец слова с happy.') :
      focus.includes('-')?(v.length===1?'Пропущены две буквы. Последняя e звука не даёт.':
        v==='ai'?'В ai буквы рядом. Здесь между гласными стоит согласная.':'С a и e слышно «эй». А какой звук в этом слове?'):
      'Послушай звук, который получился бы с буквой <b>'+glyph(v)+'</b>. Сравни с серединкой слова.';
    const n=miss('check-'+w,help);
    if(n>1)cue('Разберём слово '+highlight(w)+'. '+(right==='end-y'?'В конце слышим «и».':right.includes('-')?
      'Посмотри на две жёлтые буквы. Между ними одна согласная.':'Найди выделенную гласную.')+' Нажми сам.');
    if(!focus.includes('-')&&n===1)play(sound(v),()=>play(read(w)));
    else play(read(w));
  }
  function add(v){
    const w=at(),seq=parts[w],i=p.splitPos,right=seq[i];
    if(!p.listened||!right||complete())return;
    if(v!==right){
      const hint=right==='end-y'?'Вспомни, как заканчивается happy.':
        right.includes('-')?'Найди пару с немой e. Согласную добавишь на следующем шаге.':
        right==='sh'?'Две буквы вместе дают звук, с которого начинается shop.':
        right.length===2?'Эти две согласные дают один звук. Ищи их на одной карточке.':
        'Сравни с '+(i===0?'первым':i===seq.length-1?'последним':'следующим')+' звуком в слове.';
      const attempt=miss('split-'+w,'Ты выбрал <b>'+glyph(v)+'</b>. '+hint);
      p.extra=true;
      if(attempt>1)cue('Слушай ещё раз. Сейчас нужна карточка <b>'+glyph(right)+'</b>. '+hint);
      play(sound(right));return;
    }
    p.splitPos++;
    const merged=p.splitPos===seq.length;
    if(merged){
      if(p.solved===splitWords().length-1)p.solved=splitWords().length;
      cue('Получилось! Теперь прочитай слово целиком.',true);
    }
    play(sound(v),merged?()=>play(read(w)):null);
  }
  function act(event){
    const target=event.target.closest('button[data-ph]');
    if(!target||!root.contains(target)||closed||target.disabled)return;
    const id=target.dataset.ph,[action,v]=id.split(':'),i=Number(v);
    const previous=p.step;
    message='';ok=false;
    switch(action){
      case 'voice':play(guide());if(grid())render();return;
      case 'run':
        if(auto){stop();render();return;}
        replay=reviewed();
        soundCard(replay?0:cards.findIndex((_,k)=>!heard(k)),true);return;
      case 'sound':soundCard(i,false);return;
      case 'series':stop();p.series=i;top();break;
      case 'words':if(!reviewed())return;p.words=true;top();play('review');break;
      case 'back-sounds':stop();p.words=false;p.series=0;top();break;
      case 'stage':if(i===0||reviewed()&&i<=p.unlocked)go(i);break;
      case 'warm':
      case 'demo':
      case 'trick':p.hit[id]=true;play(read(v));break;
      case 'model':p.hit.model=true;play(sound(focus==='mix'?expected(demo[0]):focus));break;
      case 'sample':p.hit['sample:'+p.example]=true;play(read(checks[p.example]));break;
      case 'answer':answer(v);break;
      case 'part':{
        const word=onBlend(),seq=parts[word];
        if(i>p.piece&&p.merged<join.length){miss('blend-'+word,'Продолжай слева направо. Сначала нажми <b>'+glyph(seq[p.piece])+'</b>.');break;}
        if(i===p.piece&&p.merged<join.length)p.piece++;
        play(sound(seq[i]));break;
      }
      case 'merge':p.joined=true;play(read(onBlend()));break;
      case 'advance':stop();p.merged++;p.piece=0;p.joined=false;top();
        if(p.merged===join.length)cue('Все три слова прочитаны слитно. Теперь попробуем наоборот!',true);
        break;
      case 'whole':p.listened=true;play(read(at()));break;
      case 'add':add(v);break;
      case 'nextword':stop();p.solved++;p.splitPos=0;p.listened=false;top();break;
      case 'line':p.hit[id]=true;play('l-'+story[p.line][0]);break;
      case 'prevline':stop();p.line--;break;
      case 'nextline':if(!mark('line:'+p.line))return;stop();p.line++;break;
      case 'reply':{
        const question=questions[p.answered];
        if(!question)return;
        if(i===0){
          p.answered++;
          cue('Верно! '+story[question[3]-1][1],true);
        }else miss('story-'+p.answered,question[4]);
        play('l-'+story[question[3]-1][0]);break;
      }
      case 'next':
        if(!complete())return;
        p.cleared[p.step]=true;
        if(p.step===4&&p.cleared.every(Boolean)){
          p.done=1;stop();save();finish();return;
        }
        p.unlocked=Math.max(p.unlocked,Math.min(4,p.step+1));
        go(p.step<4?p.step+1:p.cleared.indexOf(false));break;
      default:return;
    }
    commit();
    if(previous===p.step&&event.detail===0&&event.isTrusted)root.querySelector('[data-ph="'+id+'"]')?.focus({preventScroll:true});
    const feedback=message?root.querySelector('.ph-note'):root.querySelector('[data-ph="next"]');
    if(feedback&&feedback.getBoundingClientRect().bottom>innerHeight-10)feedback.scrollIntoView({block:'nearest'});
  }
  function pause(){if(document.hidden){stop();if(grid())render();}}
  root.classList.add('ph-root','jp27');
  root.addEventListener('click',act);
  document.addEventListener('visibilitychange',pause);
  render();play(guide());
  return ()=>{
    if(closed)return;
    closed=true;stop();player.removeAttribute('src');player.load();
    root.removeEventListener('click',act);
    document.removeEventListener('visibilitychange',pause);
    root.classList.remove('ph-root','jp27');
  };
};
})();
