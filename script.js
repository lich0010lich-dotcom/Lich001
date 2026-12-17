(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  let language = "ar";
  let authMode = "login";
  let supabaseClient = null;
  let toastTimer;

  const translations = {
    ar: {
      navHome:"الرئيسية",navAbout:"من نحن",navVision:"رؤيتنا",navExperience:"التجربة",navAI:"LICH AI",navAccount:"الحساب",
      experienceKicker:"اكتشف LICH",enterWorld:"ادخل العالم ↗",startChallenge:"ابدأ التحدي ↗",worldTitle:'العالم <span class="gradient-text">الرقمي</span>',worldIntro:"بوابتك إلى عالم رقمي — نموذج تفاعلي أولي للاستكشاف.",starPlaza:"ساحة النجوم",worldWelcome:"أهلًا بك! استكشف الساحة.",worldHint:"اقترب من البوابة البنفسجية للتفاعل.",interact:"تفاعل",resetWorld:"إعادة البداية",worldNote:"الكمبيوتر: W A S D أو الأسهم. الموبايل: أزرار الاتجاهات. اسحب على المشهد لتدوير الكاميرا. هذه نسخة فردية تجريبية؛ اللعب الجماعي والحسابات قيد التطوير.",mindPageTitle:'تحديات <span class="gradient-text">العقل</span>',mindPageCopy:"اختبر تركيزك وملاحظتك في تحدٍ قصير.",logicTest:"اختبار المنطق",scoreZero:"النقاط: 0",nextQuestion:"السؤال التالي",ffDesc:"الموقع الرسمي للعبة",pubgDesc:"الموقع الرسمي للعبة",officialSite:"الموقع الرسمي ↗",experienceTitle:'مساحات <span class="gradient-text">التجربة</span>',experienceCopy:"ثلاث مساحات للاستكشاف واللعب وتنشيط التفكير.",digitalTitle:"العالم الرقمي",digitalCopy:"مساحة رقمية مفتوحة للاستكشاف والتفاعل.",gamesTitle:"الألعاب",gamesCopy:"مجموعة ألعاب متصفح متنوعة للمتعة والتحدي.",mindTitle:"تحديات العقل",mindCopy:"ألغاز وتمارين تفكير تختبر سرعة الملاحظة.",comingSoon:"قريبًا",openGames:"افتح الألعاب ↗",gamesKicker:"LICH / PLAY ZONE",gamesPageTitle:'منطقة <span class="gradient-text">الألعاب</span>',gamesPageCopy:"اختار النوع اللي تحبه، وهتفتح الألعاب على منصتها الأصلية.",racingGames:"سباقات وسيارات",racingDesc:"سرعة وتحديات قيادة",puzzleGames:"ألغاز وتركيب",puzzleDesc:"حل المشكلات واكتشف الحل",sportsGames:"رياضة وكرة",sportsDesc:"تحديات رياضية خفيفة",arcadeGames:"أركيد ومهارة",arcadeDesc:"مراحل سريعة ورد فعل",brainGames:"ذكاء وتفكير",brainDesc:"اختبر تركيزك ومنطقك",twoPlayerGames:"ألعاب لشخصين",twoPlayerDesc:"العب مع صديق على نفس الجهاز",playNow:"العب الآن ↗",backExperience:"العودة للتجربة",externalGamesNote:"الألعاب تُفتح على موقعها الأصلي؛ لا يتم تشغيلها داخل صفحة LICH.",
      eyebrow:"نحو آفاق جديدة",heroLine1:"تجاوز",heroLine2:"حدود الممكن",
      heroCopy:"نؤمن أن الأفكار الكبيرة تبدأ بخطوة، وأن المستقبل مساحة مفتوحة للابتكار والاستكشاف.",
      discover:"اكتشف LICH",ourVision:"رؤيتنا",footnote:"نصنع مساحة للأفكار كي تنمو",scroll:"اكتشف المزيد",
      aboutKicker:"الهوية",aboutTitle:'ما هي <span class="gradient-text">LICH</span>؟',
      aboutCopy:"LICH مساحة تنطلق من الفضول، وتجمع بين الخيال والتفكير العملي لصناعة أفكار تنظر إلى المستقبل.",
      feature1Title:"الابتكار",feature1Copy:"نبحث عن طرق جديدة لرؤية التحديات وتحويلها إلى فرص للتعلم والتطوير.",
      feature2Title:"التقنية",feature2Copy:"نستكشف كيف يمكن للتقنية أن تجعل الحياة أكثر ترابطًا وذكاءً.",
      feature3Title:"المستقبل",feature3Copy:"نؤمن بالتعلم المستمر وبناء أساس قوي للأفكار القادمة.",
      visionKicker:"ما الذي يدفعنا؟",visionTitle:'المستقبل لا ينتظر<br><span class="gradient-text">من يتخيله فقط.</span>',
      visionCopy:"رؤيتنا أن تكون LICH بيئة تشجع على المعرفة والتجربة والعمل الجماعي، حيث تتحول الأفكار إلى خطوات واضحة قابلة للتطوير.",
      visionQuote:"عقولنا واحدة، والأفكار بالملايين.",aiCopy:"مساعدك الذكي — اسأل عن أي موضوع، أو استكشف المعلومات العامة المتاحة عن LICH.",
      aiStatus:"واجهة المساعد جاهزة للربط",assistantLabel:"المساعد الذكي",welcomeAI:"مرحبًا! أنا LICH AI. كيف أستطيع مساعدتك؟",
      chatPlaceholder:"اكتب رسالتك هنا...",chatNote:"قد تحتاج هذه الخدمة إلى إعداد خادم الذكاء الاصطناعي قبل استقبال الردود.",
      accountKicker:"مساحتك الخاصة",accountTitle:'مرحبًا بك في <span class="gradient-text">LICH</span>',accountCopy:"سجّل الدخول أو أنشئ حسابًا للمتابعة.",
      login:"تسجيل الدخول",signup:"إنشاء حساب",email:"البريد الإلكتروني",password:"كلمة المرور",forgot:"نسيت كلمة المرور؟",
      signOut:"تسجيل الخروج",securityNote:"تتم إدارة كلمات المرور بأمان عبر Supabase Auth، ولا يخزنها هذا الموقع داخل ملفات المتصفح.",
      footerTag:"Beyond the limits",notConfigured:"إعدادات Supabase غير مكتملة. أكمل config.js أولًا.",
      noAI:"مساعد الذكاء الاصطناعي لم يُربط بعد. نحتاج إعداد خادم آمن قبل تشغيله.",
      sending:"جارٍ الإرسال...",genericError:"حدث خطأ. حاول مرة أخرى.",
      loginSuccess:"تم تسجيل الدخول بنجاح.",signupSuccess:"تم إنشاء الحساب. راجع بريدك الإلكتروني إذا طُلب تأكيده.",
      resetSent:"إذا كان البريد مسجلًا، ستصلك رسالة لاستعادة كلمة المرور.",signedIn:"أنت مسجل الدخول باستخدام:",
      signedOut:"تم تسجيل الخروج.",needEmail:"اكتب بريدك الإلكتروني أولًا.",passwordMin:"كلمة المرور يجب أن تكون 8 أحرف على الأقل.",
      checkFields:"تأكد من صحة البريد الإلكتروني وكلمة المرور."
    },
    en: {
      navHome:"Home",navAbout:"About",navVision:"Vision",navExperience:"Experience",navAI:"LICH AI",navAccount:"Account",
      experienceKicker:"EXPLORE LICH",enterWorld:"ENTER WORLD ↗",startChallenge:"START CHALLENGE ↗",worldTitle:'The <span class="gradient-text">Digital World</span>',worldIntro:"Your gateway to a digital world — an interactive exploration prototype.",starPlaza:"Star Plaza",worldWelcome:"Welcome! Explore the plaza.",worldHint:"Approach the purple portal to interact.",interact:"Interact",resetWorld:"Restart",worldNote:"Desktop: W A S D or arrow keys. Mobile: use the direction pad. Drag the scene to rotate the camera. This is a single-player prototype; multiplayer and accounts are in development.",mindPageTitle:'Mind <span class="gradient-text">Challenge</span>',mindPageCopy:"Test your focus and observation in a short challenge.",logicTest:"Logic test",scoreZero:"Score: 0",nextQuestion:"Next question",ffDesc:"Official game website",pubgDesc:"Official game website",officialSite:"Official website ↗",experienceTitle:'The <span class="gradient-text">Experience</span>',experienceCopy:"Three spaces for exploration, play, and curiosity.",digitalTitle:"Digital World",digitalCopy:"An open digital space to explore and interact.",gamesTitle:"Games",gamesCopy:"A variety of browser games for fun and challenge.",mindTitle:"Mind Challenge",mindCopy:"Puzzles and thinking games to test observation.",comingSoon:"COMING SOON",openGames:"OPEN GAMES ↗",gamesKicker:"LICH / PLAY ZONE",gamesPageTitle:'The <span class="gradient-text">Games Zone</span>',gamesPageCopy:"Choose a category. Games open on their original platform.",racingGames:"Racing & Cars",racingDesc:"Speed and driving challenges",puzzleGames:"Puzzles",puzzleDesc:"Solve problems and find the answer",sportsGames:"Sports",sportsDesc:"Light sports challenges",arcadeGames:"Arcade & Skill",arcadeDesc:"Quick levels and reflexes",brainGames:"Brain & Logic",brainDesc:"Test your focus and logic",twoPlayerGames:"Two Player Games",twoPlayerDesc:"Play with a friend on one device",playNow:"PLAY NOW ↗",backExperience:"Back to Experience",externalGamesNote:"Games open on their original website; they do not run inside LICH.",
      eyebrow:"Towards new horizons",heroLine1:"Beyond",heroLine2:"the possible",
      heroCopy:"We believe great ideas start with a step, and that the future is an open space for innovation and exploration.",
      discover:"Discover LICH",ourVision:"Our vision",footnote:"A space for ideas to grow",scroll:"Discover more",
      aboutKicker:"Identity",aboutTitle:'What is <span class="gradient-text">LICH</span>?',
      aboutCopy:"LICH is a space driven by curiosity, bringing imagination and practical thinking together to shape future-focused ideas.",
      feature1Title:"Innovation",feature1Copy:"We look for new ways to see challenges and turn them into opportunities to learn and improve.",
      feature2Title:"Technology",feature2Copy:"We explore how technology can make life more connected and intelligent.",
      feature3Title:"Future",feature3Copy:"We believe in continuous learning and building a strong foundation for what comes next.",
      visionKicker:"What drives us?",visionTitle:'The future does not wait<br><span class="gradient-text">for those who only imagine it.</span>',
      visionCopy:"Our vision is to make LICH an environment that encourages knowledge, experimentation, and teamwork—where ideas become clear steps that can grow.",
      visionQuote:"One mind, millions of ideas.",aiCopy:"Your intelligent assistant — ask about any topic or explore the public information available about LICH.",
      aiStatus:"Assistant interface ready to connect",assistantLabel:"Intelligent assistant",welcomeAI:"Hello! I'm LICH AI. How can I help you?",
      chatPlaceholder:"Write your message...",chatNote:"This service may need an AI server configured before it can return responses.",
      accountKicker:"Your space",accountTitle:'Welcome to <span class="gradient-text">LICH</span>',accountCopy:"Sign in or create an account to continue.",
      login:"Sign in",signup:"Create account",email:"Email address",password:"Password",forgot:"Forgot password?",
      signOut:"Sign out",securityNote:"Passwords are securely managed by Supabase Auth and are not stored in this website's browser files.",
      footerTag:"Beyond the limits",notConfigured:"Supabase is not configured yet. Complete config.js first.",
      noAI:"The AI assistant is not connected yet. A secure server must be configured before it can run.",
      sending:"Sending...",genericError:"Something went wrong. Please try again.",
      loginSuccess:"Signed in successfully.",signupSuccess:"Account created. Check your email if confirmation is required.",
      resetSent:"If the email is registered, a password reset message will be sent.",signedIn:"You are signed in as:",
      signedOut:"Signed out.",needEmail:"Enter your email address first.",passwordMin:"Password must be at least 8 characters.",
      checkFields:"Check your email address and password."
    }
  };

  function t(key){ return translations[language][key] || key; }
  function applyLanguage(){
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(el => { const key=el.dataset.i18n; if(translations[language][key]) el.innerHTML=translations[language][key]; });
    $$("[data-i18n-placeholder]").forEach(el => { el.placeholder=t(el.dataset.i18nPlaceholder); });
    $("#langToggle").textContent = language === "ar" ? "EN" : "AR";
    $("#authSubmit").textContent = t(authMode);
  }
  function showPage(name){
    $$(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${name}`));
    $$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===name));
    $(".main-nav").classList.remove("open");
    history.replaceState(null,"",`#${name}`);
  }
  function toast(message){
    const el=$("#toast"); el.textContent=message; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove("show"),3000);
  }
  $$("[data-page]").forEach(el=>el.addEventListener("click",()=>showPage(el.dataset.page)));
  $("#menuToggle").addEventListener("click",()=>$(".main-nav").classList.toggle("open"));
  $("#langToggle").addEventListener("click",()=>{language=language==="ar"?"en":"ar";applyLanguage();});
  $("#year").textContent=new Date().getFullYear();

  // Animated starfield: depth layers, twinkle and gentle drift.
  const canvas=$("#starfield"), ctx=canvas.getContext("2d");
  let stars=[], width=0,height=0,dpr=1;
  function resize(){
    dpr=Math.min(window.devicePixelRatio||1,2); width=window.innerWidth;height=window.innerHeight;
    canvas.width=width*dpr;canvas.height=height*dpr;canvas.style.width=width+"px";canvas.style.height=height+"px";
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const count=Math.min(260,Math.floor(width*height/5200));
    stars=Array.from({length:count},()=>({x:Math.random()*width,y:Math.random()*height,r:Math.random()*1.45+.25,a:Math.random()*.65+.2,s:Math.random()*.24+.035,p:Math.random()*Math.PI*2,h:Math.random()>.82?260:200}));
  }
  let last=0;
  function draw(time){
    const dt=Math.min((time-last)/16.67||1,2);last=time;ctx.clearRect(0,0,width,height);
    for(const star of stars){
      star.y+=star.s*dt;star.x+=Math.sin(time*.00015+star.p)*.08*dt;
      if(star.y>height+3){star.y=-3;star.x=Math.random()*width;}
      const twinkle=.55+.45*Math.sin(time*.0012+star.p);
      ctx.beginPath();ctx.fillStyle=`hsla(${star.h},90%,${star.h===260?82:88}%,${star.a*twinkle})`;
      ctx.arc(star.x,star.y,star.r,0,Math.PI*2);ctx.fill();
      if(star.r>1.35){ctx.strokeStyle=`rgba(125,190,255,${.12*twinkle})`;ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(star.x-3,star.y);ctx.lineTo(star.x+3,star.y);ctx.moveTo(star.x,star.y-3);ctx.lineTo(star.x,star.y+3);ctx.stroke();}
    }
    requestAnimationFrame(draw);
  }
  window.addEventListener("resize",resize);resize();requestAnimationFrame(draw);

  // Supabase Auth
  const cfg=window.LICH_CONFIG||{};
  const configured=cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY &&
    !cfg.SUPABASE_URL.includes("YOUR_") && !cfg.SUPABASE_ANON_KEY.includes("YOUR_");
  if(configured && window.supabase) supabaseClient=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY);
  else console.info("LICH: Supabase config.js still needs project URL and anon public key.");

  function setAuthMessage(msg,isError=false){const el=$("#authMessage");el.textContent=msg;el.style.color=isError?"#ff9da9":"#a8cfff";}
  function updateAuthUI(user){
    const form=$("#authForm"),forgot=$("#forgotPassword"),signed=$("#signedInBox");
    form.hidden=!!user;forgot.hidden=!!user;signed.hidden=!user;
    if(user) $("#signedInText").textContent=`${t("signedIn")} ${user.email||""}`;
  }
  async function refreshSession(){
    if(!supabaseClient)return;
    const {data}=await supabaseClient.auth.getSession();updateAuthUI(data.session?.user||null);
    supabaseClient.auth.onAuthStateChange((_event,session)=>updateAuthUI(session?.user||null));
  }
  $$(".auth-tab").forEach(tab=>tab.addEventListener("click",()=>{
    authMode=tab.dataset.auth;$$(".auth-tab").forEach(x=>x.classList.toggle("active",x===tab));
    $("#authSubmit").textContent=t(authMode);$("#authPassword").autocomplete=authMode==="signup"?"new-password":"current-password";setAuthMessage("");
  }));
  $("#authForm").addEventListener("submit",async e=>{
    e.preventDefault();
    if(!supabaseClient){setAuthMessage(t("notConfigured"),true);return;}
    const email=$("#authEmail").value.trim(),password=$("#authPassword").value;
    if(password.length<8){setAuthMessage(t("passwordMin"),true);return;}
    let result;
    if(authMode==="signup") result=await supabaseClient.auth.signUp({email,password});
    else result=await supabaseClient.auth.signInWithPassword({email,password});
    if(result.error){setAuthMessage(result.error.message,true);return;}
    setAuthMessage(t(authMode==="signup"?"signupSuccess":"loginSuccess"));await refreshSession();
  });
  $("#forgotPassword").addEventListener("click",async()=>{
    if(!supabaseClient){setAuthMessage(t("notConfigured"),true);return;}
    const email=$("#authEmail").value.trim();if(!email){setAuthMessage(t("needEmail"),true);return;}
    const {error}=await supabaseClient.auth.resetPasswordForEmail(email,{redirectTo:window.location.origin});
    setAuthMessage(error?error.message:t("resetSent"),!!error);
  });
  $("#signOut").addEventListener("click",async()=>{if(supabaseClient){await supabaseClient.auth.signOut();updateAuthUI(null);setAuthMessage(t("signedOut"));}});
  if(supabaseClient) refreshSession();

  // AI endpoint is intentionally server-side; never place a provider secret in browser JS.
  $("#chatForm").addEventListener("submit",async e=>{
    e.preventDefault();const input=$("#chatInput"),message=input.value.trim();if(!message)return;
    appendMessage(message,"user-message");input.value="";
    const pending=appendMessage(t("sending"),"assistant-message");
    try{
      const response=await fetch(cfg.AI_ENDPOINT||"/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message,language})});
      if(!response.ok) throw new Error("AI endpoint unavailable");
      const data=await response.json();pending.textContent=data.reply||t("genericError");
    }catch(err){pending.textContent=t("noAI");}
  });
  function appendMessage(text,className){
    const el=document.createElement("div");el.className=`message ${className}`;el.textContent=text;
    $("#chatMessages").appendChild(el);$("#chatMessages").scrollTop=$("#chatMessages").scrollHeight;return el;
  }

  applyLanguage();
  const initial=(location.hash||"#home").slice(1);
  if(["home","about","vision","experience","games","digitalWorld","mind","ai","account"].includes(initial))showPage(initial);
})();
