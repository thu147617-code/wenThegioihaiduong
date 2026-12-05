/* Thế Giới Hải Dương – script.js (dùng chung cho cả 7 trang)
   Mỗi phần bên dưới chỉ chạy ở đúng trang có phần tử của nó. */

/* ===== Tiện ích dùng chung ===== */
const $=id=>document.getElementById(id);
const vnd=n=>n.toLocaleString('vi-VN')+' đ';
const getCart=()=>{try{return JSON.parse(localStorage.getItem('cart'))||[]}catch(e){return[]}};
const saveCart=c=>{try{localStorage.setItem('cart',JSON.stringify(c))}catch(e){}};
function updateBadge(){const el=$('cartCount');if(el)el.textContent=getCart().reduce((s,i)=>s+i.qty,0)}

/* ===== Trang chủ + nút "Thêm Vào Giỏ" + số trên menu ===== */
function initAddToCart(){document.querySelectorAll('.product .add').forEach(b=>b.addEventListener('click',()=>{
  const d=b.closest('.product').dataset,c=getCart(),f=c.find(i=>i.id===d.id);
  f?f.qty++:c.push({id:d.id,name:d.name,price:+d.price,qty:1});saveCart(c);updateBadge();
  b.textContent='Đã thêm ✓';setTimeout(()=>b.textContent='Thêm Vào Giỏ',1200)}))}
function initSlider(){const s=[...document.querySelectorAll('.slide')],dots=$('dots');if(!s.length||!dots)return;let i=0,t;
  s.forEach((_,k)=>{const d=document.createElement('button');d.setAttribute('aria-label','Slide '+(k+1));d.onclick=()=>{go(k);reset()};dots.appendChild(d)});
  const go=k=>{i=k;s.forEach((e,j)=>e.classList.toggle('on',j===k));[...dots.children].forEach((e,j)=>e.classList.toggle('on',j===k))};
  const reset=()=>{clearInterval(t);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)t=setInterval(()=>go((i+1)%s.length),5000)};go(0);reset()}
function initNewsletter(){const f=$('newsForm');if(f)f.addEventListener('submit',e=>{e.preventDefault();$('newsMsg').textContent='Cảm ơn bạn! Chúng tôi sẽ gửi ưu đãi qua email.';f.reset()})}

