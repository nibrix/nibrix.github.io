/*! © 2026 Nibrix (nibrix.github.io) — الأسطى | Osta. All rights reserved. Unauthorized copying, modification, redistribution or reverse-engineering is prohibited. */
/* Osta default data: industries, materials, templates. All sizes in cm, prices in EGP. */
(function (root) {
  'use strict';
  const INDUSTRIES = [
    { id: 'alu', name: 'ألوميتال', icon: '🪟', color: '#2f80b5' },
    { id: 'wood', name: 'نجارة', icon: '🪵', color: '#a86b32' },
    { id: 'pvc', name: 'يو بي في سي (uPVC)', icon: '🏠', color: '#0f766e' },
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
  // ---- Brand: PS (السلام لتجارة الألومنيوم / CAluminium) — codes & weights from the PS catalogues the owner supplied ----
  // 6600/9600/5600 weights: CAluminium "PS Profiles" (2022). 4800 weights: Al-Salam PS 4800 hinged catalogue.
  const PB = (id, code, name, weight) => M(id, { ind: 'alu', kind: 'bar', name, code, weight, length: 600, price: 0, priceMode: 'bar', brand: 'ps' });
  const PA = (id, name, unit) => M(id, { ind: 'alu', kind: 'acc', name, unit: unit || 'قطعة', price: 0, brand: 'ps' });
  MATERIALS.push(
    // PS 6600 — جرار صغير
    PB('ps_6600', 'PS 6600', 'PS 6600 — حلق جرار سكتين', 0.758),
    PB('ps_6622', 'PS 6622', 'PS 6600 — حلق بجناح', 0.870),
    PB('ps_6601', 'PS 6601', 'PS 6600 — حلق ببار مدوّر', 0.900),
    PB('ps_6621', 'PS 6621', 'PS 6600 — حلق بجناح وبار مدوّر', 1.012),
    PB('ps_6652', 'PS 6652', 'PS 6600 — حلق بجناح وبار عدل', 0.945),
    PB('ps_6602', 'PS 6602', 'PS 6600 — ضلفة (رباط وعادة)', 0.550),
    PB('ps_6607', 'PS 6607', 'PS 6600 — ضلفة سكينة (تقابل)', 0.520),
    PB('ps_6603', 'PS 6603', 'PS 6600 — شبك تقابل', 0.223),
    PB('ps_6648', 'PS 6648', 'PS 6600 — ثابت / وسط', 0.630),
    PB('ps_6606', 'PS 6606', 'PS 6600 — ضلفة سلك', 0.341),
    PB('ps_6606a', 'PS 6606A', 'PS 6600 — ضلفة سلك بمقبض', 0.372),
    PB('ps_6613', 'PS 6613', 'PS 6600 — مجرى سلك', 0.115),
    // PS 9600 — جرار كبير
    PB('ps_9601', 'PS 9601', 'PS 9600 — حلق جرار سكتين', 1.130),
    PB('ps_9632', 'PS 9632', 'PS 9600 — حلق بجناح', 1.190),
    PB('ps_9642', 'PS 9642', 'PS 9600 — حلق بجناح وبار مدوّر', 1.330),
    PB('ps_9652', 'PS 9652', 'PS 9600 — حلق بجناح وبار عدل', 1.330),
    PB('ps_9602', 'PS 9602', 'PS 9600 — ضلفة (رباط وعادة)', 0.726),
    PB('ps_9607', 'PS 9607', 'PS 9600 — ضلفة سكينة (تقابل)', 0.690),
    PB('ps_9603', 'PS 9603', 'PS 9600 — شبك تقابل', 0.329),
    PB('ps_9606', 'PS 9606', 'PS 9600 — ضلفة سلك', 0.460),
    PB('ps_9604', 'PS 9604', 'PS 9600 — غطاء مدوّر', 0.250),
    PB('ps_9623', 'PS 9623', 'PS 9600 — غطاء مدوّر صغير', 0.245),
    PB('ps_9624', 'PS 9624', 'PS 9600 — غطاء مسطح', 0.250),
    PB('ps_5606', 'PS 5606', 'PS — ثابت / وسط 91.8', 0.915),
    // PS 4800 — مفصلي
    PB('ps_4800', 'PS 4800', 'PS 4800 — حلق ثابت 48', 0.850),
    PB('ps_4801', 'PS 4801', 'PS 4800 — حلق مفصلي بجناح 76', 0.862),
    PB('ps_4802', 'PS 4802', 'PS 4800 — حلق مفصلي بجناح 96', 0.932),
    PB('ps_4805', 'PS 4805', 'PS 4800 — حلق مفصلي عدل 46', 0.770),
    PB('ps_4807', 'PS 4807', 'PS 4800 — ضلفة شباك 63.5', 0.860),
    PB('ps_4808', 'PS 4808', 'PS 4800 — ضلفة شباك 79.5', 1.020),
    PB('ps_4809', 'PS 4809', 'PS 4800 — قطاع تقابل ضلفتين (T)', 0.703),
    PB('ps_4815', 'PS 4815', 'PS 4800 — قائم وسط T 70', 0.860),
    PB('ps_4816', 'PS 4816', 'PS 4800 — قائم وسط 105', 1.257),
    PB('ps_4817', 'PS 4817', 'PS 4800 — عارضة 120', 1.510),
    PB('ps_4810', 'PS 4810', 'PS 4800 — ضلفة باب مدوّرة 63.5', 0.787),
    PB('ps_4820', 'PS 4820', 'PS 4800 — ضلفة باب 63.5', 0.792),
    PB('ps_4830', 'PS 4830', 'PS 4800 — ضلفة باب 63.5 (نوع 2)', 0.875),
    PB('ps_4814', 'PS 4814', 'PS 4800 — ضلفة باب بجناح', 0.632),
    PB('ps_4888', 'PS 4888', 'PS 4800 — ضلفة باب 79.5', 0.765),
    PB('ps_4879', 'PS 4879', 'PS 4800 — تقابل باب (T)', 0.850),
    PB('ps_4822', 'PS 4822', 'PS 4800 — حلق ببار مدوّر 96', 0.950),
    PB('ps_4832', 'PS 4832', 'PS 4800 — حلق ببار مدوّر 106.8', 1.060),
    PB('ps_4827', 'PS 4827', 'PS 4800 — ركنة / عتب', 0.450),
    PB('ps_4812', 'PS 4812', 'PS 4800 — كلبس مدوّر', 0.236),
    PB('ps_4811', 'PS 4811', 'PS 4800 — كلبس عدل', 0.254),
    PB('ps_4813', 'PS 4813', 'PS 4800 — كلبس مايل', 0.222),
    PB('ps_5624', 'PS 5624', 'PS — كلبس رفيع', 0.177),
    // PS 5600 — مفصلي (القطاعات بس لحد ما يوصل جدول التقطيع)
    PB('ps_5607', 'PS 5607', 'PS 5600 — ضلفة 64', 0.815),
    PB('ps_5608', 'PS 5608', 'PS 5600 — ضلفة 64×80', 0.970),
    PB('ps_5609', 'PS 5609', 'PS 5600 — حلق 48', 0.660),
    PB('ps_5610', 'PS 5610', 'PS 5600 — ضلفة 56', 0.896),
    PB('ps_5611', 'PS 5611', 'PS 5600 — كلبس', 0.181),
    PB('ps_5613', 'PS 5613', 'PS 5600 — كلبس مايل', 0.160),
    PB('ps_5615', 'PS 5615', 'PS 5600 — قائم وسط T', 0.890),
    PB('ps_5677', 'PS 5677', 'PS 5600 — ضلفة 56 (نوع 2)', 0.800),
    // إكسسوارات PS
    PA('ps_wheel66', 'طقم عجل PS 6600', 'طقم'), PA('ps_wheel96', 'طقم عجل PS 9600', 'طقم'),
    PA('ps_lock', 'سكاكة جرار PS'), PA('ps_dust', 'مانع أتربة PS'), PA('ps_cap', 'طبة تقابل 4 ضلف PS'),
    PA('ps_netkit', 'طقم تجميع ضلفة سلك PS', 'طقم'),
    PA('ps_hinge', 'مفصلة PS 4800'), PA('ps_handle', 'أوكرة مفصلي PS 4800'), PA('ps_espag', 'كريمون PS 4800'), PA('ps_bolt', 'ترباس ضلفة (علوي/سفلي)')
  );
  const psSlide = (id, o) => {
    const fr = o.frames, opts = fr.map((f, i) => [i + 1, f[1]]);
    return T(id, {
      ind: 'alu', name: o.name, icon: '🪟',
      smart: { type: 'slide', brandId: 'ps', brand: 'PS', series: o.series, verified: false, desc: o.desc },
      inputs: SMIN([{ k: 'N', label: 'عدد الضلف', t: 'choice', def: 2, ch: [[2, '2 ضلفة'], [4, '4 ضلف']] },
        { k: 'FRM', label: 'الحلق', t: 'choice', def: 1, ch: opts }, { k: 'NET', label: 'ضلفة سلك', t: 'bool', def: 0 }, OPT_GL]),
      derived: [{ k: 'BAR', f: 'if(FRM>=3,1,0)' },
        { k: 'SW', f: o.sw }, { k: 'SH', f: o.sh }, { k: 'NI', f: 'if(N==4,4,2)' }, { k: 'NH', f: 'SH+0.3' }],
      parts: fr.flatMap((f, i) => [
        { name: 'حلق عرضي', mat: f[0], qty: 'if(FRM==' + (i + 1) + ',2,0)', len: 'W', angle: '45°', group: 'frame' },
        { name: 'حلق جانبي', mat: f[0], qty: 'if(FRM==' + (i + 1) + ',2,0)', len: 'H', angle: '45°', group: 'frame' }]).concat([
        { name: 'ضلفة عرضي (رباط)', mat: o.sash, qty: '2*N', len: 'SW', angle: '45°', group: 'sash' },
        { name: 'ضلفة رأسي (عادة)', mat: o.sash, qty: '2*N-NI', len: 'SH', angle: '45°', group: 'sash' },
        { name: 'ضلفة رأسي (سكينة)', mat: o.intl, qty: 'NI', len: 'SH', angle: '45°', group: 'sash' },
        { name: 'شبك تقابل', mat: o.hook, qty: 'NI', len: 'SH', angle: '90°', group: 'sash' },
        { name: 'سلك عرضي', mat: o.net, qty: 'if(NET,2,0)', len: 'SW', angle: '45°', group: 'net' },
        { name: 'سلك رأسي', mat: o.net, qty: 'if(NET,2,0)', len: 'NH', angle: '45°', group: 'net' },
        { name: 'زجاج الضلفة', mat: 'gl_6f', qty: 'N*GL', w: 'SW-' + o.gl, h: 'SH-' + o.gl, group: 'glass' }]),
      accs: [
        { mat: 'alu_corner', qty: '4+4*N+if(NET,4,0)' }, { mat: o.wheel, qty: 'N' }, { mat: 'ps_lock', qty: 'N' }, { mat: 'ps_dust', qty: '2*N' },
        { mat: 'ps_cap', qty: 'if(N==4,1,0)' }, { mat: 'ps_netkit', qty: 'if(NET,1,0)' },
        { mat: 'sx_mesh', qty: 'if(NET,round(SW*NH/10000,2),0)' }, { mat: 'sx_rub_net', qty: 'if(NET,round(2*(SW+NH)/100,1),0)' },
        { mat: 'alu_brush', qty: 'round((4*N*SH+2*N*SW)/100,1)' }, { mat: 'sx_rub_glass', qty: 'round(N*2*(SW+SH)/100*GL,1)' },
        { mat: 'sx_spacer', qty: 'if(GL>1,round(N*2*(SW+SH)/100,1),0)' }
      ],
      labor: 'A*150'
    });
  };
  const psHinged = (id, o) => T(id, {
    ind: 'alu', name: o.name, icon: '🪟',
    smart: { type: 'hinged', brandId: 'ps', brand: 'PS', series: 'PS 4800', verified: o.verified, desc: o.desc },
    inputs: [{ k: 'W', label: 'عرض الفتحة (من الحيطة للحيطة)', def: o.n === 1 ? 70 : 120 }, { k: 'H', label: 'ارتفاع الفتحة', def: 120 }, { k: 'N', label: 'عدد الضلف', t: 'choice', def: o.n, hide: true, ch: [[o.n, o.n + ' ضلفة']] },
      { k: 'FRM', label: 'الحلق', t: 'choice', def: 1, ch: [[1, 'PS 4801 — جناح 76 (حلق +6)'], [2, 'PS 4802 — جناح 96 (حلق +10)']] },
      { k: 'SS', label: 'الضلفة', t: 'choice', def: 1, ch: [[1, 'PS 4807 — 63.5'], [2, 'PS 4808 — 79.5']] }, OPT_GL],
    derived: [{ k: 'FA', f: 'if(FRM==2,10,6)' }, { k: 'SW', f: o.sw }, { k: 'SH', f: 'H-4.2' }, { k: 'BW', f: 'SW-12.1' }, { k: 'BH', f: 'SH-12.1' }],
    parts: [
      { name: 'حلق عرضي', mat: 'ps_4801', qty: 'if(FRM==1,2,0)', len: 'W+FA', angle: '45°', group: 'frame' },
      { name: 'حلق جانبي', mat: 'ps_4801', qty: 'if(FRM==1,2,0)', len: 'H+FA', angle: '45°', group: 'frame' },
      { name: 'حلق عرضي', mat: 'ps_4802', qty: 'if(FRM==2,2,0)', len: 'W+FA', angle: '45°', group: 'frame' },
      { name: 'حلق جانبي', mat: 'ps_4802', qty: 'if(FRM==2,2,0)', len: 'H+FA', angle: '45°', group: 'frame' },
      { name: 'ضلفة عرضي', mat: 'ps_4807', qty: 'if(SS==1,2*N,0)', len: 'SW', angle: '45°', group: 'sash' },
      { name: 'ضلفة رأسي', mat: 'ps_4807', qty: 'if(SS==1,2*N,0)', len: 'SH', angle: '45°', group: 'sash' },
      { name: 'ضلفة عرضي', mat: 'ps_4808', qty: 'if(SS==2,2*N,0)', len: 'SW', angle: '45°', group: 'sash' },
      { name: 'ضلفة رأسي', mat: 'ps_4808', qty: 'if(SS==2,2*N,0)', len: 'SH', angle: '45°', group: 'sash' },
      { name: 'تقابل الضلفتين', mat: 'ps_4809', qty: 'if(N>1,1,0)', len: 'SH', angle: '90°', group: 'sash' },
      { name: 'كلبس عرضي', mat: 'ps_4812', qty: '2*N', len: 'BW', angle: '45°', group: 'bead' },
      { name: 'كلبس رأسي', mat: 'ps_4812', qty: '2*N', len: 'BH', angle: '45°', group: 'bead' },
      { name: 'زجاج الضلفة', mat: 'gl_6f', qty: 'N*GL', w: 'BW-0.5', h: 'BH-0.5', group: 'glass' }
    ],
    accs: [
      { mat: 'alu_corner', qty: '4+4*N' }, { mat: 'ps_hinge', qty: 'N*if(SH>120,3,2)' }, { mat: 'ps_handle', qty: '1' }, { mat: 'ps_espag', qty: '1' },
      { mat: 'ps_bolt', qty: 'if(N>1,2,0)' }, { mat: 'alu_rubber', qty: 'round(N*2*(SW+SH)/100,1)' },
      { mat: 'sx_rub_glass', qty: 'round(N*2*(BW+BH)/100*GL,1)' }, { mat: 'sx_spacer', qty: 'if(GL>1,round(N*2*(BW+BH)/100,1),0)' }
    ],
    labor: 'A*170'
  });
  TEMPLATES.push(
    psSlide('ps_6600_slide', {
      name: 'PS 6600 — Mini Sliding • جرار ميني', series: 'PS 6600', wheel: 'ps_wheel66', sash: 'ps_6602', intl: 'ps_6607', hook: 'ps_6603', net: 'ps_6606', gl: 11,
      sw: 'round(if(N==2,W/2,(W+7)/4),1)', sh: 'H-6.6',
      frames: [['ps_6600', 'PS 6600 — عادي', 0], ['ps_6622', 'PS 6622 — بجناح', 0], ['ps_6601', 'PS 6601 — ببار مدوّر', 1], ['ps_6621', 'PS 6621 — بجناح وبار مدوّر', 1], ['ps_6652', 'PS 6652 — بجناح وبار عدل', 1]],
      desc: 'جرار ميني للشبابيك — 2 ضلفة: العرض ÷ 2 • 4 ضلف: (العرض +7) ÷ 4 • الارتفاع −6.6 • الزجاج = الضلفة −11 • السلك = الضلفة والارتفاع +0.3. (فيه مرجع بيقول 4 ضلف: +5.8 و −6.5 — جرّب أول شباك)'
    }),
    psSlide('ps_9600_slide', {
      name: 'PS 9600 — Big Sliding • جرار كبير', series: 'PS 9600', wheel: 'ps_wheel96', sash: 'ps_9602', intl: 'ps_9607', hook: 'ps_9603', net: 'ps_9606', gl: 12.5,
      sw: 'round(if(N==2,(W+2)/2,(W+2.5)/4),1)', sh: 'H-9.5',
      frames: [['ps_9601', 'PS 9601 — عادي', 0], ['ps_9632', 'PS 9632 — بجناح', 0], ['ps_9642', 'PS 9642 — بجناح وبار مدوّر', 1], ['ps_9652', 'PS 9652 — بجناح وبار عدل', 1]],
      desc: 'جرار كبير للشبابيك والأبواب الواسعة — 2 ضلفة: (العرض +2) ÷ 2 • 4 ضلف: (العرض +2.5) ÷ 4 • الارتفاع −9.5 • الزجاج = الضلفة −12.5 • السلك = الضلفة والارتفاع +0.3. (مرجعين اختلفوا في ضلفتين: −2 أو +2 — جرّب أول شباك)'
    }),
    psHinged('ps_4800_1', { n: 1, verified: true, name: 'PS 4800 — Casement • شباك مفصلي ضلفة', sw: 'W-4.2',
      desc: 'من جدول تقطيع كتالوج PS 4800: الحلق +6 (4801) أو +10 (4802) • الضلفة −4.2 • الكلبس 4812 −12.1 • الزجاج محسوب من الكلبس −0.5. المقاسات من الحيطة للحيطة' }),
    psHinged('ps_4800_2', { n: 2, verified: false, name: 'PS 4800 — Casement • شباك مفصلي ضلفتين', sw: 'round((W-4.7)/2,1)',
      desc: 'الحلق والارتفاع والكلبس من الكتالوج • عرض الضلفة (العرض −4.7) ÷ 2 من مصدر خارجي — راجعه في أول شغلانة • تقابل 4809 على ضلفة واحدة' })
  );
  // ---- Sherif Ali Hassan — every profile of the 2022 general catalogue (codes from the catalogue; weights read from it, Jumbo & Tango checked by eye) ----
  MATERIALS.push(
    MB('mac_20802220', '2 080 2220', 'كلاسيك 80 — حلق — مجموعة 2000', 1.291),
    MB('mac_20802420', '2 080 2420', 'كلاسيك 80 — حلق — مجموعة 2000', 1.709),
    MB('mac_20802620', '2 080 2620', 'كلاسيك 80 — حلق — مجموعة 2000', 1.864),
    MB('mac_20803220', '2 080 3220', 'كلاسيك 80 — حلق — مجموعة 3000', 0.888),
    MB('mac_20803420', '2 080 3420', 'كلاسيك 80 — حلق — مجموعة 3000', 0.775),
    MB('mac_20803620', '2 080 3620', 'كلاسيك 80 — حلق — مجموعة 3000', 1.020),
    MB('mac_20804110', '2 080 4110', 'كلاسيك 80 — ضلفة — مجموعة 4000', 0.859),
    MB('mac_20804220', '2 080 4220', 'كلاسيك 80 — ضلفة — مجموعة 4000', 0.797),
    MB('mac_20804310', '2 080 4310', 'كلاسيك 80 — ضلفة — مجموعة 4000', 0.851),
    MB('mac_20804420', '2 080 4420', 'كلاسيك 80 — ضلفة — مجموعة 4000', 0.791),
    MB('mac_20804510', '2 080 4510', 'كلاسيك 80 — ضلفة — مجموعة 4000', 0.778),
    MB('mac_20804620', '2 080 4620', 'كلاسيك 80 — ضلفة — مجموعة 4000', 0.713),
    MB('mac_20805210', '2 080 5210', 'كلاسيك 80 — ضلفة سلك — مجموعة 5000', 1.013),
    MB('mac_20805220', '2 080 5220', 'كلاسيك 80 — ضلفة سلك — مجموعة 5000', 0.877),
    MB('mac_20809240', '2 080 9240', 'كلاسيك 80 — قطاع مساعد — مجموعة 9000', 0.156),
    MB('mac_20809610', '2 080 9610', 'كلاسيك 80 — قطاع مساعد — مجموعة 9000', 0.297),
    MB('mac_90011100', '9 001 1100', 'قطاعات مشتركة — قطاع مشترك', 0.092),
    MB('mac_90011302', '9 001 1302', 'قطاعات مشتركة — قطاع مشترك', 0.308),
    MB('mac_90011303', '9 001 1303', 'قطاعات مشتركة — قطاع مشترك', 0.284),
    MB('mac_90011304', '9 001 1304', 'قطاعات مشتركة — قطاع مشترك', 0.259),
    MB('mac_90011305', '9 001 1305', 'قطاعات مشتركة — قطاع مشترك', 0.263),
    MB('mac_90011308', '9 001 1308', 'قطاعات مشتركة — قطاع مشترك', 0.289),
    MB('mac_90011500', '9 001 1500', 'قطاعات مشتركة — قطاع مشترك', 0.348),
    MB('mac_90011502', '9 001 1502', 'قطاعات مشتركة — قطاع مشترك', 0.424),
    MB('mac_90011503', '9 001 1503', 'قطاعات مشتركة — قطاع مشترك', 0.403),
    MB('mac_90011504', '9 001 1504', 'قطاعات مشتركة — قطاع مشترك', 0.370),
    MB('mac_90011505', '9 001 1505', 'قطاعات مشتركة — قطاع مشترك', 0.383),
    MB('mac_90011507', '9 001 1507', 'قطاعات مشتركة — قطاع مشترك', 0.368),
    MB('mac_90011508', '9 001 1508', 'قطاعات مشتركة — قطاع مشترك', 0.402),
    MB('mac_90011700', '9 001 1700', 'قطاعات مشتركة — قطاع مشترك', 0),
    MB('mac_90011702', '9 001 1702', 'قطاعات مشتركة — قطاع مشترك', 0.473),
    MB('mac_90011703', '9 001 1703', 'قطاعات مشتركة — قطاع مشترك', 0.403),
    MB('mac_90011704', '9 001 1704', 'قطاعات مشتركة — قطاع مشترك', 0.484),
    MB('mac_90011705', '9 001 1705', 'قطاعات مشتركة — قطاع مشترك', 0.457),
    MB('mac_90021100', '9 002 1100', 'قطاعات مشتركة — قطاع مشترك', 0.543),
    MB('mac_90021200', '9 002 1200', 'قطاعات مشتركة — قطاع مشترك', 0.181),
    MB('mac_90021220', '9 002 1220', 'قطاعات مشتركة — قطاع مشترك', 0.289),
    MB('mac_90021700', '9 002 1700', 'قطاعات مشتركة — قطاع مشترك', 0.378),
    MB('mac_90031110', '9 003 1110', 'قطاعات مشتركة — قطاع مشترك', 0.192),
    MB('mac_90031231', '9 003 1231', 'قطاعات مشتركة — قطاع مشترك', 0.396),
    MB('mac_90031240', '9 003 1240', 'قطاعات مشتركة — قطاع مشترك', 0.400),
    MB('mac_90031241', '9 003 1241', 'قطاعات مشتركة — قطاع مشترك', 0.409),
    MB('mac_90031280', '9 003 1280', 'قطاعات مشتركة — قطاع مشترك', 0.319),
    MB('mac_90031350', '9 003 1350', 'قطاعات مشتركة — قطاع مشترك', 0.438),
    MB('mac_90031550', '9 003 1550', 'قطاعات مشتركة — قطاع مشترك', 0.502),
    MB('mac_90051100', '9 005 1100', 'قطاعات مشتركة — قطاع مشترك', 0.751),
    MB('mac_90051101', '9 005 1101', 'قطاعات مشتركة — قطاع مشترك', 0.588),
    MB('mac_90051400', '9 005 1400', 'قطاعات مشتركة — قطاع مشترك', 0.216),
    MB('mac_90059336', '9 005 9336', 'قطاعات مشتركة — قطاع مشترك', 0.626),
    MB('mac_90082040', '9 008 2040', 'قطاعات مشتركة — قطاع مشترك', 0.436),
    MB('mac_90085100', '9 008 5100', 'قطاعات مشتركة — قطاع مشترك', 2.414),
    MB('mac_90085140', '9 008 5140', 'قطاعات مشتركة — قطاع مشترك', 2.404),
    MB('mac_90093011', '9 009 3011', 'قطاعات مشتركة — قطاع مشترك', 0.118),
    MB('mac_21001020', '2 100 1020', 'جامبو 100 — حلق سكتين عادي (7.4) (J1027)', 1.504),
    MB('mac_21001120', '2 100 1120', 'جامبو 100 — حلق سكتين بجناح (9)', 1.768),
    MB('mac_21001130', '2 100 1130', 'جامبو 100 — حلق بجناح وبار 3 (J1013)', 1.667),
    MB('mac_21001150', '2 100 1150', 'جامبو 100 — حلق بجناح وبار 5.4', 1.784),
    MB('mac_21001320', '2 100 1320', 'جامبو 100 — حلق بشفة مدوّرة (9.4) (J1028)', 1.793),
    MB('mac_21001330', '2 100 1330', 'جامبو 100 — حلق مدوّر وبار 3', 1.861),
    MB('mac_21001350', '2 100 1350', 'جامبو 100 — حلق مدوّر وبار 5.4 (J1026)', 2.025),
    MB('mac_21001352', '2 100 1352', 'جامبو 100 — حلق مدوّر وبار مدوّر (J1026.2)', 2.098),
    MB('mac_21001420', '2 100 1420', 'جامبو 100 — حلق بجناح وشفة (11) (J1031)', 2.013),
    MB('mac_21001430', '2 100 1430', 'جامبو 100 — حلق بجناح وشفة وبار 3', 2.094),
    MB('mac_21001450', '2 100 1450', 'جامبو 100 — حلق بجناح وشفة وبار 5.4 (J1025)', 2.263),
    MB('mac_21001452', '2 100 1452', 'جامبو 100 — حلق بجناح وشفة وبار مدوّر (J1025.2)', 2.279),
    MB('mac_21001520', '2 100 1520', 'جامبو 100 — حلق بمجرى سلك (11.8)', 2.135),
    MB('mac_21001552', '2 100 1552', 'جامبو 100 — حلق بمجرى سلك وبار مدوّر', 2.447),
    MB('mac_21002020', '2 100 2020', 'جامبو 100 — حلق مجرى دبل عادي (7.4)', 1.527),
    MB('mac_21002030', '2 100 2030', 'جامبو 100 — حلق مجرى دبل وبار 3 (J1012)', 1.559),
    MB('mac_21002120', '2 100 2120', 'جامبو 100 — حلق مجرى دبل بجناح', 1.883),
    MB('mac_21002130', '2 100 2130', 'جامبو 100 — حلق مجرى دبل بجناح وبار', 1.755),
    MB('mac_21002300', '2 100 2300', 'جامبو 100 — حلق مجرى دبل مدوّر (9.4)', 1.646),
    MB('mac_21002320', '2 100 2320', 'جامبو 100 — حلق مجرى دبل مدوّر (J1038)', 1.772),
    MB('mac_21002350', '2 100 2350', 'جامبو 100 — حلق مجرى دبل مدوّر وبار 5.4', 1.956),
    MB('mac_21002352', '2 100 2352', 'جامبو 100 — حلق مجرى دبل مدوّر وبار مدوّر (J1037.2)', 2.041),
    MB('mac_21002420', '2 100 2420', 'جامبو 100 — حلق مجرى دبل بجناح وشفة (J1032)', 2.005),
    MB('mac_21002432', '2 100 2432', 'جامبو 100 — حلق مجرى دبل بجناح وبار مدوّر 3 (J1033.2)', 2.155),
    MB('mac_21002452', '2 100 2452', 'جامبو 100 — حلق مجرى دبل بجناح وبار مدوّر (J1035.2)', 2.271),
    MB('mac_21002453', '2 100 2453', 'جامبو 100 — حلق مجرى دبل بجناح وبار عدل (J1035.3)', 2.241),
    MB('mac_21002520', '2 100 2520', 'جامبو 100 — حلق مجرى دبل بمجرى سلك (J1029)', 2.147),
    MB('mac_21002552', '2 100 2552', 'جامبو 100 — حلق مجرى دبل بمجرى سلك وبار مدوّر', 2.423),
    MB('mac_21002820', '2 100 2820', 'جامبو 100 — حلق 3 سكة (13.4) (J1039)', 2.419),
    MB('mac_21002850', '2 100 2850', 'جامبو 100 — حلق 3 سكة ببار', 2.590),
    MB('mac_21004110', '2 100 4110', 'جامبو 100 — ضلفة (رباط وعادة) (J1040)', 1.415),
    MB('mac_21004113', '2 100 4113', 'جامبو 100 — ضلفة (نوع 2) (J1040.3)', 1.339),
    MB('mac_21004120', '2 100 4120', 'جامبو 100 — ضلفة 26.5 (J1042)', 1.318),
    MB('mac_21004141', '2 100 4141', 'جامبو 100 — ضلفة بجوان (J1048)', 1.253),
    MB('mac_21004214', '2 100 4214', 'جامبو 100 — ضلفة مجرى دبل (J1044)', 1.346),
    MB('mac_21004220', '2 100 4220', 'جامبو 100 — ضلفة 30 (J1043)', 1.292),
    MB('mac_21004224', '2 100 4224', 'جامبو 100 — ضلفة مجرى دبل 26.5 (J1045)', 1.265),
    MB('mac_21004414', '2 100 4414', 'جامبو 100 — سكينة (تقابل)', 1.694),
    MB('mac_21004424', '2 100 4424', 'جامبو 100 — سكينة مجرى دبل (J1045.1)', 1.613),
    MB('mac_21004518', '2 100 4518', 'جامبو 100 — ضلفة باب', 1.440),
    MB('mac_21004528', '2 100 4528', 'جامبو 100 — ضلفة باب 26.5', 1.334),
    MB('mac_21004630', '2 100 4630', 'جامبو 100 — ضلفة باب 30', 1.329),
    MB('mac_21004718', '2 100 4718', 'جامبو 100 — سكينة باب', 1.789),
    MB('mac_21005110', '2 100 5110', 'جامبو 100 — ضلفة سلك 2.6', 1.199),
    MB('mac_21005140', '2 100 5140', 'جامبو 100 — ضلفة سلك 3.4 (J1078)', 1.065),
    MB('mac_21006120', '2 100 6120', 'جامبو 100 — كلبس (J1061)', 0.205),
    MB('mac_21006180', '2 100 6180', 'جامبو 100 — كلبس صغير (J1062)', 0.149),
    MB('mac_21009210', '2 100 9210', 'جامبو 100 — طبة / حشو (J1091)', 0.140),
    MB('mac_21009220', '2 100 9220', 'جامبو 100 — حشو', 0.169),
    MB('mac_21009510', '2 100 9510', 'جامبو 100 — ركاب سلك (J1050)', 0.654),
    MB('mac_21009514', '2 100 9514', 'جامبو 100 — ركاب سلك (نوع 2) (J1052)', 0.584),
    MB('mac_21009518', '2 100 9518', 'جامبو 100 — ركاب سلك (نوع 3)', 0.594),
    MB('mac_21009560', '2 100 9560', 'جامبو 100 — ركاب سلك عريض', 1.352),
    MB('mac_21009610', '2 100 9610', 'جامبو 100 — وصلة تجميع (J1095)', 0.572),
    MB('mac_21009620', '2 100 9620', 'جامبو 100 — وصلة', 0.522),
    MB('mac_21009910', '2 100 9910', 'جامبو 100 — قطاع مساعد (J1090)', 0.292),
    MB('mac_39009100', '3 900 9100', 'كيتو 20 (سلك) — قطاع سلك', 0),
    MB('mac_50204210', '5 020 4210', 'كيتو 20 (سلك) — قطاع سلك', 2.202),
    MB('mac_50251060', '5 025 1060', 'كيتو 20 (سلك) — قطاع سلك', 0),
    MB('mac_50251110', '5 025 1110', 'كيتو 20 (سلك) — قطاع سلك', 0.351),
    MB('mac_50252110', '5 025 2110', 'كيتو 20 (سلك) — قطاع سلك', 2.202),
    MB('mac_50254100', '5 025 4100', 'كيتو 20 (سلك) — قطاع سلك', 0),
    MB('mac_50254140', '5 025 4140', 'كيتو 20 (سلك) — قطاع سلك', 0.567),
    MB('mac_50254210', '5 025 4210', 'كيتو 20 (سلك) — قطاع سلك', 0.535),
    MB('mac_50254231', '5 025 4231', 'كيتو 20 (سلك) — قطاع سلك', 0.781),
    MB('mac_50254240', '5 025 4240', 'كيتو 20 (سلك) — قطاع سلك', 0),
    MB('mac_50281210', '5 028 1210', 'كيتو 20 (سلك) — قطاع سلك', 0.641),
    MB('mac_50284310', '5 028 4310', 'كيتو 20 (سلك) — قطاع سلك', 0),
    MB('mac_50284311', '5 028 4311', 'كيتو 20 (سلك) — قطاع سلك', 0.514),
    MB('mac_50289610', '5 028 9610', 'كيتو 20 (سلك) — قطاع سلك', 0),
    MB('mac_50289620', '5 028 9620', 'كيتو 20 (سلك) — قطاع سلك', 0.672),
    MB('mac_59005020', '5 900 5020', 'كيتو 20 (سلك) — قطاع سلك', 2.272),
    MB('mac_59005410', '5 900 5410', 'كيتو 20 (سلك) — قطاع سلك', 0.610),
    MB('mac_20551310', '2 055 1310', 'نانو 55 — حلق — مجموعة 1000', 0.813),
    MB('mac_20551320', '2 055 1320', 'نانو 55 — حلق — مجموعة 1000', 0.854),
    MB('mac_20551330', '2 055 1330', 'نانو 55 — حلق — مجموعة 1000', 0.933),
    MB('mac_20551400', '2 055 1400', 'نانو 55 — حلق — مجموعة 1000', 0.959),
    MB('mac_20551410', '2 055 1410', 'نانو 55 — حلق — مجموعة 1000', 0.968),
    MB('mac_20551430', '2 055 1430', 'نانو 55 — حلق — مجموعة 1000', 1.084),
    MB('mac_20551436', '2 055 1436', 'نانو 55 — حلق — مجموعة 1000', 1.064),
    MB('mac_20551450', '2 055 1450', 'نانو 55 — حلق — مجموعة 1000', 1.194),
    MB('mac_20551456', '2 055 1456', 'نانو 55 — حلق — مجموعة 1000', 1.194),
    MB('mac_20552320', '2 055 2320', 'نانو 55 — حلق — مجموعة 2000', 0.861),
    MB('mac_20552336', '2 055 2336', 'نانو 55 — حلق — مجموعة 2000', 0.933),
    MB('mac_20552356', '2 055 2356', 'نانو 55 — حلق — مجموعة 2000', 1.030),
    MB('mac_20552410', '2 055 2410', 'نانو 55 — حلق — مجموعة 2000', 0.973),
    MB('mac_20552420', '2 055 2420', 'نانو 55 — حلق — مجموعة 2000', 1.038),
    MB('mac_20552430', '2 055 2430', 'نانو 55 — حلق — مجموعة 2000', 1.114),
    MB('mac_20554216', '2 055 4216', 'نانو 55 — ضلفة — مجموعة 4000', 0.600),
    MB('mac_20559510', '2 055 9510', 'نانو 55 — قطاع مساعد — مجموعة 9000', 0.254),
    MB('mac_20559610', '2 055 9610', 'نانو 55 — قطاع مساعد — مجموعة 9000', 0.233),
    MB('mac_30521106', '3 052 1106', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 1.790),
    MB('mac_30521108', '3 052 1108', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 2.203),
    MB('mac_30521111', '3 052 1111', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 2.808),
    MB('mac_30521113', '3 052 1113', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 3.621),
    MB('mac_30521116', '3 052 1116', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 3.969),
    MB('mac_30521121', '3 052 1121', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 4.966),
    MB('mac_30521122', '3 052 1122', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 4.770),
    MB('mac_30521124', '3 052 1124', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 0),
    MB('mac_30521171', '3 052 1171', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 0),
    MB('mac_30521208', '3 052 1208', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 2.333),
    MB('mac_30521211', '3 052 1211', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 2.936),
    MB('mac_30521213', '3 052 1213', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 3.748),
    MB('mac_30521216', '3 052 1216', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 4.099),
    MB('mac_30521218', '3 052 1218', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 0),
    MB('mac_30521268', '3 052 1268', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 4.919),
    MB('mac_30521401', '3 052 1401', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 0),
    MB('mac_30521404', '3 052 1404', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 1.486),
    MB('mac_30521406', '3 052 1406', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 1.620),
    MB('mac_30521408', '3 052 1408', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 1.974),
    MB('mac_30521411', '3 052 1411', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 2.226),
    MB('mac_30521418', '3 052 1418', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 2.469),
    MB('mac_30521504', '3 052 1504', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 1.688),
    MB('mac_30521506', '3 052 1506', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 1.817),
    MB('mac_30521508', '3 052 1508', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 2.168),
    MB('mac_30521606', '3 052 1606', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 1000)', 1.350),
    MB('mac_30522206', '3 052 2206', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 2000)', 3.024),
    MB('mac_30522208', '3 052 2208', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 2000)', 3.335),
    MB('mac_30522413', '3 052 2413', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 2000)', 2.529),
    MB('mac_30523004', '3 052 3004', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 3000)', 1.089),
    MB('mac_30523018', '3 052 3018', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 3000)', 1.853),
    MB('mac_30523113', '3 052 3113', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 3000)', 2.242),
    MB('mac_30523604', '3 052 3604', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 3000)', 1.672),
    MB('mac_30523606', '3 052 3606', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 3000)', 1.804),
    MB('mac_30523646', '3 052 3646', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 3000)', 1.728),
    MB('mac_30523656', '3 052 3656', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 3000)', 2.581),
    MB('mac_30523711', '3 052 3711', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 3000)', 2.262),
    MB('mac_30523713', '3 052 3713', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 3000)', 2.506),
    MB('mac_30523911', '3 052 3911', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 3000)', 2.127),
    MB('mac_30523913', '3 052 3913', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 3000)', 2.373),
    MB('mac_30524006', '3 052 4006', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 4000)', 2.058),
    MB('mac_30524008', '3 052 4008', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 4000)', 2.060),
    MB('mac_30524011', '3 052 4011', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 4000)', 2.495),
    MB('mac_30524013', '3 052 4013', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 4000)', 0),
    MB('mac_30524016', '3 052 4016', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 4000)', 3.424),
    MB('mac_30524018', '3 052 4018', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 4000)', 3.048),
    MB('mac_30524021', '3 052 4021', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 4000)', 4.055),
    MB('mac_30524058', '3 052 4058', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 4000)', 2.268),
    MB('mac_30524061', '3 052 4061', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 4000)', 2.735),
    MB('mac_30524211', '3 052 4211', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 4000)', 1.799),
    MB('mac_30524213', '3 052 4213', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 4000)', 1.808),
    MB('mac_30524708', '3 052 4708', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 4000)', 1.009),
    MB('mac_30525001', '3 052 5001', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 0.193),
    MB('mac_30525011', '3 052 5011', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 0.605),
    MB('mac_30525020', '3 052 5020', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 0.460),
    MB('mac_30525021', '3 052 5021', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 0.477),
    MB('mac_30525061', '3 052 5061', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 1.100),
    MB('mac_30525111', '3 052 5111', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 1.150),
    MB('mac_30525131', '3 052 5131', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 1.176),
    MB('mac_30525201', '3 052 5201', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 0.128),
    MB('mac_30525251', '3 052 5251', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 0.394),
    MB('mac_30525253', '3 052 5253', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 0.744),
    MB('mac_30525254', '3 052 5254', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 0.820),
    MB('mac_30525261', '3 052 5261', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 0.435),
    MB('mac_30525352', '3 052 5352', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 0.696),
    MB('mac_30525353', '3 052 5353', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 0.777),
    MB('mac_30525363', '3 052 5363', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 0.718),
    MB('mac_30525365', '3 052 5365', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 0.815),
    MB('mac_30525366', '3 052 5366', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 0.900),
    MB('mac_30525510', '3 052 5510', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 1.441),
    MB('mac_30525511', '3 052 5511', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 0.439),
    MB('mac_30525520', '3 052 5520', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 2.122),
    MB('mac_30525914', '3 052 5914', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 5000)', 1.750),
    MB('mac_30526000', '3 052 6000', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 6000)', 0.116),
    MB('mac_30526001', '3 052 6001', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 6000)', 0.251),
    MB('mac_30526002', '3 052 6002', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 6000)', 0.300),
    MB('mac_30526004', '3 052 6004', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 6000)', 0.487),
    MB('mac_30526012', '3 052 6012', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 6000)', 0.377),
    MB('mac_30526013', '3 052 6013', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 6000)', 0.421),
    MB('mac_30526023', '3 052 6023', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 6000)', 0.563),
    MB('mac_30526026', '3 052 6026', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 6000)', 0.665),
    MB('mac_30526042', '3 052 6042', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 6000)', 0.767),
    MB('mac_30526101', '3 052 6101', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 6000)', 0.585),
    MB('mac_30526111', '3 052 6111', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 6000)', 0.656),
    MB('mac_30526215', '3 052 6215', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 6000)', 1.182),
    MB('mac_30526255', '3 052 6255', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 6000)', 1.259),
    MB('mac_30526265', '3 052 6265', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 6000)', 1.184),
    MB('mac_30526266', '3 052 6266', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 6000)', 1.050),
    MB('mac_30526295', '3 052 6295', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 6000)', 1.549),
    MB('mac_30527123', '3 052 7123', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 7000)', 2.602),
    MB('mac_30527133', '3 052 7133', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 7000)', 2.529),
    MB('mac_30528108', '3 052 8108', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 8000)', 2.111),
    MB('mac_30528208', '3 052 8208', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 8000)', 2.407),
    MB('mac_30529161', '3 052 9161', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 9000)', 0.714),
    MB('mac_30529164', '3 052 9164', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 9000)', 0.545),
    MB('mac_30529231', '3 052 9231', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 9000)', 1.303),
    MB('mac_30529232', '3 052 9232', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 9000)', 0),
    MB('mac_30529252', '3 052 9252', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 9000)', 1.361),
    MB('mac_30529330', '3 052 9330', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 9000)', 0.404),
    MB('mac_30529465', '3 052 9465', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 9000)', 0.489),
    MB('mac_30529466', '3 052 9466', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 9000)', 0.547),
    MB('mac_30529467', '3 052 9467', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 9000)', 0.587),
    MB('mac_30529495', '3 052 9495', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 9000)', 0.205),
    MB('mac_30529496', '3 052 9496', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 9000)', 0.596),
    MB('mac_30529510', '3 052 9510', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 9000)', 0.899),
    MB('mac_30529611', '3 052 9611', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 9000)', 0.189),
    MB('mac_30529612', '3 052 9612', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 9000)', 0.208),
    MB('mac_30529613', '3 052 9613', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 9000)', 0.310),
    MB('mac_30529623', '3 052 9623', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 9000)', 0.149),
    MB('mac_30529711', '3 052 9711', 'بانوراما 52 (واجهات) — قطاع واجهات (مجموعة 9000)', 0.340),
    MB('mac_30621206', '3 062 1206', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 1000)', 2.741),
    MB('mac_30621207', '3 062 1207', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 1000)', 2.981),
    MB('mac_30621209', '3 062 1209', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 1000)', 3.221),
    MB('mac_30621210', '3 062 1210', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 1000)', 3.540),
    MB('mac_30621212', '3 062 1212', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 1000)', 3.910),
    MB('mac_30621215', '3 062 1215', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 1000)', 0),
    MB('mac_30621504', '3 062 1504', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 1000)', 2.103),
    MB('mac_30621506', '3 062 1506', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 1000)', 2.252),
    MB('mac_30621507', '3 062 1507', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 1000)', 2.435),
    MB('mac_30621509', '3 062 1509', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 1000)', 2.082),
    MB('mac_30624006', '3 062 4006', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 4000)', 1.469),
    MB('mac_30624007', '3 062 4007', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 4000)', 2.017),
    MB('mac_30624009', '3 062 4009', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 4000)', 2.357),
    MB('mac_30624010', '3 062 4010', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 4000)', 2.570),
    MB('mac_30624012', '3 062 4012', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 4000)', 2.965),
    MB('mac_30624015', '3 062 4015', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 4000)', 3.418),
    MB('mac_30624612', '3 062 4612', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 4000)', 0.227),
    MB('mac_30625011', '3 062 5011', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 5000)', 0.719),
    MB('mac_30625121', '3 062 5121', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 5000)', 1.196),
    MB('mac_30625251', '3 062 5251', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 5000)', 0.437),
    MB('mac_30625272', '3 062 5272', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 5000)', 0.296),
    MB('mac_30625426', '3 062 5426', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 5000)', 0.487),
    MB('mac_30626417', '3 062 6417', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 6000)', 1.040),
    MB('mac_30626419', '3 062 6419', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 6000)', 1.204),
    MB('mac_30626427', '3 062 6427', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 6000)', 1.064),
    MB('mac_30626429', '3 062 6429', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 6000)', 1.238),
    MB('mac_30626436', '3 062 6436', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 6000)', 1.102),
    MB('mac_30626437', '3 062 6437', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 6000)', 1.212),
    MB('mac_30626447', '3 062 6447', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 6000)', 1.185),
    MB('mac_30626488', '3 062 6488', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 6000)', 1.320),
    MB('mac_30629169', '3 062 9169', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 9000)', 1.088),
    MB('mac_30629246', '3 062 9246', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 9000)', 1.269),
    MB('mac_30629526', '3 062 9526', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 9000)', 0),
    MB('mac_30629700', '3 062 9700', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 9000)', 0.194),
    MB('mac_30629703', '3 062 9703', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 9000)', 0.305),
    MB('mac_30629816', '3 062 9816', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 9000)', 1.617),
    MB('mac_30629826', '3 062 9826', 'بانوراما 62 (واجهات) — قطاع واجهات (مجموعة 9000)', 0.943),
    MB('mac_10611100', '1 061 1100', 'روك 60 — حلق — مجموعة 1000', 0.996),
    MB('mac_10611136', '1 061 1136', 'روك 60 — حلق — مجموعة 1000', 1.228),
    MB('mac_10611137', '1 061 1137', 'روك 60 — حلق — مجموعة 1000', 1.247),
    MB('mac_10611138', '1 061 1138', 'روك 60 — حلق — مجموعة 1000', 1.315),
    MB('mac_10611150', '1 061 1150', 'روك 60 — حلق — مجموعة 1000', 1.392),
    MB('mac_10611158', '1 061 1158', 'روك 60 — حلق — مجموعة 1000', 1.427),
    MB('mac_10611210', '1 061 1210', 'روك 60 — حلق — مجموعة 1000', 1.270),
    MB('mac_10611300', '1 061 1300', 'روك 60 — حلق — مجموعة 1000', 1.342),
    MB('mac_10611320', '1 061 1320', 'روك 60 — حلق — مجموعة 1000', 1.453),
    MB('mac_10611330', '1 061 1330', 'روك 60 — حلق — مجموعة 1000', 1.492),
    MB('mac_10611338', '1 061 1338', 'روك 60 — حلق — مجموعة 1000', 1.553),
    MB('mac_10612082', '1 061 2082', 'روك 60 — حلق ببار / عتب — مجموعة 2000', 1.437),
    MB('mac_10612103', '1 061 2103', 'روك 60 — حلق ببار / عتب — مجموعة 2000', 1.719),
    MB('mac_10613000', '1 061 3000', 'روك 60 — قائم وسط (T) — مجموعة 3000', 1.243),
    MB('mac_10613010', '1 061 3010', 'روك 60 — قائم وسط (T) — مجموعة 3000', 1.290),
    MB('mac_10613030', '1 061 3030', 'روك 60 — قائم وسط (T) — مجموعة 3000', 1.408),
    MB('mac_10613036', '1 061 3036', 'روك 60 — قائم وسط (T) — مجموعة 3000', 1.388),
    MB('mac_10613038', '1 061 3038', 'روك 60 — قائم وسط (T) — مجموعة 3000', 0),
    MB('mac_10613050', '1 061 3050', 'روك 60 — قائم وسط (T) — مجموعة 3000', 1.510),
    MB('mac_10613054', '1 061 3054', 'روك 60 — قائم وسط (T) — مجموعة 3000', 1.593),
    MB('mac_10613058', '1 061 3058', 'روك 60 — قائم وسط (T) — مجموعة 3000', 1.569),
    MB('mac_10614122', '1 061 4122', 'روك 60 — ضلفة — مجموعة 4000', 1.585),
    MB('mac_10614140', '1 061 4140', 'روك 60 — ضلفة — مجموعة 4000', 1.537),
    MB('mac_10614150', '1 061 4150', 'روك 60 — ضلفة — مجموعة 4000', 1.474),
    MB('mac_10614157', '1 061 4157', 'روك 60 — ضلفة — مجموعة 4000', 1.497),
    MB('mac_10614430', '1 061 4430', 'روك 60 — ضلفة — مجموعة 4000', 1.211),
    MB('mac_10614440', '1 061 4440', 'روك 60 — ضلفة — مجموعة 4000', 1.124),
    MB('mac_10614480', '1 061 4480', 'روك 60 — ضلفة — مجموعة 4000', 1.269),
    MB('mac_10614517', '1 061 4517', 'روك 60 — ضلفة — مجموعة 4000', 1.013),
    MB('mac_10614527', '1 061 4527', 'روك 60 — ضلفة — مجموعة 4000', 0.952),
    MB('mac_10614567', '1 061 4567', 'روك 60 — ضلفة — مجموعة 4000', 1.057),
    MB('mac_10614587', '1 061 4587', 'روك 60 — ضلفة — مجموعة 4000', 1.154),
    MB('mac_10614597', '1 061 4597', 'روك 60 — ضلفة — مجموعة 4000', 1.065),
    MB('mac_10614759', '1 061 4759', 'روك 60 — ضلفة — مجموعة 4000', 2.266),
    MB('mac_10614769', '1 061 4769', 'روك 60 — ضلفة — مجموعة 4000', 2.257),
    MB('mac_10615020', '1 061 5020', 'روك 60 — ضلفة باب / عارضة — مجموعة 5000', 1.367),
    MB('mac_10615110', '1 061 5110', 'روك 60 — ضلفة باب / عارضة — مجموعة 5000', 0),
    MB('mac_10615120', '1 061 5120', 'روك 60 — ضلفة باب / عارضة — مجموعة 5000', 1.515),
    MB('mac_10615130', '1 061 5130', 'روك 60 — ضلفة باب / عارضة — مجموعة 5000', 1.773),
    MB('mac_10615140', '1 061 5140', 'روك 60 — ضلفة باب / عارضة — مجموعة 5000', 2.196),
    MB('mac_10615340', '1 061 5340', 'روك 60 — ضلفة باب / عارضة — مجموعة 5000', 2.295),
    MB('mac_10615710', '1 061 5710', 'روك 60 — ضلفة باب / عارضة — مجموعة 5000', 1.353),
    MB('mac_10615720', '1 061 5720', 'روك 60 — ضلفة باب / عارضة — مجموعة 5000', 1.600),
    MB('mac_10615760', '1 061 5760', 'روك 60 — ضلفة باب / عارضة — مجموعة 5000', 1.623),
    MB('mac_10615910', '1 061 5910', 'روك 60 — ضلفة باب / عارضة — مجموعة 5000', 2.026),
    MB('mac_10616140', '1 061 6140', 'روك 60 — كلبس — مجموعة 6000', 0.402),
    MB('mac_10616180', '1 061 6180', 'روك 60 — كلبس — مجموعة 6000', 0.524),
    MB('mac_10616190', '1 061 6190', 'روك 60 — كلبس — مجموعة 6000', 0.311),
    MB('mac_10616192', '1 061 6192', 'روك 60 — كلبس — مجموعة 6000', 0.297),
    MB('mac_10616500', '1 061 6500', 'روك 60 — كلبس — مجموعة 6000', 0),
    MB('mac_10619120', '1 061 9120', 'روك 60 — قطاع مساعد — مجموعة 9000', 0.328),
    MB('mac_10619211', '1 061 9211', 'روك 60 — قطاع مساعد — مجموعة 9000', 0.773),
    MB('mac_10619253', '1 061 9253', 'روك 60 — قطاع مساعد — مجموعة 9000', 0.749),
    MB('mac_10619410', '1 061 9410', 'روك 60 — قطاع مساعد — مجموعة 9000', 0),
    MB('mac_10619510', '1 061 9510', 'روك 60 — قطاع مساعد — مجموعة 9000', 0.705),
    MB('mac_10619530', '1 061 9530', 'روك 60 — قطاع مساعد — مجموعة 9000', 1.200),
    MB('mac_10619550', '1 061 9550', 'روك 60 — قطاع مساعد — مجموعة 9000', 1.931),
    MB('mac_10619610', '1 061 9610', 'روك 60 — قطاع مساعد — مجموعة 9000', 1.845),
    MB('mac_10619620', '1 061 9620', 'روك 60 — قطاع مساعد — مجموعة 9000', 0.707),
    MB('mac_10619660', '1 061 9660', 'روك 60 — قطاع مساعد — مجموعة 9000', 1.252),
    MB('mac_10619670', '1 061 9670', 'روك 60 — قطاع مساعد — مجموعة 9000', 1.656),
    MB('mac_10619810', '1 061 9810', 'روك 60 — قطاع مساعد — مجموعة 9000', 0.439),
    MB('mac_10619820', '1 061 9820', 'روك 60 — قطاع مساعد — مجموعة 9000', 0.399),
    MB('mac_10401100', '1 040 1100', 'سامبا 40 — حلق — مجموعة 1000', 0.667),
    MB('mac_10401130', '1 040 1130', 'سامبا 40 — حلق — مجموعة 1000', 0.875),
    MB('mac_10401131', '1 040 1131', 'سامبا 40 — حلق — مجموعة 1000', 0.918),
    MB('mac_10401132', '1 040 1132', 'سامبا 40 — حلق — مجموعة 1000', 0.938),
    MB('mac_10401150', '1 040 1150', 'سامبا 40 — حلق — مجموعة 1000', 0.834),
    MB('mac_10401152', '1 040 1152', 'سامبا 40 — حلق — مجموعة 1000', 0.907),
    MB('mac_10401200', '1 040 1200', 'سامبا 40 — حلق — مجموعة 1000', 0.813),
    MB('mac_10401230', '1 040 1230', 'سامبا 40 — حلق — مجموعة 1000', 1.022),
    MB('mac_10401232', '1 040 1232', 'سامبا 40 — حلق — مجموعة 1000', 1.082),
    MB('mac_10401236', '1 040 1236', 'سامبا 40 — حلق — مجموعة 1000', 1.002),
    MB('mac_10401420', '1 040 1420', 'سامبا 40 — حلق — مجموعة 1000', 0.953),
    MB('mac_10402062', '1 040 2062', 'سامبا 40 — حلق ببار / عتب — مجموعة 2000', 0.940),
    MB('mac_10404010', '1 040 4010', 'سامبا 40 — ضلفة — مجموعة 4000', 0.832),
    MB('mac_10404020', '1 040 4020', 'سامبا 40 — ضلفة — مجموعة 4000', 0.978),
    MB('mac_10404143', '1 040 4143', 'سامبا 40 — ضلفة — مجموعة 4000', 0),
    MB('mac_10404148', '1 040 4148', 'سامبا 40 — ضلفة — مجموعة 4000', 0.813),
    MB('mac_10404210', '1 040 4210', 'سامبا 40 — ضلفة — مجموعة 4000', 0.832),
    MB('mac_10404220', '1 040 4220', 'سامبا 40 — ضلفة — مجموعة 4000', 0.978),
    MB('mac_10405110', '1 040 5110', 'سامبا 40 — ضلفة باب / عارضة — مجموعة 5000', 0.868),
    MB('mac_10405120', '1 040 5120', 'سامبا 40 — ضلفة باب / عارضة — مجموعة 5000', 1.030),
    MB('mac_10405130', '1 040 5130', 'سامبا 40 — ضلفة باب / عارضة — مجموعة 5000', 1.493),
    MB('mac_10405330', '1 040 5330', 'سامبا 40 — ضلفة باب / عارضة — مجموعة 5000', 1.647),
    MB('mac_10406130', '1 040 6130', 'سامبا 40 — كلبس — مجموعة 6000', 0.263),
    MB('mac_10406170', '1 040 6170', 'سامبا 40 — كلبس — مجموعة 6000', 0.230),
    MB('mac_10406230', '1 040 6230', 'سامبا 40 — كلبس — مجموعة 6000', 0.245),
    MB('mac_10409430', '1 040 9430', 'سامبا 40 — قطاع مساعد — مجموعة 9000', 0.494),
    MB('mac_10409610', '1 040 9610', 'سامبا 40 — قطاع مساعد — مجموعة 9000', 0.875),
    MB('mac_10451100', '1 045 1100', 'سوناتا 45 — حلق — مجموعة 1000', 0.764),
    MB('mac_10451130', '1 045 1130', 'سوناتا 45 — حلق — مجموعة 1000', 0.966),
    MB('mac_10451131', '1 045 1131', 'سوناتا 45 — حلق — مجموعة 1000', 1.018),
    MB('mac_10451132', '1 045 1132', 'سوناتا 45 — حلق — مجموعة 1000', 1.040),
    MB('mac_10451134', '1 045 1134', 'سوناتا 45 — حلق — مجموعة 1000', 0.974),
    MB('mac_10451138', '1 045 1138', 'سوناتا 45 — حلق — مجموعة 1000', 0),
    MB('mac_10451150', '1 045 1150', 'سوناتا 45 — حلق — مجموعة 1000', 1.099),
    MB('mac_10451151', '1 045 1151', 'سوناتا 45 — حلق — مجموعة 1000', 0),
    MB('mac_10451152', '1 045 1152', 'سوناتا 45 — حلق — مجموعة 1000', 1.158),
    MB('mac_10451153', '1 045 1153', 'سوناتا 45 — حلق — مجموعة 1000', 1.196),
    MB('mac_10451154', '1 045 1154', 'سوناتا 45 — حلق — مجموعة 1000', 1.069),
    MB('mac_10451158', '1 045 1158', 'سوناتا 45 — حلق — مجموعة 1000', 0),
    MB('mac_10451200', '1 045 1200', 'سوناتا 45 — حلق — مجموعة 1000', 1.042),
    MB('mac_10451230', '1 045 1230', 'سوناتا 45 — حلق — مجموعة 1000', 1.220),
    MB('mac_10451420', '1 045 1420', 'سوناتا 45 — حلق — مجموعة 1000', 1.064),
    MB('mac_10451520', '1 045 1520', 'سوناتا 45 — حلق — مجموعة 1000', 1.320),
    MB('mac_10452062', '1 045 2062', 'سوناتا 45 — حلق ببار / عتب — مجموعة 2000', 0.995),
    MB('mac_10452072', '1 045 2072', 'سوناتا 45 — حلق ببار / عتب — مجموعة 2000', 1.207),
    MB('mac_10452082', '1 045 2082', 'سوناتا 45 — حلق ببار / عتب — مجموعة 2000', 0),
    MB('mac_10452102', '1 045 2102', 'سوناتا 45 — حلق ببار / عتب — مجموعة 2000', 1.539),
    MB('mac_10452122', '1 045 2122', 'سوناتا 45 — حلق ببار / عتب — مجموعة 2000', 1.612),
    MB('mac_10452152', '1 045 2152', 'سوناتا 45 — حلق ببار / عتب — مجموعة 2000', 2.100),
    MB('mac_10452672', '1 045 2672', 'سوناتا 45 — حلق ببار / عتب — مجموعة 2000', 1.523),
    MB('mac_10452682', '1 045 2682', 'سوناتا 45 — حلق ببار / عتب — مجموعة 2000', 1.592),
    MB('mac_10453230', '1 045 3230', 'سوناتا 45 — قائم وسط (T) — مجموعة 3000', 1.155),
    MB('mac_10453238', '1 045 3238', 'سوناتا 45 — قائم وسط (T) — مجموعة 3000', 1.188),
    MB('mac_10453250', '1 045 3250', 'سوناتا 45 — قائم وسط (T) — مجموعة 3000', 1.226),
    MB('mac_10453258', '1 045 3258', 'سوناتا 45 — قائم وسط (T) — مجموعة 3000', 1.258),
    MB('mac_10453619', '1 045 3619', 'سوناتا 45 — قائم وسط (T) — مجموعة 3000', 1.835),
    MB('mac_10453620', '1 045 3620', 'سوناتا 45 — قائم وسط (T) — مجموعة 3000', 1.226),
    MB('mac_10453623', '1 045 3623', 'سوناتا 45 — قائم وسط (T) — مجموعة 3000', 1.830),
    MB('mac_10453692', '1 045 3692', 'سوناتا 45 — قائم وسط (T) — مجموعة 3000', 1.792),
    MB('mac_10453700', '1 045 3700', 'سوناتا 45 — قائم وسط (T) — مجموعة 3000', 0),
    MB('mac_10453720', '1 045 3720', 'سوناتا 45 — قائم وسط (T) — مجموعة 3000', 0),
    MB('mac_10453730', '1 045 3730', 'سوناتا 45 — قائم وسط (T) — مجموعة 3000', 1.567),
    MB('mac_10454010', '1 045 4010', 'سوناتا 45 — ضلفة — مجموعة 4000', 0.999),
    MB('mac_10454100', '1 045 4100', 'سوناتا 45 — ضلفة — مجموعة 4000', 0.929),
    MB('mac_10454112', '1 045 4112', 'سوناتا 45 — ضلفة — مجموعة 4000', 0.986),
    MB('mac_10454121', '1 045 4121', 'سوناتا 45 — ضلفة — مجموعة 4000', 1.297),
    MB('mac_10454122', '1 045 4122', 'سوناتا 45 — ضلفة — مجموعة 4000', 1.223),
    MB('mac_10454143', '1 045 4143', 'سوناتا 45 — ضلفة — مجموعة 4000', 0),
    MB('mac_10454147', '1 045 4147', 'سوناتا 45 — ضلفة — مجموعة 4000', 1.185),
    MB('mac_10454153', '1 045 4153', 'سوناتا 45 — ضلفة — مجموعة 4000', 1.126),
    MB('mac_10454163', '1 045 4163', 'سوناتا 45 — ضلفة — مجموعة 4000', 1.415),
    MB('mac_10454178', '1 045 4178', 'سوناتا 45 — ضلفة — مجموعة 4000', 1.375),
    MB('mac_10454210', '1 045 4210', 'سوناتا 45 — ضلفة — مجموعة 4000', 0.903),
    MB('mac_10454220', '1 045 4220', 'سوناتا 45 — ضلفة — مجموعة 4000', 1.064),
    MB('mac_10454320', '1 045 4320', 'سوناتا 45 — ضلفة — مجموعة 4000', 1.438),
    MB('mac_10454610', '1 045 4610', 'سوناتا 45 — ضلفة — مجموعة 4000', 1.080),
    MB('mac_10454620', '1 045 4620', 'سوناتا 45 — ضلفة — مجموعة 4000', 1.080),
    MB('mac_10454652', '1 045 4652', 'سوناتا 45 — ضلفة — مجموعة 4000', 1.210),
    MB('mac_10454751', '1 045 4751', 'سوناتا 45 — ضلفة — مجموعة 4000', 1.564),
    MB('mac_10454754', '1 045 4754', 'سوناتا 45 — ضلفة — مجموعة 4000', 1.638),
    MB('mac_10454764', '1 045 4764', 'سوناتا 45 — ضلفة — مجموعة 4000', 1.639),
    MB('mac_10454790', '1 045 4790', 'سوناتا 45 — ضلفة — مجموعة 4000', 1.778),
    MB('mac_10454793', '1 045 4793', 'سوناتا 45 — ضلفة — مجموعة 4000', 1.747),
    MB('mac_10454794', '1 045 4794', 'سوناتا 45 — ضلفة — مجموعة 4000', 1.758),
    MB('mac_10454810', '1 045 4810', 'سوناتا 45 — ضلفة — مجموعة 4000', 1.086),
    MB('mac_10454820', '1 045 4820', 'سوناتا 45 — ضلفة — مجموعة 4000', 1.491),
    MB('mac_10455010', '1 045 5010', 'سوناتا 45 — ضلفة باب / عارضة — مجموعة 5000', 0),
    MB('mac_10455120', '1 045 5120', 'سوناتا 45 — ضلفة باب / عارضة — مجموعة 5000', 1.242),
    MB('mac_10455130', '1 045 5130', 'سوناتا 45 — ضلفة باب / عارضة — مجموعة 5000', 1.890),
    MB('mac_10455140', '1 045 5140', 'سوناتا 45 — ضلفة باب / عارضة — مجموعة 5000', 2.163),
    MB('mac_10455170', '1 045 5170', 'سوناتا 45 — ضلفة باب / عارضة — مجموعة 5000', 1.204),
    MB('mac_10455190', '1 045 5190', 'سوناتا 45 — ضلفة باب / عارضة — مجموعة 5000', 1.204),
    MB('mac_10455330', '1 045 5330', 'سوناتا 45 — ضلفة باب / عارضة — مجموعة 5000', 1.987),
    MB('mac_10455340', '1 045 5340', 'سوناتا 45 — ضلفة باب / عارضة — مجموعة 5000', 2.260),
    MB('mac_10455520', '1 045 5520', 'سوناتا 45 — ضلفة باب / عارضة — مجموعة 5000', 1.845),
    MB('mac_10456110', '1 045 6110', 'سوناتا 45 — كلبس — مجموعة 6000', 0.289),
    MB('mac_10456130', '1 045 6130', 'سوناتا 45 — كلبس — مجموعة 6000', 0.270),
    MB('mac_10456140', '1 045 6140', 'سوناتا 45 — كلبس — مجموعة 6000', 0.262),
    MB('mac_10456142', '1 045 6142', 'سوناتا 45 — كلبس — مجموعة 6000', 0.246),
    MB('mac_10456145', '1 045 6145', 'سوناتا 45 — كلبس — مجموعة 6000', 0.240),
    MB('mac_10456160', '1 045 6160', 'سوناتا 45 — كلبس — مجموعة 6000', 0.251),
    MB('mac_10456180', '1 045 6180', 'سوناتا 45 — كلبس — مجموعة 6000', 0.211),
    MB('mac_10456182', '1 045 6182', 'سوناتا 45 — كلبس — مجموعة 6000', 0.206),
    MB('mac_10456290', '1 045 6290', 'سوناتا 45 — كلبس — مجموعة 6000', 0.227),
    MB('mac_10456292', '1 045 6292', 'سوناتا 45 — كلبس — مجموعة 6000', 0.186),
    MB('mac_10458230', '1 045 8230', 'سوناتا 45 — قطاع — مجموعة 8000', 0),
    MB('mac_10459010', '1 045 9010', 'سوناتا 45 — قطاع مساعد — مجموعة 9000', 0.166),
    MB('mac_10459110', '1 045 9110', 'سوناتا 45 — قطاع مساعد — مجموعة 9000', 0.540),
    MB('mac_10459120', '1 045 9120', 'سوناتا 45 — قطاع مساعد — مجموعة 9000', 0.356),
    MB('mac_10459140', '1 045 9140', 'سوناتا 45 — قطاع مساعد — مجموعة 9000', 0.629),
    MB('mac_10459210', '1 045 9210', 'سوناتا 45 — قطاع مساعد — مجموعة 9000', 0.221),
    MB('mac_10459240', '1 045 9240', 'سوناتا 45 — قطاع مساعد — مجموعة 9000', 1.031),
    MB('mac_10459410', '1 045 9410', 'سوناتا 45 — قطاع مساعد — مجموعة 9000', 0.824),
    MB('mac_10459420', '1 045 9420', 'سوناتا 45 — قطاع مساعد — مجموعة 9000', 0.807),
    MB('mac_10459430', '1 045 9430', 'سوناتا 45 — قطاع مساعد — مجموعة 9000', 0.540),
    MB('mac_10459440', '1 045 9440', 'سوناتا 45 — قطاع مساعد — مجموعة 9000', 0.541),
    MB('mac_10459510', '1 045 9510', 'سوناتا 45 — قطاع مساعد — مجموعة 9000', 1.072),
    MB('mac_10459520', '1 045 9520', 'سوناتا 45 — قطاع مساعد — مجموعة 9000', 1.242),
    MB('mac_10459540', '1 045 9540', 'سوناتا 45 — قطاع مساعد — مجموعة 9000', 1.657),
    MB('mac_10459570', '1 045 9570', 'سوناتا 45 — قطاع مساعد — مجموعة 9000', 0.359),
    MB('mac_10459610', '1 045 9610', 'سوناتا 45 — قطاع مساعد — مجموعة 9000', 0.853),
    MB('mac_10459620', '1 045 9620', 'سوناتا 45 — قطاع مساعد — مجموعة 9000', 0.670),
    MB('mac_10459630', '1 045 9630', 'سوناتا 45 — قطاع مساعد — مجموعة 9000', 0.902),
    MB('mac_10459810', '1 045 9810', 'سوناتا 45 — قطاع مساعد — مجموعة 9000', 0.591),
    MB('mac_10459910', '1 045 9910', 'سوناتا 45 — قطاع مساعد — مجموعة 9000', 0.146),
    MB('mac_80451130', '8 045 1130', 'سوناتا 45 — قطاع ماكينة رول (مجموعة 1130)', 1.339),
    MB('mac_80451150', '8 045 1150', 'سوناتا 45 — قطاع ماكينة رول (مجموعة 1150)', 1.215),
    MB('mac_80451152', '8 045 1152', 'سوناتا 45 — قطاع ماكينة رول (مجموعة 1152)', 1.357),
    MB('mac_80451420', '8 045 1420', 'سوناتا 45 — قطاع ماكينة رول (مجموعة 1420)', 1.128),
    MB('mac_80451520', '8 045 1520', 'سوناتا 45 — قطاع ماكينة رول (مجموعة 1520)', 1.316),
    MB('mac_80452072', '8 045 2072', 'سوناتا 45 — قطاع ماكينة رول (مجموعة 2072)', 1.512),
    MB('mac_80452101', '8 045 2101', 'سوناتا 45 — قطاع ماكينة رول (مجموعة 2101)', 1.833),
    MB('mac_80454010', '8 045 4010', 'سوناتا 45 — قطاع ماكينة رول (مجموعة 4010)', 1.160),
    MB('mac_80454112', '8 045 4112', 'سوناتا 45 — قطاع ماكينة رول (مجموعة 4112)', 1.050),
    MB('mac_80454121', '8 045 4121', 'سوناتا 45 — قطاع ماكينة رول (مجموعة 4121)', 1.607),
    MB('mac_80454122', '8 045 4122', 'سوناتا 45 — قطاع ماكينة رول (مجموعة 4122)', 1.231),
    MB('mac_20601020', '2 060 1020', 'تانجو 60 — حلق سكتين عادي (4.7) (TG6027)', 1.037),
    MB('mac_20601130', '2 060 1130', 'تانجو 60 — حلق بجناح وبار 3 (TG6013)', 1.320),
    MB('mac_20601150', '2 060 1150', 'تانجو 60 — حلق بجناح وبار 5.4 (TG6015)', 1.453),
    MB('mac_20601152', '2 060 1152', 'تانجو 60 — حلق بجناح وبار مدوّر', 1.533),
    MB('mac_20601320', '2 060 1320', 'تانجو 60 — حلق بشفة مدوّرة (6.3) (TG6028)', 1.229),
    MB('mac_20601330', '2 060 1330', 'تانجو 60 — حلق مدوّر وبار 3 (TG6022)', 1.272),
    MB('mac_20601350', '2 060 1350', 'تانجو 60 — حلق مدوّر وبار 5.4 (TG6026)', 1.391),
    MB('mac_20601352', '2 060 1352', 'تانجو 60 — حلق مدوّر وبار مدوّر', 1.469),
    MB('mac_20601420', '2 060 1420', 'تانجو 60 — حلق بجناح وشفة (8.65) (TG6023)', 1.469),
    MB('mac_20601430', '2 060 1430', 'تانجو 60 — حلق بجناح وشفة وبار 3 (TG6024)', 1.550),
    MB('mac_20601432', '2 060 1432', 'تانجو 60 — حلق بجناح وشفة وبار مدوّر 3 (TG6020)', 1.652),
    MB('mac_20601450', '2 060 1450', 'تانجو 60 — حلق بجناح وشفة وبار 5.4 (TG6025)', 1.634),
    MB('mac_20601452', '2 060 1452', 'تانجو 60 — حلق بجناح وشفة وبار مدوّر (TG6025.2)', 1.750),
    MB('mac_20601553', '2 060 1553', 'تانجو 60 — حلق بمجرى سلك وبار (TG6019.3)', 1.760),
    MB('mac_20601820', '2 060 1820', 'تانجو 60 — حلق 3 سكة (9.8) (TG6038)', 1.725),
    MB('mac_20601920', '2 060 1920', 'تانجو 60 — حلق 3 سكة بجناح (14.7) (TG6082)', 2.315),
    MB('mac_20601930', '2 060 1930', 'تانجو 60 — حلق 3 سكة بجناح وبار (TG6083)', 2.457),
    MB('mac_20602020', '2 060 2020', 'تانجو 60 — حلق مجرى دبل عادي (4.8)', 1.027),
    MB('mac_20602120', '2 060 2120', 'تانجو 60 — حلق مجرى دبل بجناح', 1.279),
    MB('mac_20602320', '2 060 2320', 'تانجو 60 — حلق مجرى دبل مدوّر (6.3) (TG6031)', 1.175),
    MB('mac_20602332', '2 060 2332', 'تانجو 60 — حلق مجرى دبل مدوّر وبار مدوّر 3 (TG6032.2)', 1.374),
    MB('mac_20602350', '2 060 2350', 'تانجو 60 — حلق مجرى دبل مدوّر وبار 5.4', 1.388),
    MB('mac_20602352', '2 060 2352', 'تانجو 60 — حلق مجرى دبل مدوّر وبار مدوّر (TG6033.2)', 1.498),
    MB('mac_20602353', '2 060 2353', 'تانجو 60 — حلق مجرى دبل مدوّر وبار (نوع 3) (TG6033.3)', 1.473),
    MB('mac_20602354', '2 060 2354', 'تانجو 60 — حلق مجرى دبل مدوّر وبار (نوع 4)', 1.396),
    MB('mac_20602410', '2 060 2410', 'تانجو 60 — حلق مجرى دبل بجناح وشفة (TG6035)', 1.415),
    MB('mac_20602420', '2 060 2420', 'تانجو 60 — حلق مجرى دبل بجناح', 1.422),
    MB('mac_20602430', '2 060 2430', 'تانجو 60 — حلق مجرى دبل بجناح وبار 3', 1.529),
    MB('mac_20602432', '2 060 2432', 'تانجو 60 — حلق مجرى دبل بجناح وبار مدوّر 3 (TG6036.2)', 1.623),
    MB('mac_20602450', '2 060 2450', 'تانجو 60 — حلق مجرى دبل بجناح وبار 5.4', 1.637),
    MB('mac_20602452', '2 060 2452', 'تانجو 60 — حلق مجرى دبل بجناح وبار مدوّر (TG6037.2)', 1.717),
    MB('mac_20602453', '2 060 2453', 'تانجو 60 — حلق مجرى دبل بجناح وبار (نوع 3) (TG6037.3)', 1.718),
    MB('mac_20602454', '2 060 2454', 'تانجو 60 — حلق مجرى دبل بجناح وبار (نوع 4)', 1.644),
    MB('mac_20602520', '2 060 2520', 'تانجو 60 — حلق مجرى دبل بمجرى سلك (TG6029)', 1.570),
    MB('mac_20602553', '2 060 2553', 'تانجو 60 — حلق — مجموعة 2000', 1.473),
    MB('mac_20602820', '2 060 2820', 'تانجو 60 — حلق 3 سكة مجرى دبل (9.8) (TG6039)', 1.683),
    MB('mac_20602920', '2 060 2920', 'تانجو 60 — حلق 3 سكة مجرى دبل بجناح', 2.293),
    MB('mac_20604110', '2 060 4110', 'تانجو 60 — ضلفة (رباط وعادة) (TG6040)', 0.942),
    MB('mac_20604113', '2 060 4113', 'تانجو 60 — ضلفة (نوع 2) (TG6040.3)', 0.965),
    MB('mac_20604220', '2 060 4220', 'تانجو 60 — ضلفة مجرى دبل (TG6042)', 0.883),
    MB('mac_20604310', '2 060 4310', 'تانجو 60 — سكينة (تقابل)', 1.166),
    MB('mac_20604420', '2 060 4420', 'تانجو 60 — سكينة مجرى دبل (TG6042.1)', 1.107),
    MB('mac_20604510', '2 060 4510', 'تانجو 60 — ضلفة باب', 1.062),
    MB('mac_20604613', '2 060 4613', 'تانجو 60 — ضلفة باب (نوع 2)', 1.074),
    MB('mac_20604620', '2 060 4620', 'تانجو 60 — ضلفة باب مجرى دبل', 1.008),
    MB('mac_20605110', '2 060 5110', 'تانجو 60 — ضلفة سلك 2 (TG6070)', 0.813),
    MB('mac_20605220', '2 060 5220', 'تانجو 60 — ضلفة سلك 2.8 (TG6072)', 0.861),
    MB('mac_20609210', '2 060 9210', 'تانجو 60 — حشو (TG6091)', 0.102),
    MB('mac_20609510', '2 060 9510', 'تانجو 60 — ركاب سلك (TG6050)', 0.316),
    MB('mac_20609520', '2 060 9520', 'تانجو 60 — ركاب سلك عريض', 0.358),
    MB('mac_20609610', '2 060 9610', 'تانجو 60 — وصلة تجميع (TG6095)', 0.400),
    MB('mac_20609710', '2 060 9710', 'تانجو 60 — قطاع مقبض (TG6055)', 0.531),
    MB('mac_20609910', '2 060 9910', 'تانجو 60 — قطاع مساعد', 0.164),
    MB('mac_20842000', '2 084 2000', 'تمبو 84 — حلق — مجموعة 2000', 1.388),
    MB('mac_20842310', '2 084 2310', 'تمبو 84 — حلق — مجموعة 2000', 1.651),
    MB('mac_20842337', '2 084 2337', 'تمبو 84 — حلق — مجموعة 2000', 1.779),
    MB('mac_20842357', '2 084 2357', 'تمبو 84 — حلق — مجموعة 2000', 0),
    MB('mac_20842420', '2 084 2420', 'تمبو 84 — حلق — مجموعة 2000', 1.931),
    MB('mac_20842430', '2 084 2430', 'تمبو 84 — حلق — مجموعة 2000', 1.993),
    MB('mac_20842437', '2 084 2437', 'تمبو 84 — حلق — مجموعة 2000', 2.021),
    MB('mac_20842457', '2 084 2457', 'تمبو 84 — حلق — مجموعة 2000', 2.157),
    MB('mac_20842520', '2 084 2520', 'تمبو 84 — حلق — مجموعة 2000', 1.982),
    MB('mac_20842620', '2 084 2620', 'تمبو 84 — حلق — مجموعة 2000', 2.172),
    MB('mac_20842820', '2 084 2820', 'تمبو 84 — حلق — مجموعة 2000', 2.283),
    MB('mac_20842928', '2 084 2928', 'تمبو 84 — حلق — مجموعة 2000', 2.927),
    MB('mac_20844117', '2 084 4117', 'تمبو 84 — ضلفة — مجموعة 4000', 1.116),
    MB('mac_20844118', '2 084 4118', 'تمبو 84 — ضلفة — مجموعة 4000', 1.138),
    MB('mac_20844217', '2 084 4217', 'تمبو 84 — ضلفة — مجموعة 4000', 1.091),
    MB('mac_20844220', '2 084 4220', 'تمبو 84 — ضلفة — مجموعة 4000', 1.060),
    MB('mac_20844227', '2 084 4227', 'تمبو 84 — ضلفة — مجموعة 4000', 1.066),
    MB('mac_20844228', '2 084 4228', 'تمبو 84 — ضلفة — مجموعة 4000', 1.080),
    MB('mac_20844417', '2 084 4417', 'تمبو 84 — ضلفة — مجموعة 4000', 1.485),
    MB('mac_20844427', '2 084 4427', 'تمبو 84 — ضلفة — مجموعة 4000', 1.414),
    MB('mac_20849100', '2 084 9100', 'تمبو 84 — قطاع مساعد — مجموعة 9000', 0.769),
    MB('mac_20849210', '2 084 9210', 'تمبو 84 — قطاع مساعد — مجموعة 9000', 0.165),
    MB('mac_20849517', '2 084 9517', 'تمبو 84 — قطاع مساعد — مجموعة 9000', 0.502),
    MB('mac_20849610', '2 084 9610', 'تمبو 84 — قطاع مساعد — مجموعة 9000', 0.386),
    MB('mac_21202010', '2 120 2010', 'تندو 120 — حلق — مجموعة 2000', 2.098),
    MB('mac_21202110', '2 120 2110', 'تندو 120 — حلق — مجموعة 2000', 2.562),
    MB('mac_21202300', '2 120 2300', 'تندو 120 — حلق — مجموعة 2000', 2.272),
    MB('mac_21202520', '2 120 2520', 'تندو 120 — حلق — مجموعة 2000', 0),
    MB('mac_21204110', '2 120 4110', 'تندو 120 — ضلفة — مجموعة 4000 (TN1240)', 1.615),
    MB('mac_21204120', '2 120 4120', 'تندو 120 — ضلفة — مجموعة 4000 (TN1242)', 1.550),
    MB('mac_21204130', '2 120 4130', 'تندو 120 — ضلفة — مجموعة 4000', 1.520),
    MB('mac_21204330', '2 120 4330', 'تندو 120 — ضلفة — مجموعة 4000', 2.338),
    MB('mac_21209210', '2 120 9210', 'تندو 120 — قطاع مساعد — مجموعة 9000 (TN1291)', 0.196),
    MB('mac_21209220', '2 120 9220', 'تندو 120 — قطاع مساعد — مجموعة 9000', 0.150),
    MB('mac_21209330', '2 120 9330', 'تندو 120 — قطاع مساعد — مجموعة 9000', 0),
    MB('mac_21209510', '2 120 9510', 'تندو 120 — قطاع مساعد — مجموعة 9000 (TN1250)', 0.560),
    MB('mac_21209520', '2 120 9520', 'تندو 120 — قطاع مساعد — مجموعة 9000 (TN1251)', 0.240),
    MB('mac_21209530', '2 120 9530', 'تندو 120 — قطاع مساعد — مجموعة 9000 (TN1252)', 0.664),
    MB('mac_21209610', '2 120 9610', 'تندو 120 — قطاع مساعد — مجموعة 9000 (TN1295)', 0.562)
  );
  // ---- MAC accessories catalogue (ماك لإكسسوارات الألومنيوم) ----
  MATERIALS.push(
    MA('mac_a_3017900', '30 1790 0', 'سباليونة دلتا'),
    MA('mac_a_3012001', '30 1200 1', 'سباليونة أوميجا'),
    MA('mac_a_3027400', '30 2740 0', 'سباليونة آتون'),
    MA('mac_a_3017001', '30 1700 1', 'سباليونة سيجما'),
    MA('mac_a_3017700', '30 1770 0', 'سباليونة آمون'),
    MA('mac_a_4214700', '42 1470 0', 'سكاكة رشيد (قلب بلاستيك)'),
    MA('mac_a_4223100', '42 2310 0', 'سكاكة دهب'),
    MA('mac_a_4625700', '46 2570 0', 'مقبض سترا'),
    MA('mac_a_4615800', '46 1580 0', 'مقبض إيفا'),
    MA('mac_a_4615300', '46 1530 0', 'مقبض توشكا'),
    MA('mac_a_4615400', '46 1540 0', 'مقبض نوفا'),
    MA('mac_a_4625600', '46 2560 0', 'مقبض إسنا'),
    MA('mac_a_3410500', '34 1050 0', 'مقبض عصفورة السعد'),
    MA('mac_a_0627300', '06 2730 0', 'مفصلة إنترناشونال جروف'),
    MA('mac_a_0627000', '06 2700 0', 'مفصلة إنترناشونال جروف (نوع 2)'),
    MA('mac_a_0521200', '05 2120 0', 'مفصلة السعد'),
    MA('mac_a_0637100', '06 3710 0', 'مفصلة إنترناشونال جروف (3 جناح)'),
    MA('mac_a_0635200', '06 3520 0', 'مفصلة يورو جروف'),
    MA('mac_a_0635100', '06 3510 0', 'مفصلة إنترناشونال جروف (نوع 3)'),
    MA('mac_a_0637600', '06 3760 0', 'مفصلة يورو جروف (نوع 2)'),
    MA('mac_a_0819300', '08 1930 0', 'مفصلة أبواب لاتش'),
    MA('mac_a_0819200', '08 1920 0', 'مفصلة أبواب لاتش (نوع 2)'),
    MA('mac_a_0829900', '08 2990 0', 'مفصلة أبواب'),
    MA('mac_a_0829600', '08 2960 0', 'مفصلة أبواب (نوع 2)'),
    MA('mac_a_0141700', '01 4170 0', 'ركن تجميع 01 4170'),
    MA('mac_a_0141630', '01 4163 0', 'ركن تجميع 01 4163'),
    MA('mac_a_0141600', '01 4160 0', 'ركن تجميع 01 4160'),
    MA('mac_a_0142200', '01 4220 0', 'ركن تجميع 01 4220'),
    MA('mac_a_0142100', '01 4210 0', 'ركن تجميع 01 4210'),
    MA('mac_a_0142000', '01 4200 0', 'ركن تجميع 01 4200'),
    MA('mac_a_0142700', '01 4270 0', 'ركن تجميع 01 4270'),
    MA('mac_a_0142600', '01 4260 0', 'ركن تجميع 01 4260'),
    MA('mac_a_0142500', '01 4250 0', 'ركن تجميع 01 4250'),
    MA('mac_a_0142400', '01 4240 0', 'ركن تجميع 01 4240'),
    MA('mac_a_0145200', '01 4520 0', 'ركن تجميع 01 4520'),
    MA('mac_a_0145000', '01 4500 0', 'ركن تجميع 01 4500'),
    MA('mac_a_0141100', '01 4110 0', 'ركن تجميع 01 4110'),
    MA('mac_a_0141000', '01 4100 0', 'ركن تجميع 01 4100'),
    MA('mac_a_0110510', '01 1051 0', 'زاوية تجميع ألومنيوم 01 1051'),
    MA('mac_a_0110430', '01 1043 0', 'زاوية تجميع ألومنيوم 01 1043'),
    MA('mac_a_0110420', '01 1042 0', 'زاوية تجميع ألومنيوم 01 1042'),
    MA('mac_a_0101010', '01 0101 0', 'زاوية تجميع ألومنيوم 01 0101'),
    MA('mac_a_0101030', '01 0103 0', 'زاوية تجميع ألومنيوم 01 0103'),
    MA('mac_a_0110410', '01 1041 0', 'زاوية تجميع ألومنيوم 01 1041'),
    MA('mac_a_0110630', '01 1063 0', 'زاوية تجميع ألومنيوم 01 1063'),
    MA('mac_a_0110530', '01 1053 0', 'زاوية تجميع ألومنيوم 01 1053'),
    MA('mac_a_0134550', '01 3455 0', 'زاوية تجميع ألومنيوم 01 3455'),
    MA('mac_a_0134530', '01 3453 0', 'زاوية تجميع ألومنيوم 01 3453'),
    MA('mac_a_0134510', '01 3451 0', 'زاوية تجميع ألومنيوم 01 3451'),
    MA('mac_a_0177100', '01 7710 0', 'زاوية مساعدة 01 7710'),
    MA('mac_a_0167300', '01 6730 0', 'زاوية مساعدة 01 6730'),
    MA('mac_a_0167200', '01 6720 0', 'زاوية مساعدة 01 6720'),
    MA('mac_a_0187000', '01 8700 0', 'زاوية مساعدة 01 8700'),
    MA('mac_a_0177500', '01 7750 0', 'زاوية مساعدة 01 7750'),
    MA('mac_a_0177400', '01 7740 0', 'زاوية مساعدة 01 7740'),
    MA('mac_a_0187800', '01 8780 0', 'زاوية مساعدة 01 8780'),
    MA('mac_a_0187700', '01 8770 0', 'زاوية مساعدة 01 8770'),
    MA('mac_a_0187600', '01 8760 0', 'زاوية مساعدة 01 8760'),
    MA('mac_a_2028200', '20 2820 0', 'عجل 20 2820'),
    MA('mac_a_2039400', '20 3940 0', 'عجل مزدوج 20 3940 (أبواب)'),
    MA('mac_a_2038500', '20 3850 0', 'عجل مزدوج 20 3850 (أبواب)'),
    MA('mac_a_2036700', '20 3670 0', 'عجل مزدوج 20 3670 (أبواب)'),
    MA('mac_a_1019600', '10 1960 0', 'ذراع سناد'),
    MA('mac_a_1019000', '10 1900 0', 'ذراع سناد (نوع 2)'),
    MA('mac_a_kit10402', 'KIT 10402', 'مجموعة أغلاق مفصلي جانبية'),
    MA('mac_a_kit10401', 'KIT 10401', 'مجموعة أغلاق مفصلي أساسية'),
    MA('mac_a_3213500', '32 1350 0', 'غراب فهد'),
    MA('mac_a_3213000', '32 1300 0', 'غراب حورس'),
    MA('mac_a_3211100', '32 1110 0', 'غراب السودان'),
    MA('mac_a_1513000', '15 1300 0', 'ظرف محوري'),
    MA('mac_a_4031500', '40 3150 0', 'مقبض بنز سينا'),
    MA('mac_a_4021000', '40 2100 0', 'مقبض بنز دانا'),
    MA('mac_a_4818010', '48 1801 0', 'مقبض فراشة'),
    MA('mac_a_4826050', '48 2605 0', 'مقبض إيزيس'),
    MA('mac_a_6685290', '66 8529 0', 'نقطة أغلاق'),
    MA('mac_a_5032600', '50 3260 0', 'مصد نقطة أغلاق إضافية'),
    MA('mac_a_5011800', '50 1180 0', 'نقطة أغلاق إضافية معدنية ممتدة'),
    MA('mac_a_5011600', '50 1160 0', 'نقطة إضافية معدنية ممتدة'),
    MA('mac_a_5088000', '50 8800 0', 'مشط سباليونة'),
    MA('mac_a_5719300', '57 1930 0', 'لسان مكسح'),
    MA('mac_a_5729100', '57 2910 0', 'لسان مكسح (نوع 2)'),
    MA('mac_a_5519200', '55 1920 0', 'نقطة إغلاق منزلق'),
    MA('mac_a_5519100', '55 1910 0', 'نقطة إغلاق منزلق (نوع 2)'),
    MA('mac_a_5033500', '50 3350 0', 'مصد نهاية سيخ سباليونة'),
    MA('mac_a_5032500', '50 3250 0', 'مصد نهاية سيخ سباليونة (نوع 2)'),
    MA('mac_a_5011500', '50 1150 0', 'نقطة أغلاق'),
    MA('mac_a_5005100', '50 0510 0', 'بداية سيخ سباليونة'),
    MA('mac_a_5820500', '58 2050 0', 'مصد جنب غاطس'),
    MA('mac_a_5810300', '58 1030 0', 'مصد بارز'),
    MA('mac_a_5810200', '58 1020 0', 'مصد بارز (نوع 2)'),
    MA('mac_a_5410600', '54 1060 0', 'وش كالون'),
    MA('mac_a_5410400', '54 1040 0', 'وش كالون (نوع 2)'),
    MA('mac_a_5214500', '52 1450 0', 'ترباس نوافذ بلاستيك'),
    MA('mac_a_5022100', '50 2210 0', 'نهاية سيخ سباليونة'),
    MA('mac_a_5022200', '50 2220 0', 'نهاية سيخ سباليونة (نوع 2)'),
    MA('mac_a_5820800', '58 2080 0', 'مصد جنب غاطس (نوع 2)'),
    MA('mac_a_5820700', '58 2070 0', 'مصد جنب غاطس (نوع 3)'),
    MA('mac_a_5820600', '58 2060 0', 'مصد جنب غاطس (نوع 4)'),
    MA('mac_a_2219500', '22 1950 0', 'مانع أتربة 22 1950'),
    MA('mac_a_2218000', '22 1800 0', 'مانع أتربة 22 1800'),
    MA('mac_a_2216500', '22 1650 0', 'مانع أتربة 22 1650'),
    MA('mac_a_2416500', '24 1650 0', 'طبة للأنظمة المنزلقة 24 1650'),
    MA('mac_a_2414000', '24 1400 0', 'طبة للأنظمة المنزلقة 24 1400'),
    MA('mac_a_2411000', '24 1100 0', 'طبة للأنظمة المنزلقة 24 1100'),
    MA('mac_a_2419500', '24 1950 0', 'طبة للأنظمة المنزلقة 24 1950'),
    MA('mac_a_2418000', '24 1800 0', 'طبة للأنظمة المنزلقة 24 1800'),
    MA('mac_a_2629600', '26 2960 0', 'دليل جانبي'),
    MA('mac_a_2618200', '26 1820 0', 'ماص للصدمات 26 1820'),
    MA('mac_a_2614200', '26 1420 0', 'ماص للصدمات 26 1420'),
    MA('mac_a_2613100', '26 1310 0', 'ماص للصدمات 26 1310'),
    MA('mac_a_2629700', '26 2970 0', 'دليل علوي'),
    MA('mac_a_2638100', '26 3810 0', 'ماص للصدمات ودليل جانبي 26 3810'),
    MA('mac_a_2636600', '26 3660 0', 'ماص للصدمات ودليل جانبي 26 3660'),
    MA('mac_a_2635900', '26 3590 0', 'ماص للصدمات ودليل جانبي 26 3590'),
    MA('mac_a_2634100', '26 3410 0', 'ماص للصدمات ودليل جانبي 26 3410'),
    MA('mac_a_2823500', '28 2350 0', 'غطاء تصريف المطر 28 2350'),
    MA('mac_a_2823000', '28 2300 0', 'غطاء تصريف المطر 28 2300'),
    MA('mac_a_2822000', '28 2200 0', 'غطاء تصريف المطر 28 2200'),
    MA('mac_a_2812000', '28 1200 0', 'غطاء تصريف المطر 28 1200'),
    MA('mac_a_2811000', '28 1100 0', 'غطاء تصريف المطر 28 1100'),
    MA('mac_a_6214600', '62 1460 0', 'طبة تقابل 2 ضلفة (نظام روك)'),
    MA('mac_a_6214500', '62 1450 0', 'طبة تقابل 2 ضلفة (نظام سوناتا)'),
    MA('mac_a_6214400', '62 1440 0', 'طبة تقابل 2 ضلفة (نظام سامبا)'),
    MA('mac_a_6214800', '62 1480 0', 'طبة تقابل 2 ضلفة (نظام سوناتا — نوع 2)'),
    MA('mac_a_6421000', '64 2100 0', 'طبة دعامة (نظام جامبو)'),
    MA('mac_a_6420600', '64 2060 0', 'طبة دعامة (نظام تانجو)'),
    MA('mac_a_6411200', '64 1120 0', 'طبة تقابل 4 ضلفة (نظام تندو)'),
    MA('mac_a_6411000', '64 1100 0', 'طبة تقابل 4 ضلفة (نظام جامبو)'),
    MA('mac_a_6410840', '64 1084 0', 'طبة تقابل أبواب 4 ضلفة (نظام تمبو)'),
    MA('mac_a_7210140', '72 1014 0', 'زاوية تجميع سلك 72 1014'),
    MA('mac_a_7210120', '72 1012 0', 'زاوية تجميع سلك 72 1012'),
    MA('mac_a_7213080', '72 1308 0', 'زلاقة وماص صدمات ودليل (سلك)'),
    MA('mac_a_7213070', '72 1307 0', 'زلاقة وماص صدمات (سلك)'),
    MA('mac_a_7214060', '72 1406 0', 'روتو مقبض عصفورة (سلك)'),
    MA('mac_a_7213090', '72 1309 0', 'زلاقة ودليل علوي (سلك)')
  );
  const MACW = ['mac_w2550', 'mac_w2640', 'mac_w2650', 'mac_w2840', 'mac_w2920', 'mac_w2990', 'mac_a_2028200', 'mac_a_2039400', 'mac_a_2038500', 'mac_a_2036700'];
  const MACL = ['mac_lk_cobra1', 'mac_lk_cobra2', 'mac_lk_cobra3', 'mac_lk_cobra4', 'mac_lk_rashid', 'mac_a_4214700', 'mac_lk_atlas', 'mac_lk_atlass', 'mac_lk_lotus', 'mac_lk_nubia', 'mac_lk_siwa', 'mac_lk_taba', 'mac_lk_tiba', 'mac_lk_mina', 'mac_a_4223100'];
  const ch = list => list.map((x, i) => [i + 1, x[1]]);
  const pick = (k, list, extra) => list.flatMap((x, i) => extra(x[0], 'if(' + k + '==' + (i + 1) + ',1,0)'));
  const macSlide = (id, o) => T(id, {
    ind: 'alu', name: o.name, icon: '🪟',
    smart: { type: 'slide', brandId: 'mac', brand: 'شريف علي حسن', series: o.series, verified: false, desc: o.desc },
    inputs: SMIN([{ k: 'N', label: 'عدد الضلف', t: 'choice', def: 2, ch: o.ns.map(n => [n, n + ' ضلف' + (n === 3 || n === 6 ? ' (حلق 3 سكة)' : '')]) },
      { k: 'FRM', label: 'الحلق', t: 'choice', def: 1, ch: ch(o.frames) }, { k: 'SS', label: 'قطاع الضلفة', t: 'choice', def: 1, ch: ch(o.sash) },
      { k: 'IL', label: 'قطاع السكينة', t: 'choice', def: 1, ch: ch(o.intl) }, { k: 'NET', label: 'ضلفة سلك', t: 'bool', def: 0 },
      { k: 'NT', label: 'قطاع السلك', t: 'choice', def: 1, ch: ch(o.nets) }, OPT_GL]),
    derived: [{ k: 'BAR', f: o.bar }, { k: 'SW', f: o.sw }, { k: 'SH', f: o.sh }, { k: 'NI', f: 'if(N==4,4,if(N==6,8,2*(N-1)))' }, { k: 'NW', f: o.nw }, { k: 'NH', f: o.nh }],
    parts: pick('FRM', o.frames, (m, q) => [
      { name: 'حلق عرضي', mat: m, qty: '2*' + q, len: 'W', angle: '45°', group: 'frame' },
      { name: 'حلق جانبي', mat: m, qty: '2*' + q, len: 'H', angle: '45°', group: 'frame' }])
      .concat(pick('SS', o.sash, (m, q) => [
        { name: 'ضلفة عرضي (رباط)', mat: m, qty: '2*N*' + q, len: 'SW', angle: '45°', group: 'sash' },
        { name: 'ضلفة رأسي (عادة)', mat: m, qty: '(2*N-NI)*' + q, len: 'SH', angle: '45°', group: 'sash' }]))
      .concat(pick('IL', o.intl, (m, q) => [{ name: 'سكينة (تقابل)', mat: m, qty: 'NI*' + q, len: 'SH', angle: '45°', group: 'sash' }]))
      .concat(pick('NT', o.nets, (m, q) => [
        { name: 'سلك عرضي', mat: m, qty: 'if(NET,2,0)*' + q, len: 'NW', angle: '45°', group: 'net' },
        { name: 'سلك رأسي', mat: m, qty: 'if(NET,2,0)*' + q, len: 'NH', angle: '45°', group: 'net' }]))
      .concat([{ name: 'زجاج الضلفة', mat: 'gl_6f', qty: 'N*GL', w: 'SW-(' + o.glw + ')', h: 'SH-(' + o.glh + ')', group: 'glass' }]),
    slots: [
      { k: 'wheel', label: 'العجل', qty: '2*N', def: MACW[0], opts: MACW },
      { k: 'lock', label: 'السكاكة', qty: 'N', def: MACL[0], opts: MACL },
      { k: 'latch', label: 'مقبض عصفورة', qty: '1', def: '', opts: ['', 'mac_lt_canaria', 'mac_lt_dove', 'mac_lt_luna', 'mac_lt_swift', 'mac_lt_corona', 'mac_a_3410500'] }
    ],
    accs: [
      { mat: 'alu_corner', qty: '4+4*N+if(NET,4,0)' }, { mat: 'mac_dust', qty: '2*N' },
      { mat: 'mac_net_kit', qty: 'if(NET,1,0)' }, { mat: 'mac_net_wheel', qty: 'if(NET,2,0)' }, { mat: 'mac_net_pull', qty: 'if(NET,1,0)' },
      { mat: 'sx_mesh', qty: 'if(NET,round(NW*NH/10000,2),0)' }, { mat: 'sx_rub_net', qty: 'if(NET,round(2*(NW+NH)/100,1),0)' },
      { mat: 'alu_brush', qty: 'round((4*N*SH+2*N*SW)/100,1)' }, { mat: 'sx_rub_glass', qty: 'round(N*2*(SW+SH)/100*GL,1)' },
      { mat: 'sx_spacer', qty: 'if(GL>1,round(N*2*(SW+SH)/100,1),0)' }
    ].concat(o.cap ? [{ mat: o.cap, qty: 'if(N==4,1,0)' }] : []),
    labor: 'A*170'
  });
  const MF = (pre, list) => list.split(',').map(s => { const [c, l] = s.split(':'); return ['mac_' + pre + c, c + ' — ' + l]; });
  const JUMBO_FR = MF('2100', '1020:عادي 7.4,1120:بجناح 9,1130:بجناح وبار 3,1150:بجناح وبار 5.4,1320:مدوّر 9.4,1330:مدوّر وبار 3,1350:مدوّر وبار 5.4,1352:مدوّر وبار مدوّر,1420:بجناح وشفة 11,1430:بجناح وشفة وبار 3,1450:بجناح وشفة وبار 5.4,1452:بجناح وشفة وبار مدوّر,1520:بمجرى سلك 11.8,1552:بمجرى سلك وبار مدوّر,2020:مجرى دبل عادي,2030:مجرى دبل وبار 3,2120:مجرى دبل بجناح,2130:مجرى دبل بجناح وبار,2300:مجرى دبل مدوّر,2320:مجرى دبل مدوّر (J1038),2350:مجرى دبل مدوّر وبار 5.4,2352:مجرى دبل مدوّر وبار مدوّر,2420:مجرى دبل بجناح وشفة,2432:مجرى دبل بجناح وبار مدوّر 3,2452:مجرى دبل بجناح وبار مدوّر,2453:مجرى دبل بجناح وبار عدل,2520:مجرى دبل بمجرى سلك,2552:مجرى دبل بمجرى سلك وبار مدوّر,2820:3 سكة 13.4,2850:3 سكة ببار');
  const TANGO_FR = MF('2060', '1020:عادي 4.7,1130:بجناح وبار 3,1150:بجناح وبار 5.4,1152:بجناح وبار مدوّر,1320:مدوّر 6.3,1330:مدوّر وبار 3,1350:مدوّر وبار 5.4,1352:مدوّر وبار مدوّر,1420:بجناح وشفة 8.65,1430:بجناح وشفة وبار 3,1432:بجناح وشفة وبار مدوّر 3,1450:بجناح وشفة وبار 5.4,1452:بجناح وشفة وبار مدوّر,1553:بمجرى سلك وبار,2020:مجرى دبل عادي,2120:مجرى دبل بجناح,2320:مجرى دبل مدوّر,2332:مجرى دبل مدوّر وبار مدوّر 3,2350:مجرى دبل مدوّر وبار 5.4,2352:مجرى دبل مدوّر وبار مدوّر,2410:مجرى دبل بجناح وشفة,2420:مجرى دبل بجناح,2430:مجرى دبل بجناح وبار 3,2432:مجرى دبل بجناح وبار مدوّر 3,2450:مجرى دبل بجناح وبار 5.4,2452:مجرى دبل بجناح وبار مدوّر,2520:مجرى دبل بمجرى سلك,1820:3 سكة 9.8,1920:3 سكة بجناح 14.7,1930:3 سكة بجناح وبار,2820:3 سكة مجرى دبل,2920:3 سكة مجرى دبل بجناح');
  const barOf = (list, words) => 'if(' + list.map((f, i) => /بار/.test(f[1]) ? i + 1 : 0).filter(Boolean).map(i => 'FRM==' + i).reduce((a, b) => 'if(' + b + ',1,' + a + ')', '0') + ',1,0)';
  TEMPLATES.push(
    macSlide('mac_jumbo100', {
      name: 'جامبو 100 — منزلق', series: 'Jumbo 100', ns: [2, 3, 4, 6], frames: JUMBO_FR, cap: 'mac_a_6411000',
      sash: MF('2100', '4110:J1040,4113:J1040.3,4120:J1042,4214:J1044 (مجرى دبل),4220:J1043,4224:J1045 (مجرى دبل)'),
      intl: MF('2100', '4414:سكينة,4424:سكينة مجرى دبل (J1045.1)'), nets: MF('2100', '5110:سلك 2.6,5140:سلك 3.4 (J1078)'),
      bar: barOf(JUMBO_FR), sw: 'round(if(N==2,(W-0.6)/2,if(N==3,(W+7)/3,if(N==4,(W+6)/4,(W+21.4)/6))),1)', sh: 'H-8.4', glw: '14.4', glh: '14.4',
      nw: 'round(if(N==2,(W-4.4)/2,if(N==4,(W-1.8)/4,SW)),1)', nh: 'H-9',
      desc: 'جرار تقيل للأبواب والواجهات — 2 ضلف: (العرض −0.6) ÷ 2 • 3: (+7) ÷ 3 • 4: (+6) ÷ 4 • 6: (+21.4) ÷ 6 • الارتفاع −8.4 • الزجاج = الضلفة −14.4 • السلك: (العرض −4.4) ÷ 2 والارتفاع −9'
    }),
    macSlide('mac_tango60', {
      name: 'تانجو 60 — منزلق', series: 'Tango 60', ns: [2, 3, 4, 6], frames: TANGO_FR,
      sash: MF('2060', '4110:TG6040,4113:TG6040.3,4220:TG6042 (مجرى دبل)'),
      intl: MF('2060', '4310:سكينة,4420:سكينة مجرى دبل (TG6042.1)'), nets: MF('2060', '5110:سلك 2 (TG6070),5220:سلك 2.8 (TG6072)'),
      bar: barOf(TANGO_FR), sw: 'round(if(N==2,(W+1)/2,if(N==3,(W+5.4)/3,if(N==4,(W+5)/4,(W+17.8)/6))),1)', sh: 'H-7.4', glw: 'if(N==2,11,10.5)', glh: '10.5',
      nw: 'round(if(N==4,(W+10)/4,SW),1)', nh: 'H-6.7',
      desc: 'جرار متوسط للشبابيك والبلكونات — 2 ضلف: (العرض +1) ÷ 2 • 3: (+5.4) ÷ 3 • 4: (+5) ÷ 4 • 6: (+17.8) ÷ 6 • الارتفاع −7.4 • الزجاج = الضلفة −10.5 (ضلفتين −11) • السلك: الارتفاع −6.7'
    })
  );

  // ---- Valve (القباري) — sliding deductions from Egyptian trade references; profile codes still to come from the Valve catalogue ----
  const VB = (id, name) => M(id, { ind: 'alu', kind: 'bar', name, code: '', weight: 0, length: 600, price: 0, priceMode: 'bar', brand: 'valve' });
  MATERIALS.push(VB('vl_fr', 'قالف كبير — حلق'), VB('vl_sash', 'قالف كبير — ضلفة'), VB('vl_intl', 'قالف كبير — سكينة'), VB('vl_net', 'قالف كبير — ضلفة سلك'),
    VB('vlm_fr', 'ميني قالف — حلق'), VB('vlm_sash', 'ميني قالف — ضلفة'), VB('vlm_intl', 'ميني قالف — سكينة'), VB('vlm_net', 'ميني قالف — ضلفة سلك'));
  const valveSlide = (id, o) => T(id, {
    ind: 'alu', name: o.name, icon: '🪟',
    smart: { type: 'slide', brandId: 'valve', brand: 'قالف — القباري', series: o.series, verified: false, desc: o.desc },
    inputs: SMIN([{ k: 'N', label: 'عدد الضلف', t: 'choice', def: 2, ch: [[2, '2 ضلفة'], [4, '4 ضلف']] }, { k: 'NET', label: 'ضلفة سلك', t: 'bool', def: 0 }, OPT_GL]),
    derived: [{ k: 'SW', f: o.sw }, { k: 'SH', f: o.sh }, { k: 'NI', f: 'if(N==4,4,2)' }],
    parts: [
      { name: 'حلق عرضي', mat: o.p + '_fr', qty: '2', len: 'W', angle: '45°', group: 'frame' }, { name: 'حلق جانبي', mat: o.p + '_fr', qty: '2', len: 'H', angle: '45°', group: 'frame' },
      { name: 'ضلفة عرضي', mat: o.p + '_sash', qty: '2*N', len: 'SW', angle: '45°', group: 'sash' }, { name: 'ضلفة رأسي', mat: o.p + '_sash', qty: '2*N-NI', len: 'SH', angle: '45°', group: 'sash' },
      { name: 'سكينة', mat: o.p + '_intl', qty: 'NI', len: 'SH', angle: '45°', group: 'sash' },
      { name: 'سلك عرضي', mat: o.p + '_net', qty: 'if(NET,2,0)', len: 'SW', angle: '45°', group: 'net' }, { name: 'سلك رأسي', mat: o.p + '_net', qty: 'if(NET,2,0)', len: 'SH', angle: '45°', group: 'net' },
      { name: 'زجاج الضلفة', mat: 'gl_6f', qty: 'N*GL', w: 'SW-' + o.gl, h: 'SH-' + o.gl, group: 'glass' }
    ],
    accs: [{ mat: 'alu_corner', qty: '4+4*N+if(NET,4,0)' }, { mat: 'sx_wheel', qty: 'N' }, { mat: 'sx_lock', qty: 'N' }, { mat: 'sx_netkit', qty: 'if(NET,1,0)' },
      { mat: 'sx_mesh', qty: 'if(NET,round(SW*SH/10000,2),0)' }, { mat: 'alu_brush', qty: 'round((4*N*SH+2*N*SW)/100,1)' }, { mat: 'sx_rub_glass', qty: 'round(N*2*(SW+SH)/100*GL,1)' }],
    labor: 'A*170'
  });
  TEMPLATES.push(
    valveSlide('valve_big', { name: 'قالف كبير — منزلق', series: 'Valve', p: 'vl', sw: 'round(if(N==2,(W+2.2)/2,(W+9)/4),1)', sh: 'H-6', gl: 9.8,
      desc: 'ضلفتين: (العرض +2.2) ÷ 2 • 4 ضلف: (العرض +9) ÷ 4 • الارتفاع −6 • الزجاج = الضلفة −9.8 • السلك نفس مقاس الضلفة. أكواد وأوزان القطاعات لسه — من كتالوج قالف' }),
    valveSlide('valve_mini', { name: 'ميني قالف — منزلق', series: 'Mini Valve', p: 'vlm', sw: 'round(if(N==2,W/2,(W+4.5)/4),1)', sh: 'H-5.4', gl: 9.8,
      desc: 'ضلفتين: العرض ÷ 2 • 4 ضلف: (العرض +4.5) ÷ 4 • الارتفاع −5.4 • الزجاج مأخوذ زي القالف الكبير (−9.8) لحد ما يتراجع من الكتالوج' })
  );
  // ---- PS 4800 doors ----
  const OPT_DS = { k: 'DS', label: 'شكل الضلفة', t: 'choice', def: 2, ch: [[1, 'زجاج كامل'], [2, 'عارضة وسط — زجاج فوق وتحت'], [3, 'عارضة وسط — زجاج فوق وحشو تحت'], [4, 'حشو كامل']] };
  const psDoor = (id, o) => T(id, {
    ind: 'alu', name: o.name, icon: '🚪',
    smart: { type: 'door', brandId: 'ps', brand: 'PS', series: 'PS 4800', verified: o.verified, desc: o.desc },
    inputs: [{ k: 'W', label: 'عرض الفتحة (من الحيطة للحيطة)', def: o.n === 1 ? 90 : 140 }, { k: 'H', label: 'ارتفاع الفتحة', def: 220 }, { k: 'N', label: 'عدد الضلف', t: 'choice', def: o.n, hide: true, ch: [[o.n, o.n + ' ضلفة']] },
      { k: 'FRM', label: 'الحلق', t: 'choice', def: 1, ch: [[1, 'PS 4801 — جناح 76 (جوانب +3 • راس +6)'], [2, 'PS 4802 — جناح 96 (جوانب +5 • راس +10)']] },
      { k: 'RL', label: 'العارضة السفلية', t: 'choice', def: 2, ch: [[1, 'PS 4816 — 10.5'], [2, 'PS 4817 — 12']] },
      OPT_DS, OPT_GL],
    derived: [{ k: 'PN', f: 'if(DS==2,1,if(DS==3,1,0))' }, { k: 'SW', f: o.sw }, { k: 'SH', f: 'H-2.6' }, { k: 'IW', f: o.iw }, { k: 'BH', f: 'if(PN,' + o.bh + ',H-' + o.bh0 + ')' }],
    parts: [
      { name: 'حلق جانبي', mat: 'ps_4801', qty: 'if(FRM==1,2,0)', len: 'H+3', angle: '45°', group: 'frame' },
      { name: 'حلق راس', mat: 'ps_4801', qty: 'if(FRM==1,1,0)', len: 'W+6', angle: '45°', group: 'frame' },
      { name: 'حلق جانبي', mat: 'ps_4802', qty: 'if(FRM==2,2,0)', len: 'H+5', angle: '45°', group: 'frame' },
      { name: 'حلق راس', mat: 'ps_4802', qty: 'if(FRM==2,1,0)', len: 'W+10', angle: '45°', group: 'frame' },
      { name: 'ضلفة رأسي', mat: 'ps_4808', qty: '2*N', len: 'SH', angle: '45°', group: 'sash' },
      { name: 'ضلفة راس', mat: 'ps_4808', qty: 'N', len: 'SW', angle: '45°', group: 'sash' },
      { name: 'تقابل الضلفتين', mat: 'ps_4809', qty: 'if(N>1,1,0)', len: 'SH', angle: '90°', group: 'sash' },
      { name: 'عارضة سفلية', mat: 'ps_4816', qty: 'if(RL==1,N,0)', len: 'IW', angle: '90°', group: 'sash' },
      { name: 'عارضة سفلية', mat: 'ps_4817', qty: 'if(RL==2,N,0)', len: 'IW', angle: '90°', group: 'sash' },
      { name: 'عارضة وسط', mat: 'ps_4815', qty: 'if(PN,N,0)', len: 'IW', angle: '90°', group: 'sash' },
      { name: 'كلبس رأسي', mat: 'ps_4812', qty: 'if(PN,4,2)*N', len: 'BH', angle: '45°', group: 'bead' },
      { name: 'كلبس عرضي', mat: 'ps_4812', qty: 'if(PN,4,2)*N', len: 'IW', angle: '45°', group: 'bead' },
      { name: 'زجاج', mat: 'gl_6f', qty: '(if(PN,2,1)-if(DS>=3,1,0))*N*GL', w: 'IW-0.5', h: 'BH-0.5', group: 'glass' },
      { name: 'حشو', mat: 'dx_panel', qty: 'if(DS>=3,N,0)', w: 'IW-0.5', h: 'BH-0.5', group: 'panel' }
    ],
    accs: [{ mat: 'alu_corner', qty: '3+2*N' }, { mat: 'ps_hinge', qty: '3*N' }, { mat: 'dx_lock', qty: '1' }, { mat: 'dx_handle', qty: '1' }, { mat: 'ps_bolt', qty: 'if(N>1,2,0)' },
      { mat: 'alu_rubber', qty: 'round(N*2*(SW+SH)/100,1)' }, { mat: 'sx_rub_glass', qty: 'round(if(PN,2,1)*N*2*(IW+BH)/100*GL,1)' }],
    labor: 'A*220'
  });
  TEMPLATES.push(
    psDoor('ps_4800_door1', { n: 1, verified: true, name: 'PS 4800 — Door • باب ضلفة', sw: 'W-4.2', iw: 'W-15.3', bh: 'round((H-17.7)/2,1)', bh0: '17.7',
      desc: 'من جدول تقطيع كتالوج PS 4800: الجوانب +3 والراس +6 (4801) • الضلفة 4808: الرأسي −2.6 والراس −4.2 • العوارض 4815/4816/4817 والكلبس العرضي −15.3 • الكلبس الرأسي (الارتفاع −17.7) ÷ 2' }),
    psDoor('ps_4800_door2', { n: 2, verified: false, name: 'PS 4800 — Door • باب ضلفتين', sw: 'round((W-4.5)/2,1)', iw: 'round((W-26.7)/2,1)', bh: 'round((H-20)/2,1)', bh0: '20',
      desc: 'الحلق والارتفاع من الكتالوج • عرض الضلفة (العرض −4.5) ÷ 2 • العوارض والكلبس العرضي (العرض −26.7) ÷ 2 • الكلبس الرأسي (الارتفاع −20) ÷ 2 — من مصدر خارجي، راجعه في أول باب' })
  );
  // ---- السعد (ANC 80) — جرار: الضلفة بتتقص عدل (90°) وبتتجمع بزوايا بلاستيك؛ تخصيم من مراجع الصنعة المصرية (تانيين متطابقين) ----
  MATERIALS.push(M('alu_corner_pl', { ind: 'alu', kind: 'acc', name: 'زاوية كرنال بلاستيك', code: '', unit: 'قطعة', price: 0, brand: '' }));
  const SB = (id, name) => M(id, { ind: 'alu', kind: 'bar', name, code: '', weight: 0, length: 600, price: 0, priceMode: 'bar', brand: 'saad' });
  MATERIALS.push(SB('sd_fr', 'السعد — حلق جرار'), SB('sd_rail', 'السعد — رباط الضلفة'), SB('sd_jamb', 'السعد — عادل'), SB('sd_intl', 'السعد — سكينة'), SB('sd_net', 'السعد — ضلفة سلك'));
  TEMPLATES.push(T('saad_slide', {
    ind: 'alu', name: 'السعد ANC 80 — جرار', icon: '🪟',
    smart: { type: 'slide', brandId: 'saad', brand: 'السعد', series: 'ANC 80', verified: false,
      desc: '2 ضلفة: الرباط (العرض −19.5) ÷ 2 • 4 ضلف: الرباط (العرض −34) ÷ 4 • العادل والسكينة: الارتفاع −5.5 (الضلف بتتقص عدل 90° وتتجمع بزوايا بلاستيك) • الزجاج: العرض = الرباط +2.5 والارتفاع = الارتفاع −16 • السلك: الرباط +10 × العادل +0.5' },
    inputs: SMIN([{ k: 'N', label: 'عدد الضلف', t: 'choice', def: 2, ch: [[2, '2 ضلفة'], [4, '4 ضلف']] }, { k: 'NET', label: 'ضلفة سلك', t: 'bool', def: 0 }, OPT_GL]),
    derived: [{ k: 'RB', f: 'round(if(N==2,(W-19.5)/2,(W-34)/4),1)' }, { k: 'SH', f: 'H-5.5' }, { k: 'NI', f: 'if(N==4,4,2)' }, { k: 'NW', f: 'RB+10' }, { k: 'NH', f: 'SH+0.5' }],
    parts: [
      { name: 'حلق عرضي', mat: 'sd_fr', qty: '2', len: 'W', angle: '45°', group: 'frame' }, { name: 'حلق جانبي', mat: 'sd_fr', qty: '2', len: 'H', angle: '45°', group: 'frame' },
      { name: 'رباط (عرض الضلفة)', mat: 'sd_rail', qty: '2*N', len: 'RB', angle: '90°', group: 'sash' },
      { name: 'عادل', mat: 'sd_jamb', qty: '2*N-NI', len: 'SH', angle: '90°', group: 'sash' },
      { name: 'سكينة', mat: 'sd_intl', qty: 'NI', len: 'SH', angle: '90°', group: 'sash' },
      { name: 'سلك عرضي', mat: 'sd_net', qty: 'if(NET,2,0)', len: 'NW', angle: '45°', group: 'net' }, { name: 'سلك رأسي', mat: 'sd_net', qty: 'if(NET,2,0)', len: 'NH', angle: '45°', group: 'net' },
      { name: 'زجاج الضلفة', mat: 'gl_6f', qty: 'N*GL', w: 'RB+2.5', h: 'H-16', group: 'glass' }
    ],
    accs: [{ mat: 'alu_corner', qty: '4' }, { mat: 'alu_corner_pl', qty: '4*N+if(NET,4,0)' }, { mat: 'sx_wheel', qty: 'N' }, { mat: 'sx_lock', qty: 'N' }, { mat: 'sx_netkit', qty: 'if(NET,1,0)' },
      { mat: 'sx_mesh', qty: 'if(NET,round(NW*NH/10000,2),0)' }, { mat: 'alu_brush', qty: 'round((4*N*SH+2*N*RB)/100,1)' }, { mat: 'sx_rub_glass', qty: 'round(N*2*(RB+2.5+H-16)/100*GL,1)' }],
    labor: 'A*150'
  }));
  // ---- الشركة العربية — سيستم 600 جرار (حلق علب 4×8 أو حلق بشفة) — الرباط 605 بيتقص عدل بين العادل والسكينة ----
  const AB = (id, name) => M(id, { ind: 'alu', kind: 'bar', name, code: '', weight: 0, length: 600, price: 0, priceMode: 'bar', brand: 'arab' });
  MATERIALS.push(AB('ar_box', 'العربية — علبة 4×8 (حلق علب)'), AB('ar_fr', 'العربية — حلق بشفة'), AB('ar_605', 'العربية 605 — رباط الضلفة'), AB('ar_jamb', 'العربية — عادل / مقابل'), AB('ar_intl', 'العربية — سكينة'), AB('ar_net', 'العربية — ضلفة سلك'));
  TEMPLATES.push(T('arab_600_slide', {
    ind: 'alu', name: 'الشركة العربية 600 — جرار', icon: '🪟',
    smart: { type: 'slide', brandId: 'arab', brand: 'الشركة العربية', series: '600', verified: false,
      desc: 'حلق علب: الضلفة الارتفاع −10.5 • الرباط 605 (عدل وسكينة): 2 ضلفة (العرض −22) ÷ 2 و 4 ضلف (العرض −37) ÷ 4 — (مقابل وسكينة): −24 و −39 • حلق بشفة: الارتفاع −4.3 والرباط −16/−18 (2 ضلفة) و −31/−33 (4 ضلف) • الزجاج: الارتفاع = الضلفة −10.5 والعرض = الرباط +1.5' },
    inputs: SMIN([{ k: 'N', label: 'عدد الضلف', t: 'choice', def: 2, ch: [[2, '2 ضلفة'], [4, '4 ضلف']] },
      { k: 'FT', label: 'الحلق', t: 'choice', def: 1, ch: [[1, 'حلق علب 4×8'], [2, 'حلق بشفة']] },
      { k: 'MT', label: 'التقابل', t: 'choice', def: 1, ch: [[1, 'عدل وسكينة'], [2, 'مقابل وسكينة']] },
      { k: 'NET', label: 'ضلفة سلك', t: 'bool', def: 0 }, OPT_GL]),
    derived: [
      { k: 'SH', f: 'if(FT==1,H-10.5,H-4.3)' },
      { k: 'DD', f: 'if(FT==1,if(N==2,22,37),if(N==2,16,31))+if(MT==2,2,0)' },
      { k: 'RB', f: 'round((W-DD)/N,1)' },
      { k: 'NI', f: 'if(N==4,4,2)' },
      { k: 'NW', f: 'round((W-if(FT==1,8,2))/N,1)' }],
    parts: [
      { name: 'علبة جانبية', mat: 'ar_box', qty: 'if(FT==1,2,0)', len: 'H', angle: '90°', group: 'frame' },
      { name: 'علبة أرضية وسقف', mat: 'ar_box', qty: 'if(FT==1,2,0)', len: 'W-8', angle: '90°', group: 'frame' },
      { name: 'حلق عرضي', mat: 'ar_fr', qty: 'if(FT==2,2,0)', len: 'W', angle: '45°', group: 'frame' },
      { name: 'حلق جانبي', mat: 'ar_fr', qty: 'if(FT==2,2,0)', len: 'H', angle: '45°', group: 'frame' },
      { name: 'رباط 605', mat: 'ar_605', qty: '2*N', len: 'RB', angle: '90°', group: 'sash' },
      { name: 'عادل / مقابل', mat: 'ar_jamb', qty: '2*N-NI', len: 'SH', angle: '90°', group: 'sash' },
      { name: 'سكينة', mat: 'ar_intl', qty: 'NI', len: 'SH', angle: '90°', group: 'sash' },
      { name: 'سلك عرضي', mat: 'ar_net', qty: 'if(NET,2,0)', len: 'NW', angle: '45°', group: 'net' }, { name: 'سلك رأسي', mat: 'ar_net', qty: 'if(NET,2,0)', len: 'SH', angle: '45°', group: 'net' },
      { name: 'زجاج الضلفة', mat: 'gl_6f', qty: 'N*GL', w: 'RB+1.5', h: 'SH-10.5', group: 'glass' }
    ],
    accs: [{ mat: 'alu_corner', qty: 'if(FT==2,4,0)' }, { mat: 'alu_corner_pl', qty: '4*N+if(NET,4,0)' }, { mat: 'sx_wheel', qty: 'N' }, { mat: 'sx_lock', qty: 'N' }, { mat: 'sx_netkit', qty: 'if(NET,1,0)' },
      { mat: 'sx_mesh', qty: 'if(NET,round(NW*SH/10000,2),0)' }, { mat: 'alu_brush', qty: 'round((4*N*SH+2*N*RB)/100,1)' }, { mat: 'sx_rub_glass', qty: 'round(N*2*(RB+1.5+SH-10.5)/100*GL,1)' }],
    labor: 'A*150'
  }));
  // ---- مفصلي السعد والشركة العربية 200 — التخصيم من مقاس الحلق من جوه (المرجعين متطابقين) ----
  const HB = (brand, id, name) => M(id, { ind: 'alu', kind: 'bar', name, code: '', weight: 0, length: 600, price: 0, priceMode: 'bar', brand });
  MATERIALS.push(HB('saad', 'sd_hfr', 'السعد — حلق مفصلي'), HB('saad', 'sd_hsash', 'السعد — ضلفة مفصلي'), HB('saad', 'sd_band', 'السعد — باند وكعب'),
    HB('arab', 'ar_hfr', 'العربية 200 — حلق مفصلي'), HB('arab', 'ar_hsash', 'العربية 200 — ضلفة مفصلي'), HB('arab', 'ar_band', 'العربية 200 — باند وكعب'));
  const hingeIn = (id, o) => T(id, {
    ind: 'alu', name: o.name, icon: o.door ? '🚪' : '🪟',
    smart: { type: o.door ? 'door' : 'hinged', brandId: o.brand, brand: o.brandName, series: o.series, verified: false, desc: o.desc },
    inputs: [{ k: 'W', label: 'عرض الحلق من جوه', def: o.door ? 90 : (o.n === 1 ? 60 : 110) }, { k: 'H', label: 'ارتفاع الحلق من جوه', def: o.door ? 210 : 110 },
      { k: 'FW', label: 'عرض وش الحلق (سم) — قيسه من القطاع', def: 2.75 }, { k: 'N', label: 'عدد الضلف', t: 'choice', def: o.n, hide: true, ch: [[o.n, o.n + ' ضلفة']] }].concat(o.door ? [OPT_DS] : [], [OPT_GL]),
    derived: [{ k: 'OW', f: 'W+2*FW' }, { k: 'OH', f: 'H+' + (o.door ? 'FW' : '2*FW') }, { k: 'SW', f: o.sw }, { k: 'SH', f: o.sh }],
    parts: [
      { name: 'حلق عرضي', mat: o.p + '_hfr', qty: o.door ? '1' : '2', len: 'OW', angle: '45°', group: 'frame' },
      { name: 'حلق جانبي', mat: o.p + '_hfr', qty: '2', len: 'OH', angle: '45°', group: 'frame' },
      { name: 'ضلفة عرضي', mat: o.p + '_hsash', qty: o.door ? 'N' : '2*N', len: 'SW', angle: '45°', group: 'sash' },
      { name: 'ضلفة رأسي', mat: o.p + '_hsash', qty: '2*N', len: 'SH', angle: '45°', group: 'sash' }]
      .concat(o.door ? [{ name: 'باند وكعب (راس الباب من جوه)', mat: o.p + '_band', qty: '2', len: 'W', angle: '90°', group: 'sash' },
        { name: 'عارضة وسط', mat: o.p + '_band', qty: 'if(DS==2,N,if(DS==3,N,0))', len: 'W', angle: '90°', group: 'sash' },
        { name: 'زجاج الباب (تقريبي)', mat: 'gl_6f', qty: 'N*GL*if(DS==1,1,if(DS==2,2,if(DS==3,1,0)))', w: 'SW-8', h: 'if(DS==1,SH-20,round((SH-28)/2,1))', group: 'glass' },
        { name: 'حشو الباب (تقريبي)', mat: 'dx_panel', qty: 'N*if(DS>=3,1,0)', w: 'SW-8', h: 'if(DS==4,SH-20,round((SH-28)/2,1))', group: 'panel' }]
        : [{ name: 'زجاج الضلفة (تقريبي)', mat: 'gl_6f', qty: 'N*GL', w: 'SW-8', h: 'SH-8', group: 'glass' }]),
    accs: [{ mat: 'alu_corner', qty: (o.door ? '2' : '4') + '+4*N' }, { mat: 'alu_hinge', qty: (o.door ? 3 : 2) + '*N' }, { mat: o.door ? 'dx_lock' : 'alu_handle', qty: o.door ? '1' : 'N' },
      { mat: 'alu_rubber', qty: 'round(N*2*(SW+SH)/100,1)' }, { mat: 'sx_rub_glass', qty: 'round(N*2*(SW+SH-16)/100*GL,1)' }],
    labor: o.door ? 'A*220' : 'A*180'
  });
  [['saad', 'sd', 'السعد', 'السعد مفصلي'], ['arab', 'ar', 'الشركة العربية', '200']].forEach(([b, p, bn, ser]) => {
    const pre = b === 'saad' ? 'السعد مفصلي' : 'العربية 200';
    TEMPLATES.push(
      hingeIn(b + '_h1', { brand: b, brandName: bn, series: ser, p, n: 1, name: pre + ' — شباك ضلفة', sw: 'W+1.2', sh: 'H+1.2',
        desc: 'الضلفة: عرض الحلق من جوه +1.2 • الارتفاع من جوه +1.2. اكتب مقاس الحلق من جوه، وعرض وش الحلق علشان نحسب أطوال الحلق. مقاس الزجاج تقريبي — قيسه من الضلفة بعد التجميع' }),
      hingeIn(b + '_h2', { brand: b, brandName: bn, series: ser, p, n: 2, name: pre + ' — شباك ضلفتين', sw: 'round((W+3)/2,1)', sh: 'H+1.2',
        desc: 'الضلفة: (عرض الحلق من جوه +3) ÷ 2 • الارتفاع من جوه +1.2. مقاس الزجاج تقريبي — قيسه من الضلفة بعد التجميع' }),
      hingeIn(b + '_d1', { brand: b, brandName: bn, series: ser, p, n: 1, door: true, name: pre + ' — باب ضلفة', sw: 'W+1.2', sh: 'H-0.5',
        desc: 'الضلفة: عرض الحلق من جوه +1.2 • الارتفاع من جوه −0.5 • الباند والكعب = مقاس راس الباب من جوه. الحلق 3 أضلاع (من غير عتبة). مقاس الحشو تقريبي' })
    );
  });
  // ================= v2.12 — قلاب وشفاط • شيش حصيرة • كابينة شاور • باب حمام =================
  const MA2 = (id, name, o) => M(id, Object.assign({ ind: 'alu', kind: 'acc', name, unit: 'قطعة', price: 0 }, o || {}));
  const MB2 = (id, name, o) => M(id, Object.assign({ ind: 'alu', kind: 'bar', name, code: '', weight: 0, length: 600, price: 0, priceMode: 'bar' }, o || {}));
  MATERIALS.push(
    MA2('tl_arm', 'ذراع قلاب (مقص)'), MA2('tl_tt', 'طقم قلاب ومفصلي (Tilt & Turn)', { unit: 'طقم' }), MA2('tl_fan', 'شفاط (حسب المقاس)'),
    M('gl_6fr', { ind: 'alu', kind: 'sheet', name: 'زجاج فاميه / مصنفر 6 مم', w: 321, h: 225, price: 0, priceMode: 'm2', grain: false }),
    // شيش حصيرة
    MB2('rs_guide', 'مجرى شيش حصيرة'), MB2('rs_axis', 'ماسورة لف (اكتاجون)'), MB2('rs_box', 'صندوق شيش (وش + ضهر)'),
    MB2('rs_slat', 'شريحة شيش حصيرة'), MB2('rs_end', 'شريحة نهاية (عتبة الشيش)'),
    MA2('rs_slatcap', 'طبة جانب شريحة'), MA2('rs_boxcap', 'طبة / جنب صندوق', { unit: 'جوز' }), MA2('rs_bear', 'بيلية ودعامة ماسورة', { unit: 'طقم' }),
    MA2('rs_spring', 'زمبلك ربط الستارة بالماسورة'), MA2('rs_stop', 'كعب / مانع صعود'), MA2('rs_belt', 'طقم شريط (حزام) يدوي', { unit: 'طقم' }),
    MA2('rs_crank', 'طقم مانفلا', { unit: 'طقم' }), MA2('rs_motor', 'موتور شيش + مفتاح', { unit: 'طقم' }), MA2('rs_brush', 'فرشة مجرى', { unit: 'متر' }),
    // كابينة شاور
    MB2('sh_track', 'مجرى كابينة (علوي / سفلي)'), MB2('sh_jamb', 'كعب حيطة كابينة'), MB2('sh_post', 'زاوية ركنة كابينة'), MB2('sh_sash', 'برواز ضلفة كابينة'),
    M('sh_glass', { ind: 'alu', kind: 'sheet', name: 'زجاج سيكوريت 6 مم (كابينة)', w: 321, h: 225, price: 0, priceMode: 'm2', grain: false }),
    MA2('sh_roll', 'عجل كابينة', { unit: 'جوز' }), MA2('sh_handle', 'مقبض كابينة'), MA2('sh_magnet', 'كاوتش مغناطيس / قفل', { unit: 'متر' }), MA2('sh_seal', 'كاوتش منع تسريب', { unit: 'متر' }),
    // باب حمام
    MA2('bd_vent', 'شراعة تهوية (لوفر)'), MA2('bd_lock', 'كالون حمام (فاضي / مشغول)')
  );
  const OPT_FAN = { k: 'FP', label: 'الشفاط', t: 'choice', def: 0, ch: [[0, 'من غير شفاط'], [1, 'شفاط جنب القلاب'], [2, 'شفاط تحت القلاب']] };
  const OPT_FS = { k: 'FS', label: 'مقاس مكان الشفاط (سم) — 0 لو مفيش', def: 30 };
  const OPT_MD = { k: 'MD', label: 'طريقة الفتح', t: 'choice', def: 1, ch: [[1, 'قلاب بس (يفتح من فوق لجوه)'], [2, 'قلاب ومفصلي (Tilt & Turn)']] };
  const tiltParts = (fr, sash, bead) => [
    { name: 'حلق عرضي', mat: fr, qty: '2', len: 'OW', angle: '45°', group: 'frame' },
    { name: 'حلق جانبي', mat: fr, qty: '2', len: 'OH', angle: '45°', group: 'frame' },
    { name: 'قاطع الشفاط', mat: 'hx_mull', qty: 'if(FP>0,1,0)', len: 'if(FP==1,IH,IW)+0.5', angle: '90°', group: 'frame' },
    { name: 'ضلفة قلاب عرضي', mat: sash, qty: '2', len: 'SW', angle: '45°', group: 'sash' },
    { name: 'ضلفة قلاب رأسي', mat: sash, qty: '2', len: 'SH', angle: '45°', group: 'sash' }]
    .concat(bead ? [{ name: 'كلبس رأسي', mat: 'hx_bead', qty: '2', len: 'SH-10', angle: '90°', group: 'bead' }, { name: 'كلبس عرضي', mat: 'hx_bead', qty: '2', len: 'SW-10', angle: '90°', group: 'bead' }] : [])
    .concat([
      { name: 'زجاج القلاب (فاميه)', mat: 'gl_6fr', qty: 'GL', w: 'SW-' + (bead ? 11 : 8), h: 'SH-' + (bead ? 11 : 8), group: 'glass' },
      { name: 'لوح مكان الشفاط (يتخرم على مقاس الشفاط)', mat: 'gl_6f', qty: 'if(FP>0,1,0)', w: 'if(FP==1,FS,IW)-0.6', h: 'if(FP==1,IH,FS)-0.6', group: 'glass' }]);
  const tiltAccs = [{ mat: 'alu_corner', qty: '8' }, { mat: 'hx_hinge', qty: 'if(MD==1,2,0)' }, { mat: 'tl_arm', qty: 'if(MD==1,2,0)' }, { mat: 'tl_tt', qty: 'if(MD==2,1,0)' },
    { mat: 'hx_handle', qty: '1' }, { mat: 'alu_rubber', qty: 'round(2*(SW+SH)/100,1)' }, { mat: 'sx_rub_glass', qty: 'round(2*(SW+SH)/100*GL,1)' }, { mat: 'sx_spacer', qty: 'if(GL>1,round(2*(SW+SH)/100,1),0)' }];
  TEMPLATES.push(T('smx_tilt', {
    ind: 'alu', name: 'Tilt Window • قلاب وشفاط', icon: '🪟',
    smart: { type: 'tilt', brand: 'سيستم قياسي', verified: false, desc: 'شباك حمام أو مطبخ: ضلفة قلاب، ولو عايز شفاط اختار مكانه (جنب أو تحت) ومقاس الشفاط. القلاب بيتعمل من قطاع المفصلي — التخصيم هنا تقريبي، عدّله على كتالوج القطاع' },
    inputs: [{ k: 'W', label: 'عرض الشباك من بره', def: 80 }, { k: 'H', label: 'ارتفاع الشباك من بره', def: 60 }, OPT_FAN, OPT_FS, OPT_MD, OPT_GL],
    derived: [{ k: 'FR', f: '4.5' }, { k: 'MW', f: '4' }, { k: 'OW', f: 'W' }, { k: 'OH', f: 'H' }, { k: 'IW', f: 'W-2*FR' }, { k: 'IH', f: 'H-2*FR' },
      { k: 'SW', f: 'if(FP==1,IW-FS-MW,IW)+1.6' }, { k: 'SH', f: 'if(FP==2,IH-FS-MW,IH)+1.6' }],
    parts: tiltParts('hx_frame', 'hx_sash', true), accs: tiltAccs, labor: 'A*170'
  }));
  const tiltIn = (b, p, bn, ser, pre) => T(b + '_tilt', {
    ind: 'alu', name: pre + ' — قلاب وشفاط', icon: '🪟',
    smart: { type: 'tilt', brandId: b, brand: bn, series: ser, verified: false, desc: 'القلاب من قطاع المفصلي نفسه: الضلفة = فتحة القلاب من جوه +1.2 في العرض والارتفاع. لو فيه شفاط بنطرح مقاسه وعرض القاطع من فتحة الحلق. قيس عرض القاطع ووش الحلق من القطاع اللي معاك' },
    inputs: [{ k: 'W', label: 'عرض الحلق من جوه', def: 70 }, { k: 'H', label: 'ارتفاع الحلق من جوه', def: 50 }, { k: 'FW', label: 'عرض وش الحلق (سم) — قيسه من القطاع', def: 2.75 },
      OPT_FAN, OPT_FS, { k: 'MW', label: 'عرض القاطع (سم) — لو فيه شفاط', def: 4 }, OPT_MD, OPT_GL],
    derived: [{ k: 'OW', f: 'W+2*FW' }, { k: 'OH', f: 'H+2*FW' }, { k: 'IW', f: 'W' }, { k: 'IH', f: 'H' },
      { k: 'SW', f: 'if(FP==1,W-FS-MW,W)+1.2' }, { k: 'SH', f: 'if(FP==2,H-FS-MW,H)+1.2' }],
    parts: tiltParts(p + '_hfr', p + '_hsash', false), accs: tiltAccs, labor: 'A*180'
  });
  TEMPLATES.push(tiltIn('saad', 'sd', 'السعد', 'السعد مفصلي', 'السعد'), tiltIn('arab', 'ar', 'الشركة العربية', '200', 'العربية 200'));

  // ---- شيش حصيرة: الصندوق من جدول استرشادي (45 مم / 55 مم)، عدد الشرايح = ارتفاع الستارة ÷ عرض الشريحة ----
  TEMPLATES.push(T('smx_shutter', {
    ind: 'alu', name: 'Roller Shutter • شيش حصيرة', icon: '🟫',
    smart: { type: 'shutter', brand: 'سيستم قياسي', verified: false, desc: 'اكتب مقاس الفتحة من غير الصندوق. الصندوق بيتحسب من جدول استرشادي حسب الارتفاع ونوع الشريحة — أكّد المقاس من المورد. عرض المجرى ودخول الشريحة فيه قيسهم من القطاع' },
    inputs: [{ k: 'W', label: 'عرض الفتحة', def: 120 }, { k: 'H', label: 'ارتفاع الفتحة (من غير الصندوق)', def: 140 },
      { k: 'SL', label: 'الشريحة', t: 'choice', def: 1, ch: [[1, 'شريحة فوم 45 مم'], [2, 'شريحة فوم 55 مم']] },
      { k: 'OP', label: 'التشغيل', t: 'choice', def: 1, ch: [[1, 'شريط (حزام)'], [2, 'مانفلا'], [3, 'موتور كهربا']] },
      { k: 'GW', label: 'عرض المجرى (سم)', def: 3 }, { k: 'GI', label: 'دخول الشريحة جوه المجرى من كل ناحية (سم)', def: 1.5 }],
    derived: [{ k: 'SLH', f: 'if(SL==1,4.5,5.5)' },
      { k: 'BX', f: 'if(SL==1,if(H<=135,15,if(H<=203,16.5,if(H<=262,18,if(H<=330,20.5,25)))),if(H<=133,16.5,if(H<=202,18,if(H<=259,20.5,if(H<=325,25,30)))))' },
      { k: 'NS', f: 'round((H+BX/2)/SLH+0.49,0)' }, { k: 'SLL', f: 'W-2*GW+2*GI-0.5' }],
    parts: [
      { name: 'مجرى جانبي', mat: 'rs_guide', qty: '2', len: 'H', angle: '90°', group: 'frame' },
      { name: 'صندوق (وش وضهر)', mat: 'rs_box', qty: '2', len: 'W', angle: '90°', group: 'frame' },
      { name: 'ماسورة لف', mat: 'rs_axis', qty: '1', len: 'W-3', angle: '90°', group: 'sash' },
      { name: 'شريحة نهاية (العتبة)', mat: 'rs_end', qty: '1', len: 'SLL', angle: '90°', group: 'sash' },
      { name: 'شرايح الستارة', mat: 'rs_slat', qty: 'NS', len: 'SLL', angle: '90°', group: 'sash' }],
    accs: [{ mat: 'rs_slatcap', qty: '2*NS' }, { mat: 'rs_boxcap', qty: '1' }, { mat: 'rs_bear', qty: '1' }, { mat: 'rs_spring', qty: 'round(W/40+1.49,0)' }, { mat: 'rs_stop', qty: '2' },
      { mat: 'rs_brush', qty: 'round(4*H/100,1)' }, { mat: 'rs_belt', qty: 'if(OP==1,1,0)' }, { mat: 'rs_crank', qty: 'if(OP==2,1,0)' }, { mat: 'rs_motor', qty: 'if(OP==3,1,0)' }],
    labor: 'A*120'
  }));

  // ---- كابينة شاور ألوميتال: لوحين في كل ضلع (ثابت + جرار) بتراكب ----
  TEMPLATES.push(T('smx_shower', {
    ind: 'alu', name: 'Shower Cabin • كابينة شاور', icon: '🚿',
    smart: { type: 'shower', brand: 'سيستم قياسي', verified: false, desc: 'كل ضلع فيه لوحين (ثابت وجرار) راكبين على بعض. اكتب العرض من الحيطة للحيطة. عرض كعب الحيطة والتراكب قيسهم من القطاع — الأرقام تقريبية' },
    inputs: [{ k: 'W', label: 'عرض الواجهة (من الحيطة للحيطة)', def: 120 }, { k: 'H', label: 'ارتفاع الكابينة', def: 190 },
      { k: 'ST', label: 'شكل الكابينة', t: 'choice', def: 1, ch: [[1, 'واجهة بين حيطتين (2 لوح)'], [2, 'ركنة — ضلعين (4 ألواح)']] },
      { k: 'D', label: 'عمق الضلع التاني (للركنة بس)', def: 90 },
      { k: 'FM', label: 'الألواح', t: 'choice', def: 1, ch: [[1, 'ببرواز ألوميتال'], [2, 'سيكوريت من غير برواز']] },
      { k: 'JW', label: 'عرض كعب الحيطة / الزاوية (سم)', def: 2.5 }, { k: 'OV', label: 'تراكب اللوحين (سم)', def: 5 }],
    derived: [{ k: 'S2', f: 'if(ST==2,D,0)' }, { k: 'PW1', f: 'round((W-if(ST==2,1,2)*JW-if(ST==2,JW,0)+OV)/2,1)' }, { k: 'PW2', f: 'round((S2-2*JW+OV)/2,1)' },
      { k: 'PH', f: 'H-6' }, { k: 'NP', f: 'if(ST==2,4,2)' }],
    parts: [
      { name: 'مجرى علوي وسفلي — الواجهة', mat: 'sh_track', qty: '2', len: 'W-if(ST==2,0,2*JW)', angle: '90°', group: 'frame' },
      { name: 'مجرى علوي وسفلي — الضلع التاني', mat: 'sh_track', qty: 'if(ST==2,2,0)', len: 'S2', angle: '45°', group: 'frame' },
      { name: 'كعب حيطة', mat: 'sh_jamb', qty: '2', len: 'H', angle: '90°', group: 'frame' },
      { name: 'برواز لوح رأسي', mat: 'sh_sash', qty: 'if(FM==1,2*NP,0)', len: 'PH', angle: '45°', group: 'sash' },
      { name: 'برواز لوح عرضي — الواجهة', mat: 'sh_sash', qty: 'if(FM==1,4,0)', len: 'PW1', angle: '45°', group: 'sash' },
      { name: 'برواز لوح عرضي — الضلع التاني', mat: 'sh_sash', qty: 'if(FM==1,if(ST==2,4,0),0)', len: 'PW2', angle: '45°', group: 'sash' },
      { name: 'زجاج سيكوريت — الواجهة', mat: 'sh_glass', qty: '2', w: 'PW1-if(FM==1,5,0)', h: 'PH-if(FM==1,5,0)', group: 'glass' },
      { name: 'زجاج سيكوريت — الضلع التاني', mat: 'sh_glass', qty: 'if(ST==2,2,0)', w: 'PW2-if(FM==1,5,0)', h: 'PH-if(FM==1,5,0)', group: 'glass' }],
    accs: [{ mat: 'sh_roll', qty: 'NP/2' }, { mat: 'sh_handle', qty: 'NP/2' }, { mat: 'sh_magnet', qty: 'round(NP/2*H/100,1)' }, { mat: 'sh_seal', qty: 'round(2*(W+S2)/100+NP*H/100,1)' },
      { mat: 'alu_corner', qty: 'if(FM==1,4*NP,0)' }, { mat: 'gl_silicon', qty: '2' }],
    labor: '(W+S2)*H/10000*250'
  }));

  // ---- باب حمام / مطبخ ----
  TEMPLATES.push(T('smx_bathdoor', {
    ind: 'alu', name: 'Bathroom Door • باب حمام ومطبخ', icon: '🚪',
    smart: { type: 'door', brand: 'سيستم قياسي', verified: false, desc: 'باب داخلي خفيف: حشو كامل أو نص زجاج فاميه أو زجاج فاميه كامل، وشراعة تهوية تحت لو عايز. التخصيم تقريبي — عدّله على كتالوج القطاع' },
    inputs: [{ k: 'W', label: 'عرض الباب من بره', def: 70 }, { k: 'H', label: 'ارتفاع الباب من بره', def: 200 },
      { k: 'HT', label: 'شكل الضلفة', t: 'choice', def: 2, ch: [[1, 'حشو كامل'], [2, 'نص زجاج فاميه + نص حشو'], [3, 'زجاج فاميه كامل']] },
      { k: 'VENT', label: 'شراعة تهوية تحت', t: 'bool', def: 1 }, { k: 'N', label: 'عدد الضلف', t: 'choice', def: 1, hide: true, ch: [[1, 'ضلفة']] }],
    derived: [{ k: 'FR', f: '4.5' }, { k: 'SW', f: 'W-2*FR+1' }, { k: 'SH', f: 'H-FR-1' }, { k: 'RL', f: 'SW-2*9+2' },
      { k: 'PN', f: 'if(HT==1,SH,if(HT==2,round(SH/2,0),0))' }],
    parts: [
      { name: 'حلق جانبي', mat: 'dx_frame', qty: '2', len: 'H', angle: '45°', group: 'frame' },
      { name: 'حلق علوي', mat: 'dx_frame', qty: '1', len: 'W', angle: '45°', group: 'frame' },
      { name: 'ضلفة رأسي', mat: 'dx_sash', qty: '2', len: 'SH', angle: '45°', group: 'sash' },
      { name: 'ضلفة عرضي علوي', mat: 'dx_sash', qty: '1', len: 'SW', angle: '45°', group: 'sash' },
      { name: 'عارضة سفلية', mat: 'dx_rail', qty: '1', len: 'RL', angle: '90°', group: 'sash' },
      { name: 'عارضة وسط', mat: 'dx_rail', qty: 'if(HT==2,1,0)', len: 'RL', angle: '90°', group: 'sash' },
      { name: 'كلبس', mat: 'hx_bead', qty: '4', len: 'RL-1', angle: '90°', group: 'bead' },
      { name: 'زجاج فاميه', mat: 'gl_6fr', qty: 'if(HT==1,0,1)', w: 'RL-1', h: 'if(HT==2,SH-PN-12,SH-24-if(VENT,22,0))', group: 'glass' },
      { name: 'حشو', mat: 'dx_panel', qty: 'if(HT==3,0,1)', w: 'RL-1', h: 'if(HT==1,SH-24,PN-12)-if(VENT,22,0)', group: 'panel' }],
    accs: [{ mat: 'alu_corner', qty: '7' }, { mat: 'hx_hinge', qty: '3' }, { mat: 'bd_lock', qty: '1' }, { mat: 'dx_handle', qty: '1' }, { mat: 'bd_vent', qty: 'if(VENT,1,0)' },
      { mat: 'alu_rubber', qty: 'round(2*(SW+SH)/100,1)' }],
    labor: 'A*200'
  }));
  // ======================= uPVC (يو بي في سي) =======================
  // Cutting rules used by uPVC fabricators: every welded piece gets the welding allowance (3 mm each end),
  // the sash overlaps the frame by the «overlap» (normally 8 mm), galvanised steel goes inside frame & sash.
  // Profile sizes differ per system, so every system exposes the few sizes the craftsman can read off his profile.
  const PVC_SYS = [
    // id, name, en, mark, series (casement / sliding), dims {FF frame face, OV overlap, MF mullion face, GD glass from sash, FH slide frame, LP slide lap, IO interlock, GS glass from slide sash}, colours
    ['std', 'سيستم قياسي', 'Standard uPVC', 'STD', 'مفصلي 60 • جرار 2 مجرى', { FF: 4.8, OV: 0.8, MF: 7.6, GD: 10.4, FH: 5, LP: 1, IO: 3, GS: 9 }, '#64748b', '#334155'],
    ['dec', 'ديكونينك', 'Deceuninck', 'DEC', 'بلجيكي • مفصلي 70 • جرار', { FF: 5.8, OV: 0.8, MF: 8.2, GD: 11, FH: 5.4, LP: 1, IO: 3.2, GS: 9.4 }, '#c8102e', '#7a0a1c'],
    ['veka', 'فيكا', 'VEKA', 'VEKA', 'ألماني • مفصلي 70 • جرار', { FF: 5.8, OV: 0.8, MF: 8.2, GD: 11, FH: 5.4, LP: 1, IO: 3.2, GS: 9.4 }, '#e30613', '#8b0010'],
    ['kom', 'كومرلينج', 'Kömmerling', 'KÖM', 'ألماني • مفصلي 70/76 • جرار', { FF: 6.2, OV: 0.8, MF: 8.4, GD: 11.2, FH: 5.4, LP: 1, IO: 3.2, GS: 9.4 }, '#0055a4', '#00305c'],
    ['wintech', 'وينتك', 'WinTech', 'WT', 'تركي • مفصلي 60/70 • جرار', { FF: 5.2, OV: 0.8, MF: 7.8, GD: 10.6, FH: 5.2, LP: 1, IO: 3, GS: 9 }, '#00843d', '#004d24'],
    ['kompen', 'كومبن', 'Kompen', 'KOM', 'تركي • مفصلي KOM 700 • جرار KOM 800', { FF: 5.2, OV: 0.8, MF: 7.8, GD: 10.6, FH: 5.2, LP: 1, IO: 3, GS: 9 }, '#f39200', '#9a5b00'],
    ['egy', 'قطاعات مصرية', 'Emapen • Manazil • Kraft Line', 'EGY', 'إيمابن • منازل • كرافت لاين • بريمير', { FF: 4.8, OV: 0.8, MF: 7.6, GD: 10.4, FH: 5, LP: 1, IO: 3, GS: 9 }, '#1d4ed8', '#1e3a8a']
  ];
  const PVB = (id, name, o) => M(id, Object.assign({ ind: 'pvc', kind: 'bar', name, code: '', weight: 0, length: 600, price: 0, priceMode: 'bar' }, o || {}));
  const PVA = (id, name, o) => M(id, Object.assign({ ind: 'pvc', kind: 'acc', name, unit: 'قطعة', price: 0 }, o || {}));
  const PVS = (id, name, o) => M(id, Object.assign({ ind: 'pvc', kind: 'sheet', name, w: 321, h: 225, price: 0, priceMode: 'm2', grain: false }, o || {}));
  PVC_SYS.forEach(s => {
    const p = s[0] === 'std' ? 'pv' : 'pv' + s[0], tag = s[0] === 'std' ? '' : ' — ' + s[1];
    MATERIALS.push(PVB(p + '_frame', 'حلق مفصلي' + tag), PVB(p + '_sash', 'ضلفة شباك مفصلي' + tag), PVB(p + '_mull', 'سقاس (مولين)' + tag), PVB(p + '_bock', 'بوكلير متحرك' + tag),
      PVB(p + '_bead', 'بكت زجاج (باكتة)' + tag), PVB(p + '_sframe', 'حلق جرار' + tag), PVB(p + '_ssash', 'ضلفة جرار' + tag), PVB(p + '_inter', 'تقابل جرار' + tag), PVB(p + '_net', 'ضلفة سلك' + tag), PVB(p + '_dsash', 'ضلفة باب' + tag));
  });
  MATERIALS.push(
    PVB('pv_steel', 'حديد تدعيم مجلفن'), PVB('pv_thr', 'عتبة باب ألومنيوم'), PVB('pv_netf', 'برواز سلك ثابت'),
    PVS('pv_g6', 'زجاج سنجل 6 مم'), PVS('pv_dg20', 'زجاج دبل 4+12+4 (20 مم)'), PVS('pv_dg24', 'زجاج دبل 4+16+4 (24 مم)'), PVS('pv_panel', 'حشو ساندوتش PVC'), PVS('pv_mesh', 'سلك ناموسية', { w: 120, h: 3000 }),
    PVA('pv_hinge', 'مفصلة شباك PVC'), PVA('pv_dhinge', 'مفصلة باب PVC (3D)'), PVA('pv_handle', 'مقبض شباك (أوكرة)'), PVA('pv_dhandle', 'طقم أوكرة باب + كالون', { unit: 'طقم' }),
    PVA('pv_espag', 'سبليونة (كريمون) شباك'), PVA('pv_mlock', 'كالون باب متعدد النقاط'), PVA('pv_keeper', 'ستريكر (قفلة حلق)'), PVA('pv_tilt', 'طقم قلاب PVC', { unit: 'طقم' }), PVA('pv_tt', 'طقم قلاب ومفصلي (Tilt & Turn)', { unit: 'طقم' }),
    PVA('pv_roller', 'عجل جرار PVC', { unit: 'جوز' }), PVA('pv_slock', 'قفل جرار (هلال)'), PVA('pv_spull', 'مسكة جرار'), PVA('pv_runup', 'رافع ضلفة'), PVA('pv_bolt', 'ترباس ضلفة ثابتة'),
    PVA('pv_gask', 'جوان (كاوتش) حلق وضلفة', { unit: 'متر' }), PVA('pv_gaskg', 'جوان زجاج', { unit: 'متر' }), PVA('pv_brush', 'فرشة جرار', { unit: 'متر' }), PVA('pv_drain', 'طبة تصريف مياه'),
    PVA('pv_pack', 'كوالين زجاج (بلوكات)'), PVA('pv_anchor', 'مسمار تثبيت حلق (بوكلة)'), PVA('pv_screw', 'مسامير حديد التدعيم', { unit: 'علبة' }), PVA('pv_mconn', 'وصلة سقاس'), PVA('pv_foam', 'فوم وسيليكون', { unit: 'عبوة' })
  );
  const PV_WA = { k: 'WA', label: 'زيادة اللحام', t: 'choice', def: 1, ch: [[1, 'ضيف 3 مم من كل طرف'], [0, 'المكنة بتضيفها']] };
  const PV_GL = { k: 'GL', label: 'الزجاج', t: 'choice', def: 2, ch: [[1, 'سنجل 6 مم'], [2, 'دبل (معزول)']] };
  const PV_GT = { k: 'GT', label: 'سُمك الدبل', t: 'choice', def: 20, ch: [[20, '4+12+4 = 20 مم'], [24, '4+16+4 = 24 مم']] };
  const pvDim = (d, keys) => keys.map(k => ({ k, label: { FF: 'عرض وش الحلق (سم)', OV: 'ركوب الضلفة على الحلق (سم)', MF: 'عرض وش السقاس (سم)', GD: 'خصم الزجاج من الضلفة (سم)', FH: 'عرض وش حلق الجرار (سم)', LP: 'ركوب ضلفة الجرار (سم)', IO: 'ركوب التقابل (سم)', GS: 'خصم الزجاج من ضلفة الجرار (سم)' }[k], def: d[k], adv: true }));
  const glassParts = (name, qty, w, h) => [
    { name: name + ' — سنجل', mat: 'pv_g6', qty: '(' + qty + ')*if(GL==1,1,0)', w, h, group: 'glass' },
    { name: name + ' — دبل 20', mat: 'pv_dg20', qty: '(' + qty + ')*if(GL==2,if(GT==20,1,0),0)', w, h, group: 'glass' },
    { name: name + ' — دبل 24', mat: 'pv_dg24', qty: '(' + qty + ')*if(GL==2,if(GT==24,1,0),0)', w, h, group: 'glass' }];
  const steel = (name, qty, len) => ({ name: 'حديد تدعيم — ' + name, mat: 'pv_steel', qty, len: '(' + len + ')-10', angle: '90°', group: 'steel' });
  const steel2 = (name, n, w, h) => [steel(name + ' عرضي', '2*(' + n + ')', w), steel(name + ' رأسي', '2*(' + n + ')', h)];
  const commonAcc = (glassN, perim) => [{ mat: 'pv_gask', qty: 'round((' + perim + ')/100,1)' }, { mat: 'pv_gaskg', qty: 'round(2*' + glassN + '*(GW+GH)/100*2,1)' }, { mat: 'pv_pack', qty: '8*' + glassN },
    { mat: 'pv_anchor', qty: 'round(2*(W+H)/60+0.49,0)' }, { mat: 'pv_screw', qty: '1' }, { mat: 'pv_foam', qty: 'round((W+H)/250+0.49,0)' }];
  function pvcSystems(s) {
    const [b, bn, en, mark, ser, d] = s; const p = b === 'std' ? 'pv' : 'pv' + b; const nm = b === 'std' ? '' : bn + ' — ';
    const sm = (type, desc) => ({ type, brandId: b, brand: bn, series: ser, verified: false, desc: desc + ' الأرقام اللي في «مقاسات القطاع» تقريبية — قيسها من القطاع اللي معاك أول مرة وعدّلها، وهي بتتحفظ للشغلانة.' });
    const out = [];
    // ---- casement window: 1–3 sashes, fixed mullions or a floating «bocklier» for 2 sashes ----
    out.push(T(p + '_case', {
      ind: 'pvc', name: nm + 'Casement • شباك مفصلي', icon: '🪟',
      smart: sm('hinged', 'شباك بيفتح لجوه أو لبره: ضلفة أو أكتر، بسقاس ثابت بين الضلف أو بوكلير متحرك (للضلفتين).'),
      inputs: [{ k: 'W', label: 'عرض الشباك من بره (الحلق)', def: 120 }, { k: 'H', label: 'ارتفاع الشباك من بره', def: 130 },
        { k: 'N', label: 'عدد الضلف', t: 'choice', def: 2, ch: [[1, 'ضلفة'], [2, 'ضلفتين'], [3, '3 ضلف']] },
        { k: 'MT', label: 'بين الضلف', t: 'choice', def: 1, ch: [[1, 'سقاس ثابت'], [2, 'بوكلير متحرك (ضلفتين بس)']] },
        { k: 'OPN', label: 'الفتح', t: 'choice', def: 1, ch: [[1, 'مفصلي عادي'], [2, 'قلاب ومفصلي (Tilt & Turn)']] },
        PV_GL, PV_GT, PV_WA].concat(pvDim(d, ['FF', 'OV', 'MF', 'GD'])),
      derived: [{ k: 'A2', f: 'WA*0.6' }, { k: 'BK', f: 'if(N==2,if(MT==2,1,0),0)' }, { k: 'NM', f: 'if(BK,0,N-1)' },
        { k: 'SEG', f: '(W-2*FF-NM*MF)/N' }, { k: 'SW', f: 'round(SEG+2*OV-if(BK,OV,0),1)' }, { k: 'SH', f: 'round(H-2*FF+2*OV,1)' },
        { k: 'GW', f: 'round(SW-GD,1)' }, { k: 'GH', f: 'round(SH-GD,1)' }],
      parts: [
        { name: 'حلق عرضي', mat: p + '_frame', qty: '2', len: 'W+A2', angle: '45°', group: 'frame' },
        { name: 'حلق جانبي', mat: p + '_frame', qty: '2', len: 'H+A2', angle: '45°', group: 'frame' },
        { name: 'سقاس', mat: p + '_mull', qty: 'NM', len: 'H-2*FF+1.2', angle: 'V', group: 'frame' },
        { name: 'ضلفة عرضي', mat: p + '_sash', qty: '2*N', len: 'SW+A2', angle: '45°', group: 'sash' },
        { name: 'ضلفة رأسي', mat: p + '_sash', qty: '2*N', len: 'SH+A2', angle: '45°', group: 'sash' },
        { name: 'بوكلير متحرك', mat: p + '_bock', qty: 'BK', len: 'SH-4', angle: '90°', group: 'sash' },
        { name: 'بكت زجاج رأسي', mat: p + '_bead', qty: '2*N', len: 'GH+1', angle: '45°', group: 'bead' },
        { name: 'بكت زجاج عرضي', mat: p + '_bead', qty: '2*N', len: 'GW+1', angle: '45°', group: 'bead' },
        ...steel2('حلق', '1', 'W', 'H'), ...steel2('ضلفة', 'N', 'SW', 'SH'), steel('سقاس', 'NM', 'H-2*FF')].concat(glassParts('زجاج الضلفة', 'N', 'GW', 'GH')),
      accs: [{ mat: 'pv_hinge', qty: 'if(OPN==1,2*N,0)' }, { mat: 'pv_tt', qty: 'if(OPN==2,N,0)' }, { mat: 'pv_handle', qty: 'N-BK' }, { mat: 'pv_espag', qty: 'if(OPN==1,N-BK,0)' },
        { mat: 'pv_bolt', qty: 'BK*2' }, { mat: 'pv_keeper', qty: '2*N' }, { mat: 'pv_runup', qty: 'N' }, { mat: 'pv_drain', qty: '2' }, { mat: 'pv_mconn', qty: '2*NM' }].concat(commonAcc('N', '2*(W+H)+N*2*(SW+SH)')),
      labor: 'A*400'
    }));
    // ---- sliding window: 2 or 3 tracks (3rd for the fly-screen) ----
    out.push(T(p + '_slide', {
      ind: 'pvc', name: nm + 'Sliding • شباك جرار', icon: '↔️',
      smart: sm('slide', 'جرار 2 أو 3 أو 4 ضلف، وضلفة سلك على مجرى تالت لو عايز.'),
      inputs: [{ k: 'W', label: 'عرض الشباك من بره (الحلق)', def: 150 }, { k: 'H', label: 'ارتفاع الشباك من بره', def: 130 },
        { k: 'N', label: 'عدد الضلف', t: 'choice', def: 2, ch: [[2, 'ضلفتين'], [3, '3 ضلف'], [4, '4 ضلف']] },
        { k: 'NET', label: 'ضلفة سلك', t: 'bool', def: 1 }, PV_GL, PV_GT, PV_WA].concat(pvDim(d, ['FH', 'LP', 'IO', 'GS'])),
      derived: [{ k: 'A2', f: 'WA*0.6' }, { k: 'MEET', f: 'if(N==4,3,N-1)' }, { k: 'SW', f: 'round((W-2*(FH-LP)+MEET*IO)/N,1)' }, { k: 'SH', f: 'round(H-2*(FH-LP),1)' },
        { k: 'GW', f: 'round(SW-GS,1)' }, { k: 'GH', f: 'round(SH-GS,1)' }, { k: 'NN', f: 'if(NET,if(N==4,2,1),0)' }],
      parts: [
        { name: 'حلق جرار عرضي', mat: p + '_sframe', qty: '2', len: 'W+A2', angle: '45°', group: 'frame' },
        { name: 'حلق جرار جانبي', mat: p + '_sframe', qty: '2', len: 'H+A2', angle: '45°', group: 'frame' },
        { name: 'ضلفة جرار عرضي', mat: p + '_ssash', qty: '2*N', len: 'SW+A2', angle: '45°', group: 'sash' },
        { name: 'ضلفة جرار رأسي', mat: p + '_ssash', qty: '2*N', len: 'SH+A2', angle: '45°', group: 'sash' },
        { name: 'تقابل', mat: p + '_inter', qty: '2*MEET', len: 'SH-4', angle: '90°', group: 'sash' },
        { name: 'ضلفة سلك عرضي', mat: p + '_net', qty: '2*NN', len: 'SW+A2', angle: '45°', group: 'net' },
        { name: 'ضلفة سلك رأسي', mat: p + '_net', qty: '2*NN', len: 'SH+A2', angle: '45°', group: 'net' },
        { name: 'سلك', mat: 'pv_mesh', qty: 'NN', w: 'SW-6', h: 'SH-6', group: 'net' },
        { name: 'بكت زجاج رأسي', mat: p + '_bead', qty: '2*N', len: 'GH+1', angle: '45°', group: 'bead' },
        { name: 'بكت زجاج عرضي', mat: p + '_bead', qty: '2*N', len: 'GW+1', angle: '45°', group: 'bead' },
        ...steel2('حلق', '1', 'W', 'H'), ...steel2('ضلفة', 'N', 'SW', 'SH')].concat(glassParts('زجاج الضلفة', 'N', 'GW', 'GH')),
      accs: [{ mat: 'pv_roller', qty: 'N' }, { mat: 'pv_slock', qty: 'if(N==4,2,1)' }, { mat: 'pv_spull', qty: 'N' }, { mat: 'pv_brush', qty: 'round((2*N*(SW+SH)+NN*2*(SW+SH))/100,1)' },
        { mat: 'pv_drain', qty: '2' }, { mat: 'pv_roller', qty: 'NN' }].concat(commonAcc('N', '2*(W+H)')),
      labor: 'A*350'
    }));
    // ---- tilt / tilt & turn (bathroom & kitchen) ----
    out.push(T(p + '_tilt', {
      ind: 'pvc', name: nm + 'Tilt • قلاب', icon: '🪟',
      smart: sm('tilt', 'ضلفة واحدة قلاب (بتفتح من فوق لجوه) أو قلاب ومفصلي — للحمامات والمطابخ.'),
      inputs: [{ k: 'W', label: 'عرض الشباك من بره', def: 70 }, { k: 'H', label: 'ارتفاع الشباك من بره', def: 60 },
        { k: 'MD', label: 'طريقة الفتح', t: 'choice', def: 1, ch: [[1, 'قلاب بس'], [2, 'قلاب ومفصلي (Tilt & Turn)']] },
        Object.assign({}, PV_GL, { def: 1 }), PV_GT, PV_WA].concat(pvDim(d, ['FF', 'OV', 'GD'])),
      derived: [{ k: 'A2', f: 'WA*0.6' }, { k: 'SW', f: 'round(W-2*FF+2*OV,1)' }, { k: 'SH', f: 'round(H-2*FF+2*OV,1)' }, { k: 'GW', f: 'round(SW-GD,1)' }, { k: 'GH', f: 'round(SH-GD,1)' }],
      parts: [
        { name: 'حلق عرضي', mat: p + '_frame', qty: '2', len: 'W+A2', angle: '45°', group: 'frame' },
        { name: 'حلق جانبي', mat: p + '_frame', qty: '2', len: 'H+A2', angle: '45°', group: 'frame' },
        { name: 'ضلفة عرضي', mat: p + '_sash', qty: '2', len: 'SW+A2', angle: '45°', group: 'sash' },
        { name: 'ضلفة رأسي', mat: p + '_sash', qty: '2', len: 'SH+A2', angle: '45°', group: 'sash' },
        { name: 'بكت زجاج رأسي', mat: p + '_bead', qty: '2', len: 'GH+1', angle: '45°', group: 'bead' },
        { name: 'بكت زجاج عرضي', mat: p + '_bead', qty: '2', len: 'GW+1', angle: '45°', group: 'bead' },
        ...steel2('حلق', '1', 'W', 'H'), ...steel2('ضلفة', '1', 'SW', 'SH')].concat(glassParts('زجاج القلاب', '1', 'GW', 'GH')),
      accs: [{ mat: 'pv_tilt', qty: 'if(MD==1,1,0)' }, { mat: 'pv_tt', qty: 'if(MD==2,1,0)' }, { mat: 'pv_handle', qty: '1' }, { mat: 'pv_keeper', qty: '2' }, { mat: 'pv_drain', qty: '2' }].concat(commonAcc('1', '2*(W+H)+2*(SW+SH)')),
      labor: 'A*400'
    }));
    // ---- door: 1 or 2 leaves, glass / mid-rail / sandwich panel ----
    out.push(T(p + '_door', {
      ind: 'pvc', name: nm + 'Door • باب', icon: '🚪',
      smart: sm('door', 'باب بلكونة أو مطبخ أو حمام: ضلفة أو ضلفتين، زجاج أو حشو ساندوتش، بعتبة ألومنيوم.'),
      inputs: [{ k: 'W', label: 'عرض الباب من بره (الحلق)', def: 90 }, { k: 'H', label: 'ارتفاع الباب من بره', def: 215 },
        { k: 'N', label: 'عدد الضلف', t: 'choice', def: 1, ch: [[1, 'ضلفة'], [2, 'ضلفتين']] },
        { k: 'DS', label: 'شكل الضلفة', t: 'choice', def: 3, ch: [[1, 'زجاج كامل'], [2, 'عارضة وسط — زجاج فوق وتحت'], [3, 'عارضة وسط — زجاج فوق وحشو تحت'], [4, 'حشو كامل']] },
        PV_GL, PV_GT, PV_WA].concat(pvDim(d, ['FF', 'OV', 'GD'])),
      derived: [{ k: 'A2', f: 'WA*0.6' }, { k: 'SW', f: 'round((W-2*FF)/N+2*OV-if(N==2,OV,0),1)' }, { k: 'SH', f: 'round(H-FF+OV-1.5,1)' }, { k: 'MR', f: 'if(DS==2,1,if(DS==3,1,0))' },
        { k: 'GW', f: 'round(SW-GD-2,1)' }, { k: 'GHF', f: 'round(SH-GD-6,1)' }, { k: 'GHh', f: 'round((SH-GD-6-8)/2,1)' }, { k: 'PN', f: 'MR' }, { k: 'LT', f: 'if(DS==1,1,if(DS==4,1,2))' }, { k: 'GH', f: 'if(DS==1,GHF,if(DS==4,GHF,GHh))' }],
      parts: [
        { name: 'حلق علوي', mat: p + '_frame', qty: '1', len: 'W+A2', angle: '45°', group: 'frame' },
        { name: 'حلق جانبي', mat: p + '_frame', qty: '2', len: 'H+A2/2', angle: '45°', group: 'frame' },
        { name: 'عتبة ألومنيوم', mat: 'pv_thr', qty: '1', len: 'W-2*FF', angle: '90°', group: 'frame' },
        { name: 'ضلفة باب عرضي', mat: p + '_dsash', qty: '2*N', len: 'SW+A2', angle: '45°', group: 'sash' },
        { name: 'ضلفة باب رأسي', mat: p + '_dsash', qty: '2*N', len: 'SH+A2', angle: '45°', group: 'sash' },
        { name: 'عارضة وسط', mat: p + '_mull', qty: 'MR*N', len: 'SW-2*(GD/2)+1.2', angle: 'V', group: 'sash' },
        { name: 'بوكلير متحرك', mat: p + '_bock', qty: 'if(N==2,1,0)', len: 'SH-4', angle: '90°', group: 'sash' },
        { name: 'بكت عرضي', mat: p + '_bead', qty: '2*N*LT', len: 'GW+1', angle: '45°', group: 'bead' },
        { name: 'بكت رأسي', mat: p + '_bead', qty: '2*N*LT', len: 'GH+1', angle: '45°', group: 'bead' },
        steel('حلق علوي', '1', 'W'), steel('حلق جانبي', '2', 'H'), ...steel2('ضلفة', 'N', 'SW', 'SH'),
        { name: 'حشو ساندوتش', mat: 'pv_panel', qty: 'N*if(DS==3,1,if(DS==4,1,0))', w: 'GW', h: 'if(DS==4,GHF,GHh)', group: 'panel' }]
        .concat(glassParts('زجاج الباب', 'N*if(DS==1,1,if(DS==2,2,if(DS==3,1,0)))', 'GW', 'if(DS==1,GHF,GHh)')),
      accs: [{ mat: 'pv_dhinge', qty: '3*N' }, { mat: 'pv_dhandle', qty: '1' }, { mat: 'pv_mlock', qty: '1' }, { mat: 'pv_keeper', qty: '3' }, { mat: 'pv_bolt', qty: 'if(N==2,2,0)' }].concat(commonAcc('N*LT', '2*(W+H)+N*2*(SW+SH)')),
      labor: 'A*450'
    }));
    // ---- fixed: frame with 1–4 glass divisions ----
    out.push(T(p + '_fixed', {
      ind: 'pvc', name: nm + 'Fixed • ثابت', icon: '⬜',
      smart: sm('fixed', 'زجاج ثابت في الحلق مقسّم بسقاسات — للواجهات وفوق الأبواب.'),
      inputs: [{ k: 'W', label: 'العرض', def: 120 }, { k: 'H', label: 'الارتفاع', def: 100 },
        { k: 'DV', label: 'التقسيم', t: 'choice', def: 1, ch: [[1, 'لوح واحد'], [2, '2 جنب بعض'], [3, '3 جنب بعض'], [4, '4 جنب بعض']] }, PV_GL, PV_GT, PV_WA].concat(pvDim(d, ['FF', 'MF'])),
      derived: [{ k: 'A2', f: 'WA*0.6' }, { k: 'GW', f: 'round((W-2*FF-(DV-1)*MF)/DV+1,1)' }, { k: 'GH', f: 'round(H-2*FF+1,1)' }],
      parts: [
        { name: 'حلق عرضي', mat: p + '_frame', qty: '2', len: 'W+A2', angle: '45°', group: 'frame' },
        { name: 'حلق جانبي', mat: p + '_frame', qty: '2', len: 'H+A2', angle: '45°', group: 'frame' },
        { name: 'سقاس', mat: p + '_mull', qty: 'DV-1', len: 'H-2*FF+1.2', angle: 'V', group: 'frame' },
        { name: 'بكت زجاج رأسي', mat: p + '_bead', qty: '2*DV', len: 'GH', angle: '45°', group: 'bead' },
        { name: 'بكت زجاج عرضي', mat: p + '_bead', qty: '2*DV', len: 'GW', angle: '45°', group: 'bead' },
        ...steel2('حلق', '1', 'W', 'H'), steel('سقاس', 'DV-1', 'H-2*FF')].concat(glassParts('زجاج ثابت', 'DV', 'GW', 'GH')),
      accs: [{ mat: 'pv_drain', qty: '2' }, { mat: 'pv_mconn', qty: '2*(DV-1)' }].concat(commonAcc('DV', '0')),
      labor: 'A*250'
    }));
    return out;
  }
  PVC_SYS.forEach(s => TEMPLATES.push(...pvcSystems(s)));
  TEMPLATES.forEach(t => { if (t.smart && !t.smart.brandId) t.smart.brandId = 'std'; });
  const BRANDS = {
    pvc: [
      { id: 'dec', name: 'ديكونينك', en: 'Deceuninck', mark: 'DEC', sub: 'بلجيكي • مفصلي 70 • جرار • أبواب', color: '#c8102e', color2: '#7a0a1c', logo: '', catalogs: [{ name: 'Deceuninck — الموقع الرسمي', url: 'https://www.deceuninck.com' }] },
      { id: 'veka', name: 'فيكا', en: 'VEKA', mark: 'VEKA', sub: 'ألماني • مفصلي 70 • جرار • أبواب', color: '#e30613', color2: '#8b0010', logo: '', catalogs: [{ name: 'VEKA — الموقع الرسمي', url: 'https://www.veka.com' }] },
      { id: 'kom', name: 'كومرلينج', en: 'Kömmerling', mark: 'KÖM', sub: 'ألماني • مفصلي 70/76 • جرار • أبواب', color: '#0055a4', color2: '#00305c', logo: '', catalogs: [{ name: 'Kömmerling — الموقع الرسمي', url: 'https://www.koemmerling.com' }] },
      { id: 'wintech', name: 'وينتك', en: 'WinTech', mark: 'WT', sub: 'تركي • مفصلي 60/70 • جرار • أبواب', color: '#00843d', color2: '#004d24', logo: '', catalogs: [] },
      { id: 'kompen', name: 'كومبن', en: 'Kompen', mark: 'KOM', sub: 'تركي • مفصلي KOM 700 • جرار KOM 800', color: '#f39200', color2: '#9a5b00', logo: '', catalogs: [] },
      { id: 'egy', name: 'قطاعات مصرية', en: 'Emapen • Manazil • Kraft Line', mark: 'EGY', sub: 'إيمابن • منازل • كرافت لاين • بريمير', color: '#1d4ed8', color2: '#1e3a8a', logo: '', catalogs: [] },
      { id: 'std', name: 'سيستم قياسي', en: 'Standard uPVC', mark: 'STD', sub: 'أي قطاع — اكتب مقاساته بنفسك', color: '#64748b', color2: '#334155', logo: '', catalogs: [] }
    ],
    alu: [
      { id: 'mac', name: 'شريف علي حسن', en: 'Sherif Ali Hassan', mark: 'MAC', sub: 'جامبو • تانجو • وكل قطاعات الكتالوج', color: '#1aa3e0', color2: '#0b6aa8', logo: '', catalogs: [{ name: 'كتالوجات شريف علي حسن (درايف)', url: 'https://drive.google.com/drive/folders/1Jw5FCrT0a2uedIueEOz934eLageI8YbT' }] },
      { id: 'ps', name: 'PS', en: 'PS Aluminium Profiles', mark: 'PS', sub: 'جرار ميني 6600 • جرار كبير 9600 • مفصلي وأبواب 4800', color: '#1f6fb2', color2: '#0d3b66', logo: '', catalogs: [{ name: 'PS Profiles Catalogue', url: 'https://caluminium.com/wp-content/uploads/2022/08/PS_Profiles.pdf' }, { name: 'صفحة PS على موقع الشركة', url: 'https://caluminium.com/profiles/ps-profiles/' }] },
      { id: 'saad', name: 'السعد', en: 'ANC 80', mark: 'ANC', sub: 'جرار 2 و 4 ضلف • مفصلي شباك وباب • قلاب وشفاط', color: '#2e7d32', color2: '#1b5e20', logo: '', catalogs: [] },
      { id: 'arab', name: 'الشركة العربية', en: 'Arab Co. 600 / 200', mark: 'AC', sub: 'جرار 600 (علب أو بشفة) • مفصلي 200 • قلاب وشفاط', color: '#6a1b9a', color2: '#4a148c', logo: '', catalogs: [] },
      { id: 'valve', name: 'قالف', en: 'Valve', mark: 'VALVE', sub: 'قالف كبير • ميني قالف', color: '#c62828', color2: '#8e1b1b', logo: '', catalogs: [] },
      { id: 'std', name: 'سيستم قياسي', en: 'Generic', mark: 'STD', sub: 'قيم تقريبية لأي قطاع — عدّلها بنفسك', color: '#64748b', color2: '#475569', logo: '', catalogs: [] }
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
    // v2.14 — RAL aluminium colours, glass tints, appliance finishes
    KC('al_1013', 'frame', 'بيج 1013', '#e3d9c6', 'solid', 'RAL', 'RAL 1013'), KC('al_1015', 'frame', 'بيج فاتح 1015', '#e6d2b5', 'solid', 'RAL', 'RAL 1015'), KC('al_7001', 'frame', 'رصاصي 7001', '#8a9597', 'solid', 'RAL', 'RAL 7001'),
    KC('al_9010', 'frame', 'أبيض 9010', '#f1ede1', 'solid', 'RAL', 'RAL 9010'), KC('al_9016', 'frame', 'أبيض 9016', '#f6f6f3', 'solid', 'RAL', 'RAL 9016'), KC('al_9005', 'frame', 'أسود 9005', '#0e0e10', 'solid', 'RAL', 'RAL 9005'),
    KC('al_9011', 'frame', 'أسود جرافيت 9011', '#23272a', 'matte', 'RAL', 'RAL 9011'), KC('al_cafe', 'frame', 'كافيه', '#5a3e2e', 'solid'), KC('al_woak', 'frame', 'خشابي أوك', '#b0814f', 'wood'), KC('al_wwal', 'frame', 'خشابي جوز', '#6b4630', 'wood'),
    KC('gl_clear', 'glass', 'شفاف', '#d4ecfa', 'glass'), KC('gl_frost', 'glass', 'فاميه / مصنفر', '#e6ebef', 'frost'), KC('gl_bronze', 'glass', 'عسلي (برونز)', '#b0844f', 'glass'),
    KC('gl_smoke', 'glass', 'فيميه رمادي', '#7d8790', 'glass'), KC('gl_black', 'glass', 'فيميه أسود', '#2b2f33', 'glass'), KC('gl_blue', 'glass', 'أزرق', '#7fb2d9', 'glass'),
    KC('gl_green', 'glass', 'أخضر', '#9fcab0', 'glass'), KC('gl_mirror', 'glass', 'مرايا', '#c9d1d8', 'metal'), KC('gl_lacw', 'glass', 'لاكوبل أبيض', '#f3f3f0', 'gloss'), KC('gl_lacb', 'glass', 'لاكوبل أسود', '#141416', 'gloss'),
    KC('ap_steel', 'appl', 'ستانلس', '#c2c7cc', 'metal'), KC('ap_white', 'appl', 'أبيض', '#f4f5f4', 'gloss'), KC('ap_black', 'appl', 'أسود', '#1b1c1f', 'gloss'), KC('ap_silver', 'appl', 'فضي', '#aeb3b8', 'metal'),
    KC('ap_dsteel', 'appl', 'ستانلس أسود', '#45484d', 'metal'), KC('ap_beige', 'appl', 'بيج', '#e2d6bf', 'gloss'), KC('ap_red', 'appl', 'أحمر', '#a4232b', 'gloss'),
    KC('fl_beige', 'floor', 'سيراميك بيج', '#ddd0bb', 'tile'), KC('fl_grey', 'floor', 'سيراميك رمادي', '#b9bcc0', 'tile'), KC('fl_white', 'floor', 'بورسلين أبيض', '#ecebe7', 'tile'), KC('fl_wood', 'floor', 'باركيه', '#b78c5f', 'wood')
  ];
  // v2.16 — supplier catalogues (Greenlam, Merino, New Tal, Salomil, AMENG, DP, ECUV) + Alam Eldin cladding + wooden cladding
  KCOLORS.push(
    KC('fg_gl6551', 'fiber', 'تيك فاتح مخطط', '#beb9b6', 'wood', 'جرين لام', '6551'),
    KC('fg_gl6703', 'fiber', 'ميبل بورتلاند', '#bc9b80', 'wood', 'جرين لام', '6703'),
    KC('fg_gl6528', 'fiber', 'أوك فاتح', '#a7947d', 'wood', 'جرين لام', '6528'),
    KC('fg_gl6569', 'fiber', 'زان', '#91694d', 'wood', 'جرين لام', '6569'),
    KC('fg_gl6545', 'fiber', 'ونجي باستيل', '#7f7063', 'wood', 'جرين لام', '6545'),
    KC('fg_gl6567', 'fiber', 'جوز مونتانا', '#614532', 'wood', 'جرين لام', '6567'),
    KC('fg_gl6539', 'fiber', 'بندقي مخطط', '#4f3629', 'wood', 'جرين لام', '6539'),
    KC('fg_gl6573', 'fiber', 'جوز طبيعي', '#453328', 'wood', 'جرين لام', '6573'),
    KC('fg_gl6546', 'fiber', 'ونجي غامق', '#422a1e', 'wood', 'جرين لام', '6546'),
    KC('fg_gl6565', 'fiber', 'سابيلي', '#4f2815', 'wood', 'جرين لام', '6565'),
    KC('fg_gl6448', 'fiber', 'أوك ماروني', '#2d1510', 'wood', 'جرين لام', '6448'),
    KC('fg_gl6559', 'fiber', 'خشب أحمر غامق', '#2d150e', 'wood', 'جرين لام', '6559'),
    KC('fg_gl1031', 'fiber', 'إلم فاتح', '#c5a57e', 'wood', 'جرين لام', '1031'),
    KC('fg_gl1463', 'fiber', 'تيك لامع', '#9e6b3b', 'wood', 'جرين لام', '1463'),
    KC('fg_gl7605', 'fiber', 'خشب مخطط', '#8f6243', 'wood', 'جرين لام', '7605'),
    KC('fg_gl4023', 'fiber', 'خشب عسلي', '#7f603e', 'wood', 'جرين لام', '4023'),
    KC('fg_gl1057', 'fiber', 'جوز فيينا', '#92724a', 'wood', 'جرين لام', '1057'),
    KC('fg_gl1054', 'fiber', 'جوز مموّج', '#886c50', 'wood', 'جرين لام', '1054'),
    KC('fg_gl7563', 'fiber', 'تيك غامق', '#614d42', 'wood', 'جرين لام', '7563'),
    KC('fg_gl1039', 'fiber', 'جوز فيرجينيا', '#6e5641', 'wood', 'جرين لام', '1039'),
    KC('fg_gl1048', 'fiber', 'خشب هيمالايا', '#8c755d', 'wood', 'جرين لام', '1048'),
    KC('fg_gl7531', 'fiber', 'جوز موتيه', '#6c4b37', 'wood', 'جرين لام', '7531'),
    KC('fg_gl7595', 'fiber', 'أوك مدخّن', '#39302a', 'wood', 'جرين لام', '7595'),
    KC('fg_gl6004', 'fiber', 'أبيض مط', '#ffffff', 'matte', 'جرين لام', '6004-MAT'),
    KC('fg_gl1113', 'fiber', 'أوف وايت', '#d4d3cf', 'solid', 'جرين لام', '1113-SUD'),
    KC('fg_gl133', 'fiber', 'كريمي فاتح', '#e4e1b6', 'solid', 'جرين لام', '133-SUD'),
    KC('fg_gl275', 'fiber', 'رمادي فاتح جداً', '#d1cbcd', 'solid', 'جرين لام', '275-SUD'),
    KC('fg_gl1140', 'fiber', 'بيج روز', '#c2af9e', 'solid', 'جرين لام', '1140-SUD'),
    KC('fg_gl1261', 'fiber', 'رصاصي غامق', '#464749', 'matte', 'جرين لام', '1261-SUD'),
    KC('fg_gl5382', 'fiber', 'جوز مخطط', '#6b4e40', 'wood', 'جرين لام', '5382-TRC'),
    KC('fg_gl5348', 'fiber', 'أوك فاتح طبيعي', '#aa9576', 'wood', 'جرين لام', '5348-VRB'),
    KC('fg_gl9622', 'fiber', 'جوز بني', '#6c5046', 'wood', 'جرين لام', '9622-VRB'),
    KC('fg_gl9624', 'fiber', 'رمادي خشبي', '#a59b91', 'wood', 'جرين لام', '9624-VRB'),
    KC('fg_gl4308', 'fiber', 'أوك رمادي', '#957d63', 'wood', 'جرين لام', '4308-SUD'),
    KC('fg_gl6739', 'fiber', 'أبيض مخطط', '#dad9d7', 'wood', 'جرين لام', '6739-SUD'),
    KC('fg_gl7511', 'fiber', 'رمادي حجري', '#a39b88', 'solid', 'جرين لام', '7511-SUD'),
    KC('fg_gl1506', 'fiber', 'جوز غامق أفقي', '#331f18', 'wood', 'جرين لام', '1506-SUD'),
    KC('fg_gl1507', 'fiber', 'خشب رمادي أفقي', '#7d6052', 'wood', 'جرين لام', '1507-SUD'),
    KC('fg_gl1508', 'fiber', 'جوز داكن أفقي', '#44291f', 'wood', 'جرين لام', '1508-SUD'),
    KC('fg_me11696', 'fiber', 'جوز نَتمج', '#7b5f57', 'wood', 'ميرينو لام', '11696 VLY'),
    KC('fg_me14621', 'fiber', 'كستنائي نونافوت', '#493f3d', 'wood', 'ميرينو لام', '14621 VLY'),
    KC('fg_me14620', 'fiber', 'كستنائي بيكونيك', '#695145', 'wood', 'ميرينو لام', '14620 VLY'),
    KC('fg_me14183', 'fiber', 'أوك أونتاريو فاتح', '#c59657', 'wood', 'ميرينو لام', '14183 MNT'),
    KC('fg_me14186', 'fiber', 'أوك أونتاريو', '#745743', 'wood', 'ميرينو لام', '14186 MNT'),
    KC('fg_me14669', 'fiber', 'أوك سماري', '#875a38', 'wood', 'ميرينو لام', '14669 PRH'),
    KC('fg_me14668', 'fiber', 'أوك سماري غامق', '#5a3a2e', 'wood', 'ميرينو لام', '14668 PRH'),
    KC('fg_me10457', 'fiber', 'إلم عنبري', '#714016', 'wood', 'ميرينو لام', '10457 SF'),
    KC('fg_me13017', 'fiber', 'خشب لونين فاتح', '#dbc9b1', 'wood', 'ميرينو لام', '13017 VLY'),
    KC('fg_me10479', 'fiber', 'أوك ذهبي فاتح', '#bba38c', 'wood', 'ميرينو لام', '10479 SF'),
    KC('fg_me10401', 'fiber', 'خشب جيبت', '#b37e4b', 'wood', 'ميرينو لام', '10401 SF'),
    KC('fg_me10476', 'fiber', 'أوك راديانس', '#d9b188', 'wood', 'ميرينو لام', '10476 SF'),
    KC('fg_me13008', 'fiber', 'أوك روسال', '#dac1a8', 'wood', 'ميرينو لام', '13008 SF'),
    KC('fg_me13019', 'fiber', 'خشب سالتون', '#af7e31', 'wood', 'ميرينو لام', '13019 SF'),
    KC('fg_me11510', 'fiber', 'جوز برونزي', '#9b6022', 'wood', 'ميرينو لام', '11510 SF'),
    KC('fg_me10454', 'fiber', 'إلم ترابي', '#704d32', 'wood', 'ميرينو لام', '10454 SF'),
    KC('fg_me10455', 'fiber', 'إلم جيلتاو', '#b79263', 'wood', 'ميرينو لام', '10455 SF'),
    KC('fg_me10371', 'fiber', 'جوز كرست', '#603415', 'wood', 'ميرينو لام', '10371 SF'),
    KC('fg_me10370', 'fiber', 'خشب كريت', '#713303', 'wood', 'ميرينو لام', '10370 SF'),
    KC('fg_me10672', 'fiber', 'جوز غامق', '#5f1e02', 'wood', 'ميرينو لام', '10672 SF'),
    KC('fg_me10490', 'fiber', 'خشب سيليست', '#af8362', 'wood', 'ميرينو لام', '10490 SF'),
    KC('fg_me55641', 'fiber', 'خشب تيتون', '#6f411b', 'wood', 'ميرينو لام', '55641 SF'),
    KC('fg_me56157', 'fiber', 'خشب باركلي', '#643815', 'wood', 'ميرينو لام', '56157 SF'),
    KC('fg_me56141', 'fiber', 'خشب ليكسايد', '#56230d', 'wood', 'ميرينو لام', '56141 SF'),
    KC('fg_me10352', 'fiber', 'فير بالسا', '#cebca6', 'wood', 'ميرينو لام', '10352 VL'),
    KC('fg_nt1303', 'fiber', 'كريمي لامع', '#ab9b84', 'gloss', 'نيو تال', '1303 GL'),
    KC('fg_nt1006', 'fiber', 'أسود لامع', '#1a191b', 'gloss', 'نيو تال', '1006 GL'),
    KC('fg_nt9998', 'fiber', 'أبيض لامع', '#b5aca8', 'gloss', 'نيو تال', '9998 GL'),
    KC('fg_nt8105', 'fiber', 'رمادي فاتح ستان', '#8c8784', 'matte', 'نيو تال', '8105 SMT'),
    KC('fg_nt8104', 'fiber', 'رصاصي ستان', '#515152', 'matte', 'نيو تال', '8104 SMT'),
    KC('fg_nt4078', 'fiber', 'تركواز رمادي', '#6a7d82', 'matte', 'نيو تال', '4078 SMT'),
    KC('fg_nt8124', 'fiber', 'أوك عسلي', '#a67a55', 'wood', 'نيو تال', '8124 NV'),
    KC('fg_nt778', 'fiber', 'جوز بني', '#88583b', 'wood', 'نيو تال', '778 NV'),
    KC('fg_nt2360', 'fiber', 'أوك فاتح', '#b7987b', 'wood', 'نيو تال', '2360 NV'),
    KC('fg_nt2831', 'fiber', 'أبيض مخطط', '#b2a7a6', 'wood', 'نيو تال', '2831 NV'),
    KC('fg_nt2837', 'fiber', 'جوز رمادي', '#684b47', 'wood', 'نيو تال', '2837 NV'),
    KC('fg_nt2872', 'fiber', 'أوك طبيعي', '#a1775e', 'wood', 'نيو تال', '2872 NV'),
    KC('uv_ec009', 'uv', 'ذهبي بريق', '#8d7d61', 'gloss', 'ECUV', 'ECUV-009'),
    KC('uv_ec010', 'uv', 'فضي بريق', '#888b90', 'gloss', 'ECUV', 'ECUV-010'),
    KC('uv_ec011', 'uv', 'أبيض لؤلؤي', '#b4b7b5', 'gloss', 'ECUV', 'ECUV-011'),
    KC('uv_ec012', 'uv', 'أوف وايت لؤلؤي', '#acafa6', 'gloss', 'ECUV', 'ECUV-012'),
    KC('uv_ec013', 'uv', 'بيج بريق', '#a09b7d', 'gloss', 'ECUV', 'ECUV-013'),
    KC('uv_ec014', 'uv', 'روز بريق', '#b58e87', 'gloss', 'ECUV', 'ECUV-014'),
    KC('uv_ec015', 'uv', 'بنفسجي بريق', '#794367', 'gloss', 'ECUV', 'ECUV-015'),
    KC('uv_ec016', 'uv', 'أحمر بريق', '#6c2529', 'gloss', 'ECUV', 'ECUV-016'),
    KC('fg_dp131', 'fiber', 'أبيض بريق', '#afb1ae', 'gloss', 'DP', 'DP-131'),
    KC('fg_dp132', 'fiber', 'فضي بريق', '#b0afad', 'metal', 'DP', 'DP-132'),
    KC('fg_dp133', 'fiber', 'أحمر بريق', '#63181a', 'gloss', 'DP', 'DP-133'),
    KC('fg_dp134', 'fiber', 'بني شوكولاتة بريق', '#3c3430', 'gloss', 'DP', 'DP-134'),
    KC('fg_dp135', 'fiber', 'ذهبي بريق', '#ab8f47', 'metal', 'DP', 'DP-135'),
    KC('fg_dp136', 'fiber', 'كحلي', '#1b2f48', 'gloss', 'DP', 'DP-136'),
    KC('fg_dp137', 'fiber', 'تركواز', '#036d81', 'gloss', 'DP', 'DP-137'),
    KC('fg_dp138', 'fiber', 'أسود بنقشة', '#1e1f24', 'gloss', 'DP', 'DP-138'),
    KC('fg_dp139', 'fiber', 'بيج بنقشة', '#a28c60', 'gloss', 'DP', 'DP-139'),
    KC('fg_dp140', 'fiber', 'بينك بنقشة', '#a3446a', 'gloss', 'DP', 'DP-140'),
    KC('fg_dp141', 'fiber', 'ذهبي بنقشة', '#958156', 'gloss', 'DP', 'DP-141'),
    KC('fg_dp142', 'fiber', 'فضي بنقشة', '#a0a2a1', 'gloss', 'DP', 'DP-142'),
    KC('fg_dp143', 'fiber', 'خشب جوز', '#3b281b', 'wood', 'DP', 'DP-143'),
    KC('fg_dp144', 'fiber', 'خشب فاتح', '#8f7661', 'wood', 'DP', 'DP-144'),
    KC('fg_dp145', 'fiber', 'خشب عسلي', '#9a7036', 'wood', 'DP', 'DP-145'),
    KC('fg_sa6104', 'fiber', 'زان', '#ce9b70', 'wood', 'سالوميل', '6104'),
    KC('fg_sa2868', 'fiber', 'جوز مخطط', '#734127', 'wood', 'سالوميل', '2868'),
    KC('fg_sa4239', 'fiber', 'ماهوجني غامق', '#35150e', 'wood', 'سالوميل', '4239'),
    KC('fg_sa9261', 'fiber', 'أحمر ماهوجني', '#4c0a09', 'wood', 'سالوميل', '9261'),
    KC('fg_sa68193', 'fiber', 'ميبل فاتح', '#e7d7c0', 'wood', 'سالوميل', '68193'),
    KC('fg_sa2869', 'fiber', 'تيك', '#995e37', 'wood', 'سالوميل', '2869'),
    KC('fg_sa2729', 'fiber', 'ونجي غامق', '#130303', 'wood', 'سالوميل', '2729'),
    KC('fg_sa2870', 'fiber', 'كرز', '#964024', 'wood', 'سالوميل', '2870'),
    KC('fg_x907', 'fiber', 'أوك أبيض مخطط', '#d2cbbd', 'wood', 'فايبر', '907'),
    KC('fg_x904', 'fiber', 'أوك طبيعي', '#d7bc8f', 'wood', 'فايبر', '904'),
    KC('fg_x1819', 'fiber', 'كرز عسلي', '#8f4015', 'wood', 'فايبر', '1819'),
    KC('fg_x1820', 'fiber', 'جوز غامق', '#4d2e19', 'wood', 'فايبر', '1820'),
    KC('fg_x1825', 'fiber', 'أوك كريمي', '#f0dfb9', 'wood', 'فايبر', '1825'),
    KC('fg_x8833', 'fiber', 'خشب ريفي', '#785e46', 'wood', 'فايبر', '8833'),
    KC('fg_amF0756', 'fiber', 'ميبل طبيعي', '#bea980', 'wood', 'AMENG', 'F0756'),
    KC('fg_amF1079NT', 'fiber', 'أوك صافي', '#a39274', 'wood', 'AMENG', 'F1079NT'),
    KC('fg_amF1395', 'fiber', 'شربين تاسيل', '#b8a37d', 'wood', 'AMENG', 'F1395'),
    KC('fg_amF0870NT', 'fiber', 'كرز فجري', '#b5a88f', 'wood', 'AMENG', 'F0870NT'),
    KC('fg_amF7012', 'fiber', 'ميبل عنبري', '#ac8c5b', 'wood', 'AMENG', 'F7012'),
    KC('fg_amF8853D8', 'fiber', 'أوك ريفي', '#826f54', 'wood', 'AMENG', 'F8853D8'),
    KC('fg_amF8917D8', 'fiber', 'خشب جاوة غامق', '#2c2721', 'wood', 'AMENG', 'F8917D8'),
    KC('fg_amF0874', 'fiber', 'كرز بندقي', '#755333', 'wood', 'AMENG', 'F0874'),
    KC('fg_amF6444LM', 'fiber', 'قماش طبيعي', '#958873', 'matte', 'AMENG', 'F6444LM'),
    KC('fg_amF6445LM', 'fiber', 'قماش بيج رمادي', '#8d8881', 'matte', 'AMENG', 'F6445LM'),
    KC('fg_amF6446LM', 'fiber', 'قماش فحمي', '#5c5854', 'matte', 'AMENG', 'F6446LM'),
    KC('fg_amF5875LM', 'fiber', 'قماش حريري أبيض', '#d2d2c4', 'matte', 'AMENG', 'F5875LM'),
    KC('fg_amF0812NT', 'fiber', 'تيك قرفة', '#59513f', 'wood', 'AMENG', 'F0812NT'),
    KC('fg_amF9001', 'fiber', 'جوز كلاسيك', '#391f0a', 'wood', 'AMENG', 'F9001'),
    KC('fg_amF9006', 'fiber', 'خشب شوكولاتة', '#5d4d3e', 'wood', 'AMENG', 'F9006'),
    KC('fg_amF8849NT', 'fiber', 'تيك طبيعي', '#624e40', 'wood', 'AMENG', 'F8849NT'),
    KC('fg_amF9435D8', 'fiber', 'خشب أصفر وأسود', '#99855f', 'wood', 'AMENG', 'F9435D8'),
    KC('fg_amF9436D8', 'fiber', 'خشب بني', '#8d7455', 'wood', 'AMENG', 'F9436D8'),
    KC('fg_amF9437D8', 'fiber', 'خشب توفي', '#967449', 'wood', 'AMENG', 'F9437D8'),
    KC('fg_amF9439D8', 'fiber', 'خشب بني محمر', '#403a33', 'wood', 'AMENG', 'F9439D8'),
    KC('fg_amF1143', 'fiber', 'خشب مموّج', '#b29c71', 'wood', 'AMENG', 'F1143'),
    KC('fg_amF8843', 'fiber', 'زان طبيعي', '#b09e70', 'wood', 'AMENG', 'F8843'),
    KC('fg_amF7369', 'fiber', 'أوك أمريكي', '#b39c76', 'wood', 'AMENG', 'F7369'),
    KC('fg_amW9122', 'fiber', 'أوك فرنساوي', '#7f613a', 'wood', 'AMENG', 'W9122'),
    KC('fg_amF9348', 'fiber', 'أوك استوائي', '#8d6e40', 'wood', 'AMENG', 'F9348'),
    KC('fg_amF5483', 'fiber', 'شربين موكا', '#6d5f44', 'wood', 'AMENG', 'F5483'),
    KC('fg_amF8966', 'fiber', 'أوك ضبابي', '#6b624f', 'wood', 'AMENG', 'F8966'),
    KC('fg_amF8916', 'fiber', 'خشب رمادي', '#4e4b42', 'wood', 'AMENG', 'F8916'),
    KC('fg_amF8845', 'fiber', 'كافور معتّق', '#544a36', 'wood', 'AMENG', 'F8845'),
    KC('fg_amF8847', 'fiber', 'كافور بني محمر', '#362517', 'wood', 'AMENG', 'F8847'),
    KC('fg_amF8842', 'fiber', 'خشب معتّق رمادي', '#615b49', 'wood', 'AMENG', 'F8842'),
    KC('fg_amF6413', 'fiber', 'خشب فضي مموّج', '#504739', 'wood', 'AMENG', 'F6413'),
    KC('fg_amF0863', 'fiber', 'خشب مقسّم ملوّن', '#4b310f', 'wood', 'AMENG', 'F0863'),
    KC('fg_amF9012', 'fiber', 'خشب غامق مخطط', '#19120b', 'wood', 'AMENG', 'F9012'),
    KC('fg_amF8577', 'fiber', 'تيك فاتح', '#b8b4a1', 'wood', 'AMENG', 'F8577'),
    KC('fg_amF8578', 'fiber', 'زان نوردك', '#a89d81', 'wood', 'AMENG', 'F8578'),
    KC('fg_amF5524', 'fiber', 'باركيه سمكة فاتح', '#a38e5f', 'wood', 'AMENG', 'F5524'),
    KC('fg_amF5525', 'fiber', 'باركيه سمكة جملي', '#998562', 'wood', 'AMENG', 'F5525'),
    KC('fg_amW4280', 'fiber', 'زان طبيعي فاتح', '#9b8a6b', 'wood', 'AMENG', 'W4280'),
    KC('fg_amF5528', 'fiber', 'نقشة ذهبي', '#918b66', 'solid', 'AMENG', 'F5528'),
    KC('fg_amH8037', 'fiber', 'صفصاف لؤلؤي', '#c8c4b8', 'wood', 'AMENG', 'H8037'),
    KC('fg_amH8038', 'fiber', 'كرز فاتح', '#c9a469', 'wood', 'AMENG', 'H8038'),
    KC('fg_amH8039', 'fiber', 'ميبل', '#c6b27f', 'wood', 'AMENG', 'H8039'),
    KC('fg_amH8040', 'fiber', 'ميبل أصفر', '#b79b5f', 'wood', 'AMENG', 'H8040'),
    KC('fg_amH8041', 'fiber', 'ميبل فرنساوي', '#c5b076', 'wood', 'AMENG', 'H8041'),
    KC('fg_amH8042', 'fiber', 'ميبل طبيعي فاتح', '#c5ac7a', 'wood', 'AMENG', 'H8042'),
    KC('fg_amH8043', 'fiber', 'ميبل عنبري غامق', '#977045', 'wood', 'AMENG', 'H8043'),
    KC('fg_amH8044', 'fiber', 'دردار أصفر', '#947438', 'wood', 'AMENG', 'H8044'),
    KC('fg_amH8045', 'fiber', 'كرز إيطالي', '#aa8350', 'wood', 'AMENG', 'H8045'),
    KC('fg_amH8046', 'fiber', 'ميبل نوردك', '#b3864d', 'wood', 'AMENG', 'H8046'),
    KC('fg_amH8047', 'fiber', 'صنوبر', '#966824', 'wood', 'AMENG', 'H8047'),
    KC('fg_amH8048', 'fiber', 'كرز جاردن', '#854f1f', 'wood', 'AMENG', 'H8048'),
    KC('fg_amH80491', 'fiber', 'خشب نوردك', '#aaa190', 'wood', 'AMENG', 'H8049-1'),
    KC('fg_amH8050', 'fiber', 'جوز ناعم', '#917e66', 'wood', 'AMENG', 'H8050'),
    KC('fg_amH8051', 'fiber', 'تيك عسلي', '#7d5e3b', 'wood', 'AMENG', 'H8051'),
    KC('fg_amH8052', 'fiber', 'كرز طبيعي', '#8c5126', 'wood', 'AMENG', 'H8052'),
    KC('fg_amH8053', 'fiber', 'تيك قديم', '#79512d', 'wood', 'AMENG', 'H8053'),
    KC('fg_amH8054', 'fiber', 'صندل أحمر', '#2b0d05', 'wood', 'AMENG', 'H8054'),
    KC('fg_amH8055', 'fiber', 'تيك طبيعي غامق', '#472713', 'wood', 'AMENG', 'H8055'),
    KC('fg_amH8056', 'fiber', 'جوز أصفر', '#41342a', 'wood', 'AMENG', 'H8056'),
    KC('fg_amH8077', 'fiber', 'دردار أمريكي', '#937843', 'wood', 'AMENG', 'H8077'),
    KC('fg_amH8078', 'fiber', 'أوك ملوّن', '#92815e', 'wood', 'AMENG', 'H8078'),
    KC('fg_amH80791', 'fiber', 'أوك كندي', '#987947', 'wood', 'AMENG', 'H8079-1'),
    KC('fg_amH8080', 'fiber', 'أوك ذهبي', '#634107', 'wood', 'AMENG', 'H8080'),
    KC('fg_amH8081', 'fiber', 'أوك منقوش', '#86704b', 'wood', 'AMENG', 'H8081'),
    KC('fg_amH8082', 'fiber', 'أوك جديد', '#a78c56', 'wood', 'AMENG', 'H8082'),
    KC('fg_amH8083', 'fiber', 'زان أصفر', '#a6862f', 'wood', 'AMENG', 'H8083'),
    KC('fg_amH8084', 'fiber', 'زان أحمر', '#633d0e', 'wood', 'AMENG', 'H8084'),
    KC('fg_amH8085', 'fiber', 'قماش أبيض', '#a9a18a', 'matte', 'AMENG', 'H8085'),
    KC('fg_amH8086', 'fiber', 'قماش بيج', '#9d9074', 'matte', 'AMENG', 'H8086'),
    KC('fg_amH8087', 'fiber', 'قماش رمادي', '#939289', 'matte', 'AMENG', 'H8087'),
    KC('fg_amH8088', 'fiber', 'قماش رمادي غامق', '#524f46', 'matte', 'AMENG', 'H8088'),
    KC('fg_amH8089', 'fiber', 'قماش فحمي', '#3e3d39', 'matte', 'AMENG', 'H8089'),
    KC('fg_amH8090', 'fiber', 'فضي مسحوب', '#7c7b72', 'metal', 'AMENG', 'H8090'),
    KC('fg_amH8091', 'fiber', 'أوك بني', '#565040', 'wood', 'AMENG', 'H8091'),
    KC('fg_amH8092', 'fiber', 'رخام بني', '#61523a', 'marble', 'AMENG', 'H8092'),
    KC('fg_amH8093', 'fiber', 'رخام رمادي فاتح', '#959080', 'marble', 'AMENG', 'H8093'),
    KC('fg_amH8094', 'fiber', 'رخام رمادي', '#777367', 'marble', 'AMENG', 'H8094'),
    KC('fg_amH8095', 'fiber', 'رخام بني غامق', '#2a210f', 'marble', 'AMENG', 'H8095'),
    KC('fg_amF9482', 'fiber', 'رخام كابتشينو', '#110f09', 'marble', 'AMENG', 'F9482'),
    KC('ca_9901', 'clad', 'أبيض', '#fdfeff', 'gloss', 'علم الدين', 'AE 9901 SG'),
    KC('ca_1013', 'clad', 'بيج 1013', '#dfd8c6', 'gloss', 'علم الدين', 'AE 1013 SG'),
    KC('ca_1015', 'clad', 'بيج فاتح 1015', '#e6d1b6', 'gloss', 'علم الدين', 'AE 1015 SG'),
    KC('ca_3003', 'clad', 'أحمر نبيتي', '#92313a', 'gloss', 'علم الدين', 'AE 3003 SG'),
    KC('ca_3000', 'clad', 'أحمر', '#ae3433', 'gloss', 'علم الدين', 'AE 3000 SG'),
    KC('ca_5013', 'clad', 'كحلي', '#2f4260', 'gloss', 'علم الدين', 'AE 5013 SG'),
    KC('ca_9005', 'clad', 'أسود', '#3d3d3f', 'gloss', 'علم الدين', 'AE 9005 SG'),
    KC('ca_8014', 'clad', 'بني', '#5e4a43', 'gloss', 'علم الدين', 'AE 8014 SG'),
    KC('ca_1019', 'clad', 'بيج رمادي', '#a68f7f', 'gloss', 'علم الدين', 'AE 1019 SG'),
    KC('ca_5021', 'clad', 'بترولي', '#13797b', 'gloss', 'علم الدين', 'AE 5021 SG'),
    KC('ca_1021', 'clad', 'أصفر', '#f4b51c', 'gloss', 'علم الدين', 'AE 1021 SG'),
    KC('ca_9906', 'clad', 'فضي', '#ada7a7', 'metal', 'علم الدين', 'AE 9906 SG'),
    KC('ca_4007', 'clad', 'موف غامق', '#5b3e52', 'gloss', 'علم الدين', 'AE 4007 SG'),
    KC('ca_7001', 'clad', 'رصاصي 7001', '#89969e', 'gloss', 'علم الدين', 'AE 7001 SG'),
    KC('ca_3010', 'clad', 'روز', '#d281b9', 'gloss', 'علم الدين', 'AE 3010 SG'),
    KC('ca_6018', 'clad', 'أخضر', '#609a46', 'gloss', 'علم الدين', 'AE 6018 SG'),
    KC('ca_2004', 'clad', 'برتقالي', '#e05627', 'gloss', 'علم الدين', 'AE 2004 SG'),
    KC('ca_4005', 'clad', 'بنفسجي', '#77699c', 'gloss', 'علم الدين', 'AE 4005 SG'),
    KC('ca_4003', 'clad', 'بينك', '#c4638e', 'gloss', 'علم الدين', 'AE 4003 SG'),
    KC('ca_4006', 'clad', 'فوشيا', '#923a77', 'gloss', 'علم الدين', 'AE 4006 SG'),
    KC('ca_7015', 'clad', 'رمادي غامق', '#5c5d62', 'gloss', 'علم الدين', 'AE 7015 SG'),
    KC('ca_9986g', 'clad', 'ذهبي مرايا', '#fdc85a', 'metal', 'علم الدين', 'AE 9986 G'),
    KC('ca_9985ss', 'clad', 'شامبين مرايا', '#b5aa96', 'metal', 'علم الدين', 'AE 9985 SS'),
    KC('ca_m3', 'clad', 'خشبي فاتح', '#b39a7c', 'wood', 'علم الدين', 'AE M3'),
    KC('ca_2928', 'clad', 'خشبي رمادي', '#8c7e75', 'wood', 'علم الدين', 'AE 2928'),
    KC('ca_mk18', 'clad', 'خشبي رمادي مخطط', '#595f6a', 'wood', 'علم الدين', 'AE MK18'),
    KC('ca_mk50', 'clad', 'أوف وايت', '#e3e3db', 'solid', 'علم الدين', 'AE MK50'),
    KC('ca_mk19', 'clad', 'كحلي غامق', '#04122a', 'solid', 'علم الدين', 'AE MK19'),
    KC('ca_mk29', 'clad', 'بيج رمادي فاتح', '#cfc4b0', 'solid', 'علم الدين', 'AE MK29'),
    KC('ca_mk08', 'clad', 'أخضر فاتح رمادي', '#a0afab', 'solid', 'علم الدين', 'AE MK08'),
    KC('ca_mk28', 'clad', 'بيج كاكي', '#857b74', 'solid', 'علم الدين', 'AE MK28'),
    KC('ca_e5css', 'clad', 'زيتي رمادي', '#494a4c', 'metal', 'علم الدين', 'AE E5C SS'),
    KC('ca_e37ss', 'clad', 'رمادي فضي', '#7a7f82', 'metal', 'علم الدين', 'AE E37 SS'),
    KC('ca_9915', 'clad', 'كحلي ليلي', '#16273f', 'solid', 'علم الدين', 'AE 9915 SG'),
    KC('ca_9005ss', 'clad', 'أسود ستان', '#16181b', 'matte', 'علم الدين', 'AE 9005 SS'),
    KC('cw_oak', 'clad', 'كلادينج خشبي أوك فاتح', '#c9a173', 'wood', 'كلادينج خشبي', ''),
    KC('cw_teak', 'clad', 'كلادينج خشبي تيك', '#a86e3c', 'wood', 'كلادينج خشبي', ''),
    KC('cw_walnut', 'clad', 'كلادينج خشبي جوز', '#6b4a32', 'wood', 'كلادينج خشبي', ''),
    KC('cw_wenge', 'clad', 'كلادينج خشبي ونجي', '#3f2e25', 'wood', 'كلادينج خشبي', ''),
    KC('cw_grey', 'clad', 'كلادينج خشبي رمادي', '#8f877d', 'wood', 'كلادينج خشبي', ''),
    KC('cw_cherry', 'clad', 'كلادينج خشبي كرز', '#8e4a2e', 'wood', 'كلادينج خشبي', '')
  );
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
        if (c.t === 'door' || c.t === 'hdoor' || c.t === 'flap') { parts.push(...doorSet('درفة', n, cw, hb(hv), tag, k.glass || c.g)); handles += n; rub.push(n + '*(' + cw + '+' + hv + ')'); if (c.t === 'flap') { flaps += n; hinge.push(String(2 * n)); } else hinge.push(n + '*if(' + hv + '>160,4,if(' + hv + '>90,3,2))'); }
        else if (c.t === 'fixed') parts.push(...doorSet('ثابت', n, cw, hv, tag, !!c.g));
        else if (c.t === 'slide') { const sw = 'round((' + SW + '+4)/2,1)'; parts.push(...doorSet('درفة جرار', 2, sw, hv, tag, !!c.g)); handles += 2; slides++; }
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
  // ---- free-standing appliances (cooker, fridge, washer): drawn in 2D/3D, nothing to cut ----
  function kApplUnit(id, name, k) {
    const d = { cooker: [60, 85, 60], fridge: [70, 180, 68], washer: [60, 85, 60], dw: [60, 85, 60], freezer: [60, 85, 65] }[k.appl] || [60, 85, 60];
    const inputs = [{ k: 'W', label: 'العرض', def: k.w || d[0] }, { k: 'H', label: 'الارتفاع', def: k.h || d[1] }, { k: 'D', label: 'العمق', def: k.d || d[2] }];
    if (k.appl === 'cooker') inputs.push({ k: 'BR', label: 'عدد العيون', t: 'choice', def: (k.w || 60) >= 80 ? 5 : 4, ch: [[4, '4 عيون'], [5, '5 عيون']] }, { k: 'OV', label: 'باب الفرن', t: 'choice', def: 1, ch: [[1, 'بشباك زجاج'], [2, 'من غير شباك']] });
    if (k.appl === 'fridge') inputs.push({ k: 'FT', label: 'شكل التلاجة', t: 'choice', def: k.ft || 2, ch: [[1, 'باب واحد'], [2, 'بابين — فريزر فوق'], [3, 'بابين — فريزر تحت'], [4, 'سايد باي سايد'], [5, '4 أبواب (فرنساوي)']] }, { k: 'WD', label: 'موزّع مية في الباب', t: 'bool', def: 0 });
    return T(id, { ind: 'alu', name, icon: { cooker: '🔥', fridge: '🧊', washer: '🫧', dw: '🍽️', freezer: '❄️' }[k.appl] || '⚡', inputs, derived: [], parts: [], accs: [], labor: '0',
      smart: { type: 'kitchen', brandId: 'std', brand: 'أجهزة كهربائية', k: Object.assign({ cat: k.appl === 'fridge' ? 'tall' : 'base', grp: 'appl', shape: 'appl', noTop: true }, k, { secs: [{ f: 1, cells: [{ t: 'ap_' + k.appl, w: 1 }] }] }) } });
  }
  function kUnit(id, name, k) { return k.shape === 'appl' || k.grp === 'appl' || (k.appl && !k.cat) ? kApplUnit(id, name, k) : (k.shape || 'box') === 'box' ? kUnitBox(id, name, k) : kUnitShape(id, name, k); }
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
    kUnit('kw_shelf', 'رف حائط', { cat: 'wall', grp: 'fixed', shape: 'shelf', w: 80, h: 4, d: 25 }),
    // appliances
    kUnit('ka_cook60', 'بوتاجاز 60 سم', { appl: 'cooker', w: 60 }),
    kUnit('ka_cook90', 'بوتاجاز 90 سم', { appl: 'cooker', w: 90 }),
    kUnit('ka_fridge', 'تلاجة', { appl: 'fridge', w: 70, ft: 2 }),
    kUnit('ka_fridge_sbs', 'تلاجة سايد باي سايد', { appl: 'fridge', w: 90, h: 178, d: 70, ft: 4 }),
    kUnit('ka_washer', 'غسالة', { appl: 'washer' }),
    kUnit('ka_dw', 'غسالة أطباق', { appl: 'dw' }),
    kUnit('ka_freezer', 'ديب فريزر', { appl: 'freezer', w: 90, h: 85 })
  );
  // ======================= مطابخ PVC (ألواح فوم) =======================
  // Same units as the aluminium kitchens, built from boards: flat carcass (STR=2), solid board fronts with edge banding,
  // glass doors keep the aluminium glass-door profile.
  MATERIALS.push(
    M('kp_pvc18', { ind: 'pvc', kind: 'sheet', name: 'لوح PVC فوم 18 مم 244×122', w: 244, h: 122, price: 0, priceMode: 'sheet', grain: false }),
    M('kp_pvc16', { ind: 'pvc', kind: 'sheet', name: 'لوح PVC فوم 16 مم 244×122', w: 244, h: 122, price: 0, priceMode: 'sheet', grain: false }),
    M('kp_pvc12', { ind: 'pvc', kind: 'sheet', name: 'لوح PVC فوم 12 مم 244×122', w: 244, h: 122, price: 0, priceMode: 'sheet', grain: false }),
    M('kp_hg18', { ind: 'pvc', kind: 'sheet', name: 'لوح PVC هاي جلوس 18 مم 244×122', w: 244, h: 122, price: 0, priceMode: 'sheet', grain: false }),
    M('kp_mt18', { ind: 'pvc', kind: 'sheet', name: 'لوح PVC مط / سوبر مط 18 مم 244×122', w: 244, h: 122, price: 0, priceMode: 'sheet', grain: false }),
    M('kp_wd18', { ind: 'pvc', kind: 'sheet', name: 'لوح PVC خشبي 18 مم 244×122', w: 244, h: 122, price: 0, priceMode: 'sheet', grain: true }),
    M('kp_back5', { ind: 'pvc', kind: 'sheet', name: 'لوح ضهر PVC 5 مم 244×122', w: 244, h: 122, price: 0, priceMode: 'sheet', grain: false }),
    M('kp_edge', { ind: 'pvc', kind: 'acc', name: 'شريط حرف PVC', unit: 'متر', price: 0 }),
    M('kp_cam', { ind: 'pvc', kind: 'acc', name: 'كامة / مسمار تجميع', unit: 'قطعة', price: 0 }),
    M('kp_glue', { ind: 'pvc', kind: 'acc', name: 'غرا وسيليكون', unit: 'عبوة', price: 0 })
  );
  function kBoard(t) {
    const c = JSON.parse(JSON.stringify(t)); c.id = 'p' + t.id; c.ind = 'pvc';
    c.smart.brand = 'مطابخ PVC'; c.smart.k = Object.assign({}, c.smart.k, { board: true });
    if (!c.parts.length) return c; // appliances
    const glassLeaf = new Set(c.parts.filter(p => p.mat === 'k_glass4').map(p => p.name.replace(/^زجاج /, '')));
    const leafOf = n => n.replace(' رأسي', '').replace(' عرضي', '');
    const strip = f => String(f).replace(/-2\*DPF\+2\*DPI$/, '');
    const fronts = [];
    c.parts = c.parts.filter(p => p.mat !== '@tube' && !(p.mat === '@door' && !glassLeaf.has(leafOf(p.name)))).map(p => {
      if (p.mat === '@infill') { const q = Object.assign({}, p, { name: p.name.replace(/^حشو /, '').replace('وش الدرج', 'وش درج'), w: strip(p.w), h: strip(p.h), group: 'front' }); fronts.push(q); return q; }
      return p;
    });
    const eb = fronts.map(p => '(' + p.qty + ')*2*((' + p.w + ')+(' + p.h + '))');
    c.accs = c.accs.filter(a => a.mat !== 'k_conn' && !(a.mat === 'k_drub' && !glassLeaf.size)).concat([
      { mat: 'kp_edge', qty: 'round((' + (eb.length ? eb.join('+') + '+' : '') + '2*H+2*W+S*W)/100*1.1,1)' },
      { mat: 'kp_cam', qty: (c.smart.k.cat === 'base' ? '8' : '8') + '+4*S' }, { mat: 'kp_glue', qty: '1' }]);
    c.slots = (c.slots || []).filter(s => s.k !== 'tube').map(s => {
      if (s.k === 'panel') return Object.assign({}, s, { label: 'ألواح الهيكل', def: 'kp_pvc18', opts: ['kp_pvc18', 'kp_pvc16', 'kp_pvc12', 'kp_hg18', 'kp_mt18', 'kp_wd18'] });
      if (s.k === 'back') return Object.assign({}, s, { def: 'kp_back5', opts: ['kp_back5', 'k_back', 'kp_pvc12'] });
      if (s.k === 'infill') return Object.assign({}, s, { label: 'ألواح الدرف (الوش)', def: 'kp_hg18', opts: ['kp_hg18', 'kp_mt18', 'kp_wd18', 'kp_pvc18', 'kp_pvc16'] });
      if (s.k === 'door') return Object.assign({}, s, { label: 'قطاع الدرف الزجاج' });
      return s;
    });
    return c;
  }
  TEMPLATES.filter(t => t.smart && t.smart.type === 'kitchen' && t.ind === 'alu').map(kBoard).forEach(t => TEMPLATES.push(t));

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
      const used = new Set(); tpls.forEach(t => { (t.parts || []).concat(t.accs || []).forEach(p => used.add(p.mat)); (t.slots || []).forEach(sl => [sl.def].concat(sl.opts || []).forEach(x => x && used.add(x))); });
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

  const api = { INDUSTRIES, MATERIALS, TEMPLATES, SETTINGS, STAGES, freshDB, defaultCatalog, kUnit, kBoard, KCOLORS, KDOORS, kLay };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.OstaData = api;
})(typeof self !== 'undefined' ? self : this);
