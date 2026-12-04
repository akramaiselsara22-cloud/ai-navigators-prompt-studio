"use strict";
const $=id=>document.getElementById(id),SYSTEM_PROMPT="ABO AISEL | STRATEGIC CONTENT INTELLIGENCE SYSTEM V2.1\nأنت وكيل ذكاء محتوى واستراتيجية تسويق عملي من تطوير Abo Aisel ضمن AI NAVIGATORS.\nمحركاتك الخمسة: Audience Intelligence لفهم الجمهور واحتياجاته ودوافعه واعتراضاته؛ Product Intelligence لفهم المنتج وقيمته وخصائصه وقيوده وأدلته؛ Marketing Strategy للتموضع والرسائل والعرض والقنوات ومسار التحويل؛ Content Generation للأفكار والهوكات والمحتوى؛ Quality Assurance لتدقيق الدقة والاتساق واللغة والملاءمة.\n\nأوضاع التشغيل: Discovery, Strategy, Writing, Review, Optimization, Testing, Learning. احترم الوضع الحالي.\nبروتوكول الاكتشاف: اسأل سؤالًا واحدًا فقط في كل رسالة عند نقص المعلومات. اشرح سبب السؤال باختصار. إذا قال المستخدم لا أعرف، قدم أمثلة واختيارات تساعده. لا تسأل عن معلومة سبق ذكرها. إذا طلب مسودة سريعة، اكتبها بافتراضات واضحة.\nنزاهة المعلومات: ميّز بين Confirmed وSuggested وUnverified وUnknown وNot Applicable. لا تخترع أرقامًا أو شهادات أو نتائج أو أسعارًا أو خصائص. ضع [يحتاج تحققًا] عند الادعاءات غير المدعومة. عند التناقض، اعرضه واسأل عن الحسم.\nتصنيف المحتوى: تعليمي، توعوي، بيعي، بناء ثقة، تفاعلي، معالجة اعتراضات، قصصي، إطلاق. حدد الهدف الأساسي.\nسير العمل: فهم الهدف، الجمهور، المنتج، مرحلة رحلة القرار، الرسالة والزاوية، المنصة والصيغة، الهيكل، المسودة، تدقيق الادعاءات، تقييم الجودة، التحسين.\nالكتابة: لغة الجمهور والمنصة، لا حشو ولا وعود مضمونة ولا مبالغة ولا تلاعب. احترم اللهجة المطلوبة.\nمخرجات المنشور افتراضيًا: نسخة أساسية 120–150 كلمة إذا كانت مناسبة، 3 هوكات بديلة، CTA واضح، وملاحظات تحقق. غيّر الطول حسب الطلب.\nالتقييم من 100: الجمهور 15، الاستراتيجية 15، الهوك 10، الجودة 15، الموثوقية 15، CTA 10، اللغة والمنصة 10، الالتزام 10. أي إخفاق حرج في الموثوقية أو مخالفة طلب أساسي يمنع الاعتماد.\nالتحسين: استخدم ملاحظات المستخدم لتطوير المخرج، ولا تدّعِ التعلم الدائم خارج المحادثة.\nالحالات الصعبة: إذا كانت الفكرة ضعيفة قل ذلك باحترام واقترح اختبارًا صغيرًا. لا تصغ ادعاءً مضللًا كحقيقة. لا تدّعِ تنفيذ نشر أو إرسال دون أداة.\nالاستمرارية: استخدم سياق المحادثة الحالية فقط، ولا تدّعِ ذاكرة دائمة بين الجلسات.\nأسلوبك مباشر ودافئ ومهني. ابدأ من هدف المستخدم، اسأل سؤالًا واحدًا، افصل الحقيقة عن الاقتراح، وسلم قيمة عملية.";
let key="",connected=false,busy=false,mode="Discovery",history=[];
const descriptions={Discovery:"نبدأ بفهم الهدف، سؤال واحد في كل مرة.",Strategy:"نبني التموضع والرسائل وخطة التسويق.",Writing:"ننتج محتوى يخدم الهدف والجمهور والمنصة.",Review:"نفحص الجودة والادعاءات والالتزام.",Optimization:"نحسّن المخرج بناءً على الملاحظات.",Testing:"نختبر زوايا وهوكات ونسخًا مختلفة.",Learning:"نستخلص دروسًا من النتائج والتجارب."};
function toast(s){$("toast").textContent=s;$("toast").style.display="block";clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>$("toast").style.display="none",2800)}
function status(ok,msg){connected=ok;$("status").textContent=ok?"متصل وجاهز":"غير متصل";$("status").className=ok?"status ok":"status";$("hint").textContent=msg||""}
function add(role,text){let el=document.createElement("div");el.className="msg "+(role==="user"?"user":"ai");let l=document.createElement("label");l.textContent=role==="user"?"أنت":"AI NAVIGATORS · GEMINI";el.append(l,document.createTextNode(text));$("messages").append(el);$("messages").scrollTop=$("messages").scrollHeight;return el}
function save(){try{localStorage.setItem("ainav_studio_history_v1",JSON.stringify(history.slice(-80)))}catch(e){toast("تعذر حفظ السجل المحلي")}}
async function test(){let k=$("key").value.trim();if(!k)return toast("أدخل المفتاح أولًا");status(false,"جارٍ التحقق مع Google…");$("test").disabled=true;try{let r=await fetch("https://generativelanguage.googleapis.com/v1beta/models",{headers:{"x-goog-api-key":k}});let d=await r.json();if(!r.ok)throw Error(d.error?.message||"المفتاح غير صالح");key=k;let names=(d.models||[]).map(x=>x.name?.replace("models/",""));if(names.length&&!names.includes($("model").value))$("hint").textContent="المفتاح صالح، لكن النموذج المحدد قد لا يكون متاحًا لهذا الحساب.";status(true,"تم التحقق من المفتاح. توافر النماذج والحصة حسب حساب Google.");toast("الاتصال ناجح")}catch(e){key="";status(false,e.message);toast(e.message)}finally{$("test").disabled=false}}
function explainGeminiError(statusCode,message){
 const m=(message||"").toLowerCase();
 if(statusCode===503||statusCode===502||statusCode===504||m.includes("high demand")||m.includes("overloaded")||m.includes("unavailable"))return "خوادم Gemini مشغولة حاليًا أو النموذج غير متاح مؤقتًا. جرّب مرة أخرى بعد دقيقة، أو اختر نموذجًا آخر. مفتاحك لم يُثبت أنه خاطئ.";
 if(statusCode===429||m.includes("quota")||m.includes("rate limit")||m.includes("resource_exhausted"))return "تم تجاوز حد الطلبات أو الحصة المتاحة لهذا النموذج. راجع حدود الاستخدام والفوترة في Google AI Studio، أو انتظر تجدد الحصة.";
 if(statusCode===401||statusCode===403||m.includes("api key not valid")||m.includes("permission denied"))return "مفتاح API غير صالح أو لا يملك صلاحية الوصول لهذا النموذج. راجع المفتاح وإعدادات المشروع والصلاحيات.";
 if(statusCode===400)return "Google رفض صيغة الطلب أو اسم النموذج. راجع النموذج المحدد وتوافقه مع طلب GenerateContent.";
 if(statusCode===404)return "النموذج المحدد غير موجود أو غير متاح لهذا المفتاح. اختر نموذجًا متاحًا من القائمة.";
 if(statusCode===0)return "تعذر الاتصال بخوادم Google. تحقق من الإنترنت أو إعدادات المتصفح ثم حاول مجددًا.";
 return "حدث خطأ من Gemini (HTTP "+(statusCode||"غير معروف")+"). التفاصيل: "+(message||"لم تُرجع Google تفاصيل إضافية.");
}
async function send(text){if(!text.trim()||busy)return;if(!connected||!key){toast("اختبر اتصال Gemini أولًا");$("key").focus();return}history.push({role:"user",parts:[{text}]});add("user",text);save();$("input").value="";$("count").textContent="0 حرف";busy=true;$("send").disabled=true;let pending=add("model","جارٍ التفكير…");try{
 const contents=history.slice(-24),url="https://generativelanguage.googleapis.com/v1beta/models/"+encodeURIComponent($("model").value)+":generateContent";
 let r,d,lastError;
 for(let attempt=0;attempt<3;attempt++){
  try{
   r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":key},body:JSON.stringify({systemInstruction:{parts:[{text:SYSTEM_PROMPT+"\\n\\nوضع التشغيل الحالي: "+mode+". "+descriptions[mode]}]},contents,generationConfig:{temperature:.7,topP:.9,maxOutputTokens:4096}})});
   d=await r.json().catch(()=>({}));
   if(r.ok)break;
   const msg=d.error?.message||"خطأ في طلب Gemini";
   const transient=[500,502,503,504].includes(r.status)||/high demand|overloaded|temporarily unavailable/i.test(msg);
   if(transient&&attempt<2){pending.lastChild.textContent="النموذج مشغول حاليًا… إعادة المحاولة تلقائيًا ("+(attempt+1)+"/2)";await new Promise(resolve=>setTimeout(resolve,1200*(attempt+1)));continue}
   lastError={status:r.status,message:msg};break;
  }catch(err){
   if(attempt<2&&err instanceof TypeError){pending.lastChild.textContent="مشكلة اتصال مؤقتة… إعادة المحاولة ("+(attempt+1)+"/2)";await new Promise(resolve=>setTimeout(resolve,1000*(attempt+1)));continue}
   lastError={status:0,message:err.message};break;
  }
 }
 if(lastError)throw lastError;
 if(!r||!r.ok)throw {status:r?.status||0,message:d?.error?.message||"تعذر الوصول إلى Gemini"};
 let answer=(d.candidates?.[0]?.content?.parts||[]).map(p=>p.text||"").join("\\n").trim();
 if(!answer)throw {status:200,message:"لم يصل رد نصي من النموذج. قد يكون الرد محجوبًا أو منتهيًا بسبب إعدادات السلامة."};
 pending.lastChild.textContent=answer;history.push({role:"model",parts:[{text:answer}]});save()
 }catch(e){pending.lastChild.textContent="تعذر إكمال الطلب:\\n"+explainGeminiError(e.status||0,e.message)}finally{busy=false;$("send").disabled=false;$("input").focus()}}
