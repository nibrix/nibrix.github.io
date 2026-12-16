/* Osta default data: industries, materials, templates. All sizes in cm, prices in EGP. */
(function (root) {
  'use strict';
  const INDUSTRIES = [
    { id: 'alu', name: 'ألوميتال', icon: '🪟', color: '#2f80b5' },
    { id: 'wood', name: 'نجارة', icon: '🪵', color: '#a86b32' },
    { id: 'iron', name: 'حدادة', icon: '⚒️', color: '#5b6470' },
    { id: 'glass', name: 'زجاج ومرايات', icon: '🔷', color: '#2aa198' },
    { id: 'other', name: 'صناعات أخرى', icon: '🧰', color: '#8e6bbf' }
  ];

  const M = (id, o) => Object.assign({ id, stock: 0 }, o);
  const MATERIALS = [
    // ألوميتال
    M('alu_frame', { ind: 'alu', kind: 'bar', name: 'قطاع حلق جرار', length: 600, price: 0, priceMode: 'bar' }),
    M('alu_sash', { ind: 'alu', kind: 'bar', name: 'قطاع ضلفة جرار', length: 600, price: 0, priceMode: 'bar' }),
    M('alu_hframe', { ind: 'alu', kind: 'bar', name: 'قطاع حلق مفصلي', length: 600, price: 0, priceMode: 'bar' }),
    M('alu_hsash', { ind: 'alu', kind: 'bar', name: 'قطاع ضلفة مفصلي', length: 600, price: 0, priceMode: 'bar' }),
    M('alu_bead', { ind: 'alu', kind: 'bar', name: 'كلبس زجاج', length: 600, price: 0, priceMode: 'bar' }),
    M('alu_net', { ind: 'alu', kind: 'bar', name: 'قطاع سلك', length: 600, price: 0, priceMode: 'bar' }),
    M('alu_wheel', { ind: 'alu', kind: 'acc', name: 'عجل جرار', unit: 'قطعة', price: 0 }),
    M('alu_lock', { ind: 'alu', kind: 'acc', name: 'كالون / سوستة', unit: 'قطعة', price: 0 }),
    M('alu_hinge', { ind: 'alu', kind: 'acc', name: 'مفصلة ألوميتال', unit: 'قطعة', price: 0 }),
    M('alu_handle', { ind: 'alu', kind: 'acc', name: 'أوكرة / مقبض', unit: 'قطعة', price: 0 }),
    M('alu_rubber', { ind: 'alu', kind: 'acc', name: 'كاوتش', unit: 'متر', price: 0 }),
    M('alu_brush', { ind: 'alu', kind: 'acc', name: 'فرشة', unit: 'متر', price: 0 }),
    M('alu_corner', { ind: 'alu', kind: 'acc', name: 'زاوية تجميع', unit: 'قطعة', price: 0 }),
    M('alu_screw', { ind: 'alu', kind: 'acc', name: 'مسامير وسيليكون', unit: 'قطعة', price: 0 }),
    // نجارة
    M('wd_mdf18', { ind: 'wood', kind: 'sheet', name: 'لوح MDF 18 مم', w: 244, h: 122, price: 0, priceMode: 'sheet', grain: false }),
    M('wd_hdf3', { ind: 'wood', kind: 'sheet', name: 'لوح HDF ضهر 3 مم', w: 244, h: 122, price: 0, priceMode: 'sheet', grain: false }),
    M('wd_ply', { ind: 'wood', kind: 'sheet', name: 'لوح كونتر 18 مم', w: 244, h: 122, price: 0, priceMode: 'sheet', grain: true }),
    M('wd_edge', { ind: 'wood', kind: 'acc', name: 'شريط حرف (PVC)', unit: 'متر', price: 0 }),
    M('wd_hinge', { ind: 'wood', kind: 'acc', name: 'مفصلة مطابخ', unit: 'قطعة', price: 0 }),
    M('wd_handle', { ind: 'wood', kind: 'acc', name: 'مقبض', unit: 'قطعة', price: 0 }),
    M('wd_leg', { ind: 'wood', kind: 'acc', name: 'رجل بلاستيك', unit: 'قطعة', price: 0 }),
    M('wd_rail', { ind: 'wood', kind: 'acc', name: 'مجرى درج (جوز)', unit: 'جوز', price: 0 }),
    M('wd_screw', { ind: 'wood', kind: 'acc', name: 'مسامير وكونفرمات', unit: 'قطعة', price: 0 }),
    // حدادة
    M('ir_angle', { ind: 'iron', kind: 'bar', name: 'زاوية 4 سم', length: 600, price: 0, priceMode: 'bar' }),
    M('ir_tube40', { ind: 'iron', kind: 'bar', name: 'ماسورة 4×4 سم', length: 600, price: 0, priceMode: 'bar' }),
    M('ir_tube20', { ind: 'iron', kind: 'bar', name: 'ماسورة 2×2 سم', length: 600, price: 0, priceMode: 'bar' }),
    M('ir_sq12', { ind: 'iron', kind: 'bar', name: 'حديد مربع 12 مم', length: 600, price: 0, priceMode: 'bar' }),
    M('ir_sheet', { ind: 'iron', kind: 'sheet', name: 'لوح صاج 1.5 مم', w: 200, h: 100, price: 0, priceMode: 'sheet', grain: false }),
    M('ir_hinge', { ind: 'iron', kind: 'acc', name: 'مفصلة حديد (بلية)', unit: 'قطعة', price: 0 }),
    M('ir_lock', { ind: 'iron', kind: 'acc', name: 'كالون باب', unit: 'قطعة', price: 0 }),
    M('ir_paint', { ind: 'iron', kind: 'acc', name: 'دهان + سلاقون', unit: 'كيلو', price: 0 }),
    M('ir_rod', { ind: 'iron', kind: 'acc', name: 'سلك لحام', unit: 'كيلو', price: 0 }),
    // زجاج
    M('gl_6', { ind: 'glass', kind: 'sheet', name: 'زجاج شفاف 6 مم', w: 321, h: 225, price: 0, priceMode: 'm2', grain: false }),
    M('gl_sec10', { ind: 'glass', kind: 'sheet', name: 'سيكوريت 10 مم', w: 321, h: 225, price: 0, priceMode: 'm2', grain: false }),
    M('gl_mirror', { ind: 'glass', kind: 'sheet', name: 'مراية 4 مم', w: 321, h: 225, price: 0, priceMode: 'm2', grain: false }),
    M('gl_hinge', { ind: 'glass', kind: 'acc', name: 'مفصلة سيكوريت', unit: 'قطعة', price: 0 }),
    M('gl_handle', { ind: 'glass', kind: 'acc', name: 'مقبض سيكوريت', unit: 'قطعة', price: 0 }),
    M('gl_lock', { ind: 'glass', kind: 'acc', name: 'كالون سيكوريت', unit: 'قطعة', price: 0 }),
    M('gl_clip', { ind: 'glass', kind: 'acc', name: 'كلبس / فيشر', unit: 'قطعة', price: 0 }),
    M('gl_silicon', { ind: 'glass', kind: 'acc', name: 'سيليكون', unit: 'أنبوبة', price: 0 }),
    M('gl_edge', { ind: 'glass', kind: 'acc', name: 'شطف وتجليخ حرف', unit: 'متر', price: 0 })
  ];


  // ---- Smart workshop (generic aluminium systems; values are approximate and meant to be edited per catalog) ----
  const SM = (id, o) => M(id, Object.assign({ ind: 'alu', kind: 'bar', length: 600, price: 0, priceMode: 'bar' }, o));
  MATERIALS.push(
    SM('sx_frame', { name: 'حلق منزلق', code: 'S-100', weight: 1.05 }),
    SM('sx_frame_bar', { name: 'حلق منزلق ببار', code: 'S-101', weight: 1.30 }),
    SM('sx_sash', { name: 'ضلفة منزلق', code: 'S-200', weight: 0.85 }),
    SM('sx_net', { name: 'ضلفة سلك', code: 'S-300', weight: 0.45 }),
    SM('sx_transom', { name: 'قطاع وسط (عرضي ثابت)', code: 'S-400', weight: 0.95 }),
    SM('hx_frame', { name: 'حلق مفصلي', code: 'H-100', weight: 1.10 }),
    SM('hx_frame_bar', { name: 'حلق مفصلي ببار', code: 'H-101', weight: 1.35 }),
    SM('hx_sash', { name: 'ضلفة مفصلي', code: 'H-200', weight: 1.00 }),
    SM('hx_mull', { name: 'قائم وسط (T)', code: 'H-300', weight: 1.05 }),
    SM('hx_bead', { name: 'كلبس زجاج', code: 'H-400', weight: 0.25 }),
    SM('dx_frame', { name: 'حلق باب', code: 'D-100', weight: 1.40 }),
    SM('dx_sash', { name: 'ضلفة باب', code: 'D-200', weight: 1.60 }),
    SM('dx_rail', { name: 'عارضة باب', code: 'D-300', weight: 1.20 }),
    SM('fx_frame', { name: 'حلق ثابت', code: 'F-100', weight: 0.95 }),
    M('sx_wheel', { ind: 'alu', kind: 'acc', name: 'طقم عجل', unit: 'طقم', price: 0 }),
    M('sx_lock', { ind: 'alu', kind: 'acc', name: 'سكاكة', unit: 'قطعة', price: 0 }),
    M('sx_guide', { ind: 'alu', kind: 'acc', name: 'دليل ومانع ارتجاج', unit: 'طقم', price: 0 }),
    M('sx_netkit', { ind: 'alu', kind: 'acc', name: 'طقم تجميع سلك', unit: 'طقم', price: 0 }),
    M('sx_mesh', { ind: 'alu', kind: 'acc', name: 'سلك ناموسية', unit: 'م²', price: 0 }),
    M('sx_rub_net', { ind: 'alu', kind: 'acc', name: 'كاوتش سلك', unit: 'متر', price: 0 }),
    M('sx_rub_glass', { ind: 'alu', kind: 'acc', name: 'كاوتش زجاج', unit: 'متر', price: 0 }),
    M('sx_rub_bar', { ind: 'alu', kind: 'acc', name: 'كاوتش بار', unit: 'متر', price: 0 }),
    M('sx_spacer', { ind: 'alu', kind: 'acc', name: 'سبيسر زجاج دبل', unit: 'متر', price: 0 }),
    M('hx_handle', { ind: 'alu', kind: 'acc', name: 'أوكرة مفصلي / قلاب', unit: 'قطعة', price: 0 }),
    M('hx_hinge', { ind: 'alu', kind: 'acc', name: 'مفصلة', unit: 'قطعة', price: 0 }),
    M('hx_espag', { ind: 'alu', kind: 'acc', name: 'كريمون / سكاكة مفصلي', unit: 'قطعة', price: 0 }),
    M('dx_lock', { ind: 'alu', kind: 'acc', name: 'كالون باب', unit: 'قطعة', price: 0 }),
    M('dx_handle', { ind: 'alu', kind: 'acc', name: 'أوكرة باب', unit: 'طقم', price: 0 }),
    M('dx_panel', { ind: 'alu', kind: 'sheet', name: 'حشو ساندوتش بانل', w: 300, h: 120, price: 0, priceMode: 'm2', grain: false }),
    M('gl_6f', { ind: 'alu', kind: 'sheet', name: 'زجاج 6 مم (شبابيك)', w: 321, h: 225, price: 0, priceMode: 'm2', grain: false })
  );

  // ---- Brand: Sherif Ali Hassan / Machines & Aluminium Center (MAC) — codes & weights from the 2022 general catalogue ----
  const MB = (id, code, name, weight) => M(id, { ind: 'alu', kind: 'bar', name, code, weight, length: 600, price: 0, priceMode: 'bar', brand: 'mac' });
  const MA = (id, code, name, unit) => M(id, { ind: 'alu', kind: 'acc', name, code, unit: unit || 'قطعة', price: 0, brand: 'mac' });
  MATERIALS.push(
    MB('mac_n55_fr2', '2 055 1300', 'نانو 55 — حلق 2 سكة', 0.782),
    MB('mac_n55_fr2b3', '2 055 1336', 'نانو 55 — حلق 2 سكة ببار 3 سم', 0.926),
    MB('mac_n55_fr2b5', '2 055 1356', 'نانو 55 — حلق 2 سكة ببار 5 سم', 1.035),
    MB('mac_n55_fr3', '2 055 1910', 'نانو 55 — حلق 3 سكة', 1.758),
    MB('mac_n55_sash', '2 055 4210', 'نانو 55 — ضلفة', 0.606),
    MB('mac_n55_intl', '2 055 4416', 'نانو 55 — ضلفة تقابل (شبك)', 0.742),
    MB('mac_n55_net', '2 055 5210', 'نانو 55 — ضلفة سلك', 0.625),
    MA('mac_w2550', '20 2550 0', 'عجل 20 2550'), MA('mac_w2640', '20 2640 0', 'عجل 20 2640'), MA('mac_w2650', '20 2650 0', 'عجل 20 2650'),
    MA('mac_w2840', '20 2840 0', 'عجل 20 2840'), MA('mac_w2920', '20 2920 0', 'عجل 20 2920'), MA('mac_w2990', '20 2990 0', 'عجل 20 2990'),
    MA('mac_lk_cobra1', '42 3480 0', 'سكاكة كوبرا 1'), MA('mac_lk_cobra2', '42 3482 0', 'سكاكة كوبرا 2'), MA('mac_lk_cobra3', '42 3484 0', 'سكاكة كوبرا 3'), MA('mac_lk_cobra4', '42 3486 0', 'سكاكة كوبرا 4'),
    MA('mac_lk_rashid', '42 3470 0', 'سكاكة رشيد'), MA('mac_lk_atlas', '42 1170 0', 'سكاكة أطلس'), MA('mac_lk_atlass', '42 1190 0', 'سكاكة أطلس صغير'), MA('mac_lk_lotus', '42 1150 0', 'سكاكة لوتس'),
    MA('mac_lk_nubia', '42 3440 0', 'سكاكة نوبيا'), MA('mac_lk_siwa', '42 3400 0', 'سكاكة سيوة'), MA('mac_lk_taba', '42 2230 0', 'سكاكة طابا'), MA('mac_lk_tiba', '42 2250 0', 'سكاكة طيبة'), MA('mac_lk_mina', '42 2420 0', 'سكاكة مينا'),
    MA('mac_lt_canaria', '34 2400 0', 'مقبض عصفورة كناريا'), MA('mac_lt_dove', '34 2450 1', 'مقبض عصفورة دووف'), MA('mac_lt_luna', '34 2460 1', 'مقبض عصفورة لونا'), MA('mac_lt_swift', '34 2470 1', 'مقبض عصفورة سويفت'), MA('mac_lt_corona', '34 2480 1', 'مقبض عصفورة كورونا'),
    MA('mac_cap_n55', '64 1055 0', 'طبة تقابل 4 ضلفة (نظام نانو)'),
    MA('mac_dust', '22 1550 0', 'مانع أتربة'),
    MA('mac_net_kit', 'KIT 20201', 'طقم تجميع ضلفة سلك', 'طقم'), MA('mac_net_wheel', '72 1202 0', 'عجلة سلك مفرد'), MA('mac_net_pull', '72 1451 0', 'مقبض سلك جنب غاطس')
  );

  // door profiles: [id, name, face width cm, kg/m, cross-section path in a 120×50 box]
  const KDOORS = [
    ['k_door_flat', 'ضبل عدل', 2, 0.75, 'M14 18 H26 V22 H22 V26 H102 V22 H98 V18 H108 V40 H96 V36 H100 V30 H26 V40 H14 Z'],
    ['k_door_round', 'ضبل دوران', 2, 0.80, 'M30 14 H44 V20 H34 Q24 20 24 30 Q24 40 34 40 H104 V24 H96 V20 H108 V44 H34 Q18 44 18 30 Q18 14 30 14 Z'],
    ['k_door_3d', 'درفة 3D', 3, 0.90, 'M12 26 L40 16 L44 8 H58 V16 H48 L46 22 H110 V42 H98 V38 H104 V28 H18 V42 H12 Z'],
    ['k_door_h1', 'درفة H1', 2.5, 0.80, 'M10 18 H30 V22 H64 L96 30 H112 V36 H100 V38 H10 Z'],
    ['k_door_classic', 'كلاسيك', 3, 0.85, 'M10 14 H40 V20 H86 V14 H112 V40 H86 V34 H96 V26 H80 V40 H16 V36 H10 Z'],
    ['k_door_neo', 'نيوكلاسيك', 3, 0.85, 'M12 28 Q14 20 36 18 H70 L86 26 H106 V34 H100 V40 H12 Z'],
    ['k_door_star', 'استار', 3.5, 0.95, 'M14 40 V22 Q22 10 40 14 Q52 18 62 16 Q74 12 82 22 L96 24 V40 H86 V32 H24 V40 Z'],
    ['k_door_8', '8 سم', 8, 1.30, 'M8 14 H22 L30 24 Q38 30 46 22 L54 16 H100 Q108 16 108 24 V34 H96 V40 H8 V30 L16 24 Z'],
    ['k_door_dawran', 'دوران', 3, 0.90, 'M10 26 Q12 18 30 16 Q60 12 92 18 L104 18 V30 H112 V40 H10 Z'],
    ['k_door_shabah', 'شبح', 3, 0.85, 'M12 40 V28 Q14 18 30 18 H80 L96 26 H108 V34 H100 V40 Z'],
    ['k_door_suri', 'سوري', 3.5, 1.00, 'M12 40 V26 H34 Q44 14 60 12 Q72 14 76 24 H90 V40 H82 V32 H20 V40 Z'],
    ['k_door_4', '4 سم', 4, 1.10, 'M14 40 V22 H40 L60 12 Q74 8 80 18 V30 H66 V40 Z']
  ];
  // ---- Aluminium kitchens (approximate weights; edit per supplier) ----
  MATERIALS.push(
    M('k_tube25', { ind: 'alu', kind: 'bar', name: 'علبة ألومنيوم 2.5×2.5', length: 600, weight: 0.42, price: 0, priceMode: 'bar' }),
    M('k_tube30', { ind: 'alu', kind: 'bar', name: 'علبة ألومنيوم 3×3', length: 600, weight: 0.55, price: 0, priceMode: 'bar' }),
    M('k_tube40', { ind: 'alu', kind: 'bar', name: 'علبة ألومنيوم 4×4', length: 600, weight: 0.80, price: 0, priceMode: 'bar' }),
    M('k_door_flat', { ind: 'alu', kind: 'bar', name: 'قطاع درفة ضبل عدل', length: 600, weight: 0.75, price: 0, priceMode: 'bar' }),
    M('k_door_round', { ind: 'alu', kind: 'bar', name: 'قطاع درفة ضبل دوران', length: 600, weight: 0.80, price: 0, priceMode: 'bar' }),
    M('k_door_3d', { ind: 'alu', kind: 'bar', name: 'قطاع درفة 3D', length: 600, weight: 0.90, price: 0, priceMode: 'bar' }),
    ...KDOORS.slice(3).map(x => M(x[0], { ind: 'alu', kind: 'bar', name: 'قطاع درفة ' + x[1], length: 600, weight: x[3], price: 0, priceMode: 'bar' })),
    M('k_hbar', { ind: 'alu', kind: 'bar', name: 'قطاع مقبض بيلت إن', length: 600, weight: 0.6, price: 0, priceMode: 'bar' }),
    M('k_glass4', { ind: 'alu', kind: 'sheet', name: 'زجاج 4 مم شفاف 321×225', w: 321, h: 225, price: 0, priceMode: 'm2', grain: false }),
    M('k_cargo', { ind: 'alu', kind: 'acc', name: 'كارجو سحب (سلة)', unit: 'قطعة', price: 0 }),
    M('k_rack', { ind: 'alu', kind: 'acc', name: 'مصفاية أطباق', unit: 'قطعة', price: 0 }),
    M('k_bracket', { ind: 'alu', kind: 'acc', name: 'كابولي رف', unit: 'قطعة', price: 0 }),
    M('k_basket', { ind: 'alu', kind: 'acc', name: 'سبت بامبو / سلة درج', unit: 'قطعة', price: 0 }),
    M('k_slide', { ind: 'alu', kind: 'acc', name: 'مجرى درف جرار (طقم)', unit: 'طقم', price: 0 }),
    M('k_cmech', { ind: 'alu', kind: 'acc', name: 'ميكانيزم ركنة (اختياري)', unit: 'قطعة', price: 0 }),
    M('k_hpl', { ind: 'alu', kind: 'sheet', name: 'لوح HPL / كونتر 280×130', w: 280, h: 130, price: 0, priceMode: 'sheet', grain: false }),
    M('k_acr', { ind: 'alu', kind: 'sheet', name: 'لوح أكريليك 280×130', w: 280, h: 130, price: 0, priceMode: 'sheet', grain: false }),
    M('k_flat18', { ind: 'alu', kind: 'sheet', name: 'لوح مسطح 18 مم 244×122', w: 244, h: 122, price: 0, priceMode: 'sheet', grain: false }),
    M('k_back', { ind: 'alu', kind: 'sheet', name: 'لوح ضهر HDF 3 مم 244×122', w: 244, h: 122, price: 0, priceMode: 'sheet', grain: false }),
    M('k_fib2', { ind: 'alu', kind: 'sheet', name: 'لوح فايبر 2 مم 244×122', w: 244, h: 122, price: 0, priceMode: 'sheet', grain: false }),
    M('k_fib4', { ind: 'alu', kind: 'sheet', name: 'لوح فايبر 4 مم 244×122', w: 244, h: 122, price: 0, priceMode: 'sheet', grain: false }),
    M('k_clad2', { ind: 'alu', kind: 'sheet', name: 'لوح كلادينج 2 مم 244×122', w: 244, h: 122, price: 0, priceMode: 'sheet', grain: false }),
    M('k_clad4', { ind: 'alu', kind: 'sheet', name: 'لوح كلادينج 4 مم 244×122', w: 244, h: 122, price: 0, priceMode: 'sheet', grain: false }),
    M('k_uv', { ind: 'alu', kind: 'sheet', name: 'لوح UV هاي جلوس 18 مم 244×122', w: 244, h: 122, price: 0, priceMode: 'sheet', grain: false }),
    M('k_hinge', { ind: 'alu', kind: 'acc', name: 'مفصلة مطابخ', unit: 'قطعة', price: 0 }),
    M('k_flap', { ind: 'alu', kind: 'acc', name: 'مكبس / ذراع قلاب', unit: 'قطعة', price: 0 }),
    M('k_handle', { ind: 'alu', kind: 'acc', name: 'مقبض مطبخ', unit: 'قطعة', price: 0 }),
    M('k_rail', { ind: 'alu', kind: 'acc', name: 'مجرى درج (جوز)', unit: 'جوز', price: 0 }),
    M('k_leg', { ind: 'alu', kind: 'acc', name: 'رجل وحدة سفلي', unit: 'قطعة', price: 0 }),
    M('k_hanger', { ind: 'alu', kind: 'acc', name: 'علاقة وحدة علوي', unit: 'قطعة', price: 0 }),
    M('k_conn', { ind: 'alu', kind: 'acc', name: 'ركنة تجميع علبة', unit: 'قطعة', price: 0 }),
    M('k_screw', { ind: 'alu', kind: 'acc', name: 'كونفرمات ومسامير', unit: 'قطعة', price: 0 }),
    M('k_pin', { ind: 'alu', kind: 'acc', name: 'كرسي رف', unit: 'قطعة', price: 0 }),
    M('k_drub', { ind: 'alu', kind: 'acc', name: 'كاوتش درفة', unit: 'متر', price: 0 })
  );

  const T = (id, o) => Object.assign({ id, derived: [], parts: [], accs: [], labor: '0' }, o);
  const WH = (w, h) => [{ k: 'W', label: 'العرض', def: w }, { k: 'H', label: 'الارتفاع', def: h }];
  const TEMPLATES = [
    // ---- ألوميتال ----
    T('alu_slide2', {
      ind: 'alu', name: 'شباك جرار ضلفتين', icon: '🪟', inputs: WH(120, 120),
      derived: [{ k: 'SW', f: '(W-5)/2+3' }, { k: 'SH', f: 'H-5' }],
      parts: [
        { name: 'حلق عرضي', mat: 'alu_frame', qty: '2', len: 'W', angle: '45°' },
        { name: 'حلق جانبي', mat: 'alu_frame', qty: '2', len: 'H', angle: '45°' },
        { name: 'ضلفة رأسي', mat: 'alu_sash', qty: '4', len: 'SH', angle: '45°' },
        { name: 'ضلفة عرضي', mat: 'alu_sash', qty: '4', len: 'SW', angle: '45°' },
        { name: 'زجاج الضلفة', mat: 'gl_6', qty: '2', w: 'SW-8', h: 'SH-8' }
      ],
      accs: [{ mat: 'alu_wheel', qty: '4' }, { mat: 'alu_lock', qty: '1' }, { mat: 'alu_handle', qty: '2' }, { mat: 'alu_corner', qty: '12' }, { mat: 'alu_rubber', qty: 'round(4*(SW+SH)/100,1)' }, { mat: 'alu_brush', qty: 'round(4*SH/100,1)' }],
      labor: 'A*150'
    }),
    T('alu_slide3', {
      ind: 'alu', name: 'شباك جرار 3 ضلف', icon: '🪟', inputs: WH(180, 120),
      derived: [{ k: 'SW', f: '(W-5)/3+3' }, { k: 'SH', f: 'H-5' }],
      parts: [
        { name: 'حلق عرضي', mat: 'alu_frame', qty: '2', len: 'W', angle: '45°' },
        { name: 'حلق جانبي', mat: 'alu_frame', qty: '2', len: 'H', angle: '45°' },
        { name: 'ضلفة رأسي', mat: 'alu_sash', qty: '6', len: 'SH', angle: '45°' },
        { name: 'ضلفة عرضي', mat: 'alu_sash', qty: '6', len: 'SW', angle: '45°' },
        { name: 'زجاج الضلفة', mat: 'gl_6', qty: '3', w: 'SW-8', h: 'SH-8' }
      ],
      accs: [{ mat: 'alu_wheel', qty: '6' }, { mat: 'alu_lock', qty: '2' }, { mat: 'alu_handle', qty: '3' }, { mat: 'alu_corner', qty: '16' }, { mat: 'alu_rubber', qty: 'round(6*(SW+SH)/100,1)' }, { mat: 'alu_brush', qty: 'round(6*SH/100,1)' }],
      labor: 'A*150'
    }),
    T('alu_hinged', {
      ind: 'alu', name: 'شباك مفصلي', icon: '🪟', inputs: WH(60, 120).concat([{ k: 'N', label: 'عدد الضلف', def: 1 }]),
      derived: [{ k: 'SW', f: '(W-4)/N' }, { k: 'SH', f: 'H-4' }],
      parts: [
        { name: 'حلق عرضي', mat: 'alu_hframe', qty: '2', len: 'W', angle: '45°' },
        { name: 'حلق جانبي', mat: 'alu_hframe', qty: '2', len: 'H', angle: '45°' },
        { name: 'ضلفة رأسي', mat: 'alu_hsash', qty: '2*N', len: 'SH', angle: '45°' },
        { name: 'ضلفة عرضي', mat: 'alu_hsash', qty: '2*N', len: 'SW', angle: '45°' },
        { name: 'كلبس', mat: 'alu_bead', qty: '2*N', len: 'SH-10', angle: '90°' },
        { name: 'كلبس', mat: 'alu_bead', qty: '2*N', len: 'SW-10', angle: '90°' },
        { name: 'زجاج', mat: 'gl_6', qty: 'N', w: 'SW-11', h: 'SH-11' }
      ],
      accs: [{ mat: 'alu_hinge', qty: '2*N' }, { mat: 'alu_handle', qty: 'N' }, { mat: 'alu_corner', qty: '4+4*N' }, { mat: 'alu_rubber', qty: 'round(N*2*(SW+SH)/100,1)' }],
      labor: 'A*170'
    }),
    T('alu_door', {
      ind: 'alu', name: 'باب ألوميتال مفصلي', icon: '🚪', inputs: WH(90, 210),
      derived: [{ k: 'SW', f: 'W-6' }, { k: 'SH', f: 'H-3' }],
      parts: [
        { name: 'حلق جانبي', mat: 'alu_hframe', qty: '2', len: 'H', angle: '45°' },
        { name: 'حلق علوي', mat: 'alu_hframe', qty: '1', len: 'W', angle: '45°' },
        { name: 'ضلفة رأسي', mat: 'alu_hsash', qty: '2', len: 'SH', angle: '45°' },
        { name: 'ضلفة عرضي (فوق/تحت/وسط)', mat: 'alu_hsash', qty: '3', len: 'SW', angle: '90°' },
        { name: 'حشو زجاج', mat: 'gl_6', qty: '2', w: 'SW-14', h: '(SH-15)/2' }
      ],
      accs: [{ mat: 'alu_hinge', qty: '3' }, { mat: 'alu_lock', qty: '1' }, { mat: 'alu_handle', qty: '1' }, { mat: 'alu_corner', qty: '8' }, { mat: 'alu_rubber', qty: 'round(2*(2*SW+SH)/100,1)' }],
      labor: 'A*200'
    }),
    T('alu_net', {
      ind: 'alu', name: 'ضلفة سلك', icon: '🕸️', inputs: WH(60, 115),
      parts: [
        { name: 'سلك رأسي', mat: 'alu_net', qty: '2', len: 'H', angle: '45°' },
        { name: 'سلك عرضي', mat: 'alu_net', qty: '2', len: 'W', angle: '45°' }
      ],
      accs: [{ mat: 'alu_corner', qty: '4' }], labor: 'A*80'
    }),
    // ---- نجارة ----
    T('wd_base', {
      ind: 'wood', name: 'وحدة مطبخ سفلية', icon: '🗄️',
      inputs: [{ k: 'W', label: 'العرض', def: 60 }, { k: 'H', label: 'الارتفاع', def: 72 }, { k: 'D', label: 'العمق', def: 56 }, { k: 'T', label: 'تخانة اللوح', def: 1.8 }],
      derived: [{ k: 'N', f: 'if(W>60,2,1)' }, { k: 'IW', f: 'W-2*T' }],
      parts: [
        { name: 'جنب', mat: 'wd_mdf18', qty: '2', w: 'D', h: 'H' },
        { name: 'أرضية', mat: 'wd_mdf18', qty: '1', w: 'IW', h: 'D' },
        { name: 'مرابط علوية', mat: 'wd_mdf18', qty: '2', w: 'IW', h: '10' },
        { name: 'رف', mat: 'wd_mdf18', qty: '1', w: 'IW', h: 'D-2' },
        { name: 'ضلفة', mat: 'wd_mdf18', qty: 'N', w: '(W-0.4)/N-0.2', h: 'H-0.3' },
        { name: 'ضهر', mat: 'wd_hdf3', qty: '1', w: 'W-0.4', h: 'H-0.4' }
      ],
      accs: [{ mat: 'wd_hinge', qty: '2*N' }, { mat: 'wd_handle', qty: 'N' }, { mat: 'wd_leg', qty: '4' }, { mat: 'wd_screw', qty: '20' }, { mat: 'wd_edge', qty: 'round((2*(D+H)+2*IW+N*2*(W/N+H))/100,1)' }],
      labor: 'W/100*600'
    }),
    T('wd_wall', {
      ind: 'wood', name: 'وحدة مطبخ علوية', icon: '🗄️',
      inputs: [{ k: 'W', label: 'العرض', def: 60 }, { k: 'H', label: 'الارتفاع', def: 70 }, { k: 'D', label: 'العمق', def: 33 }, { k: 'T', label: 'تخانة اللوح', def: 1.8 }],
      derived: [{ k: 'N', f: 'if(W>60,2,1)' }, { k: 'IW', f: 'W-2*T' }],
      parts: [
        { name: 'جنب', mat: 'wd_mdf18', qty: '2', w: 'D', h: 'H' },
        { name: 'سقف وأرضية', mat: 'wd_mdf18', qty: '2', w: 'IW', h: 'D' },
        { name: 'رف', mat: 'wd_mdf18', qty: '1', w: 'IW', h: 'D-2' },
        { name: 'ضلفة', mat: 'wd_mdf18', qty: 'N', w: '(W-0.4)/N-0.2', h: 'H-0.3' },
        { name: 'ضهر', mat: 'wd_hdf3', qty: '1', w: 'W-0.4', h: 'H-0.4' }
      ],
      accs: [{ mat: 'wd_hinge', qty: '2*N' }, { mat: 'wd_handle', qty: 'N' }, { mat: 'wd_screw', qty: '16' }, { mat: 'wd_edge', qty: 'round((2*(D+H)+2*IW+N*2*(W/N+H))/100,1)' }],
      labor: 'W/100*500'
    }),
    T('wd_drawers', {
      ind: 'wood', name: 'وحدة أدراج', icon: '🗃️',
      inputs: [{ k: 'W', label: 'العرض', def: 45 }, { k: 'H', label: 'الارتفاع', def: 72 }, { k: 'D', label: 'العمق', def: 56 }, { k: 'N', label: 'عدد الأدراج', def: 3 }, { k: 'T', label: 'تخانة اللوح', def: 1.8 }],
      derived: [{ k: 'IW', f: 'W-2*T' }, { k: 'DH', f: '(H-0.3)/N-0.3' }],
      parts: [
        { name: 'جنب', mat: 'wd_mdf18', qty: '2', w: 'D', h: 'H' },
        { name: 'أرضية', mat: 'wd_mdf18', qty: '1', w: 'IW', h: 'D' },
        { name: 'وش درج', mat: 'wd_mdf18', qty: 'N', w: 'W-0.4', h: 'DH' },
        { name: 'جنب درج', mat: 'wd_mdf18', qty: '2*N', w: 'D-5', h: 'DH-5' },
        { name: 'قدام/ورا درج', mat: 'wd_mdf18', qty: '2*N', w: 'IW-2.6-2*T', h: 'DH-5' },
        { name: 'قاع درج', mat: 'wd_hdf3', qty: 'N', w: 'IW-2.6', h: 'D-5' },
        { name: 'ضهر', mat: 'wd_hdf3', qty: '1', w: 'W-0.4', h: 'H-0.4' }
      ],
      accs: [{ mat: 'wd_rail', qty: 'N' }, { mat: 'wd_handle', qty: 'N' }, { mat: 'wd_leg', qty: '4' }, { mat: 'wd_screw', qty: '12+8*N' }],
      labor: 'N*250'
    }),
    T('wd_wardrobe', {
      ind: 'wood', name: 'دولاب', icon: '🚪',
      inputs: [{ k: 'W', label: 'العرض', def: 120 }, { k: 'H', label: 'الارتفاع', def: 220 }, { k: 'D', label: 'العمق', def: 58 }, { k: 'S', label: 'عدد الرفوف', def: 3 }, { k: 'T', label: 'تخانة اللوح', def: 1.8 }],
      derived: [{ k: 'N', f: 'max(1,ceil(W/50))' }, { k: 'IW', f: 'W-2*T' }],
      parts: [
        { name: 'جنب', mat: 'wd_mdf18', qty: '2', w: 'D', h: 'H' },
        { name: 'سقف وأرضية', mat: 'wd_mdf18', qty: '2', w: 'IW', h: 'D' },
        { name: 'رف', mat: 'wd_mdf18', qty: 'S', w: 'IW', h: 'D-2' },
        { name: 'ضلفة', mat: 'wd_mdf18', qty: 'N', w: '(W-0.4)/N-0.2', h: 'H-0.3' },
        { name: 'ضهر', mat: 'wd_hdf3', qty: 'ceil(H/240)', w: 'W-0.4', h: 'min(H-0.4,240)' }
      ],
      accs: [{ mat: 'wd_hinge', qty: 'N*if(H>180,4,3)' }, { mat: 'wd_handle', qty: 'N' }, { mat: 'wd_screw', qty: '30' }, { mat: 'wd_edge', qty: 'round((2*(D+H)+(2+S)*IW+N*2*(W/N+H))/100,1)' }],
      labor: 'W/100*900'
    }),
    T('wd_panel', {
      ind: 'wood', name: 'لوح مقصوص (رف / ترابيزة)', icon: '▭', inputs: WH(80, 40),
      parts: [{ name: 'لوح', mat: 'wd_mdf18', qty: '1', w: 'W', h: 'H' }],
      accs: [{ mat: 'wd_edge', qty: 'round(2*(W+H)/100,1)' }], labor: 'A*100'
    }),
    // ---- حدادة ----
    T('ir_guard', {
      ind: 'iron', name: 'شباك حماية (حديد)', icon: '🔲', inputs: WH(120, 120).concat([{ k: 'S', label: 'مسافة بين الأسياخ', def: 12 }]),
      derived: [{ k: 'NB', f: 'max(0,ceil((W-4)/S)-1)' }],
      parts: [
        { name: 'إطار عرضي', mat: 'ir_angle', qty: '2', len: 'W', angle: '45°' },
        { name: 'إطار جانبي', mat: 'ir_angle', qty: '2', len: 'H', angle: '45°' },
        { name: 'عارضة وسط', mat: 'ir_tube20', qty: 'if(H>100,1,0)', len: 'W-8', angle: '90°' },
        { name: 'سيخ رأسي', mat: 'ir_sq12', qty: 'NB', len: 'H-8', angle: '90°' }
      ],
      accs: [{ mat: 'ir_paint', qty: 'round(A*0.4,1)' }, { mat: 'ir_rod', qty: 'round(A*0.3,1)' }],
      labor: 'A*250'
    }),
    T('ir_door', {
      ind: 'iron', name: 'باب حديد صاج', icon: '🚪', inputs: WH(100, 210),
      derived: [{ k: 'SW', f: 'W-4' }, { k: 'SH', f: 'H-2' }],
      parts: [
        { name: 'حلق جانبي', mat: 'ir_angle', qty: '2', len: 'H', angle: '45°' },
        { name: 'حلق علوي', mat: 'ir_angle', qty: '1', len: 'W', angle: '45°' },
        { name: 'ضلفة رأسي', mat: 'ir_tube40', qty: '2', len: 'SH', angle: '45°' },
        { name: 'ضلفة عرضي', mat: 'ir_tube40', qty: '2', len: 'SW', angle: '45°' },
        { name: 'عارضة وسط', mat: 'ir_tube20', qty: '2', len: 'SW-8', angle: '90°' },
        { name: 'كسوة صاج', mat: 'ir_sheet', qty: '2', w: 'SW-2', h: 'SH/2' }
      ],
      accs: [{ mat: 'ir_hinge', qty: '3' }, { mat: 'ir_lock', qty: '1' }, { mat: 'ir_paint', qty: 'round(A*0.8,1)' }, { mat: 'ir_rod', qty: 'round(A*0.5,1)' }],
      labor: 'A*300'
    }),
    T('ir_rail', {
      ind: 'iron', name: 'درابزين', icon: '🛤️',
      inputs: [{ k: 'W', label: 'الطول', def: 300 }, { k: 'H', label: 'الارتفاع', def: 90 }, { k: 'S', label: 'مسافة بين الأسياخ', def: 12 }],
      derived: [{ k: 'NP', f: 'ceil(W/120)+1' }, { k: 'NB', f: 'ceil(W/S)' }],
      parts: [
        { name: 'هاندريل علوي', mat: 'ir_tube40', qty: '1', len: 'W', angle: '90°' },
        { name: 'مجرى سفلي', mat: 'ir_tube20', qty: '1', len: 'W', angle: '90°' },
        { name: 'عمود', mat: 'ir_tube40', qty: 'NP', len: 'H', angle: '90°' },
        { name: 'سيخ', mat: 'ir_sq12', qty: 'NB', len: 'H-14', angle: '90°' }
      ],
      accs: [{ mat: 'ir_paint', qty: 'round(W/100*0.5,1)' }, { mat: 'ir_rod', qty: 'round(W/100*0.4,1)' }],
      labor: 'W/100*350'
    }),
    // ---- زجاج ----
    T('gl_pane', {
      ind: 'glass', name: 'لوح زجاج', icon: '▭', inputs: WH(100, 100),
      parts: [{ name: 'لوح زجاج', mat: 'gl_6', qty: '1', w: 'W', h: 'H' }], labor: 'A*40'
    }),
    T('gl_mirror', {
      ind: 'glass', name: 'مراية', icon: '🪞', inputs: WH(60, 90),
      parts: [{ name: 'مراية', mat: 'gl_mirror', qty: '1', w: 'W', h: 'H' }],
      accs: [{ mat: 'gl_edge', qty: 'round(2*(W+H)/100,1)' }, { mat: 'gl_clip', qty: '4' }], labor: 'A*60'
    }),
    T('gl_door', {
      ind: 'glass', name: 'باب سيكوريت', icon: '🚪', inputs: WH(90, 210),
      parts: [{ name: 'ضلفة سيكوريت', mat: 'gl_sec10', qty: '1', w: 'W-0.6', h: 'H-1' }],
      accs: [{ mat: 'gl_hinge', qty: '2' }, { mat: 'gl_handle', qty: '1' }, { mat: 'gl_lock', qty: '1' }], labor: '400'
    }),
    T('gl_shower', {
      ind: 'glass', name: 'كابينة شاور (ثابت + باب)', icon: '🚿', inputs: WH(120, 190),
      derived: [{ k: 'DW', f: 'round(W/2,1)' }],
      parts: [
        { name: 'جزء ثابت', mat: 'gl_sec10', qty: '1', w: 'W-DW-1', h: 'H' },
        { name: 'باب', mat: 'gl_sec10', qty: '1', w: 'DW-1', h: 'H-1' }
      ],
      accs: [{ mat: 'gl_hinge', qty: '2' }, { mat: 'gl_handle', qty: '1' }, { mat: 'gl_clip', qty: '4' }, { mat: 'gl_silicon', qty: '2' }], labor: '700'
    })
  ];


  // smart systems: inputs with t:'choice' / t:'bool' are options; smart.type drives the drawing
  const SMIN = (extra) => [{ k: 'W', label: 'العرض', def: 120 }, { k: 'H', label: 'الارتفاع', def: 120 }].concat(extra || []);
  const OPT_BAR = { k: 'BAR', label: 'الحلق', t: 'choice', def: 0, ch: [[0, 'حلق بدون بار'], [1, 'حلق ببار']] };
  const OPT_GL = { k: 'GL', label: 'الزجاج', t: 'choice', def: 1, ch: [[1, 'مفرد'], [2, 'دبل (مزدوج)']] };
  const OPT_TF = { k: 'TF', label: 'ارتفاع ثابت علوي (0 = بدون)', def: 0 };
  TEMPLATES.push(
    T('smx_slide', {
      ind: 'alu', name: 'منزلق (جرار)', icon: '🪟', smart: { type: 'slide', brand: 'سيستم قياسي', desc: 'قيم تخصيم تقريبية — عدّلها حسب كتالوج القطاع' },
      inputs: SMIN([{ k: 'N', label: 'عدد الضلف', t: 'choice', def: 2, ch: [[2, '2 ضلفة'], [3, '3 ضلف'], [4, '4 ضلف']] }, OPT_BAR, { k: 'NET', label: 'ضلفة سلك', t: 'bool', def: 0 }, OPT_GL, OPT_TF]),
      derived: [{ k: 'FR', f: '4' }, { k: 'HS', f: 'if(TF>0,H-TF,H)' }, { k: 'SW', f: 'round((W-2*FR+(N-1)*4)/N,1)' }, { k: 'SH', f: 'HS-if(TF>0,4.5,2*FR)+1' }],
      parts: [
        { name: 'حلق عرضي', mat: 'sx_frame', qty: 'if(BAR,0,2)', len: 'W', angle: '45°', group: 'frame' },
        { name: 'حلق جانبي', mat: 'sx_frame', qty: 'if(BAR,0,2)', len: 'H', angle: '45°', group: 'frame' },
        { name: 'حلق عرضي ببار', mat: 'sx_frame_bar', qty: 'if(BAR,2,0)', len: 'W', angle: '45°', group: 'frame' },
        { name: 'حلق جانبي ببار', mat: 'sx_frame_bar', qty: 'if(BAR,2,0)', len: 'H', angle: '45°', group: 'frame' },
        { name: 'وسط ثابت', mat: 'sx_transom', qty: 'if(TF>0,1,0)', len: 'W-2*FR', angle: '90°', group: 'frame' },
        { name: 'ضلفة رأسي', mat: 'sx_sash', qty: '2*N', len: 'SH', angle: '45°', group: 'sash' },
        { name: 'ضلفة عرضي', mat: 'sx_sash', qty: '2*N', len: 'SW', angle: '45°', group: 'sash' },
        { name: 'سلك رأسي', mat: 'sx_net', qty: 'if(NET,2,0)', len: 'SH', angle: '45°', group: 'net' },
        { name: 'سلك عرضي', mat: 'sx_net', qty: 'if(NET,2,0)', len: 'SW', angle: '45°', group: 'net' },
        { name: 'زجاج الضلفة', mat: 'gl_6f', qty: 'N*GL', w: 'SW-7.5', h: 'SH-7.5', group: 'glass' },
        { name: 'زجاج الثابت', mat: 'gl_6f', qty: 'if(TF>0,GL,0)', w: 'W-2*FR-1', h: 'TF-FR-3', group: 'glass' }
      ],
      accs: [
        { mat: 'alu_corner', qty: '4+4*N+if(NET,4,0)' }, { mat: 'sx_wheel', qty: 'N' }, { mat: 'sx_lock', qty: 'N' }, { mat: 'sx_guide', qty: '1' },
        { mat: 'sx_netkit', qty: 'if(NET,1,0)' }, { mat: 'sx_mesh', qty: 'if(NET,round(SW*SH/10000,2),0)' }, { mat: 'sx_rub_net', qty: 'if(NET,round(2*(SW+SH)/100,1),0)' },
        { mat: 'alu_brush', qty: 'round((4*N*SH+2*N*SW)/100,1)' }, { mat: 'sx_rub_glass', qty: 'round((N*2*(SW+SH)+if(TF>0,2*(W+TF),0))/100*GL,1)' },
        { mat: 'sx_rub_bar', qty: 'if(BAR,round(2*(W+H)/100,1),0)' }, { mat: 'sx_spacer', qty: 'if(GL>1,round((N*2*(SW+SH)+if(TF>0,2*(W+TF),0))/100,1),0)' }
      ],
      labor: 'A*150'
    }),
    T('smx_hinged', {
      ind: 'alu', name: 'مفصلي / قلاب', icon: '🪟', smart: { type: 'hinged', brand: 'سيستم قياسي', desc: 'قيم تخصيم تقريبية — عدّلها حسب كتالوج القطاع' },
      inputs: SMIN([{ k: 'N', label: 'عدد الضلف', t: 'choice', def: 2, ch: [[1, 'ضلفة واحدة'], [2, 'ضلفتين']] }, OPT_BAR, OPT_GL, OPT_TF]),
      derived: [{ k: 'FR', f: '4.5' }, { k: 'HS', f: 'if(TF>0,H-TF,H)' }, { k: 'SW', f: 'round((W-2*FR-if(N>1,5,0))/N+1.6,1)' }, { k: 'SH', f: 'HS-if(TF>0,FR+2.5,2*FR)+1.6' }],
      parts: [
        { name: 'حلق عرضي', mat: 'hx_frame', qty: 'if(BAR,0,2)', len: 'W', angle: '45°', group: 'frame' },
        { name: 'حلق جانبي', mat: 'hx_frame', qty: 'if(BAR,0,2)', len: 'H', angle: '45°', group: 'frame' },
        { name: 'حلق عرضي ببار', mat: 'hx_frame_bar', qty: 'if(BAR,2,0)', len: 'W', angle: '45°', group: 'frame' },
        { name: 'حلق جانبي ببار', mat: 'hx_frame_bar', qty: 'if(BAR,2,0)', len: 'H', angle: '45°', group: 'frame' },
        { name: 'قائم وسط', mat: 'hx_mull', qty: 'if(N>1,1,0)', len: 'HS-2*FR+1', angle: '90°', group: 'frame' },
        { name: 'وسط ثابت', mat: 'hx_mull', qty: 'if(TF>0,1,0)', len: 'W-2*FR+1', angle: '90°', group: 'frame' },
        { name: 'ضلفة رأسي', mat: 'hx_sash', qty: '2*N', len: 'SH', angle: '45°', group: 'sash' },
        { name: 'ضلفة عرضي', mat: 'hx_sash', qty: '2*N', len: 'SW', angle: '45°', group: 'sash' },
        { name: 'كلبس رأسي', mat: 'hx_bead', qty: '2*N', len: 'SH-10', angle: '90°', group: 'bead' },
        { name: 'كلبس عرضي', mat: 'hx_bead', qty: '2*N', len: 'SW-10', angle: '90°', group: 'bead' },
        { name: 'زجاج الضلفة', mat: 'gl_6f', qty: 'N*GL', w: 'SW-11', h: 'SH-11', group: 'glass' },
        { name: 'زجاج الثابت', mat: 'gl_6f', qty: 'if(TF>0,GL,0)', w: 'W-2*FR-1', h: 'TF-FR-3', group: 'glass' }
      ],
      accs: [
        { mat: 'alu_corner', qty: '4+4*N' }, { mat: 'hx_hinge', qty: '2*N' }, { mat: 'hx_handle', qty: 'N' }, { mat: 'hx_espag', qty: 'N' },
        { mat: 'sx_rub_glass', qty: 'round((N*2*(SW+SH)+if(TF>0,2*(W+TF),0))/100*GL,1)' }, { mat: 'alu_rubber', qty: 'round(N*2*(SW+SH)/100,1)' },
        { mat: 'sx_rub_bar', qty: 'if(BAR,round(2*(W+H)/100,1),0)' }, { mat: 'sx_spacer', qty: 'if(GL>1,round(N*2*(SW+SH)/100,1),0)' }
      ],
      labor: 'A*170'
    }),
    T('smx_door', {
      ind: 'alu', name: 'باب', icon: '🚪', smart: { type: 'door', brand: 'سيستم قياسي', desc: 'قيم تخصيم تقريبية — عدّلها حسب كتالوج القطاع' },
      inputs: [{ k: 'W', label: 'العرض', def: 90 }, { k: 'H', label: 'الارتفاع', def: 210 }, { k: 'N', label: 'عدد الضلف', t: 'choice', def: 1, ch: [[1, 'ضلفة واحدة'], [2, 'ضلفتين']] }, { k: 'PN', label: 'ارتفاع الحشو السفلي (0 = زجاج كامل)', def: 90 }, OPT_GL, OPT_TF],
      derived: [{ k: 'FR', f: '5' }, { k: 'HS', f: 'if(TF>0,H-TF,H)' }, { k: 'SW', f: 'round((W-2*FR+if(N>1,-0.5,0))/N+1,1)' }, { k: 'SH', f: 'HS-FR-1' }, { k: 'RL', f: 'SW-2*10+2' }],
      parts: [
        { name: 'حلق جانبي', mat: 'dx_frame', qty: '2', len: 'H', angle: '45°', group: 'frame' },
        { name: 'حلق علوي', mat: 'dx_frame', qty: '1', len: 'W', angle: '45°', group: 'frame' },
        { name: 'وسط ثابت', mat: 'hx_mull', qty: 'if(TF>0,1,0)', len: 'W-2*FR', angle: '90°', group: 'frame' },
        { name: 'ضلفة رأسي', mat: 'dx_sash', qty: '2*N', len: 'SH', angle: '45°', group: 'sash' },
        { name: 'ضلفة عرضي علوي', mat: 'dx_sash', qty: 'N', len: 'SW', angle: '45°', group: 'sash' },
        { name: 'عارضة سفلية', mat: 'dx_rail', qty: 'N', len: 'RL', angle: '90°', group: 'sash' },
        { name: 'عارضة وسط', mat: 'dx_rail', qty: 'if(PN>0,N,0)', len: 'RL', angle: '90°', group: 'sash' },
        { name: 'كلبس', mat: 'hx_bead', qty: '4*N', len: 'RL-1', angle: '90°', group: 'bead' },
        { name: 'زجاج الضلفة', mat: 'gl_6f', qty: 'N*GL', w: 'RL-1', h: 'if(PN>0,SH-PN-12,SH-24)', group: 'glass' },
        { name: 'حشو سفلي', mat: 'dx_panel', qty: 'if(PN>0,N,0)', w: 'RL-1', h: 'PN-12', group: 'panel' },
        { name: 'زجاج الثابت', mat: 'gl_6f', qty: 'if(TF>0,GL,0)', w: 'W-2*FR-1', h: 'TF-FR-3', group: 'glass' }
      ],
      accs: [{ mat: 'alu_corner', qty: '4+4*N' }, { mat: 'hx_hinge', qty: '3*N' }, { mat: 'dx_lock', qty: '1' }, { mat: 'dx_handle', qty: '1' }, { mat: 'sx_rub_glass', qty: 'round(N*2*(RL+SH)/100*GL,1)' }, { mat: 'alu_rubber', qty: 'round(N*2*(SW+SH)/100,1)' }],
      labor: 'A*220'
    }),
    T('smx_fixed', {
      ind: 'alu', name: 'ثابت', icon: '⬜', smart: { type: 'fixed', brand: 'سيستم قياسي', desc: 'قيم تخصيم تقريبية — عدّلها حسب كتالوج القطاع' },
      inputs: SMIN([{ k: 'DV', label: 'التقسيم الرأسي', t: 'choice', def: 1, ch: [[1, 'لوح واحد'], [2, 'جزئين'], [3, '3 أجزاء'], [4, '4 أجزاء']] }, OPT_GL]),
      derived: [{ k: 'FR', f: '4' }, { k: 'PW', f: 'round((W-2*FR-(DV-1)*4)/DV,1)' }],
      parts: [
        { name: 'حلق عرضي', mat: 'fx_frame', qty: '2', len: 'W', angle: '45°', group: 'frame' },
        { name: 'حلق جانبي', mat: 'fx_frame', qty: '2', len: 'H', angle: '45°', group: 'frame' },
        { name: 'قائم وسط', mat: 'hx_mull', qty: 'DV-1', len: 'H-2*FR+1', angle: '90°', group: 'frame' },
        { name: 'كلبس رأسي', mat: 'hx_bead', qty: '2*DV', len: 'H-2*FR', angle: '90°', group: 'bead' },
        { name: 'كلبس عرضي', mat: 'hx_bead', qty: '2*DV', len: 'PW', angle: '90°', group: 'bead' },
        { name: 'زجاج', mat: 'gl_6f', qty: 'DV*GL', w: 'PW-0.6', h: 'H-2*FR-0.6', group: 'glass' }
      ],
      accs: [{ mat: 'alu_corner', qty: '4' }, { mat: 'sx_rub_glass', qty: 'round(DV*2*(PW+H)/100*GL,1)' }, { mat: 'sx_spacer', qty: 'if(GL>1,round(DV*2*(PW+H)/100,1),0)' }],
      labor: 'A*110'
    })
  );

  // Sherif Ali Hassan — Nano 55 (profile codes/weights real; deductions are a starting point until verified)
  TEMPLATES.push(T('mac_nano55', {
    ind: 'alu', name: 'نانو 55 — منزلق', icon: '🪟',
    smart: { type: 'slide', brandId: 'mac', brand: 'شريف علي حسن', series: 'Nano 55', verified: false, desc: 'منزلق اقتصادي للشبابيك الصغيرة والمتوسطة — زجاج لحد 8 مم' },
    inputs: SMIN([{ k: 'N', label: 'عدد الضلف', t: 'choice', def: 2, ch: [[2, '2 ضلفة (سكتين)'], [3, '3 ضلف (3 سكك)'], [4, '4 ضلف (سكتين)']] },
      { k: 'BAR', label: 'الحلق', t: 'choice', def: 0, ch: [[0, 'بدون بار'], [3, 'بار 3 سم'], [5, 'بار 5 سم']] },
      { k: 'NET', label: 'ضلفة سلك', t: 'bool', def: 0 }, OPT_GL]),
    derived: [{ k: 'FR', f: '3.7' }, { k: 'HS', f: 'H' }, { k: 'OV', f: '2.2' },
      { k: 'SW', f: 'round(if(N==4,(W-2*FR+2*OV)/4+0.4,(W-2*FR+(N-1)*OV)/N),1)' }, { k: 'SH', f: 'HS-4.6' },
      { k: 'NI', f: 'if(N==4,4,2*(N-1))' }],
    parts: [
      { name: 'حلق عرضي', mat: 'mac_n55_fr2', qty: 'if(N!=3,if(BAR==0,2,0),0)', len: 'W', angle: '45°', group: 'frame' },
      { name: 'حلق جانبي', mat: 'mac_n55_fr2', qty: 'if(N!=3,if(BAR==0,2,0),0)', len: 'H', angle: '45°', group: 'frame' },
      { name: 'حلق عرضي ببار 3', mat: 'mac_n55_fr2b3', qty: 'if(N!=3,if(BAR==3,2,0),0)', len: 'W', angle: '45°', group: 'frame' },
      { name: 'حلق جانبي ببار 3', mat: 'mac_n55_fr2b3', qty: 'if(N!=3,if(BAR==3,2,0),0)', len: 'H', angle: '45°', group: 'frame' },
      { name: 'حلق عرضي ببار 5', mat: 'mac_n55_fr2b5', qty: 'if(N!=3,if(BAR==5,2,0),0)', len: 'W', angle: '45°', group: 'frame' },
      { name: 'حلق جانبي ببار 5', mat: 'mac_n55_fr2b5', qty: 'if(N!=3,if(BAR==5,2,0),0)', len: 'H', angle: '45°', group: 'frame' },
      { name: 'حلق عرضي 3 سكة', mat: 'mac_n55_fr3', qty: 'if(N==3,2,0)', len: 'W', angle: '45°', group: 'frame' },
      { name: 'حلق جانبي 3 سكة', mat: 'mac_n55_fr3', qty: 'if(N==3,2,0)', len: 'H', angle: '45°', group: 'frame' },
      { name: 'ضلفة عرضي', mat: 'mac_n55_sash', qty: '2*N', len: 'SW', angle: '45°', group: 'sash' },
      { name: 'ضلفة رأسي (جنب)', mat: 'mac_n55_sash', qty: '2*N-NI', len: 'SH', angle: '45°', group: 'sash' },
      { name: 'ضلفة رأسي تقابل', mat: 'mac_n55_intl', qty: 'NI', len: 'SH', angle: '45°', group: 'sash' },
      { name: 'سلك رأسي', mat: 'mac_n55_net', qty: 'if(NET,2,0)', len: 'SH', angle: '45°', group: 'net' },
      { name: 'سلك عرضي', mat: 'mac_n55_net', qty: 'if(NET,2,0)', len: 'SW', angle: '45°', group: 'net' },
      { name: 'زجاج الضلفة', mat: 'gl_6f', qty: 'N*GL', w: 'SW-9.4', h: 'SH-9.4', group: 'glass' }
    ],
    slots: [
      { k: 'wheel', label: 'العجل', qty: '2*N', def: 'mac_w2550', opts: ['mac_w2550', 'mac_w2640', 'mac_w2650', 'mac_w2840', 'mac_w2920', 'mac_w2990'] },
      { k: 'lock', label: 'السكاكة', qty: 'N', def: 'mac_lk_cobra1', opts: ['mac_lk_cobra1', 'mac_lk_cobra2', 'mac_lk_cobra3', 'mac_lk_cobra4', 'mac_lk_rashid', 'mac_lk_atlas', 'mac_lk_atlass', 'mac_lk_lotus', 'mac_lk_nubia', 'mac_lk_siwa', 'mac_lk_taba', 'mac_lk_tiba', 'mac_lk_mina'] },
      { k: 'latch', label: 'مقبض عصفورة', qty: '1', def: '', opts: ['', 'mac_lt_canaria', 'mac_lt_dove', 'mac_lt_luna', 'mac_lt_swift', 'mac_lt_corona'] }
    ],
    accs: [
      { mat: 'alu_corner', qty: '4+4*N+if(NET,4,0)' }, { mat: 'mac_cap_n55', qty: 'if(N==4,1,0)' }, { mat: 'mac_dust', qty: '2*N' },
      { mat: 'mac_net_kit', qty: 'if(NET,1,0)' }, { mat: 'mac_net_wheel', qty: 'if(NET,2,0)' }, { mat: 'mac_net_pull', qty: 'if(NET,1,0)' },
      { mat: 'sx_mesh', qty: 'if(NET,round(SW*SH/10000,2),0)' }, { mat: 'sx_rub_net', qty: 'if(NET,round(2*(SW+SH)/100,1),0)' },
      { mat: 'alu_brush', qty: 'round((4*N*SH+2*N*SW)/100,1)' }, { mat: 'sx_rub_glass', qty: 'round(N*2*(SW+SH)/100*GL,1)' }
    ],
    labor: 'A*150'
  }));
  TEMPLATES.forEach(t => { if (t.smart && !t.smart.brandId) t.smart.brandId = 'std'; });
  const BRANDS = {
    alu: [
      { id: 'mac', name: 'شريف علي حسن', sub: 'مركز ماكينات ومستلزمات الألومنيوم (MAC)', color: '#1aa3e0', logo: '', catalogs: [{ name: 'كتالوجات شريف علي حسن (درايف)', url: 'https://drive.google.com/drive/folders/1Jw5FCrT0a2uedIueEOz934eLageI8YbT' }] },
      { id: 'std', name: 'سيستم قياسي', sub: 'قيم تقريبية لأي قطاع — عدّلها بنفسك', color: '#64748b', logo: '', catalogs: [] }
    ]
  };

  // ---- Kitchen unit generator ----
  // k = {cat, nd (door columns), rw (door rows), flap, drn (drawers), drFull, open, niche, glass, fixed, appl, shape, grp, w2, pair}
  // shape: box | diag (45° corner) | l90 (L corner) | end (angled open end) | panel (side panel) | filler | shelf (wall shelf)
  const KH = [{ k: 'STR', label: 'نوع الهيكل', def: 1, hide: true }, { k: 'TS', label: 'مقاس العلبة', def: 3, hide: true }, { k: 'T', label: 'تخانة اللوح', def: 1.8, hide: true },
    { k: 'DG', label: 'خلوص الدرف', def: 0.3, hide: true }, { k: 'DPF', label: 'وش قطاع الدرفة', def: 2, hide: true }, { k: 'DPI', label: 'دخول الحشو', def: 0.8, hide: true }, { k: 'DRH', label: 'ارتفاع الدرج', def: 18, hide: true },
    { k: 'JA', label: 'تجميع الهيكل', def: 90, hide: true }, { k: 'DJ', label: 'تجميع الدرفة', def: 45, hide: true }, { k: 'BM', label: 'تركيب الضهر', def: 1, hide: true }, { k: 'HB', label: 'مقبض بيلت إن', def: 0, hide: true }, { k: 'HBV', label: 'خصم البيلت إن', def: 3, hide: true }];
  const KDIM = { base: [60, 72, 56], wall: [60, 70, 33], tall: [60, 210, 56] };

  // Kitchen finish colours. g: fiber | clad | uv | wood | frame | top | handle | wall | floor ; t: solid | gloss | matte | wood | marble | metal | tile
  const KC = (id, g, name, hex, t, brand, code) => ({ id, g, name, hex, t: t || 'solid', brand: brand || '', code: code || '' });
  const KCOLORS = [
    KC('fb_white', 'fiber', 'أبيض لامع', '#f6f6f3', 'gloss', 'فايبر'), KC('fb_off', 'fiber', 'أوف وايت', '#eee7d8', 'gloss', 'فايبر'), KC('fb_cream', 'fiber', 'كريمي', '#ead9b8', 'gloss', 'فايبر'),
    KC('fb_beige', 'fiber', 'بيج', '#d6c2a0', 'matte', 'فايبر'), KC('fb_lgrey', 'fiber', 'رمادي فاتح', '#c9ccd0', 'gloss', 'فايبر'), KC('fb_dgrey', 'fiber', 'رصاصي غامق', '#4b5057', 'matte', 'فايبر'),
    KC('fb_black', 'fiber', 'أسود مط', '#202124', 'matte', 'فايبر'), KC('fb_navy', 'fiber', 'كحلي', '#1f2f4f', 'gloss', 'فايبر'), KC('fb_petrol', 'fiber', 'بترولي', '#0f5560', 'gloss', 'فايبر'),
    KC('fb_olive', 'fiber', 'زيتي', '#5d6a3b', 'matte', 'فايبر'), KC('fb_wine', 'fiber', 'نبيتي', '#6b1f2a', 'gloss', 'فايبر'), KC('fb_mauve', 'fiber', 'موف', '#76607f', 'matte', 'فايبر'),
    KC('fb_rose', 'fiber', 'روز بودر', '#d8b2aa', 'matte', 'فايبر'), KC('fb_mint', 'fiber', 'منت', '#b7d3c4', 'matte', 'فايبر'),
    KC('cl_9003', 'clad', 'أبيض', '#f4f4f1', 'gloss', 'تكنوبوند', 'TB 9003'), KC('cl_442', 'clad', 'أبيض لبني', '#efeadf', 'gloss', 'تكنوبوند', 'TB 442'), KC('cl_113', 'clad', 'أوف وايت', '#ebe4d2', 'gloss', 'تكنوبوند', 'TB 113'),
    KC('cl_114', 'clad', 'فضي شامبين', '#cfc6b3', 'metal', 'تكنوبوند', 'TB 114'), KC('cl_385', 'clad', 'رمادي فضي', '#a8adb3', 'metal', 'تكنوبوند', 'TB 385'), KC('cl_115', 'clad', 'رمادي فيراني', '#8a8d8f', 'metal', 'تكنوبوند', 'TB 115'),
    KC('cl_375', 'clad', 'رمادي غامق', '#4a4e53', 'solid', 'تكنوبوند', 'TB 375'), KC('cl_9005', 'clad', 'أسود لامع', '#141416', 'gloss', 'تكنوبوند', 'TB 9005'), KC('cl_116', 'clad', 'كحلي', '#1c2c52', 'solid', 'تكنوبوند', 'TB 116'),
    KC('cl_055', 'clad', 'بني شوكولاتة', '#4a3024', 'solid', 'تكنوبوند', 'TB 055'), KC('cl_765', 'clad', 'تركواز', '#2a8c8c', 'solid', 'تكنوبوند', 'TB 765'), KC('cl_1010', 'clad', 'خشب أوك', '#b58a5a', 'wood', 'تكنوبوند', 'TB 1010'),
    KC('cl_1008', 'clad', 'جوز أمريكي', '#6a4630', 'wood', 'تكنوبوند', 'TB 1008'), KC('cl_216', 'clad', 'رخام كولونيال', '#e7e1d6', 'marble', 'تكنوبوند', 'TB 216'),
    KC('uv_white', 'uv', 'أبيض UV هاي جلوس', '#fbfbfa', 'gloss', 'UV'), KC('uv_cash', 'uv', 'كاشمير UV', '#d9cbb5', 'gloss', 'UV'), KC('uv_grey', 'uv', 'رمادي UV', '#9aa0a6', 'gloss', 'UV'),
    KC('uv_black', 'uv', 'أسود UV', '#111113', 'gloss', 'UV'), KC('uv_green', 'uv', 'أخضر زيتي UV', '#4f5d3a', 'gloss', 'UV'), KC('uv_blue', 'uv', 'أزرق UV', '#24406b', 'gloss', 'UV'), KC('uv_red', 'uv', 'أحمر UV', '#8d1c22', 'gloss', 'UV'),
    KC('wd_beech', 'wood', 'زان فاتح', '#d7b487', 'wood', 'خشابي'), KC('wd_oak', 'wood', 'أوك طبيعي', '#c39a6b', 'wood', 'خشابي'), KC('wd_greyoak', 'wood', 'أوك رمادي', '#9a9085', 'wood', 'خشابي'),
    KC('wd_walnut', 'wood', 'جوز', '#6c4a30', 'wood', 'خشابي'), KC('wd_mahog', 'wood', 'ماهوجني', '#6b3024', 'wood', 'خشابي'), KC('wd_wenge', 'wood', 'ونجي', '#3d2c24', 'wood', 'خشابي'),
    KC('al_silver', 'frame', 'فضي', '#c3c8ce', 'metal'), KC('al_white', 'frame', 'أبيض', '#f2f2f0', 'solid'), KC('al_black', 'frame', 'أسود', '#26272a', 'solid'), KC('al_champ', 'frame', 'شامبين', '#c9b58f', 'metal'), KC('al_gold', 'frame', 'ذهبي', '#c7a04e', 'metal'), KC('al_wood', 'frame', 'خشابي', '#8a5c38', 'wood'),
    KC('tp_black', 'top', 'جرانيت أسود', '#1d1d20', 'marble'), KC('tp_grey', 'top', 'جرانيت رمادي', '#8f9196', 'marble'), KC('tp_carrara', 'top', 'رخام أبيض كرارة', '#ecebe8', 'marble'), KC('tp_galala', 'top', 'جلالة بيج', '#d9c6a2', 'marble'),
    KC('tp_quartz', 'top', 'كوارتز أبيض', '#f3f2ef', 'gloss'), KC('tp_concrete', 'top', 'كونكريت', '#9c9a94', 'solid'), KC('tp_wood', 'top', 'خشب', '#b98d5e', 'wood'),
    KC('hd_steel', 'handle', 'ستانلس', '#aeb5bd', 'metal'), KC('hd_black', 'handle', 'أسود', '#16171a', 'solid'), KC('hd_gold', 'handle', 'ذهبي', '#c8a24f', 'metal'), KC('hd_bronze', 'handle', 'برونز', '#7a5636', 'metal'),
    KC('wl_white', 'wall', 'أبيض', '#f5f4f0', 'solid'), KC('wl_cream', 'wall', 'كريمي', '#f1e9da', 'solid'), KC('wl_grey', 'wall', 'رمادي فاتح', '#dfe2e5', 'solid'), KC('wl_sage', 'wall', 'أخضر هادي', '#dde5d8', 'solid'), KC('wl_tile', 'wall', 'سيراميك أبيض', '#f2f2ef', 'tile'),
    KC('fl_beige', 'floor', 'سيراميك بيج', '#ddd0bb', 'tile'), KC('fl_grey', 'floor', 'سيراميك رمادي', '#b9bcc0', 'tile'), KC('fl_white', 'floor', 'بورسلين أبيض', '#ecebe7', 'tile'), KC('fl_wood', 'floor', 'باركيه', '#b78c5f', 'wood')
  ];
  function kUnitShape(id, name, k) {
    const shape = k.shape || 'box';
    const d = KDIM[k.cat].slice(); if (k.h) d[1] = k.h; if (k.d) d[2] = k.d; const W0 = k.w || d[0];
    const nd = k.nd || 0, rw = k.rw || (nd ? 1 : 0), drn = k.drn || 0, niche = k.niche || 0;
    const corner = shape === 'diag' || shape === 'l90';
    const ndt = shape === 'l90' ? 2 : nd * rw;
    const inputs = [{ k: 'W', label: corner ? 'العرض على الحيطة 1' : 'العرض', def: W0 }].concat(corner ? [{ k: 'W2', label: 'العرض على الحيطة 2', def: k.w2 || W0 }] : [])
      .concat([{ k: 'H', label: 'الارتفاع', def: d[1] }, { k: 'D', label: 'العمق', def: d[2] }, { k: 'S', label: 'عدد الرفوف', def: k.open ? 2 : (k.cat === 'tall' ? 4 : shape === 'panel' || shape === 'filler' || shape === 'shelf' ? 0 : 1) }]).concat(KH);
    const run = corner ? '(W+W2-D)' : 'W';
    const derived = [
      { k: 'IW', f: 'if(STR==1,' + run + '-2*TS,' + run + '-2*T)' }, { k: 'ID', f: 'if(STR==1,D-2*TS,D-0.3)' }, { k: 'IH', f: 'if(STR==1,H-2*TS,H-2*T)' },
      { k: 'FW', f: shape === 'diag' ? 'round(sqrt((W-D)*(W-D)+(W2-D)*(W2-D)),1)' : 'W' },
      { k: 'DFH', f: drn ? (k.drFull ? '(H-DG*' + (drn + 1) + ')/' + drn : 'DRH-DG') : '0' },
      { k: 'DAH', f: k.drFull ? '0' : 'H-' + drn + '*DRH-' + niche },
      { k: 'DW', f: shape === 'l90' ? 'round(W-D-2*DG,1)' : nd ? 'round((FW-DG*' + (nd + 1) + ')/' + nd + ',1)' : '0' },
      { k: 'DW2', f: shape === 'l90' ? 'round(W2-D-2*DG,1)' : '0' },
      { k: 'DH', f: ndt ? 'round((DAH-DG*' + (rw + 1) + ')/' + rw + '-HB*HBV,1)' : '0' }
    ];
    let parts = [];
    const frame = (n90, n45) => [
      { name: 'علبة رأسي', mat: '@tube', qty: 'if(STR==1,4,0)', len: 'H', angle: '90°', group: 'frame' },
      { name: 'علبة عرضي', mat: '@tube', qty: 'if(STR==1,if(JA==45,0,4),0)', len: 'IW', angle: '90°', group: 'frame' },
      { name: 'علبة عرضي', mat: '@tube', qty: 'if(STR==1,if(JA==45,4,0),0)', len: run, angle: '45°', group: 'frame' },
      { name: 'علبة عمق', mat: '@tube', qty: 'if(STR==1,if(JA==45,0,4),0)', len: 'ID', angle: '90°', group: 'frame' },
      { name: 'علبة عمق', mat: '@tube', qty: 'if(STR==1,if(JA==45,4,0),0)', len: 'D', angle: '45°', group: 'frame' }];
    const back = '@back', bw = 'if(BM==2,' + run + ',if(BM==3,' + run + '-0.4,if(STR==1,IW+0.4,' + run + '-0.4)))', bh = 'if(BM==2,H,if(BM==3,H-0.4,if(STR==1,IH+0.4,H-0.4)))';
    if (shape === 'panel') parts = [{ name: 'جنب ثابت', mat: '@panel', qty: '1', w: 'D', h: 'H', group: 'panel' }, { name: 'علبة تقوية', mat: '@tube', qty: 'if(STR==1,2,0)', len: 'H', angle: '90°', group: 'frame' }];
    else if (shape === 'filler') parts = [{ name: 'فلر (حشوة)', mat: '@infill', qty: '1', w: 'W', h: 'H', group: 'glass' }, { name: 'علبة فلر', mat: '@tube', qty: 'if(STR==1,2,0)', len: 'H', angle: '90°', group: 'frame' }];
    else if (shape === 'shelf') parts = [{ name: 'رف حائط', mat: '@panel', qty: '2', w: 'W', h: 'D', group: 'panel' }, { name: 'علبة رف', mat: '@tube', qty: 'if(STR==1,2,0)', len: 'W', angle: '45°', group: 'frame' }];
    else {
      parts = frame().concat([
        { name: 'جنب', mat: '@panel', qty: shape === 'end' ? '1' : '2', w: 'if(STR==1,ID+0.4,D)', h: 'if(STR==1,IH+0.4,H)', group: 'panel' },
        { name: corner ? 'أرضية (بتتقص على الركنة)' : shape === 'end' ? 'أرضية (مشطوفة)' : 'أرضية', mat: '@panel', qty: '1', w: corner ? 'W' : 'IW+if(STR==1,0.4,0)', h: corner ? 'W2' : 'ID', group: 'panel' },
        { name: k.cat === 'base' ? 'مرابط علوية' : 'سقف', mat: '@panel', qty: k.cat === 'base' ? 'if(STR==1,0,2)' : '1', w: corner ? 'W' : 'IW+if(STR==1,0.4,0)', h: k.cat === 'base' ? '10' : corner ? 'W2' : 'ID', group: 'panel' },
        corner ? { name: 'ضهر 1', mat: back, qty: '1', w: 'W-0.4', h: bh, group: 'panel' } : { name: 'ضهر', mat: back, qty: '1', w: bw, h: bh, group: 'panel' },
        { name: corner ? 'رف (بيتقص على الركنة)' : 'رف', mat: '@panel', qty: 'S' + (niche ? '+1' : ''), w: corner ? 'W-2' : 'IW-0.2', h: corner ? 'W2-2' : 'ID-2', group: 'panel' }]);
      if (corner) parts.push({ name: 'ضهر 2', mat: back, qty: '1', w: 'W2-0.4', h: bh, group: 'panel' });
    }
    const leaf = k.fixed ? 'ثابت' : 'درفة'; const inf = k.glass ? 'k_glass4' : '@infill';
    const doorSet = (q, wv, hv, tag) => [
      { name: leaf + ' رأسي' + tag, mat: '@door', qty: 'if(DJ==45,' + 2 * q + ',0)', len: hv, angle: '45°', group: 'sash' },
      { name: leaf + ' عرضي' + tag, mat: '@door', qty: 'if(DJ==45,' + 2 * q + ',0)', len: wv, angle: '45°', group: 'sash' },
      { name: leaf + ' رأسي' + tag, mat: '@door', qty: 'if(DJ==45,0,' + 2 * q + ')', len: hv, angle: '90°', group: 'sash' },
      { name: leaf + ' عرضي' + tag, mat: '@door', qty: 'if(DJ==45,0,' + 2 * q + ')', len: wv + '-2*DPF', angle: '90°', group: 'sash' },
      { name: (k.glass ? 'زجاج ' : 'حشو ') + leaf + tag, mat: inf, qty: String(q), w: wv + '-2*DPF+2*DPI', h: hv + '-2*DPF+2*DPI', group: 'glass' }];
    if (shape === 'l90') parts = parts.concat(doorSet(1, 'DW', 'DH', ' (1)'), doorSet(1, 'DW2', 'DH', ' (2)'));
    else if (ndt) parts = parts.concat(doorSet(ndt, 'DW', 'DH', ''));
    if (drn) parts.push(
      { name: 'وش درج رأسي', mat: '@door', qty: 'if(DJ==45,' + 2 * drn + ',0)', len: 'round(DFH,1)', angle: '45°', group: 'sash' },
      { name: 'وش درج عرضي', mat: '@door', qty: 'if(DJ==45,' + 2 * drn + ',0)', len: 'W-2*DG', angle: '45°', group: 'sash' },
      { name: 'وش درج رأسي', mat: '@door', qty: 'if(DJ==45,0,' + 2 * drn + ')', len: 'round(DFH,1)', angle: '90°', group: 'sash' },
      { name: 'وش درج عرضي', mat: '@door', qty: 'if(DJ==45,0,' + 2 * drn + ')', len: 'W-2*DG-2*DPF', angle: '90°', group: 'sash' },
      { name: 'حشو وش الدرج', mat: '@infill', qty: String(drn), w: 'W-2*DG-2*DPF+2*DPI', h: 'DFH-2*DPF+2*DPI', group: 'glass' },
      { name: 'جنب درج', mat: '@panel', qty: String(2 * drn), w: 'D-6', h: 'max(8,DFH-6)', group: 'panel' },
      { name: 'قدام وورا درج', mat: '@panel', qty: String(2 * drn), w: 'IW-6', h: 'max(8,DFH-6)', group: 'panel' },
      { name: 'قاع درج', mat: '@back', qty: String(drn), w: 'IW-4', h: 'D-6', group: 'panel' });
    if (ndt + drn) parts.push({ name: 'قطاع مقبض بيلت إن', mat: 'k_hbar', qty: 'HB', len: run, angle: '90°', group: 'sash' });
    const hingeF = k.flap ? '2' : 'if(DH>160,4,if(DH>90,3,2))'; const opn = k.fixed ? 0 : ndt;
    const accs = shape === 'panel' || shape === 'filler' ? [{ mat: 'k_screw', qty: '6' }] : shape === 'shelf' ? [{ mat: 'k_bracket', qty: 'if(W>90,3,2)' }, { mat: 'k_screw', qty: '8' }] : [
      { mat: 'k_conn', qty: 'if(STR==1,8,0)' }, { mat: 'k_screw', qty: 'if(STR==1,16,24)' }, { mat: 'k_pin', qty: '4*S' },
      { mat: 'k_handle', qty: 'if(HB==1,0,' + (opn + drn) + ')' }];
    if (opn) accs.push({ mat: 'k_hinge', qty: opn + '*' + hingeF }, { mat: 'k_drub', qty: 'round(' + opn + '*2*(DW+DH)/100,1)' });
    if (k.flap) accs.push({ mat: 'k_flap', qty: String(ndt) });
    if (drn) accs.push({ mat: 'k_rail', qty: String(drn) });
    if (k.cargo) accs.push({ mat: 'k_cargo', qty: '1' });
    if (k.rack) accs.push({ mat: 'k_rack', qty: '1' });
    if (corner && k.cat === 'base') accs.push({ mat: 'k_cmech', qty: '0' });
    if (!['panel', 'filler', 'shelf'].includes(shape)) { if (k.cat !== 'wall') accs.push({ mat: 'k_leg', qty: corner ? '5' : 'if(W>100,6,4)' }); else accs.push({ mat: 'k_hanger', qty: corner ? '3' : '2' }); }
    const icon = k.grp === 'corner' ? '◣' : k.grp === 'fixed' ? '▯' : k.cat === 'base' ? '⬛' : k.cat === 'wall' ? '🔲' : '🚪';
    const rate = k.cat === 'tall' ? 900 : k.cat === 'base' ? 600 : 500;
    return T(id, { ind: 'alu', name, icon, inputs, derived, parts,
      slots: [{ k: 'tube', label: 'العلبة', role: 'mat', def: 'k_tube30', opts: ['k_tube25', 'k_tube30', 'k_tube40'] },
        { k: 'panel', label: 'ألواح الهيكل', role: 'mat', def: 'k_hpl', opts: ['k_hpl', 'k_fib4', 'k_fib2', 'k_clad4', 'k_clad2', 'k_uv', 'k_acr', 'k_flat18'] },
        { k: 'back', label: 'الضهر', role: 'mat', def: 'k_back', opts: ['k_back', 'k_fib2', 'k_clad2', 'k_hpl'] },
        { k: 'door', label: 'قطاع الدرفة', role: 'mat', def: 'k_door_flat', opts: KDOORS.map(x => x[0]) },
        { k: 'infill', label: 'حشو الدرف', role: 'mat', def: 'k_hpl', opts: ['k_hpl', 'k_fib4', 'k_fib2', 'k_clad4', 'k_clad2', 'k_uv', 'k_acr', 'k_flat18'] }],
      accs, labor: shape === 'panel' || shape === 'filler' || shape === 'shelf' ? 'H/100*150' : run + '/100*' + rate,
      smart: { type: 'kitchen', brandId: 'std', brand: 'مطابخ ألوميتال', k: Object.assign({}, k, { nd, rw, drn, shape }) } });
  }
  // ---- layout model for box units: sections side by side (f = share of W), each a stack of cells top→bottom ----
  // cell: {t: door|hdoor|flap|fixed|drawer|bdrawer|basket|slide|open|niche|oven|mw|fridge, n: across, h: fixed cm (number or 'DRH'), w: weight for auto height}
  function kLay(k) {
    if (k.secs) return k.secs;
    const nd = k.nd || 0, rw = k.rw || (nd ? 1 : 0), drn = k.drn || 0, niche = k.niche || 0; const cells = [];
    if (k.open && !nd && !drn) return [{ f: 1, cells: [{ t: 'open', w: 1 }] }];
    for (let i = 0; i < drn; i++) cells.push(k.drFull ? { t: 'drawer', w: 1 } : { t: 'drawer', h: 'DRH' });
    for (let r = 0; r < rw; r++) cells.push({ t: k.fixed ? 'fixed' : k.flap ? 'flap' : 'door', n: nd, w: 1 });
    if (niche) cells.push({ t: k.appl === 'fridge' ? 'fridge' : k.appl === 'oven' ? 'oven' : k.appl === 'mw' ? 'mw' : 'niche', h: niche });
    if (!cells.length) cells.push({ t: 'open', w: 1 });
    return [{ f: 1, cells }];
  }
  const KFRONT = { door: 1, hdoor: 1, flap: 1, fixed: 1, drawer: 1, bdrawer: 1, slide: 1 };
  function kUnitBox(id, name, k) {
    const d = KDIM[k.cat].slice(); if (k.h) d[1] = k.h; if (k.d) d[2] = k.d; const W0 = k.w || d[0];
    const secs = kLay(k); const anyOpen = secs.some(s => s.cells.some(c => c.t === 'open'));
    const inputs = [{ k: 'W', label: 'العرض', def: W0 }, { k: 'H', label: 'الارتفاع', def: d[1] }, { k: 'D', label: 'العمق', def: d[2] }, { k: 'S', label: 'عدد الرفوف', def: anyOpen ? 2 : (k.cat === 'tall' ? 4 : 1) }].concat(KH);
    const derived = [{ k: 'IW', f: 'if(STR==1,W-2*TS,W-2*T)' }, { k: 'ID', f: 'if(STR==1,D-2*TS,D-0.3)' }, { k: 'IH', f: 'if(STR==1,H-2*TS,H-2*T)' }];
    const parts = [
      { name: 'علبة رأسي', mat: '@tube', qty: 'if(STR==1,' + (4 + 2 * (secs.length - 1)) + ',0)', len: 'H', angle: '90°', group: 'frame' },
      { name: 'علبة عرضي', mat: '@tube', qty: 'if(STR==1,if(JA==45,0,4),0)', len: 'IW', angle: '90°', group: 'frame' },
      { name: 'علبة عرضي', mat: '@tube', qty: 'if(STR==1,if(JA==45,4,0),0)', len: 'W', angle: '45°', group: 'frame' },
      { name: 'علبة عمق', mat: '@tube', qty: 'if(STR==1,if(JA==45,0,' + (4 + 2 * (secs.length - 1)) + '),0)', len: 'ID', angle: '90°', group: 'frame' },
      { name: 'علبة عمق', mat: '@tube', qty: 'if(STR==1,if(JA==45,4,0),0)', len: 'D', angle: '45°', group: 'frame' },
      { name: 'علبة عمق وسط', mat: '@tube', qty: 'if(STR==1,if(JA==45,' + 2 * (secs.length - 1) + ',0),0)', len: 'ID', angle: '90°', group: 'frame' },
      { name: 'جنب', mat: '@panel', qty: '2', w: 'if(STR==1,ID+0.4,D)', h: 'if(STR==1,IH+0.4,H)', group: 'panel' },
      { name: 'أرضية', mat: '@panel', qty: '1', w: 'IW+if(STR==1,0.4,0)', h: 'ID', group: 'panel' },
      { name: k.cat === 'base' ? 'مرابط علوية' : 'سقف', mat: '@panel', qty: k.cat === 'base' ? 'if(STR==1,0,2)' : '1', w: 'IW+if(STR==1,0.4,0)', h: k.cat === 'base' ? '10' : 'ID', group: 'panel' },
      { name: 'ضهر', mat: '@back', qty: '1', w: 'if(BM==2,W,if(BM==3,W-0.4,if(STR==1,IW+0.4,W-0.4)))', h: 'if(BM==2,H,if(BM==3,H-0.4,if(STR==1,IH+0.4,H-0.4)))', group: 'panel' },
      { name: 'رف', mat: '@panel', qty: 'S', w: secs.length > 1 ? 'round(IW/' + secs.length + '-1,1)' : 'IW-0.2', h: 'ID-2', group: 'panel' }];
    if (secs.length > 1) parts.push({ name: 'جنب أوسط (فاصل)', mat: '@panel', qty: String(secs.length - 1), w: 'if(STR==1,ID+0.4,D)', h: 'if(STR==1,IH+0.4,H)', group: 'panel' });
    const inf = k.glass ? 'k_glass4' : '@infill';
    const doorSet = (leaf, q, wv, hv, tag, glass) => [
      { name: leaf + ' رأسي' + tag, mat: '@door', qty: 'if(DJ==45,' + 2 * q + ',0)', len: hv, angle: '45°', group: 'sash' },
      { name: leaf + ' عرضي' + tag, mat: '@door', qty: 'if(DJ==45,' + 2 * q + ',0)', len: wv, angle: '45°', group: 'sash' },
      { name: leaf + ' رأسي' + tag, mat: '@door', qty: 'if(DJ==45,0,' + 2 * q + ')', len: hv, angle: '90°', group: 'sash' },
      { name: leaf + ' عرضي' + tag, mat: '@door', qty: 'if(DJ==45,0,' + 2 * q + ')', len: wv + '-2*DPF', angle: '90°', group: 'sash' },
      { name: (glass ? 'زجاج ' : 'حشو ') + leaf + tag, mat: glass ? 'k_glass4' : '@infill', qty: String(q), w: wv + '-2*DPF+2*DPI', h: hv + '-2*DPF+2*DPI', group: 'glass' }];
    let handles = 0, hinge = [], flaps = 0, rails = 0, baskets = 0, slides = 0, rub = [];
    secs.forEach((sc, si) => {
      const SW = 'SW' + si, A = 'A' + si; derived.push({ k: SW, f: 'W*' + sc.f });
      const fixed = sc.cells.filter(c => c.h !== undefined).map(c => String(c.h)); const auto = sc.cells.filter(c => c.h === undefined);
      const sumW = auto.reduce((a, c) => a + (c.w || 1), 0) || 1;
      derived.push({ k: A, f: '(H-DG-' + (fixed.length ? '(' + fixed.join('+') + ')' : '0') + '-' + auto.length + '*DG)/' + sumW });
      sc.cells.forEach((c, ci) => {
        const n = c.n || 1; const hv = c.h !== undefined ? 'round((' + c.h + ')-DG,1)' : 'round(' + A + '*' + (c.w || 1) + ',1)';
        const wv = 'round((' + SW + '-DG*' + (n + 1) + ')/' + n, cw = wv + ',1)'; const tag = secs.length > 1 || sc.cells.length > 1 ? ' [' + (si + 1) + '.' + (ci + 1) + ']' : '';
        const hb = (x) => x + '-HB*HBV';
        if (c.t === 'door' || c.t === 'hdoor' || c.t === 'flap') { parts.push(...doorSet('درفة', n, cw, hb(hv), tag, k.glass)); handles += n; rub.push(n + '*(' + cw + '+' + hv + ')'); if (c.t === 'flap') { flaps += n; hinge.push(String(2 * n)); } else hinge.push(n + '*if(' + hv + '>160,4,if(' + hv + '>90,3,2))'); }
        else if (c.t === 'fixed') parts.push(...doorSet('ثابت', n, cw, hv, tag, false));
        else if (c.t === 'slide') { const sw = 'round((' + SW + '+4)/2,1)'; parts.push(...doorSet('درفة جرار', 2, sw, hv, tag, false)); handles += 2; slides++; }
        else if (c.t === 'drawer' || c.t === 'bdrawer') {
          const fh = c.t === 'bdrawer' ? 'max(10,round(' + hv + '*0.35,1))' : hb(hv);
          parts.push(
            { name: 'وش درج رأسي' + tag, mat: '@door', qty: 'if(DJ==45,' + 2 * n + ',0)', len: fh, angle: '45°', group: 'sash' },
            { name: 'وش درج عرضي' + tag, mat: '@door', qty: 'if(DJ==45,' + 2 * n + ',0)', len: cw, angle: '45°', group: 'sash' },
            { name: 'وش درج رأسي' + tag, mat: '@door', qty: 'if(DJ==45,0,' + 2 * n + ')', len: fh, angle: '90°', group: 'sash' },
            { name: 'وش درج عرضي' + tag, mat: '@door', qty: 'if(DJ==45,0,' + 2 * n + ')', len: cw + '-2*DPF', angle: '90°', group: 'sash' },
            { name: 'حشو وش الدرج' + tag, mat: '@infill', qty: String(n), w: cw + '-2*DPF+2*DPI', h: fh + '-2*DPF+2*DPI', group: 'glass' });
          if (c.t === 'drawer') parts.push(
            { name: 'جنب درج' + tag, mat: '@panel', qty: String(2 * n), w: 'D-6', h: 'max(8,' + hv + '-6)', group: 'panel' },
            { name: 'قدام وورا درج' + tag, mat: '@panel', qty: String(2 * n), w: 'round(' + SW + '-8,1)', h: 'max(8,' + hv + '-6)', group: 'panel' },
            { name: 'قاع درج' + tag, mat: '@back', qty: String(n), w: 'round(' + SW + '-6,1)', h: 'D-6', group: 'panel' });
          else baskets += n;
          handles += n; rails += n;
        } else if (c.t === 'basket') { baskets += n; rails += n; }
        else if (c.t === 'oven' || c.t === 'mw') parts.push({ name: 'رف ' + (c.t === 'oven' ? 'الفرن' : 'الميكرويف') + tag, mat: '@panel', qty: '1', w: 'round(' + SW + '-4,1)', h: 'ID-2', group: 'panel' });
      });
    });
    parts.push({ name: 'قطاع مقبض بيلت إن', mat: 'k_hbar', qty: handles ? 'HB' : '0', len: 'W', angle: '90°', group: 'sash' });
    const accs = [{ mat: 'k_conn', qty: 'if(STR==1,' + (8 + 4 * (secs.length - 1)) + ',0)' }, { mat: 'k_screw', qty: 'if(STR==1,16,24)' }, { mat: 'k_pin', qty: '4*S' }];
    if (handles) accs.push({ mat: 'k_handle', qty: 'if(HB==1,0,' + handles + ')' });
    if (hinge.length) accs.push({ mat: 'k_hinge', qty: hinge.join('+') });
    if (rub.length) accs.push({ mat: 'k_drub', qty: 'round(2*(' + rub.join('+') + ')/100,1)' });
    if (flaps) accs.push({ mat: 'k_flap', qty: String(flaps) });
    if (rails) accs.push({ mat: 'k_rail', qty: String(rails) });
    if (baskets) accs.push({ mat: 'k_basket', qty: String(baskets) });
    if (slides) accs.push({ mat: 'k_slide', qty: String(slides) });
    if (k.cargo) accs.push({ mat: 'k_cargo', qty: '1' });
    if (k.rack) accs.push({ mat: 'k_rack', qty: '1' });
    if (k.cat !== 'wall') accs.push({ mat: 'k_leg', qty: 'if(W>100,6,4)' }); else accs.push({ mat: 'k_hanger', qty: 'if(W>100,3,2)' });
    const rate = k.cat === 'tall' ? 900 : k.cat === 'base' ? 600 : 500;
    return T(id, { ind: 'alu', name, icon: k.grp === 'fixed' ? '▯' : k.cat === 'base' ? '⬛' : k.cat === 'wall' ? '🔲' : '🚪', inputs, derived, parts,
      slots: [{ k: 'tube', label: 'العلبة', role: 'mat', def: 'k_tube30', opts: ['k_tube25', 'k_tube30', 'k_tube40'] },
        { k: 'panel', label: 'ألواح الهيكل', role: 'mat', def: 'k_hpl', opts: ['k_hpl', 'k_fib4', 'k_fib2', 'k_clad4', 'k_clad2', 'k_uv', 'k_acr', 'k_flat18'] },
        { k: 'back', label: 'الضهر', role: 'mat', def: 'k_back', opts: ['k_back', 'k_fib2', 'k_clad2', 'k_hpl'] },
        { k: 'door', label: 'قطاع الدرفة', role: 'mat', def: 'k_door_flat', opts: KDOORS.map(x => x[0]) },
        { k: 'infill', label: 'حشو الدرف', role: 'mat', def: 'k_hpl', opts: ['k_hpl', 'k_fib4', 'k_fib2', 'k_clad4', 'k_clad2', 'k_uv', 'k_acr', 'k_flat18'] }],
      accs, labor: 'W/100*' + rate * (secs.length > 1 ? 1.1 : 1),
      smart: { type: 'kitchen', brandId: 'std', brand: 'مطابخ ألوميتال', k: Object.assign({}, k, { secs, shape: 'box' }) } });
  }
  const C_ = (t, o) => Object.assign({ t }, o || {});
  const Dr = (n, w) => C_('door', { n: n || 1, w: w || 1 }), Hd = (w) => C_('hdoor', { w: w || 1 }), Fl = (w) => C_('flap', { w: w || 1 }), Fx = (n, w) => C_('fixed', { n: n || 1, w: w || 1 });
  const Dw = () => C_('drawer', { h: 'DRH' }), DwB = (w) => C_('drawer', { w: w || 1 }), Op = (w) => C_('open', { w: w || 1 }), Ni = (h) => C_('niche', { h }), Ov = (h) => C_('oven', { h: h || 60 }), Mw = (h) => C_('mw', { h: h || 40 });
  const S1 = (...cells) => [{ f: 1, cells }], S2 = (f, a, b) => [{ f, cells: a }, { f: Math.round((1 - f) * 1000) / 1000, cells: b }];
  function kUnit(id, name, k) { return (k.shape || 'box') === 'box' ? kUnitBox(id, name, k) : kUnitShape(id, name, k); }
  TEMPLATES.push(
    // ===== base (with legs) =====
    kUnit('kb_1d', 'درفة واحدة', { cat: 'base', w: 45, secs: S1(Dr(1)) }),
    kUnit('kb_2d', 'درفتين', { cat: 'base', w: 80, secs: S1(Dr(2)) }),
    kUnit('kb_3d', '3 درف', { cat: 'base', w: 120, secs: S1(Dr(3)) }),
    kUnit('kb_dr1d', 'درج ودرفة', { cat: 'base', w: 45, secs: S1(Dw(), Dr(1)) }),
    kUnit('kb_dr2d', 'درج ودرفتين', { cat: 'base', w: 80, secs: S1(Dw(), Dr(2)) }),
    kUnit('kb_2hd', 'درفتين أفقي', { cat: 'base', w: 60, secs: S1(Hd(), Hd()) }),
    kUnit('kb_troll', 'تروللي', { cat: 'base', w: 20, secs: S1(DwB()) }),
    kUnit('kb_2drbox', 'درجين علبة', { cat: 'base', w: 60, secs: S1(DwB(), DwB()) }),
    kUnit('kb_2dr1d', 'درجين ودرفة', { cat: 'base', w: 60, secs: S1(Dw(), Dw(), Dr(1)) }),
    kUnit('kb_2dr1dr', 'درجين ودرج', { cat: 'base', w: 60, secs: S1(Dw(), Dw(), DwB()) }),
    kUnit('kb_1dr2dr', 'درج ودرجين', { cat: 'base', w: 60, secs: S1(Dw(), DwB(), DwB()) }),
    kUnit('kb_3dr', '3 درج', { cat: 'base', w: 60, secs: S1(DwB(0.6), DwB(), DwB()) }),
    kUnit('kb_4dr', '4 درج', { cat: 'base', w: 60, secs: S1(DwB(), DwB(), DwB(), DwB()) }),
    kUnit('kb_5dr', '5 درج', { cat: 'base', w: 60, secs: S1(DwB(), DwB(), DwB(), DwB(), DwB()) }),
    kUnit('kb_open', 'بدون درفة', { cat: 'base', w: 30, secs: S1(Op()) }),
    kUnit('kb_oven', 'درج وفرن', { cat: 'base', w: 60, secs: S1(Ov(60), DwB()) }),
    kUnit('kb_1df', 'درفة وثابت', { cat: 'base', w: 100, secs: S2(0.45, [Dr(1)], [Fx(1)]) }),
    kUnit('kb_2df', 'درفتين وثابت', { cat: 'base', w: 120, secs: S2(0.5, [Dr(2)], [Fx(1)]) }),
    kUnit('kb_d2dr', 'درفة ودرجين', { cat: 'base', w: 90, secs: S2(0.45, [Dr(1)], [DwB(), DwB()]) }),
    kUnit('kb_d2hd', 'درفة ودرفتين أفقي', { cat: 'base', w: 90, secs: S2(0.45, [Dr(1)], [Hd(), Hd()]) }),
    kUnit('kb_d2d', 'درفة ودرفتين', { cat: 'base', w: 120, secs: S2(0.333, [Dr(1)], [Dr(2)]) }),
    kUnit('kb_2d2dr1d', '+ درجين ودرفة', { cat: 'base', w: 120, secs: S2(0.5, [Dr(2)], [Dw(), Dw(), Hd()]) }),
    kUnit('kb_2d4dr', 'درفتين وأدراج', { cat: 'base', w: 120, secs: S2(0.5, [Dr(2)], [DwB(), DwB(), DwB(), DwB()]) }),
    kUnit('kb_d4dr', 'درفة وأدراج', { cat: 'base', w: 100, secs: S2(0.45, [Dr(1)], [DwB(), DwB(), DwB(), DwB()]) }),
    kUnit('kb_2d2hd', '+ درفتين أفقي', { cat: 'base', w: 120, secs: S2(0.5, [Dr(2)], [Hd(), Hd()]) }),
    kUnit('kb_2d2box', '+ درجين علبة', { cat: 'base', w: 120, secs: S2(0.5, [Dr(2)], [DwB(), DwB()]) }),
    kUnit('kb_2d2dr1dr', '+ درجين ودرج', { cat: 'base', w: 120, secs: S2(0.5, [Dr(2)], [Dw(), Dw(), DwB()]) }),
    kUnit('kb_bamboo', 'بامبو بدرف', { cat: 'base', w: 45, secs: S1(C_('bdrawer'), C_('bdrawer'), C_('bdrawer')) }),
    kUnit('kb_bskt', 'سبت بامبو', { cat: 'base', w: 45, secs: S1(C_('basket'), C_('basket'), C_('basket')) }),
    kUnit('kb_slide', 'درفتين جرار', { cat: 'base', w: 120, secs: S1(C_('slide', { w: 1 })) }),
    kUnit('kb_sink', 'وحدة حوض', { cat: 'base', w: 90, secs: S1(Dr(2)), appl: 'sink' }),
    kUnit('kb_sink1', 'حوض درفة', { cat: 'base', w: 60, secs: S1(Dr(1)), appl: 'sink' }),
    kUnit('kb_dw', 'مكان غسالة أطباق', { cat: 'base', w: 60, secs: S1(Fx(1)), appl: 'dw' }),
    kUnit('kb_cargo', 'كارجو سحب', { cat: 'base', w: 30, secs: S1(DwB()), cargo: true }),
    // ===== wall (no legs) =====
    kUnit('kw_1d', 'درفة واحدة', { cat: 'wall', w: 45, secs: S1(Dr(1)) }),
    kUnit('kw_flap', 'درفة قلاب', { cat: 'wall', w: 80, h: 40, secs: S1(Fl()) }),
    kUnit('kw_2d', 'درفتين', { cat: 'wall', w: 80, secs: S1(Dr(2)) }),
    kUnit('kw_2flap', 'درفتين قلاب', { cat: 'wall', w: 80, secs: S1(Fl(), Fl()) }),
    kUnit('kw_1df', 'درفة وثابت', { cat: 'wall', w: 80, secs: S2(0.45, [Dr(1)], [Fx(1)]) }),
    kUnit('kw_2df', 'درفتين وثابت', { cat: 'wall', w: 100, secs: S2(0.55, [Dr(2)], [Fx(1)]) }),
    kUnit('kw_mw', 'ميكرويف', { cat: 'wall', w: 60, h: 90, secs: S1(Fl(), Mw(40)) }),
    kUnit('kw_1dn', 'درفة وفراغ', { cat: 'wall', w: 45, secs: S1(Dr(1), Ni(25)) }),
    kUnit('kw_2dn', 'درفتين وفراغ', { cat: 'wall', w: 80, secs: S1(Dr(2), Ni(25)) }),
    kUnit('kw_open', 'أرفف مفتوحة', { cat: 'wall', w: 30, secs: S1(Op()) }),
    kUnit('kw_d2f', 'درفة وقلابين', { cat: 'wall', w: 90, secs: S2(0.4, [Dr(1)], [Fl(), Fl()]) }),
    kUnit('kw_d2d', 'درفة ودرفتين', { cat: 'wall', w: 120, secs: S2(0.333, [Dr(1)], [Dr(2)]) }),
    kUnit('kw_3d', '3 درف', { cat: 'wall', w: 120, secs: S1(Dr(3)) }),
    kUnit('kw_f2d', 'قلاب ودرفتين', { cat: 'wall', w: 80, secs: S1(Fl(0.4), Dr(2)) }),
    kUnit('kw_pd2dn', '+ درفتين وفراغ', { cat: 'wall', w: 120, secs: S2(0.333, [Dr(1)], [Dr(2), Ni(25)]) }),
    kUnit('kw_pdn', '+ درفة وفراغ', { cat: 'wall', w: 90, secs: S2(0.45, [Dr(1)], [Dr(1), Ni(25)]) }),
    kUnit('kw_2df2', 'درفتين وقلاب', { cat: 'wall', w: 80, secs: S1(Dr(2), Fl(0.4)) }),
    kUnit('kw_glass', 'درفتين زجاج', { cat: 'wall', w: 80, glass: true, secs: S1(Dr(2)) }),
    kUnit('kw_rack', 'مصفاية أطباق', { cat: 'wall', w: 80, rack: true, secs: S1(Dr(2)) }),
    kUnit('kw_hood', 'وحدة شفاط', { cat: 'wall', w: 60, h: 40, appl: 'hood', secs: S1(Fl()) }),
    // ===== tall =====
    kUnit('kt_1d', 'دولاب درفة', { cat: 'tall', w: 45, secs: S1(Dr(1), Dr(1)) }),
    kUnit('kt_2d', 'دولاب درفتين', { cat: 'tall', w: 80, secs: S1(Dr(2), Dr(2, 0.6)) }),
    kUnit('kt_oven', 'دولاب بفرن', { cat: 'tall', w: 60, secs: S1(Dr(2), Ov(60), Dr(2, 1.2)) }),
    kUnit('kt_long', 'درفة طويلة', { cat: 'tall', w: 45, secs: S1(Dr(1, 0.35), Dr(1)) }),
    kUnit('kt_d4dr', 'درفة وأدراج', { cat: 'tall', w: 45, secs: S1(Dr(1), Dw(), Dw(), Dw(), Dw()) }),
    kUnit('kt_2d4dr', 'درفتين وأدراج', { cat: 'tall', w: 80, secs: S1(Dr(2), Dw(), Dw(), Dw(), Dw()) }),
    kUnit('kt_2full', 'درفتين كاملة', { cat: 'tall', w: 80, secs: S1(Dr(2)) }),
    kUnit('kt_1full', 'درفة كاملة', { cat: 'tall', w: 45, secs: S1(Dr(1)) }),
    kUnit('kt_2df', 'درفتين وقلاب', { cat: 'tall', w: 80, secs: S1(Fl(0.3), Dr(2)) }),
    kUnit('kt_2dov', 'درفتين وفرن', { cat: 'tall', w: 60, secs: S1(Ov(60), Dr(2)) }),
    kUnit('kt_fridge', 'دولاب تلاجة', { cat: 'tall', w: 80, appl: 'fridge', secs: S1(Fl(), C_('fridge', { h: 175 })) }),
    kUnit('kt_pantry', 'دولاب كرار بأدراج', { cat: 'tall', w: 60, secs: S1(Dr(2, 0.8), Dr(2), Dw(), Dw()) }),
    // corners
    kUnit('kb_cd', 'ركنة سفلي', { cat: 'base', grp: 'corner', shape: 'diag', nd: 1, w: 90, w2: 90, pair: 'kw_cd' }),
    kUnit('kb_c90', 'ركنة 90 سفلي', { cat: 'base', grp: 'corner', shape: 'l90', nd: 1, w: 90, w2: 90, pair: 'kw_c90' }),
    kUnit('kb_cd2', 'ركنة درفتين سفلي', { cat: 'base', grp: 'corner', shape: 'diag', nd: 2, w: 100, w2: 100, pair: 'kw_cd2' }),
    kUnit('kw_cd', 'ركنة علوي', { cat: 'wall', grp: 'corner', shape: 'diag', nd: 1, w: 60, w2: 60, pair: 'kb_cd' }),
    kUnit('kw_c90', 'ركنة 90 علوي', { cat: 'wall', grp: 'corner', shape: 'l90', nd: 1, w: 60, w2: 60, pair: 'kb_c90' }),
    kUnit('kw_cd2', 'ركنة درفتين علوي', { cat: 'wall', grp: 'corner', shape: 'diag', nd: 2, w: 70, w2: 70, pair: 'kb_cd2' }),
    kUnit('kb_end', 'نهاية سفلي', { cat: 'base', grp: 'corner', shape: 'end', open: true, w: 30, pair: 'kw_end' }),
    kUnit('kw_end', 'نهاية علوي', { cat: 'wall', grp: 'corner', shape: 'end', open: true, w: 30, pair: 'kb_end' }),
    // fixed
    kUnit('kb_fix', 'ثابت سفلي', { cat: 'base', grp: 'fixed', nd: 1, fixed: true, w: 30, pair: 'kw_fix' }),
    kUnit('kw_fix', 'ثابت علوي', { cat: 'wall', grp: 'fixed', nd: 1, fixed: true, w: 30, pair: 'kb_fix' }),
    kUnit('kt_fix', 'ثابت دولاب', { cat: 'tall', grp: 'fixed', nd: 1, rw: 2, fixed: true, w: 30 }),
    kUnit('kb_side', 'جنب ثابت سفلي', { cat: 'base', grp: 'fixed', shape: 'panel', w: 2, pair: 'kw_side' }),
    kUnit('kw_side', 'جنب ثابت علوي', { cat: 'wall', grp: 'fixed', shape: 'panel', w: 2, pair: 'kb_side' }),
    kUnit('kt_side', 'جنب ثابت دولاب', { cat: 'tall', grp: 'fixed', shape: 'panel', w: 2 }),
    kUnit('kb_fill', 'فلر سفلي', { cat: 'base', grp: 'fixed', shape: 'filler', w: 8, pair: 'kw_fill' }),
    kUnit('kw_fill', 'فلر علوي', { cat: 'wall', grp: 'fixed', shape: 'filler', w: 8, pair: 'kb_fill' }),
    kUnit('kw_shelf', 'رف حائط', { cat: 'wall', grp: 'fixed', shape: 'shelf', w: 80, h: 4, d: 25 })
  );

  const SETTINGS = {
    shopName: 'ورشتي', shopPhone: '', shopAddress: '', currency: 'ج.م', kerfMm: 3, minRemnant: 50, wasteAllowPct: 10,
    quoteNote: 'الأسعار سارية لمدة 7 أيام. يتم دفع عربون عند الاتفاق والباقي عند التسليم.', defaultProfit: 0
  };

  const STAGES = [
    { id: 'measure', name: 'معاينة ومقاسات', color: '#7a8699' },
    { id: 'quote', name: 'عرض سعر', color: '#2f80b5' },
    { id: 'agreed', name: 'تم الاتفاق', color: '#8e6bbf' },
    { id: 'cut', name: 'قص', color: '#e08a1e' },
    { id: 'assemble', name: 'تجميع', color: '#d0662a' },
    { id: 'install', name: 'تركيب', color: '#2aa198' },
    { id: 'done', name: 'تم التسليم', color: '#3c9a4a' },
    { id: 'cancel', name: 'ملغي', color: '#b54848' }
  ];

  // Default catalog (used to create catalog.json and as offline fallback)
  function defaultCatalog() {
    const specs = INDUSTRIES.filter(i => i.id !== 'other').map(i => {
      const tpls = TEMPLATES.filter(t => t.ind === i.id).map(t => { const c = JSON.parse(JSON.stringify(t)); delete c.ind; return c; });
      const used = new Set(); tpls.forEach(t => (t.parts || []).concat(t.accs || []).forEach(p => used.add(p.mat)));
      const mats = MATERIALS.filter(m => m.ind === i.id || used.has(m.id)).map(m => { const c = JSON.parse(JSON.stringify(m)); delete c.ind; return c; });
      return { id: i.id, name: i.name, icon: i.icon, color: i.color, active: true, desc: '', materials: mats, templates: tpls, brands: JSON.parse(JSON.stringify(BRANDS[i.id] || [])), catalogs: [] };
    });
    return {
      version: 1, updated: '2026-12-12',
      config: { whatsapp: '', trialDays: 14, welcomeTitle: 'أهلاً بيك في الأسطى', welcomeText: 'برنامج الورشة اللي في جيبك: ارفع المقاسات، اعرف هتقطع إزاي بأقل هالك، اطلع عرض السعر، وتابع شغلك وفلوسك.', allowSpecChange: true, colors: KCOLORS.map(c => Object.assign({}, c)) },
      specialties: specs
    };
  }

  function freshDB(spec, profile) {
    const mats = {}, tpls = {};
    if (spec) {
      (spec.materials || []).forEach(m => { mats[m.id] = Object.assign({ stock: 0 }, JSON.parse(JSON.stringify(m)), { src: 'cat' }); });
      (spec.templates || []).forEach(t => { tpls[t.id] = Object.assign(JSON.parse(JSON.stringify(t)), { src: 'cat', ind: spec.id }); });
    }
    return {
      v: 2, settings: JSON.parse(JSON.stringify(SETTINGS)), materials: mats, templates: tpls,
      spec: spec ? { id: spec.id, name: spec.name, icon: spec.icon, color: spec.color } : null, profile: profile || null, catVersion: 0,
      customers: {}, jobs: {}, workers: {}, attendance: [], workerTx: [], cash: [], remnants: [], counters: { job: 0 }
    };
  }

  const api = { INDUSTRIES, MATERIALS, TEMPLATES, SETTINGS, STAGES, freshDB, defaultCatalog, kUnit, KCOLORS, KDOORS, kLay };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.OstaData = api;
})(typeof self !== 'undefined' ? self : this);
