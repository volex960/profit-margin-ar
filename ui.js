(function(){
  var $=function(i){return document.getElementById(i)};
  function money(x){ return (x===null||x===undefined||isNaN(x))?'—':Number(x).toLocaleString('ar-EG',{maximumFractionDigits:2})+' ج.م'; }
  function pct(x){ return (x===null||x===undefined||isNaN(x))?'—':Number(x).toLocaleString('ar-EG',{maximumFractionDigits:2})+'%'; }
  function num(id){ var v=$(id).value; return v===''?null:+v; }
  function blank(){ $('sell').textContent='اكتب التكلفة والهامش'; ['profit','m2','mk2'].forEach(function(i){$(i).textContent='—'}); }
  function calc1(){
    var cost=num('cost'), m=num('margin'), mode=$('mode').value;
    if(cost===null||m===null){ blank(); return; }
    var price = mode==='margin' ? priceFromMargin(cost,m) : priceFromMarkup(cost,m);
    $('sell').textContent = price===null ? 'الهامش لازم يكون أقل من ١٠٠٪' : money(price);
    $('profit').textContent = price===null?'—':money(price-cost);
    $('m2').textContent = price===null?'—':pct(marginFromPrice(cost,price));
    $('mk2').textContent = price===null?'—':pct(markupFromPrice(cost,price));
  }
  function calc2(){
    var c=+$('cost2').value, p=+$('price2').value;
    $('mg').textContent = p?pct(marginFromPrice(c,p)):'اكتب التكلفة والسعر';
    $('pf').textContent = p?money(p-c):'—';
    $('mu').textContent = c?pct(markupFromPrice(c,p)):'—';
  }
  function calc3(){
    if($('vatprice').value===''){ $('vnet').textContent='—'; $('vval').textContent='—'; $('vgross').textContent='—'; return; }
    var r=withVat(+$('vatprice').value,+$('vatp').value,$('vatmode').value==='in');
    $('vnet').textContent=money(r.net); $('vval').textContent=money(r.vat); $('vgross').textContent=money(r.gross);
  }
  function calc4(){
    if($('fixed').value===''||$('unit').value===''){ $('be').textContent='—'; return; }
    var n=breakEven(+$('fixed').value,+$('unit').value);
    $('be').textContent = n===null ? 'ربح الوحدة لازم يكون أكبر من صفر' : n.toLocaleString('ar-EG')+' وحدة';
  }
  ['cost','margin','mode'].forEach(function(id){$(id).addEventListener('input',calc1);$(id).addEventListener('change',calc1);});
  ['cost2','price2'].forEach(function(id){$(id).addEventListener('input',calc2);});
  ['vatp','vatprice','vatmode'].forEach(function(id){$(id).addEventListener('input',calc3);$(id).addEventListener('change',calc3);});
  ['fixed','unit'].forEach(function(id){$(id).addEventListener('input',calc4);});
  calc1();calc2();calc3();calc4();
})();
