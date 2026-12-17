# حاسبة هامش الربح وسعر البيع — VIZORA

تطبيق عربي بيشتغل في المتصفح: من التكلفة لسعر البيع (هامش على السعر أو زيادة على التكلفة)، ومن السعر للهامش، وحساب ضريبة القيمة المضافة شامل/غير شامل، ونقطة التعادل.

## الفكرة
مفيش سيرفر ولا مكتبات — حسابات فورية في الصفحة.

## التشغيل
افتح `index.html` في أي متصفح حديث.

## الملفات
- `index.html` — الواجهة.
- `app.js` — المنطق (priceFromMargin / marginFromPrice / withVat / breakEven) وقابل للاختبار على Node.
- `ui.js` — الربط.
- `site.json` + `cms.js` — نصوص الموقع من `admin.html`.
- `ads.js` + `ads.config.js` — أماكن إعلانات مخفية لحد ما تتحط.

## اختبار المنطق
```
node -e 'const m=require("./app.js");console.log(m.priceFromMargin(60,40), m.marginFromPrice(60,100))'
```

## الترخيص
استخدام شخصي وتجاري حر. من VIZORA — volex131@gmail.com