/* ===== Trang sản phẩm (products.html) ===== */
(function(){
  const CATS={'ca-canh':'Cá Cảnh','be-ca':'Bể Cá','cay-reu':'Cây & Rêu','thuc-an':'Thức Ăn','phu-kien':'Phụ Kiện'};
  // [nhóm, nhãn, tên, mô tả, thông số, giá]
  const DATA=[
  ['ca-canh','Hot trend','Cá Betta Halfmoon','Đuôi xòe rộng như vầng trăng, màu rực rỡ. Nuôi riêng từng con.','24–28°C · pH 6.5–7.5',85000],
  ['ca-canh','Bán chạy','Cá Guppy Fancy (cặp)','Màu sắc đa dạng, dễ nuôi, sinh sản nhanh, hợp người mới.','22–28°C · pH 6.8–7.8',45000],
  ['ca-canh','Dễ nuôi','Cá Neon Vua (10 con)','Đàn cá nhỏ sọc xanh đỏ lấp lánh, hợp bể thủy sinh.','22–27°C · pH 6.0–7.0',60000],
  ['ca-canh','Cao cấp','Cá Dĩa Discus (size M)','Được mệnh danh “vua cá cảnh nước ngọt”, dáng tròn đầy.','28–30°C · pH 6.0–7.0',350000],
  ['ca-canh','Dễ nuôi','Cá Bảy Màu (10 con)','Bơi năng động, nhiều màu, chịu đựng tốt, giá dễ tiếp cận.','22–28°C · pH 6.5–7.8',40000],
  ['ca-canh','Hiền lành','Cá Chuột Panda (5 con)','Cá dọn đáy hiền, giúp bể sạch, hợp bể cộng đồng.','22–26°C · pH 6.0–7.5',75000],
  ['be-ca','Mini','Bể Mini Để Bàn 30cm','Nhỏ gọn, hợp bàn làm việc, nuôi Betta hoặc tép cảnh.','30×20×25 cm · Kính 5mm',250000],
  ['be-ca','Siêu trong','Bể Kính Siêu Trong 60cm','Kính low-iron, độ trong cao, hợp bể thủy sinh.','60×30×36 cm · Kính 6mm',850000],
  ['be-ca','Sang trọng','Bể Kính Uốn Cong 80cm','Góc cong mềm mại, tầm nhìn rộng, tăng thẩm mỹ phòng khách.','80×40×45 cm · Kính 8mm',1900000],
  ['be-ca','Tiện lợi','Bể Đúc Liền Khối 40cm','Đúc liền không mối nối, an toàn, dễ vệ sinh.','40×25×30 cm · Kính 5mm',420000],
  ['be-ca','Phòng khách','Bể Kính Cao Cấp 100cm','Dành cho bể lớn, nhiều tầng bố cục và nuôi cá đàn.','100×40×50 cm · Kính 10mm',3500000],
  ['be-ca','Tùy chọn','Bể Đặt Theo Kích Thước','Thiết kế và gia công theo yêu cầu, kèm tư vấn bố cục.','Theo yêu cầu · Liên hệ báo giá',0],
  ['cay-reu','Dễ trồng','Rêu Java (1 mảng)','Lên nhanh, bám lũa và đá tốt, hợp người mới.','Dễ · Không cần CO2',40000],
  ['cay-reu','Đẹp mắt','Rêu USFiss','Tán lá xanh mềm, tạo thảm rêu đẹp cho bể thủy sinh.','Trung bình · Nên có CO2',55000],
  ['cay-reu','Bền bỉ','Dương Xỉ Java','Sống khỏe trong nhiều điều kiện, bám lũa rất tốt.','Dễ · Không cần CO2',35000],
  ['cay-reu','Phổ biến','Anubias Nana','Lá dày bền, ít cần chăm sóc, hợp ánh sáng yếu.','Dễ · Không cần CO2',50000],
  ['cay-reu','Tạo nền','Cỏ Thảm HC (1 chậu)','Tạo thảm cỏ xanh mịn phía trước bể, cần ánh sáng mạnh.','Khó · Cần CO2',90000],
  ['cay-reu','Lũa đẹp','Lũa Gắn Rêu Sẵn','Lũa tuyển chọn đã gắn sẵn rêu Java, đặt vào bể là dùng.','Kích thước 15–25 cm',180000],
  ['thuc-an','Dinh dưỡng','Cám Cá Cảnh Cao Cấp (100g)','Giàu đạm, giúp cá lên màu và tăng sức đề kháng.','Viên nổi · Cá nhỏ',55000],
  ['thuc-an','Lên màu','Trùng Huyết Đông Lạnh','Giàu đạm, kích thích cá ăn khỏe.','Khay 100g · Bảo quản ngăn đông',30000],
  ['thuc-an','Cá đáy','Thức Ăn Chìm Cho Cá Đáy','Viên chìm chậm, không làm đục nước.','Hũ 120g · Cá chuột, cá đáy',60000],
  ['thuc-an','Cho Betta','Cám Betta Chuyên Dụng','Công thức riêng giúp Betta lên màu và xòe vây đẹp.','Hũ 50g · Viên nhỏ',48000],
  ['thuc-an','Cá con','Bột Cho Cá Bột & Cá Con','Hạt mịn, dễ tiêu, hỗ trợ cá con phát triển đều.','Hũ 30g',42000],
  ['thuc-an','Thực vật','Rong Biển Khô Cho Cá','Bổ sung chất xơ cho cá ăn thực vật.','Gói 20g',25000],
  ['phu-kien','Bán chạy','Máy Lọc Thác Treo Thành Bể','Lọc cơ học và sinh học, vận hành êm, dễ vệ sinh.','Bể 40–60cm · 600 L/h',220000],
  ['phu-kien','Quang hợp','Đèn LED Thủy Sinh 60cm','Phổ sáng đầy đủ giúp cây và rêu phát triển.','24W · Hẹn giờ',380000],
  ['phu-kien','Chuyên sâu','Bộ Bình CO2 Mini','Cung cấp CO2 cho bể rêu và cây khó, đủ phụ kiện cơ bản.','Bình 2L · Có van chỉnh',650000],
  ['phu-kien','Nền trồng','Phân Nền Thủy Sinh (3L)','Giàu dinh dưỡng, giữ pH ổn định cho cây và rêu.','Túi 3L · Hạt nhỏ',190000],
  ['phu-kien','An toàn','Sưởi Nước Có Điều Nhiệt 100W','Giữ nhiệt ổn định, tự ngắt khi đủ nhiệt.','Bể 40–80L',160000],
  ['phu-kien','Kiểm soát nước','Bộ Test Nước pH/NH3/NO2','Kiểm tra nhanh chất lượng nước tại nhà.','Bộ 4 thuốc thử',210000]];
  const fmt=n=>n?n.toLocaleString('vi-VN')+' đ':'Liên hệ';
  const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').toLowerCase().replace(/[^a-z0-9]+/g,'-');
  const root=$('productRoot');
  if(!root)return;
  {
    let html='';
    Object.keys(CATS).forEach(k=>{
      html+=`<h3 class="group-title" id="${k}" data-cat="${k}">${CATS[k]}</h3><div class="grid g3 group" data-cat="${k}">`;
      DATA.filter(d=>d[0]===k).forEach(d=>{
        const id='p-'+slug(d[2]);
        html+=`<article class="product" data-cat="${k}" data-id="${id}" data-name="${d[2]}" data-price="${d[5]}">
        <img src="../IMAGES/products/${slug(d[2])}.jpg" alt="${d[2]}" loading="lazy" onerror="this.remove()">
        <span class="tag">${d[1]}</span><h3>${d[2]}</h3><p>${d[3]}</p><p class="spec">${d[4]}</p><p class="price">${fmt(d[5])}</p>
        ${d[5]?'<button class="btn add">Thêm Vào Giỏ</button>':'<a class="btn" href="contact.html">Liên Hệ Báo Giá</a>'}</article>`;});
      html+='</div>';});
    root.innerHTML=html;
    let cat='all';
    const cards=()=>[...root.querySelectorAll('.product')];
    function apply(){
      const q=slug($('q').value).replace(/-/g,' ').trim();let n=0;
      cards().forEach(c=>{const ok=(cat==='all'||c.dataset.cat===cat)&&slug(c.dataset.name+' '+c.textContent).replace(/-/g,' ').includes(q);c.classList.toggle('hide',!ok);if(ok)n++});
      root.querySelectorAll('.group-title').forEach(t=>t.classList.toggle('hide',!root.querySelector(`.product[data-cat="${t.dataset.cat}"]:not(.hide)`)));
      $('empty').hidden=n>0;}
    document.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{cat=b.dataset.cat;document.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));apply()});
    $('q').oninput=apply;
    $('sort').onchange=e=>{
      const v=e.target.value,list=cards();
      if(v==='default'){Object.keys(CATS).forEach(k=>{const g=root.querySelector(`.group[data-cat="${k}"]`);DATA.forEach(d=>{const el=list.find(c=>c.dataset.name===d[2]);if(el&&d[0]===k)g.appendChild(el)})});return}
      list.sort((a,b)=>v==='asc'?a.dataset.price-b.dataset.price:b.dataset.price-a.dataset.price)
        .forEach(c=>root.querySelector(`.group[data-cat="${c.dataset.cat}"]`).appendChild(c));};
    const h=location.hash.slice(1);if(CATS[h]){const b=document.querySelector(`.chip[data-cat="${h}"]`);b&&b.click()}
    document.querySelectorAll('.copy-code').forEach(b=>b.onclick=()=>{
      const t=b.dataset.code,done=()=>{b.textContent='Đã sao chép ✓';setTimeout(()=>b.textContent='Sao Chép Mã',1500)};
      navigator.clipboard?navigator.clipboard.writeText(t).then(done,done):done()});
  }
})();

