// حاسبة هامش الربح وسعر البيع — المنطق (يشتغل على Node)
function round2(x){ return Math.round((Number(x)||0)*100)/100; }
function priceFromMargin(cost, marginPct){
  cost=Number(cost)||0; marginPct=Number(marginPct)||0;
  if(marginPct>=100) return null;
  return round2(cost/(1-marginPct/100));
}
function priceFromMarkup(cost, markupPct){ return round2((Number(cost)||0)*(1+(Number(markupPct)||0)/100)); }
function marginFromPrice(cost, price){
  cost=Number(cost)||0; price=Number(price)||0;
  if(!price) return 0;
  return round2((price-cost)/price*100);
}
function markupFromPrice(cost, price){
  cost=Number(cost)||0; price=Number(price)||0;
  if(!cost) return 0;
  return round2((price-cost)/cost*100);
}
function withVat(price, vatPct, inclusive){
  price=Number(price)||0; vatPct=Number(vatPct)||0;
  if(inclusive) return {net: round2(price/(1+vatPct/100)), vat: round2(price-price/(1+vatPct/100)), gross: round2(price)};
  var v=price*vatPct/100;
  return {net: round2(price), vat: round2(v), gross: round2(price+v)};
}
function breakEven(fixedCosts, unitProfit){
  fixedCosts=Number(fixedCosts)||0; unitProfit=Number(unitProfit)||0;
  if(unitProfit<=0) return null;
  return Math.ceil(fixedCosts/unitProfit);
}
if(typeof module!=='undefined')module.exports={priceFromMargin:priceFromMargin,priceFromMarkup:priceFromMarkup,marginFromPrice:marginFromPrice,markupFromPrice:markupFromPrice,withVat:withVat,breakEven:breakEven};
