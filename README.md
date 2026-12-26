# المطور عبدول — أداة فحص وإصلاح وتحسين النظام والألعاب

برنامج سطح مكتب لنظام Windows بواجهة عربية داكنة عصرية مطابقة للتصميم المطلوب بالكامل مع إعادة تسمية العلامة التجارية إلى **المطور عبدول**.

## المميزات والأقسام

### تبويب النظام
- **الإصلاح**:
  - `Runtime`: فحص PhysX و Visual C++ (2008 / 2010 / 2012 / 2013 / v14 x64 & x86) و Desktop Runtime 5.0
  - `DirectX`: فحص ملفات `d3dcompiler_46.dll`, `D3DCompiler_47.dll`, `xactengine3_7.dll`, `XAudio2_7.dll`, `d3dx9_43.dll`, `d3dx10_43.dll`, `d3dx11_43.dll` وغيرها
  - `النظام`: فحص ملفات `api-ms-win-crt-*` و `api-ms-win-eventing-*` و `vulkaninfo.exe` و `WMVCORE.DLL` و `atl110.dll`
  - `الشبكة`: فحص الوكيل (Proxy) و IPv4 و DNS وخدمات الشبكة (`Dnscache`, `Dhcp`)
- **التحسين**:
  - `الإعدادات`: وضع الألعاب (Game Mode)، محاذاة شريط المهام، مساعد التوافق، تلميحات ويندوز، إشعارات التطبيقات، OneDrive، تحسين التسليم
  - `الأداء`: الوصول للموقع، تقارير الأخطاء، أداء القرص، معاينة سطح المكتب، الوصول عن بُعد للسجل، مزامنة OneDrive
- **التشخيص**:
  - `فحص الطابعة`: خدمة Print Spooler، التعريفات، قائمة الانتظار، المنافذ
  - `فحص الأجهزة`: `Network Location Awareness (NlaSvc)`، الصوت Realtek / Windows Audio، جدولة المهام، COM Server Process Launcher، Bluetooth، Plug and Play، HID

### تبويب الألعاب
- **تعزيز الألعاب و FPS**: خطة الطاقة High Performance، إيقاف Xbox Game DVR، جدولة GPU
- **تقليل البنق (Ping)**: تفريغ كاش DNS، فحص تقييد الشبكة وأولوية الحزم
- **الذاكرة والملفات المؤقتة**: تنظيف `Temp` و `Prefetch` وفحص Shader Cache

## طريقة التشغيل على Windows

1. ثبّت [Node.js LTS](https://nodejs.org) على جهازك (مرة واحدة فقط).
2. شغّل الملف **`start.bat`** بالنقر المزدوج (يفضل التشغيل كمسؤول *Run as administrator* لتفعيل الفحص والإصلاح الحقيقي).

## طريقة تحويل البرنامج إلى ملف EXE

1. انقر نقراً مزدوجاً على **`build-exe.bat`**.
2. بعد انتهاء البناء ستجد داخل مجلد `dist/`:
   - ملف التثبيت: `Almotawwir-Abdoul-1.0.0-x64.exe` (NSIS Setup)
   - نسخة محمولة Portable جاهزة للتشغيل مباشرة بدون تثبيت.

## هيكل المشروع
- `electron/main.js` — نافذة Electron بدون إطار وبحواف دائرية مع روابط IPC
- `electron/preload.js` — جسر أمان بين الواجهة والنظام (`abdoulAPI`)
- `electron/systemScanner.js` — محرك الفحص والإصلاح الحقيقي لنظام Windows (مع وضع معاينة تلقائي على Linux/macOS)
- `renderer/index.html`, `renderer/styles.css`, `renderer/app.js` — الواجهة العربية RTL الكاملة
- `assets/icon.png` و `assets/icon.ico` — الشعار والأيقونة المخصصة لبرنامج **المطور عبدول**