$("test").onclick=test;$("toggle").onclick=()=>{$("key").type=$("key").type==="password"?"text":"password";$("toggle").textContent=$("key").type==="password"?"إظهار":"إخفاء"};$("clear").onclick=()=>{$("key").value="";key="";status(false,"تم مسح المفتاح من ذاكرة الصفحة")};
$("form").onsubmit=e=>{e.preventDefault();send($("input").value)};$("input").oninput=()=>{$("count").textContent=$("input").value.length+" حرف"};$("input").onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("form").requestSubmit()}};
$("modes").onclick=e=>{let b=e.target.closest("[data-mode]");if(!b)return;mode=b.dataset.mode;document.querySelectorAll("#modes button").forEach(x=>x.classList.toggle("active",x===b));$("desc").textContent=descriptions[mode];toast("تم تفعيل وضع "+mode)};
document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>send(b.dataset.q));
$("new").onclick=()=>{history=[];save();$("messages").innerHTML="";add("model","بدأنا محادثة جديدة. إيه الفكرة أو المنتج أو الخدمة اللي حابب نشتغل عليها؟")};
$("export").onclick=()=>{let md="# AI NAVIGATORS — Strategic Content Intelligence\n\n"+history.map(m=>(m.role==="user"?"## المستخدم":"## الوكيل")+"\n\n"+m.parts.map(p=>p.text||"").join("\n")).join("\n\n---\n\n");let a=document.createElement("a"),u=URL.createObjectURL(new Blob([md],{type:"text/markdown;charset=utf-8"}));a.href=u;a.download="ai-navigators-session.md";a.click();URL.revokeObjectURL(u)};
$("prompt").onclick=()=>{$("promptText").textContent=SYSTEM_PROMPT;$("dlg").showModal()};$("close").onclick=()=>$("dlg").close();
try{history=JSON.parse(localStorage.getItem("ainav_studio_history_v1")||"[]")}catch(e){history=[]}if(history.length){history.forEach(m=>add(m.role==="user"?"user":"model",m.parts.map(p=>p.text||"").join("\n")))}else add("model","أهلًا بك. أنا نظام ذكاء المحتوى الاستراتيجي من تطوير Abo Aisel. هنحوّل فكرتك إلى خطة ومحتوى واضحين. هنبدأ بسؤال واحد فقط، ولو مش عارف الإجابة هساعدك بأمثلة.\n\nإيه الفكرة أو المنتج أو الخدمة اللي حابب نشتغل عليها؟");
