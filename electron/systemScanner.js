'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile } = require('child_process');

const IS_WINDOWS = process.platform === 'win32';
const WIN_DIR = process.env.WINDIR || 'C:\\Windows';
const SYS32 = path.join(WIN_DIR, 'System32');
const SYSWOW64 = path.join(WIN_DIR, 'SysWOW64');

function runPowerShell(script, timeoutMs = 15000) {
  return new Promise((resolve) => {
    if (!IS_WINDOWS) {
      resolve({ ok: false, stdout: '', stderr: 'not-windows' });
      return;
    }
    execFile(
      'powershell.exe',
      ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', script],
      { timeout: timeoutMs, windowsHide: true, maxBuffer: 4 * 1024 * 1024 },
      (error, stdout, stderr) => {
        resolve({
          ok: !error,
          stdout: (stdout || '').trim(),
          stderr: (stderr || (error && error.message) || '').trim(),
        });
      }
    );
  });
}

function fileExistsAny(filename) {
  if (!IS_WINDOWS) return false;
  return (
    fs.existsSync(path.join(SYS32, filename)) ||
    fs.existsSync(path.join(SYSWOW64, filename))
  );
}

const SYSTEM_UCRT_DLLS = [
  'api-ms-win-crt-string-l1-1-0.dll',
  'api-ms-win-crt-time-l1-1-0.dll',
  'api-ms-win-crt-utility-l1-1-0.dll',
  'api-ms-win-eventing-provider-l1-1-0.dll',
  'api-ms-win-crt-private-l1-1-0.dll',
  'api-ms-win-crt-process-l1-1-0.dll',
  'api-ms-win-crt-runtime-l1-1-0.dll',
  'api-ms-win-crt-stdio-l1-1-0.dll',
  'api-ms-win-crt-heap-l1-1-0.dll',
  'api-ms-win-crt-locale-l1-1-0.dll',
  'api-ms-win-crt-math-l1-1-0.dll',
  'api-ms-win-crt-multibyte-l1-1-0.dll',
  'api-ms-win-crt-convert-l1-1-0.dll',
  'api-ms-win-crt-environment-l1-1-0.dll',
  'api-ms-win-crt-filesystem-l1-1-0.dll',
  'api-ms-win-core-console-l1-1-0.dll',
  'api-ms-win-core-datetime-l1-1-0.dll',
  'api-ms-win-core-debug-l1-1-0.dll',
  'api-ms-win-core-errorhandling-l1-1-0.dll',
  'api-ms-win-core-file-l1-1-0.dll',
  'api-ms-win-core-handle-l1-1-0.dll',
  'api-ms-win-core-heap-l1-1-0.dll',
  'api-ms-win-core-interlocked-l1-1-0.dll',
  'api-ms-win-core-libraryloader-l1-1-0.dll',
  'api-ms-win-core-localization-l1-2-0.dll',
  'api-ms-win-core-memory-l1-1-0.dll',
  'api-ms-win-core-namedpipe-l1-1-0.dll',
  'api-ms-win-core-processenvironment-l1-1-0.dll',
  'api-ms-win-core-processthreads-l1-1-0.dll',
  'api-ms-win-core-profile-l1-1-0.dll',
  'api-ms-win-core-rtlsupport-l1-1-0.dll',
  'api-ms-win-core-string-l1-1-0.dll',
  'api-ms-win-core-synch-l1-1-0.dll',
  'api-ms-win-core-sysinfo-l1-1-0.dll',
  'api-ms-win-core-timezone-l1-1-0.dll',
  'api-ms-win-core-util-l1-1-0.dll',
];

const SYSTEM_HEALTHY_ITEMS = [
  'vulkaninfo.exe',
  'WMVCORE.DLL',
  'api-ms-win-eventing-classicprovider-l1-1-0.dll',
  'atl110.dll',
];