/* ===== Trang giỏ hàng (cart.html) ===== */
(function(){
  if(!$('orderForm'))return;
  const VAT=0.08, FREE_FROM=300000, SHIP_FEE=30000; // SHIP_FEE: chỉnh theo phí thực tế
  const COUPONS={
    HAIDUONG100:{min:800000,calc:s=>100000,txt:'Giảm 100.000đ'},
    FREESHIP:{min:300000,calc:()=>0,ship:true,txt:'Miễn phí vận chuyển'},
    CAMON10:{min:0,calc:s=>Math.round(s*0.1),txt:'Giảm 10%'}};
  let coupon=null;
  function calc(){
    const sub=getCart().reduce((s,i)=>s+i.price*i.qty,0);
    let disc=0,ship=sub>0&&sub<FREE_FROM?SHIP_FEE:0;
    if(coupon&&sub>=COUPONS[coupon].min){disc=Math.min(COUPONS[coupon].calc(sub),sub);if(COUPONS[coupon].ship)ship=0}
    const vat=$('vat').checked?Math.round((sub-disc)*VAT):0;
    return{sub,disc,vat,ship,total:sub-disc+vat+ship};
  }
  function render(){
    const cart=getCart(),body=$('cartBody');body.innerHTML='';
    $('cartEmpty').hidden=cart.length>0;$('cartTable').hidden=cart.length===0;
    cart.forEach(it=>{
      const tr=document.createElement('tr');
      const td=(t)=>{const c=document.createElement('td');if(t!=null)c.textContent=t;tr.appendChild(c);return c};
      td(it.name);td(vnd(it.price));
      const q=td();q.innerHTML='<div class="qty"><button aria-label="Giảm">−</button><span></span><button aria-label="Tăng">+</button></div>';
      q.querySelector('span').textContent=it.qty;
      const [m,p]=q.querySelectorAll('button');
      m.onclick=()=>change(it.id,-1);p.onclick=()=>change(it.id,1);
      td(vnd(it.price*it.qty));
      const x=td();const b=document.createElement('button');b.className='link-btn';b.textContent='Xóa';b.onclick=()=>remove(it.id);x.appendChild(b);
      body.appendChild(tr);});
    const t=calc();
    $('sSub').textContent=vnd(t.sub);$('sDisc').textContent=t.disc?'−'+vnd(t.disc):'0 đ';
    $('sVat').textContent=vnd(t.vat);$('sShip').textContent=t.sub===0?'0 đ':(t.ship?vnd(t.ship):'Miễn phí');
    $('sTotal').textContent=vnd(t.total);updateBadge();
    if(coupon&&t.sub<COUPONS[coupon].min){msg('Mã '+coupon+' cần đơn từ '+vnd(COUPONS[coupon].min)+'.',false)}
  }
  function change(id,d){const c=getCart(),i=c.find(x=>x.id===id);if(!i)return;i.qty+=d;saveCart(c.filter(x=>x.qty>0));render()}
  function remove(id){saveCart(getCart().filter(x=>x.id!==id));render()}
  function msg(t,ok){const m=$('couponMsg');m.textContent=t;m.className='msg '+(ok?'ok':'no')}
  $('applyCoupon').onclick=()=>{
    const code=$('couponInput').value.trim().toUpperCase(),sub=calc().sub;
    if(!code){coupon=null;msg('',true);return render()}
    const c=COUPONS[code];
    if(!c){coupon=null;msg('Mã giảm giá không hợp lệ hoặc đã hết hạn.',false)}
    else if(sub<c.min){coupon=null;msg('Mã '+code+' cần đơn từ '+vnd(c.min)+'.',false)}
    else{coupon=code;msg('Đã áp dụng mã '+code+': '+c.txt+'.',true)}
    render()};
  $('vat').onchange=()=>{$('vatBox').hidden=!$('vat').checked;render()};
  function bad(id,t){const el=$(id);el.classList.add('bad');el.parentElement.querySelector('.err').textContent=t;return false}
  $('orderForm').addEventListener('submit',e=>{
    e.preventDefault();
    document.querySelectorAll('.bad').forEach(x=>x.classList.remove('bad'));document.querySelectorAll('.err').forEach(x=>x.textContent='');
    let ok=true;
    if(!$('fName').value.trim())ok=bad('fName','Vui lòng nhập họ và tên.');
    if(!/^(0|\+84)\d{9}$/.test($('fPhone').value.replace(/\s/g,'')))ok=bad('fPhone','Số điện thoại gồm 10 số, bắt đầu bằng 0.');
    if(!$('fAddr').value.trim())ok=bad('fAddr','Vui lòng nhập địa chỉ giao hàng.');
    if($('vat').checked){if(!$('vCompany').value.trim())ok=bad('vCompany','Nhập tên công ty.');if(!$('vTax').value.trim())ok=bad('vTax','Nhập mã số thuế.')}
    if(!getCart().length){$('formErr').textContent='Giỏ hàng đang trống. Hãy thêm sản phẩm trước khi đặt hàng.';return}
    if(!ok){$('formErr').textContent='Vui lòng kiểm tra lại các trường được đánh dấu.';return}
    $('formErr').textContent='';
    $('orderCode').textContent='TGHD'+Date.now().toString().slice(-6);
    saveCart([]);updateBadge();$('cartMain').hidden=true;$('thanks').hidden=false;window.scrollTo({top:0,behavior:'smooth'});
  });
  render();
})();

