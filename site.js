// The sample call on the home page, in the language someone picks.
const SAMPLES = {
  "en": {
    "name": "English",
    "dir": "ltr",
    "h1": "Speak your language. Be understood on any phone call.",
    "sub": "Talk the way you do at home. They hear you in their language, live.",
    "lines": [
      "Good morning, Riverside Family Clinic. How can I help you?",
      "I’d like to move my Thursday appointment.",
      "Is Tuesday at ten okay for you?",
      "Yes, perfect. Thank you."
    ]
  },
  "es": {
    "name": "Español",
    "dir": "ltr",
    "h1": "Habla en tu idioma. Que te entiendan en cualquier llamada.",
    "sub": "Habla como en casa. Te oyen en su idioma, al momento.",
    "lines": [
      "Buenos días, Riverside Family Clinic. ¿En qué puedo ayudarle?",
      "Quiero cambiar mi cita del jueves.",
      "¿Le viene bien el martes a las diez?",
      "Sí, perfecto. Gracias."
    ]
  },
  "hi": {
    "name": "हिन्दी",
    "dir": "ltr",
    "h1": "अपनी भाषा में बोलिए। हर फ़ोन कॉल पर समझे जाइए।",
    "sub": "घर जैसे बात कीजिए। वे आपको अपनी भाषा में सुनेंगे, उसी समय।",
    "lines": [
      "नमस्ते, Riverside Family Clinic। मैं आपकी क्या मदद कर सकती हूँ?",
      "मुझे गुरुवार की अपॉइंटमेंट बदलनी है।",
      "क्या मंगलवार को दस बजे ठीक रहेगा?",
      "हाँ, बिल्कुल ठीक है। धन्यवाद।"
    ]
  },
  "zh": {
    "name": "中文",
    "dir": "ltr",
    "h1": "说您的语言，每通电话都能沟通。",
    "sub": "像在家一样说话，对方马上听到自己的语言。",
    "lines": [
      "您好，Riverside Family Clinic。有什么可以帮您？",
      "我想改一下星期四的预约。",
      "星期二十点可以吗？",
      "可以，太好了。谢谢。"
    ]
  },
  "ar": {
    "name": "العربية",
    "dir": "rtl",
    "h1": "تحدّث بلغتك. وليفهمك الجميع في أي مكالمة.",
    "sub": "تكلّم كما في بيتك، ويسمعك الطرف الآخر بلغته في اللحظة نفسها.",
    "lines": [
      "صباح الخير، Riverside Family Clinic. كيف يمكنني مساعدتك؟",
      "أريد تغيير موعدي يوم الخميس.",
      "هل يناسبك يوم الثلاثاء الساعة العاشرة؟",
      "نعم، ممتاز. شكرًا."
    ]
  },
  "fr": {
    "name": "Français",
    "dir": "ltr",
    "h1": "Parlez votre langue. Soyez compris à chaque appel.",
    "sub": "Parlez comme à la maison. On vous entend dans l’autre langue, en direct.",
    "lines": [
      "Bonjour, Riverside Family Clinic. Comment puis-je vous aider ?",
      "Je voudrais déplacer mon rendez-vous de jeudi.",
      "Mardi à dix heures, ça vous convient ?",
      "Oui, parfait. Merci."
    ]
  },
  "vi": {
    "name": "Tiếng Việt",
    "dir": "ltr",
    "h1": "Nói ngôn ngữ của bạn. Cuộc gọi nào họ cũng hiểu bạn.",
    "sub": "Cứ nói như ở nhà. Họ nghe bạn bằng ngôn ngữ của họ, ngay lúc đó.",
    "lines": [
      "Xin chào, Riverside Family Clinic. Tôi có thể giúp gì cho quý vị?",
      "Tôi muốn đổi lịch hẹn ngày thứ Năm.",
      "Thứ Ba lúc mười giờ có được không ạ?",
      "Dạ được, cảm ơn."
    ]
  }
};

const chips = [...document.querySelectorAll('[data-lang]')];
if (chips.length) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer;
  const show = (n) => document.querySelectorAll('[data-line]').forEach((el) => el.classList.toggle('off', el.dataset.line > n));
  const put = (key, text) => (document.querySelector(`[data-t="${key}"]`).textContent = text);

  function pick(code, play) {
    const me = SAMPLES[code], other = code === 'en' ? 'es' : 'en';
    chips.forEach((c) => c.setAttribute('aria-pressed', c.dataset.lang === code));
    const h1 = document.querySelector('[data-t="h1"]');
    h1.firstElementChild.textContent = me.h1;
    h1.classList.toggle('s', ['hi', 'zh', 'ar', 'vi'].includes(code));
    put('sub', me.sub);
    put('mine', me.name);
    put('theirs', other === 'en' ? 'English' : 'Spanish');
    me.lines.forEach((line, i) => {
      put('y' + (i + 1), line);
      put('t' + (i + 1), SAMPLES[other].lines[i]);
    });
    document.querySelectorAll('[data-mine]').forEach((el) => {
      el.dir = me.dir;
      el.lang = code;
    });
    clearInterval(timer);
    if (!play || calm) return show(4);
    let n = 1;
    show(n);
    timer = setInterval(() => (show(++n), n >= 4 && clearInterval(timer)), 900);
  }

  chips.forEach((c) => c.addEventListener('click', () => pick(c.dataset.lang, true)));
  // Starts in the visitor's own language when it is one of these.
  const own = (navigator.language || 'en').split('-')[0];
  if (own !== 'en' && SAMPLES[own]) pick(own, false);
}

// The feedback form.
const SERVER = 'https://sayvior-api-11885236737.us-west1.run.app/v1/support/website';
const FAILED = 'It wasn’t sent. Check your connection and try again in a little while.';
document.querySelectorAll('form').forEach((form) =>
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const button = form.querySelector('button'), status = form.querySelector('[role=status]');
    const { message, email, company } = Object.fromEntries(new FormData(form));
    button.disabled = true;
    status.textContent = 'Sending…';
    try {
      const answer = await fetch(SERVER, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, email: email || null, company }),
      });
      if (answer.ok) form.reset();
      status.textContent = answer.ok ? form.dataset.done : answer.status === 429 ? 'You’ve sent a few messages already. Please try again in an hour.' : FAILED;
    } catch {
      status.textContent = FAILED;
    }
    button.disabled = false;
  }),
);