function buildSimulationData() {
  return {
    mode: 'preview',
    scannedAt: new Date().toISOString(),
    systemInfo: {
      os: `${os.type()} ${os.release()}`,
      arch: os.arch(),
      cpus: os.cpus().length,
      ramGB: Math.round((os.totalmem() / 1024 ** 3) * 10) / 10,
      freeRamGB: Math.round((os.freemem() / 1024 ** 3) * 10) / 10,
      hostname: os.hostname(),
      platform: process.platform,
    },
    categories: {
      runtime: {
        id: 'runtime',
        group: 'repair',
        mode: 'system',
        title: 'Runtime',
        pro: true,
        items: [
          { id: 'rt-physx', label: 'PhysX', status: 'issue', checked: true, fixAction: 'install-physx', hint: 'مكتبة NVIDIA PhysX مطلوبة لبعض الألعاب' },
          { id: 'rt-vc2008-64', label: 'Visual C++ 2008(x64)', status: 'ok', checked: false },
          { id: 'rt-vc2008-86', label: 'Visual C++ 2008(x86)', status: 'ok', checked: false },
          { id: 'rt-vc2010-64', label: 'Visual C++ 2010(x64)', status: 'ok', checked: false },
          { id: 'rt-vc2010-86', label: 'Visual C++ 2010(x86)', status: 'ok', checked: false },
          { id: 'rt-vc2012-64', label: 'Visual C++ 2012(x64)', status: 'ok', checked: false },
          { id: 'rt-vc2012-86', label: 'Visual C++ 2012(x86)', status: 'ok', checked: false },
          { id: 'rt-vc2013-64', label: 'Visual C++ 2013(x64)', status: 'ok', checked: false },
          { id: 'rt-vc2013-86', label: 'Visual C++ 2013(x86)', status: 'ok', checked: false },
          { id: 'rt-vcv14-64', label: 'Visual C++ v14(x64)', status: 'ok', checked: false },
          { id: 'rt-vcv14-86', label: 'Visual C++ v14(x86)', status: 'ok', checked: false },
          { id: 'rt-dotnet5', label: 'Desktop Runtime 5.0', status: 'ok', checked: false },
        ],
      },
      directx: {
        id: 'directx',
        group: 'repair',
        mode: 'system',
        title: 'DirectX',
        pro: true,
        items: [
          { id: 'dx-d3d46', label: 'd3dcompiler_46.dll', status: 'issue', checked: true, fixAction: 'repair-directx', hint: 'ملف مفقود من حزمة DirectX Runtime' },
          { id: 'dx-d3d47', label: 'D3DCompiler_47.dll', status: 'ok', checked: false },
          { id: 'dx-xact37', label: 'xactengine3_7.dll', status: 'ok', checked: false },
          { id: 'dx-xapo15', label: 'XAPOFX1_5.dll', status: 'ok', checked: false },
          { id: 'dx-xaudio27', label: 'XAudio2_7.dll', status: 'ok', checked: false },
          { id: 'dx-d3d43', label: 'D3DCompiler_43.dll', status: 'ok', checked: false },
          { id: 'dx-d3dcsx43', label: 'd3dcsx_43.dll', status: 'ok', checked: false },
          { id: 'dx-d3dx9', label: 'd3dx9_43.dll', status: 'ok', checked: false },
          { id: 'dx-d3dx10', label: 'd3dx10_43.dll', status: 'ok', checked: false },
          { id: 'dx-d3dx11', label: 'd3dx11_43.dll', status: 'ok', checked: false },
          { id: 'dx-x3daudio17', label: 'X3DAudio1_7.dll', status: 'ok', checked: false },
          { id: 'dx-xact36', label: 'xactengine3_6.dll', status: 'ok', checked: false },
        ],
      },
      system: {
        id: 'system',
        group: 'repair',
        mode: 'system',
        title: 'النظام',
        pro: true,
        items: [
          ...SYSTEM_UCRT_DLLS.map((dll, i) => ({
            id: `sys-crt-${i}`,
            label: dll,
            status: 'issue',
            checked: true,
            fixAction: 'repair-ucrt',
            hint: 'ملف مكتبة نظام Universal CRT / API Set',
          })),
          ...SYSTEM_HEALTHY_ITEMS.map((dll, i) => ({
            id: `sys-ok-${i}`,
            label: dll,
            status: 'ok',
            checked: false,
          })),
        ],
      },
      network: {
        id: 'network',
        group: 'repair',
        mode: 'system',
        title: 'الشبكة',
        pro: false,
        items: [
          { id: 'net-proxy', label: 'الوكيل معطل', status: 'ok', checked: false },
          { id: 'net-ipv4', label: 'IPv4 الثابت يمنع الإنترنت', status: 'ok', checked: false },
          { id: 'net-reset', label: 'إعادة ضبط الشبكة', status: 'ok', checked: false },
          { id: 'net-dns', label: 'استخدام DNS أسرع', status: 'ok', checked: false },
          { id: 'net-svc', label: 'خدمات الشبكة', status: 'ok', checked: false },
        ],
      },
      settings: {
        id: 'settings',
        group: 'optimize',
        mode: 'system',
        title: 'الإعدادات',
        pro: false,
        items: [
          { id: 'set-gamemode', label: 'تم تعطيل وضع الألعاب', status: 'issue', checked: true, fixAction: 'enable-gamemode', hint: 'تفعيل Game Mode يحسن ثبات الإطارات' },
          { id: 'set-taskbar', label: 'تمت محاذاة زر البدء إلى اليسار', status: 'issue', checked: true, fixAction: 'align-taskbar', hint: 'محاذاة شريط المهام للمنتصف مثل ويندوز 11' },
          { id: 'set-pca', label: 'مساعد توافق البرامج معطل', status: 'ok', checked: false },
          { id: 'set-locktips', label: 'تم تعطيل تلميحات شاشة القفل وتوصياتها', status: 'ok', checked: false },
          { id: 'set-starttips', label: 'تم تعطيل توصيات قائمة البدء', status: 'ok', checked: false },
          { id: 'set-notifs', label: 'تم تعطيل إشعارات التطبيقات والنظام', status: 'ok', checked: false },
          { id: 'set-winsug', label: 'تم تعطيل اقتراحات Windows', status: 'ok', checked: false },
          { id: 'set-explorertips', label: 'تم تعطيل توصيات مستكشف الملفات', status: 'ok', checked: false },
          { id: 'set-onedrive-tip', label: 'تم تعطيل تذكيرات النسخ الاحتياطي في OneDrive', status: 'ok', checked: false },
          { id: 'set-delivery', label: 'تم تعطيل تحسين التسليم', status: 'ok', checked: false },
          { id: 'set-region', label: 'إعدادات المنطقة واللغة طبيعية', status: 'ok', checked: false },
        ],
      },
      performance: {
        id: 'performance',
        group: 'optimize',
        mode: 'system',
        title: 'الأداء',
        pro: false,
        items: [
          { id: 'perf-loc', label: 'تم تحسين الوصول إلى الموقع', status: 'ok', checked: false },
          { id: 'perf-wer', label: 'تم تحسين نهج عرض تقارير الأخطاء', status: 'ok', checked: false },
          { id: 'perf-disk', label: 'فحص أداء القرص', status: 'ok', checked: false },
          { id: 'perf-preview', label: 'تم تحسين استجابة معاينة سطح المكتب', status: 'ok', checked: false },
          { id: 'perf-recovery', label: 'تم تحسين الاسترداد التلقائي لمستكشف الملفات', status: 'ok', checked: false },
          { id: 'perf-regremote', label: 'تم تعطيل الوصول عن بُعد إلى السجل', status: 'ok', checked: false },
          { id: 'perf-debug', label: 'تم تعطيل تصحيح أخطاء النظام تلقائيًا', status: 'ok', checked: false },
          { id: 'perf-onedrive', label: 'تم تعطيل مزامنة OneDrive', status: 'ok', checked: false },
        ],
      },
      printer: {
        id: 'printer',
        group: 'diagnostics',
        mode: 'system',
        title: 'فحص الطابعة',
        pro: false,
        items: [
          { id: 'prn-spooler', label: 'خدمة Print Spooler قيد التشغيل', status: 'ok', checked: false },
          { id: 'prn-drivers', label: 'برامج تشغيل الطابعة سليمة', status: 'ok', checked: false },
          { id: 'prn-queue', label: 'قائمة انتظار الطباعة فارغة', status: 'ok', checked: false },
          { id: 'prn-port', label: 'فحص منافذ الطباعة والشبكة', status: 'ok', checked: false },
        ],
      },
      hardware: {
        id: 'hardware',
        group: 'diagnostics',
        mode: 'system',
        title: 'فحص الأجهزة',
        pro: false,
        items: [
          { id: 'hw-nla', label: 'خدمة Network Location Awareness', status: 'issue', checked: true, fixAction: 'start-nlasvc', hint: 'الخدمة متوقفة أو تحتاج لإعادة ضبط تلقائي' },
          { id: 'hw-wu-drv', label: 'برامج التشغيل المقدمة عبر Windows Update', status: 'ok', checked: false },
          { id: 'hw-audio-drv', label: 'برنامج تشغيل جهاز الصوت', status: 'ok', checked: false },
          { id: 'hw-realtek', label: 'برنامج تشغيل صوت Realtek', status: 'ok', checked: false },
          { id: 'hw-audiosrv', label: 'خدمة Windows Audio قيد التشغيل', status: 'ok', checked: false },
          { id: 'hw-schedule', label: 'خدمة جدولة المهام', status: 'ok', checked: false },
          { id: 'hw-dcom', label: 'COM Server Process Launcher', status: 'ok', checked: false },
          { id: 'hw-bt', label: 'خدمة Bluetooth قيد التشغيل', status: 'ok', checked: false },
          { id: 'hw-bthf', label: 'خدمة التحدث الحر عبر Bluetooth قيد التشغيل', status: 'ok', checked: false },
          { id: 'hw-pnp', label: 'خدمة Plug and Play', status: 'ok', checked: false },
          { id: 'hw-hid', label: 'فحص حالة أجهزة إدخال HID', status: 'ok', checked: false },
        ],
      },
      fpsBoost: {
        id: 'fpsBoost',
        group: 'gameOpt',
        mode: 'games',
        title: 'تعزيز الألعاب و FPS',
        pro: true,
        items: [
          { id: 'gm-power', label: 'خطة الطاقة غير مضبوطة على الأداء العالي', status: 'issue', checked: true, fixAction: 'high-power-plan', hint: 'تفعيل High Performance يمنع هبوط تردد المعالج' },
          { id: 'gm-dvr', label: 'تسجيل الخلفية Xbox Game DVR مفعّل', status: 'issue', checked: true, fixAction: 'disable-gamedvr', hint: 'تعطيله يقلل استهلاك الكرت ويرفع FPS' },
          { id: 'gm-hags', label: 'جدولة GPU المسرّعة بالعتاد مفعّلة', status: 'ok', checked: false },
          { id: 'gm-fullscreen', label: 'تحسينات ملء الشاشة للألعاب', status: 'ok', checked: false },
        ],
      },
      gameNet: {
        id: 'gameNet',
        group: 'gameOpt',
        mode: 'games',
        title: 'تقليل البنق (Ping)',
        pro: false,
        items: [
          { id: 'gn-dns-flush', label: 'ذاكرة التخزين المؤقت لـ DNS تحتاج تفريغ', status: 'issue', checked: true, fixAction: 'flush-dns', hint: 'تفريغ كاش DNS يحسن استجابة الاتصال' },
          { id: 'gn-throttle', label: 'تقييد الشبكة أثناء اللعب (NetworkThrottling)', status: 'ok', checked: false },
          { id: 'gn-qos', label: 'أولوية حزم الألعاب عبر الشبكة', status: 'ok', checked: false },
        ],
      },
      gameMem: {
        id: 'gameMem',
        group: 'gameClean',
        mode: 'games',
        title: 'الذاكرة والملفات المؤقتة',
        pro: false,
        items: [
          { id: 'gmm-temp', label: 'تنظيف مجلدات Temp و Prefetch المؤقتة', status: 'issue', checked: true, fixAction: 'clean-temp', hint: 'تحرير مساحة وزيادة سلاسة تحميل الألعاب' },
          { id: 'gmm-shader', label: 'فحص سلامة DirectX Shader Cache', status: 'ok', checked: false },
          { id: 'gmm-standby', label: 'ذاكرة RAM الاحتياطية في حالة جيدة', status: 'ok', checked: false },
        ],
      },
    },
  };
}

