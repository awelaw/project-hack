// ------ ملاحظات مهمة: 
    // هذا محاكاة توعوية فقط: البيانات المجمعة لا تُرسل لأي خادم وتُستخدم فقط للعرض

    const baitLink = document.getElementById('baitLink');
    const hackedScreen = document.getElementById('hackedScreen');
    const ipAddr = document.getElementById('ipAddr');
    const osInfo = document.getElementById('osInfo');
    const browserInfo = document.getElementById('browserInfo');
    const screenInfo = document.getElementById('screenInfo');
    const languageInfo = document.getElementById('languageInfo');
    const timezoneInfo = document.getElementById('timezoneInfo');
    const locationInfo = document.getElementById('locationInfo');
    const progressBar = document.getElementById('progressBar');
    const statusText = document.getElementById('statusText');
    const leakList = document.getElementById('leakList');
    const explainBtn = document.getElementById('explainBtn');
    const resetBtn = document.getElementById('resetBtn');
    const progressContainer = document.querySelector('.progress');

    // جمع المعلومات الحقيقية من المتصفح والجهاز
    function collectRealDeviceInfo() {
      const info = {};
      
      // معلومات المتصفح والنظام
      info.userAgent = navigator.userAgent;
      info.platform = navigator.platform;
      info.vendor = navigator.vendor;
      
      // دقة الشاشة
      info.screenWidth = screen.width;
      info.screenHeight = screen.height;
      info.colorDepth = screen.colorDepth;
      info.pixelDepth = screen.pixelDepth;
      
      // اللغة والمنطقة الزمنية
      info.language = navigator.language;
      info.languages = navigator.languages;
      info.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      
      // معلومات إضافية
      info.cookiesEnabled = navigator.cookieEnabled;
      info.onLine = navigator.onLine;
      info.javaEnabled = navigator.javaEnabled ? navigator.javaEnabled() : false;
      info.pdfViewerEnabled = navigator.pdfViewerEnabled;
      info.hardwareConcurrency = navigator.hardwareConcurrency;
      info.deviceMemory = navigator.deviceMemory;
      
      // كشف نظام التشغيل
      info.os = getOS();
      
      // كشف المتصفح
      info.browser = getBrowser();
      
      return info;
    }

    // كشف نظام التشغيل من userAgent
    function getOS() {
      const userAgent = window.navigator.userAgent;
      const platform = window.navigator.platform;
      const macosPlatforms = ['Macintosh', 'MacIntel', 'MacPPC', 'Mac68K'];
      const windowsPlatforms = ['Win32', 'Win64', 'Windows', 'WinCE'];
      const iosPlatforms = ['iPhone', 'iPad', 'iPod'];
      
      if (macosPlatforms.indexOf(platform) !== -1) {
        return 'Mac OS';
      } else if (iosPlatforms.indexOf(platform) !== -1) {
        return 'iOS';
      } else if (windowsPlatforms.indexOf(platform) !== -1) {
        return 'Windows';
      } else if (/Android/.test(userAgent)) {
        return 'Android';
      } else if (/Linux/.test(platform)) {
        return 'Linux';
      }
      
      return 'Unknown OS';
    }

    // كشف المتصفح من userAgent
    function getBrowser() {
      const userAgent = navigator.userAgent;
      
      if (userAgent.indexOf("Firefox") > -1) {
        return "Mozilla Firefox";
      } else if (userAgent.indexOf("SamsungBrowser") > -1) {
        return "Samsung Internet";
      } else if (userAgent.indexOf("Opera") > -1 || userAgent.indexOf("OPR") > -1) {
        return "Opera";
      } else if (userAgent.indexOf("Trident") > -1) {
        return "Microsoft Internet Explorer";
      } else if (userAgent.indexOf("Edge") > -1) {
        return "Microsoft Edge";
      } else if (userAgent.indexOf("Chrome") > -1) {
        return "Google Chrome";
      } else if (userAgent.indexOf("Safari") > -1) {
        return "Apple Safari";
      } else {
        return "Unknown Browser";
      }
    }

    // محاولة الحصول على الموقع (يتطلب إذن المستخدم)
    function getLocation() {
      return new Promise((resolve) => {
        if (!navigator.geolocation) {
          resolve("غير مدعوم في هذا المتصفح");
          return;
        }
        
        // وقت انتظار قصير للحصول على الموقع
        const timeout = setTimeout(() => {
          resolve("فشل في الحصول على الموقع (مهلة)");
        }, 2000);
        
        navigator.geolocation.getCurrentPosition(
          (position) => {
            clearTimeout(timeout);
            const lat = position.coords.latitude.toFixed(4);
            const lon = position.coords.longitude.toFixed(4);
            resolve(`خط العرض: ${lat}, خط الطول: ${lon} (تقريبي)`);
          },
          (error) => {
            clearTimeout(timeout);
            let message = "فشل في الحصول على الموقع";
            switch(error.code) {
              case error.PERMISSION_DENIED:
                message = "تم رفض الإذن للوصول إلى الموقع";
                break;
              case error.POSITION_UNAVAILABLE:
                message = "معلومات الموقع غير متاحة";
                break;
              case error.TIMEOUT:
                message = "انتهت مهلة طلب الموقع";
                break;
            }
            resolve(message);
          },
          {
            enableHighAccuracy: false,
            timeout: 2000,
            maximumAge: 300000
          }
        );
      });
    }

    // محاولة الحصول على عنوان IP (سيظل محاكاة لأنه لا يمكن الحصول على IP الحقيقي من JavaScript فقط)
    async function getIPAddress() {
      try {
        // هذه طريقة محاكاة - في الواقع، سيتطلب الحصول على IP الحقيقي طلبًا إلى خادم خارجي
        // ولكن لأغراض العرض، سنستخدم طريقة محاكاة
        return new Promise((resolve) => {
          setTimeout(() => {
            // توليد IP وهمي يبدو حقيقياً
            const r = () => Math.floor(Math.random() * 156) + 50;
            resolve(`${r()}.${r()}.${r()}.${Math.floor(Math.random() * 250) + 1}`);
          }, 500);
        });
      } catch (error) {
        return "غير متوفر (محاكاة)";
      }
    }

    // صوت تنبيه بسيط عبر WebAudio
    function playAlarm(){
      try{
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(520,ctx.currentTime);
        g.gain.setValueAtTime(0.0001,ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.02);
        o.connect(g); g.connect(ctx.destination);
        o.start();
        // تغيير النغمات سريعا
        setTimeout(()=>o.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.15),220);
        setTimeout(()=>{ o.stop(); ctx.close(); },900);
      }catch(e){/* صامت لو لم يدعم المتصفح */}
    }

    // محاكاة تقدم وسرقة بيانات
    async function startLeakSimulation(){
      hackedScreen.style.display = 'flex';
      
      // جمع المعلومات الحقيقية
      const deviceInfo = collectRealDeviceInfo();
      const ipAddress = await getIPAddress();
      const location = await getLocation();
      
      // عرض المعلومات المجمعة
      ipAddr.textContent = ipAddress;
      osInfo.textContent = deviceInfo.os;
      browserInfo.textContent = deviceInfo.browser;
      screenInfo.textContent = `${deviceInfo.screenWidth} × ${deviceInfo.screenHeight} (${deviceInfo.colorDepth}-bit)`;
      languageInfo.textContent = deviceInfo.language;
      timezoneInfo.textContent = deviceInfo.timezone;
      locationInfo.textContent = location;
      
      statusText.textContent = 'جاري استغلال الثغرات الأمنية...';
      playAlarm();

      // محتوى أولي
      leakList.innerHTML = '<strong>البيانات التي تم الحصول عليها:</strong><ul id="items"></ul>';
      const itemsEl = document.getElementById('items');

      const samples = [
        `معلومات النظام: ${deviceInfo.os}, ${deviceInfo.browser}`,
        `دقة الشاشة: ${deviceInfo.screenWidth} × ${deviceInfo.screenHeight}`,
        `المنطقة الزمنية: ${deviceInfo.timezone}`
      ];

      let progress = 0;
      const interval = setInterval(()=>{
        progress += Math.floor(Math.random()*8)+4; // زيادة عشوائية للمظهر الواقعي
        if(progress>100) progress = 100;
        progressBar.style.width = progress + '%';
        progressContainer.setAttribute('data-progress', `${progress}%`);

        // تحديث نص الحالة بناءً على التقدم
        if (progress < 30) {
          statusText.textContent = 'جاري فحص النظام...';
        } else if (progress < 60) {
          statusText.textContent = 'جاري استخراج البيانات...';
        } else if (progress < 90) {
          statusText.textContent = 'جاري تجميع المعلومات...';
        } else {
          statusText.textContent = 'اكتمال عملية الاستخراج...';
        }

        // كل 8% نكشف عنصر جديد
        const newIndex = Math.floor(progress/8)-1;
        if(newIndex >=0 && itemsEl.children.length <= newIndex && newIndex < samples.length){
          const li = document.createElement('li');
          li.textContent = samples[newIndex];
          itemsEl.appendChild(li);
        }

        if(progress>=100){
          clearInterval(interval);
          statusText.textContent = 'اكتمل الاختراق — بياناتك معرضة للخطر (محاكاة)';
          statusText.style.color = '#ff9ea2';
          
          // إضافة رسالة نهائية
          setTimeout(() => {
            const finalMsg = document.createElement('div');
            finalMsg.className = 'term-line';
            finalMsg.style.color = '#ff9ea2';
            finalMsg.style.marginTop = '10px';
            finalMsg.textContent = '!تحذير: هذه هي المعلومات التي يمكن للمواقع جمعها عنك دون علمك';
            document.getElementById('terminal').appendChild(finalMsg);
          }, 500);
        }
      }, 350);
    }

    baitLink.addEventListener('click', (e)=>{
      e.preventDefault();
      // تأثير بصري قبل الانتقال للشاشة
      baitLink.textContent = 'جاري التحميل...';
      baitLink.style.opacity = '.7';
      baitLink.style.pointerEvents = 'none';
      startLeakSimulation();
    });

    explainBtn.addEventListener('click', ()=>{
      // يفتح صندوق صغير يشرح كيف تحدث هذه الحوادث
      alert('كيف يحدث هذا؟\n\n1) المواقع يمكنها جمع معلومات كثيرة عن جهازك ومتصفحك دون إذنك.\n2) الإعلانات والتطبيقات قد تحتوي على كود يتتبع نشاطك.\n3) المتصفحات تكشف تلقائيًا عن معلومات مثل نظام التشغيل، اللغة، دقة الشاشة.\n4) بعض المواقع قد تطلب إذن الوصول لموقعك الجغرافي.\n\nنصيحة: استخدم إضافات منع التتبع، افحص أذونات المواقع، استخدم وضع التصفح الخاص.');
    });

    resetBtn.addEventListener('click', ()=>{
      hackedScreen.style.display = 'none';
      progressBar.style.width = '0%';
      progressContainer.setAttribute('data-progress', '0%');
      statusText.textContent = 'بدء استغلال الثغرات الأمنية';
      statusText.style.color = '#9be3ff';
      leakList.innerHTML = '';
      baitLink.textContent = 'احصل على فرصتك الآن';
      baitLink.style.opacity = '1';
      baitLink.style.pointerEvents = 'auto';
      
      // إزالة الرسالة النهائية إذا كانت موجودة
      const finalMsg = document.querySelector('.term-line[style*="color: #ff9ea2"]');
      if (finalMsg) {
        finalMsg.remove();
      }
    });

    // تجربة: اغلاق الشاشة بالمفتاح Escape
    document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') resetBtn.click(); });
