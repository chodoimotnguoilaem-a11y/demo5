(function(){
  const $ = (sel)=>document.querySelector(sel);

  function el(tag, cls, text){
    const n=document.createElement(tag);
    if(cls) n.className=cls;
    if(text!=null) n.textContent=text;
    return n;
  }

  function addMsg(role, text){
    const body = $('#pp-chatbot-body');
    const msg = el('div', 'pp-msg ' + (role==='user'?'user':'bot'));
    msg.textContent = text;
    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;
  }

  function botReply(userText){
    const t = (userText||'').toLowerCase();

    // basic routing
    if(t.includes('khóa học') || t.includes('khoa hoc') || t.includes('course')){
      return "Bạn muốn xem khóa học nào? Bạn có thể nhắn: \n- 'Khóa học cho doanh nghiệp'\n- 'Khóa học cho KTS'\n- 'Khóa học cho Writer'";
    }
    if(t.includes('blog') || t.includes('bài viết') || t.includes('bai viet')){
      return "Bạn muốn đọc chủ đề nào? Gợi ý: Kiến trúc – nội thất / Thương hiệu & Tiếp thị / Chuyện tự do – Viết.";
    }
    if(t.includes('liên hệ') || t.includes('lien he') || t.includes('tư vấn') || t.includes('tu van')){
      return "Bạn có thể qua trang Liên hệ để gửi form. Nếu bạn muốn, hãy để lại: Tên + Email + Nhu cầu (Studio/KTS/Writer).";
    }
    if(t.includes('giá') || t.includes('gia') || t.includes('price')){
      return "Về chi phí: mình sẽ hỏi nhanh 3 câu (mục tiêu, deadline, phạm vi) rồi gửi đề xuất phù hợp. Bạn đang thuộc nhóm Studio / KTS / Writer?";
    }
    if(t.includes('xin chào') || t.includes('hello') || t.includes('hi') || t.includes('chào')){
      return "Chào bạn! Mình có thể hỗ trợ: giới thiệu, khóa học, bài viết, hoặc tư vấn. Bạn muốn xem phần nào?";
    }
    return "Mình hiểu rồi. Bạn mô tả thêm 1 chút: bạn cần xem 'khóa học', 'blog' hay 'liên hệ' để mình hướng dẫn đúng phần nhé.";
  }

  function openPanel(){
    $('#pp-chatbot-panel').classList.add('open');
  }
  function closePanel(){
    $('#pp-chatbot-panel').classList.remove('open');
  }

  function init(){
    if($('#pp-chatbot-btn')) return; // already

    // Button
    const btn = el('button');
    btn.id = 'pp-chatbot-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label','Chatbot');
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none"><path d="M7 8h10M7 12h7M12 21c5 0 9-3.6 9-8s-4-8-9-8-9 3.6-9 8c0 2 .8 3.9 2.2 5.3L5 21l3.1-1.2c1.2.7 2.5 1.2 3.9 1.2Z" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    // Panel
    const panel = el('div');
    panel.id = 'pp-chatbot-panel';
    panel.innerHTML = `
      <div class="pp-chatbot-header">
        <div class="pp-chatbot-title">CHAT</div>
        <button class="pp-chatbot-close" type="button" aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="#000" stroke-width="2" stroke-linecap="round"/></svg>
        </button>
      </div>
      <div class="pp-chatbot-body" id="pp-chatbot-body"></div>
      <div class="pp-chatbot-footer">
        <input id="pp-chatbot-input" type="text" placeholder="Nhắn ở đây..." />
        <button id="pp-chatbot-send" type="button" aria-label="Send">
          <svg viewBox="0 0 24 24" fill="none"><path d="M4 12l16-8-6 16-2-6-8-2Z" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
    `;

    document.body.appendChild(btn);
    document.body.appendChild(panel);

    // Seed messages + suggestions
    addMsg('bot', "Chào bạn! Mình có thể hỗ trợ về Khóa học, Blog hoặc Liên hệ. Bạn muốn xem gì?");
    const body = $('#pp-chatbot-body');
    const sug = el('div','pp-suggestions');
    const chips = [
      {t:'Xem khóa học', q:'Cho mình xem khóa học'},
      {t:'Xem blog', q:'Có bài viết gì hay?'},
      {t:'Liên hệ tư vấn', q:'Mình muốn tư vấn'}
    ];
    chips.forEach(c=>{
      const chip = el('button','pp-chip',c.t);
      chip.type='button';
      chip.addEventListener('click', ()=>{
        openPanel();
        addMsg('user', c.q);
        setTimeout(()=>addMsg('bot', botReply(c.q)), 250);
      });
      sug.appendChild(chip);
    });
    body.appendChild(sug);

    btn.addEventListener('click', ()=>{
      const isOpen = panel.classList.contains('open');
      if(isOpen) closePanel(); else openPanel();
    });
    panel.querySelector('.pp-chatbot-close').addEventListener('click', closePanel);

    function send(){
      const input = $('#pp-chatbot-input');
      const v = (input.value||'').trim();
      if(!v) return;
      addMsg('user', v);
      input.value='';
      setTimeout(()=>addMsg('bot', botReply(v)), 350);
    }

    $('#pp-chatbot-send').addEventListener('click', send);
    $('#pp-chatbot-input').addEventListener('keydown', (e)=>{
      if(e.key === 'Enter'){ e.preventDefault(); send(); }
      if(e.key === 'Escape'){ closePanel(); }
    });
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  }else{
    init();
  }
})();