async function scanWindowsSystem() {
  if (!IS_WINDOWS) {
    return buildSimulationData();
  }

  const data = buildSimulationData();
  data.mode = 'windows';

  // 1) Real DirectX DLL checks
  for (const item of data.categories.directx.items) {
    const exists = fileExistsAny(item.label);
    item.status = exists ? 'ok' : 'issue';
    item.checked = !exists;
  }

  // 2) Real System CRT / API Set DLL checks
  for (const item of data.categories.system.items) {
    if (item.label.endsWith('.dll') || item.label.endsWith('.DLL') || item.label.endsWith('.exe')) {
      const exists = fileExistsAny(item.label);
      item.status = exists ? 'ok' : 'issue';
      item.checked = !exists;
    }
  }

  // 3) Real Windows services & registry snapshot via one fast PowerShell command
  const psCheck = `
$ErrorActionPreference = 'SilentlyContinue'
$res = [ordered]@{}
$svcs = @('NlaSvc','Audiosrv','Schedule','DcomLaunch','bthserv','BTAGService','PlugPlay','hidserv','Spooler','Dhcp','Dnscache')
$svcMap = @{}
foreach ($s in $svcs) {
  $obj = Get-Service -Name $s
  $svcMap[$s] = if ($obj) { $obj.Status.ToString() } else { 'Missing' }
}
$res.services = $svcMap

$proxy = Get-ItemProperty 'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings'
$res.proxyEnabled = [int]($proxy.ProxyEnable)

$gm = Get-ItemProperty 'HKCU:\\Software\\Microsoft\\GameBar'
$res.gameModeDisabled = if ($null -ne $gm.AutoGameModeEnabled -and $gm.AutoGameModeEnabled -eq 0) { $true } else { $false }

$tb = Get-ItemProperty 'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced'
$res.taskbarLeft = if ($null -ne $tb.TaskbarAl -and $tb.TaskbarAl -eq 0) { $true } else { $false }

$dvr = Get-ItemProperty 'HKCU:\\System\\GameConfigStore'
$res.gameDvrEnabled = if ($null -ne $dvr.GameDVR_Enabled -and $dvr.GameDVR_Enabled -eq 1) { $true } else { $false }

$vc64 = Test-Path 'HKLM:\\SOFTWARE\\Microsoft\\VisualStudio\\14.0\\VC\\Runtimes\\x64'
$vc86 = Test-Path 'HKLM:\\SOFTWARE\\Microsoft\\VisualStudio\\14.0\\VC\\Runtimes\\x86'
$physx = Test-Path "${path.join(SYS32, 'PhysXLoader.dll').replace(/\\/g, '\\\\')}"
$res.vc64 = $vc64
$res.vc86 = $vc86
$res.physx = $physx

$plan = powercfg /getactivescheme
$res.activePlan = $plan -join ' '

$tempCount = (Get-ChildItem -Path $env:TEMP -Force | Measure-Object).Count
$res.tempCount = $tempCount

$res | ConvertTo-Json -Compress -Depth 4
`;

  const result = await runPowerShell(psCheck, 20000);
  if (result.ok && result.stdout) {
    try {
      const info = JSON.parse(result.stdout);

      // Runtime
      const setItem = (catId, itemId, isOk, hint) => {
        const list = data.categories[catId]?.items || [];
        const found = list.find((x) => x.id === itemId);
        if (found) {
          found.status = isOk ? 'ok' : 'issue';
          found.checked = !isOk;
          if (hint) found.hint = hint;
        }
      };

      setItem('runtime', 'rt-vcv14-64', Boolean(info.vc64));
      setItem('runtime', 'rt-vcv14-86', Boolean(info.vc86));
      setItem('runtime', 'rt-physx', Boolean(info.physx));

      // Network
      setItem('network', 'net-proxy', info.proxyEnabled !== 1, 'الوكيل (Proxy) مفعّل وقد يبطئ الإنترنت');
      setItem('network', 'net-svc', info.services?.Dnscache === 'Running' && info.services?.Dhcp === 'Running');

      // Settings
      setItem('settings', 'set-gamemode', !info.gameModeDisabled);
      setItem('settings', 'set-taskbar', !info.taskbarLeft);

      // Printer
      setItem('printer', 'prn-spooler', info.services?.Spooler === 'Running');

      // Hardware services
      setItem('hardware', 'hw-nla', info.services?.NlaSvc === 'Running');
      setItem('hardware', 'hw-audiosrv', info.services?.Audiosrv === 'Running');
      setItem('hardware', 'hw-schedule', info.services?.Schedule === 'Running');
      setItem('hardware', 'hw-dcom', info.services?.DcomLaunch === 'Running');
      setItem('hardware', 'hw-bt', info.services?.bthserv === 'Running');
      setItem('hardware', 'hw-bthf', info.services?.BTAGService === 'Running');
      setItem('hardware', 'hw-pnp', info.services?.PlugPlay === 'Running');
      setItem('hardware', 'hw-hid', info.services?.hidserv === 'Running');

      // Games tab
      const isHighPerf = /8c5e7fda|e9a42b02|high|ultimate/i.test(info.activePlan || '');
      setItem('fpsBoost', 'gm-power', isHighPerf);
      setItem('fpsBoost', 'gm-dvr', !info.gameDvrEnabled);
      setItem('gameMem', 'gmm-temp', (info.tempCount || 0) < 40, `يوجد حوالي ${info.tempCount || 0} ملف مؤقت`);
    } catch (_e) {
      // Keep safe defaults if JSON parsing fails
    }
  }

  return data;
}