/* ===== Trang tin tức (news.html) ===== */
(function(){
  if(!document.querySelector('.post'))return;
  const chips=document.querySelectorAll('.chips .chip'),items=document.querySelectorAll('.card[data-cat], .post[data-cat]');
  chips.forEach(b=>b.onclick=()=>{
    chips.forEach(x=>x.classList.toggle('on',x===b));
    items.forEach(i=>i.classList.toggle('hide',b.dataset.cat!=='all'&&i.dataset.cat!==b.dataset.cat));
  });
})();

/* ===== Trang liên hệ (contact.html) ===== */
(function(){
  const f=$('contactForm');
  if(!f)return;
  function bad(id,t){const el=$(id);el.classList.add('bad');el.parentElement.querySelector('.err').textContent=t;return false}
  f.addEventListener('submit',e=>{
    e.preventDefault();
    f.querySelectorAll('.bad').forEach(x=>x.classList.remove('bad'));f.querySelectorAll('.err').forEach(x=>x.textContent='');
    let ok=true;
    if(!$('cName').value.trim())ok=bad('cName','Vui lòng nhập họ và tên.');
    if(!/^(0|\+84)\d{9}$/.test($('cPhone').value.replace(/\s/g,'')))ok=bad('cPhone','Số điện thoại gồm 10 số, bắt đầu bằng 0.');
    const em=$('cEmail').value.trim();
    if(em&&!/^\S+@\S+\.\S+$/.test(em))ok=bad('cEmail','Email chưa đúng định dạng.');
    if(!ok)return;
    // TODO: gửi dữ liệu tới Formspree / Google Forms / backend tại đây
    f.reset();$('formOk').hidden=false;$('formOk').scrollIntoView({behavior:'smooth',block:'center'});
  });
})();

/* ===== Khởi chạy ===== */
document.addEventListener('DOMContentLoaded',()=>{updateBadge();initAddToCart();initSlider();initNewsletter()});