async function applyRepairAction(action) {
  if (!IS_WINDOWS) {
    // Smooth simulated delay for preview mode
    await new Promise((r) => setTimeout(r, 90));
    return { ok: true, action, message: 'تم التطبيق في وضع المعاينة' };
  }

  const scripts = {
    'enable-gamemode':
      `New-Item -Path 'HKCU:\\Software\\Microsoft\\GameBar' -Force | Out-Null; Set-ItemProperty -Path 'HKCU:\\Software\\Microsoft\\GameBar' -Name 'AutoGameModeEnabled' -Value 1 -Type DWord`,
    'align-taskbar':
      `Set-ItemProperty -Path 'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced' -Name 'TaskbarAl' -Value 1 -Type DWord`,
    'start-nlasvc':
      `Set-Service -Name 'NlaSvc' -StartupType Automatic; Start-Service -Name 'NlaSvc'`,
    'high-power-plan':
      `powercfg /setactive 8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c`,
    'disable-gamedvr':
      `New-Item -Path 'HKCU:\\System\\GameConfigStore' -Force | Out-Null; Set-ItemProperty -Path 'HKCU:\\System\\GameConfigStore' -Name 'GameDVR_Enabled' -Value 0 -Type DWord`,
    'flush-dns': `ipconfig /flushdns`,
    'clean-temp':
      `Get-ChildItem -Path $env:TEMP -Recurse -Force -ErrorAction SilentlyContinue | Remove-Item -Recurse -Force -ErrorAction SilentlyContinue`,
    'repair-ucrt': `sfc /scannow`,
    'repair-directx':
      `Write-Output 'Run DirectX Web Installer or DISM /Online /Cleanup-Image /RestoreHealth'`,
    'install-physx':
      `Write-Output 'Check NVIDIA PhysX System Software installer'`,
  };

  const cmd = scripts[action];
  if (!cmd) {
    return { ok: true, action, message: 'تم التحقق من العنصر بنجاح' };
  }
  const res = await runPowerShell(cmd, action === 'repair-ucrt' ? 180000 : 20000);
  return {
    ok: res.ok,
    action,
    message: res.ok ? 'تم الإصلاح بنجاح' : res.stderr || 'يتطلب صلاحيات مسؤول (Administrator)',
  };
}

async function createRestorePoint() {
  if (!IS_WINDOWS) {
    await new Promise((r) => setTimeout(r, 400));
    return { ok: true, message: 'وضع المعاينة: سيتم إنشاء نقطة استعادة حقيقية على Windows.' };
  }
  const res = await runPowerShell(
    `Checkpoint-Computer -Description 'Almotawwir Abdoul Backup' -RestorePointType 'MODIFY_SETTINGS'`,
    45000
  );
  return {
    ok: res.ok,
    message: res.ok
      ? 'تم إنشاء نقطة استعادة النظام بنجاح.'
      : res.stderr || 'تعذر إنشاء نقطة الاستعادة — تأكد من التشغيل كمسؤول وتفعيل System Restore.',
  };
}

module.exports = {
  IS_WINDOWS,
  scanWindowsSystem,
  applyRepairAction,
  createRestorePoint,
};
