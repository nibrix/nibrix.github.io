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
  // ---------- PVC: شيش حصيرة، ليفت أند سلايد، أكورديون ----------
  const RS_IDS = ['rs_guide', 'rs_axis', 'rs_box', 'rs_slat', 'rs_end', 'rs_slatcap', 'rs_boxcap', 'rs_bear', 'rs_spring', 'rs_stop', 'rs_belt', 'rs_crank', 'rs_motor', 'rs_brush'];
  RS_IDS.forEach(id => { const m = MATERIALS.find(x => x.id === id); if (m) MATERIALS.push(Object.assign(JSON.parse(JSON.stringify(m)), { id: 'p' + id, ind: 'pvc', name: m.name + ' (PVC)' })); });
  MATERIALS.push(PVB('pv_lsfr', 'حلق ليفت أند سلايد'), PVB('pv_lssash', 'ضلفة ليفت أند سلايد'), PVB('pv_lsint', 'تقابل ليفت أند سلايد'), PVB('pv_ftrack', 'مجرى أكورديون علوي (ألومنيوم)'),
    PVA('pv_lskit', 'طقم ليفت أند سلايد (لكل ضلفة متحركة)', { unit: 'طقم' }), PVA('pv_lshandle', 'مقبض ليفت أند سلايد'), PVA('pv_fkit', 'طقم أكورديون (عجل ودليل لكل ضلفة)', { unit: 'طقم' }), PVA('pv_fhinge', 'مفصلة أكورديون'));
  (() => { const s = TEMPLATES.find(t => t.id === 'smx_shutter'); if (!s) return; const c = JSON.parse(JSON.stringify(s).replace(/"rs_/g, '"prs_')); c.id = 'pv_shutter'; c.ind = 'pvc';
    c.name = 'PVC Roller Shutter • شيش حصيرة PVC'; c.smart = Object.assign({}, c.smart, { brandId: 'std', brand: 'سيستم قياسي', desc: 'شيش حصيرة فوق شباك PVC: الصندوق من جدول استرشادي حسب الارتفاع ونوع الشريحة، والشرايح بعدد ارتفاع الستارة.' }); TEMPLATES.push(c); })();
  TEMPLATES.push(
    T('pv_lift', { ind: 'pvc', name: 'Lift & Slide • باب ليفت أند سلايد', icon: '🚪',
      smart: { type: 'slide', brandId: 'std', brand: 'سيستم قياسي', series: 'Lift & Slide', verified: false, desc: 'باب جرار كبير ليفت أند سلايد: الضلفة بتترفع بالمقبض وتتزحلق، لعزل أعلى وفتحات واسعة. ثابت + متحرك، أو 3، أو 4 ضلف (2 متحرك من النص).' },
      inputs: [{ k: 'W', label: 'عرض الحلق من بره', def: 300 }, { k: 'H', label: 'ارتفاع الحلق من بره', def: 230 },
        { k: 'N', label: 'الضلف', t: 'choice', def: 2, ch: [[2, 'ثابت + متحرك'], [3, '3 ضلف (2 متحرك)'], [4, '4 ضلف (2 متحرك من النص)']] }, PV_GL, PV_GT, PV_WA,
        { k: 'FF', label: 'عرض وش الحلق (سم)', def: 7, adv: true }, { k: 'OL', label: 'تقابل الضلف (سم)', def: 4, adv: true }, { k: 'SF', label: 'عرض وش الضلفة (سم)', def: 10, adv: true }],
      derived: [{ k: 'E', f: 'WA*0.6' }, { k: 'SW', f: 'round((W-2*FF+(N-1)*OL)/N,1)' }, { k: 'SH', f: 'round(H-2*FF+2,1)' }, { k: 'NM', f: 'if(N==2,1,2)' }, { k: 'GW', f: 'round(SW-2*SF+2,1)' }, { k: 'GH', f: 'round(SH-2*SF+2,1)' }],
      parts: [{ name: 'حلق عرضي', mat: 'pv_lsfr', qty: '2', len: 'W+E', angle: '45°', group: 'frame' }, { name: 'حلق رأسي', mat: 'pv_lsfr', qty: '2', len: 'H+E', angle: '45°', group: 'frame' },
        { name: 'ضلفة عرضي', mat: 'pv_lssash', qty: '2*N', len: 'SW+E', angle: '45°', group: 'sash' }, { name: 'ضلفة رأسي', mat: 'pv_lssash', qty: '2*N', len: 'SH+E', angle: '45°', group: 'sash' },
        { name: 'تقابل', mat: 'pv_lsint', qty: 'N-1', len: 'SH-10', angle: '90°', group: 'sash' }].concat(steel2('الحلق', '1', 'W', 'H'), steel2('الضلف', 'N', 'SW', 'SH'), glassParts('زجاج الضلفة', 'N', 'GW', 'GH')),
      accs: [{ mat: 'pv_lskit', qty: 'NM' }, { mat: 'pv_lshandle', qty: 'NM' }, { mat: 'pv_brush', qty: 'round(2*(N*SW+(N-1)*SH)/100,1)' }, { mat: 'pv_drain', qty: '4' }].concat(commonAcc('N', '2*(W+H)+N*2*(SW+SH)')),
      labor: 'A*350' }),
    T('pv_fold', { ind: 'pvc', name: 'Folding Door • باب أكورديون (بي فولد)', icon: '🪗',
      smart: { type: 'fold', brandId: 'std', brand: 'سيستم قياسي', series: 'Bi-fold', verified: false, desc: 'باب أكورديون: الضلف بتتطبق على بعض على مجرى فوق، بيفتح الفتحة كلها تقريباً — للتراسات والمحلات.' },
      inputs: [{ k: 'W', label: 'عرض الحلق من بره', def: 360 }, { k: 'H', label: 'ارتفاع الحلق من بره', def: 230 },
        { k: 'N', label: 'عدد الضلف', t: 'choice', def: 4, ch: [[3, '3'], [4, '4'], [5, '5'], [6, '6'], [7, '7']] }, PV_GL, PV_GT, PV_WA,
        { k: 'FF', label: 'عرض وش الحلق (سم)', def: 6, adv: true }, { k: 'JG', label: 'خلوص بين الضلف (سم)', def: 0.6, adv: true }, { k: 'SF', label: 'عرض وش الضلفة (سم)', def: 10, adv: true }],
      derived: [{ k: 'E', f: 'WA*0.6' }, { k: 'SW', f: 'round((W-2*FF-(N+1)*JG)/N,1)' }, { k: 'SH', f: 'round(H-2*FF-1,1)' }, { k: 'GW', f: 'round(SW-2*SF+2,1)' }, { k: 'GH', f: 'round(SH-2*SF+2,1)' }],
      parts: [{ name: 'حلق عرضي', mat: 'pv_frame', qty: '2', len: 'W+E', angle: '45°', group: 'frame' }, { name: 'حلق رأسي', mat: 'pv_frame', qty: '2', len: 'H+E', angle: '45°', group: 'frame' },
        { name: 'مجرى علوي', mat: 'pv_ftrack', qty: '1', len: 'W-2*FF', angle: '90°', group: 'frame' },
        { name: 'ضلفة عرضي', mat: 'pv_dsash', qty: '2*N', len: 'SW+E', angle: '45°', group: 'sash' }, { name: 'ضلفة رأسي', mat: 'pv_dsash', qty: '2*N', len: 'SH+E', angle: '45°', group: 'sash' }]
        .concat(steel2('الحلق', '1', 'W', 'H'), steel2('الضلف', 'N', 'SW', 'SH'), glassParts('زجاج الضلفة', 'N', 'GW', 'GH')),
      accs: [{ mat: 'pv_fkit', qty: 'N' }, { mat: 'pv_fhinge', qty: '3*(N-1)' }, { mat: 'pv_dhandle', qty: '1' }, { mat: 'pv_bolt', qty: '2' }].concat(commonAcc('N', '2*(W+H)+N*2*(SW+SH)')),
      labor: 'A*380' })
  );
  TEMPLATES.forEach(t => { if (t.smart && !t.smart.brandId) t.smart.brandId = 'std'; });
  // ======================= ألوميتال: كرتن وول وبرجولات وسواتر ودرابزين وقواطيع مكاتب =======================
  const AX = (id, name, o) => M(id, Object.assign({ ind: 'alu', kind: 'bar', name, code: '', weight: 0, length: 600, price: 0, priceMode: 'bar' }, o || {}));
  const AXA = (id, name, o) => M(id, Object.assign({ ind: 'alu', kind: 'acc', name, unit: 'قطعة', price: 0 }, o || {}));
  MATERIALS.push(
    AX('cw_mull', 'قائم كرتن وول 50×150', { weight: 3.2 }), AX('cw_trans', 'عارضة كرتن وول 50×100', { weight: 2.3 }), AX('cw_press', 'بريشر بليت كرتن وول', { weight: 0.6 }), AX('cw_cap', 'غطا (كاب) كرتن وول', { weight: 0.4 }),
    AX('pg_post', 'عمود برجولة ألومنيوم 10×10', { weight: 2.9 }), AX('pg_beam', 'كمرة برجولة ألومنيوم 5×15', { weight: 3.1 }), AX('pg_louv', 'شريحة برجولة ألومنيوم 20 سم', { weight: 1.9 }), AX('pg_rafter', 'شريحة برجولة ثابتة 4×10', { weight: 1.2 }),
    AX('sc_frame', 'إطار ساتر 4×4', { weight: 0.9 }), AX('sc_louvz', 'شريحة ساتر Z', { weight: 0.7 }), AX('sc_louvo', 'شريحة ساتر بيضاوي', { weight: 0.8 }), AX('sc_slat', 'شريحة ديكور 2×6 (قواطيع)', { weight: 0.7 }),
    AX('ar_post', 'قائم درابزين ألومنيوم', { weight: 1.1 }), AX('ar_hand', 'هاندريل ألومنيوم', { weight: 1.0 }), AX('ar_brail', 'عارضة سفلية درابزين', { weight: 0.8 }), AX('ar_bal', 'سيخ درابزين ألومنيوم 2×2', { weight: 0.45 }), AX('ar_gch', 'مجرى زجاج درابزين', { weight: 0.7 }),
    AX('ap_frame', 'قطاع قاطوع مكاتب (حلق)', { weight: 0.9 }), AX('ap_mull', 'قائم قاطوع مكاتب', { weight: 1.0 }), AX('ap_door', 'قطاع ضلفة باب مكاتب', { weight: 1.2 }), AX('ap_bead', 'كلبس قاطوع', { weight: 0.2 }),
    M('gl_10s', { ind: 'alu', kind: 'sheet', name: 'زجاج سيكوريت 10 مم', w: 321, h: 225, price: 0, priceMode: 'm2', grain: false }),
    M('gl_dg24', { ind: 'alu', kind: 'sheet', name: 'زجاج دبل 24 مم (6+12+6)', w: 321, h: 225, price: 0, priceMode: 'm2', grain: false }),
    M('gl_lam', { ind: 'alu', kind: 'sheet', name: 'زجاج لامينيتد 5+5 (درابزين)', w: 321, h: 225, price: 0, priceMode: 'm2', grain: false }),
    AXA('cw_brk', 'كانة تثبيت قائم كرتن وول'), AXA('cw_tcon', 'وصلة عارضة كرتن وول'), AXA('cw_gask', 'جوان كرتن وول', { unit: 'متر' }), AXA('cw_ssil', 'سيليكون إنشائي', { unit: 'أنبوبة' }),
    AXA('cw_wsil', 'سيليكون عزل', { unit: 'أنبوبة' }), AXA('cw_vent', 'طقم فتحة قلاب مخفي (كرتن وول)', { unit: 'طقم' }), AXA('cw_block', 'مخدات زجاج'),
    AXA('pg_motor', 'موتور برجولة بيوكلايمتك + ريموت', { unit: 'طقم' }), AXA('pg_kit', 'إكسسوار شرايح متحركة (لكل شريحة)'), AXA('pg_gut', 'مزراب داخلي برجولة', { unit: 'متر' }), AXA('pg_poly', 'بولي كربونات 8 مم', { unit: 'م²' }),
    AXA('pg_plate', 'فلنشة عمود'), AXA('pg_led', 'شريط LED برجولة', { unit: 'متر' }), AXA('sc_clip', 'كلبس شريحة ساتر'), AXA('ar_brk', 'كانة / فلنشة قائم درابزين'), AXA('ar_cap', 'طبة'), AXA('ar_gask', 'كاوتش زجاج درابزين', { unit: 'متر' }),
    AXA('ap_hinge', 'مفصلة باب مكاتب'), AXA('ap_lock', 'كالون باب مكاتب'), AXA('ap_handle', 'مقبض باب مكاتب', { unit: 'طقم' }), AXA('ap_blind', 'ستارة داخل الدبل (بلايند)', { unit: 'م²' }), AXA('ap_perf', 'بانوه ألومنيوم مخرم', { unit: 'م²' }),
    AXA('ax_anchor', 'مسامير وخوابير تثبيت')
  );
  const asm = (type, desc) => ({ type, brand: 'سيستم قياسي', verified: false, desc: desc + ' القطاعات بأسماء عامة — غيّر الخامات لقطاعات الشركة اللي بتشتغل بيها من المخزن.' });
  const AGL = { k: 'GT', label: 'الزجاج', t: 'choice', def: 1, ch: [[1, 'دبل 24 مم'], [2, 'سيكوريت 10 مم'], [3, 'عادي 6 مم']] };
  const aglass = (name, qty, w, h) => [['gl_dg24', 1], ['gl_10s', 2], ['gl_6f', 3]].map(([m, k]) => ({ name, mat: m, qty: '(' + qty + ')*(GT==' + k + ')', w, h, group: 'glass' }));
  TEMPLATES.push(
    T('smx_cwall', {
      ind: 'alu', name: 'Curtain Wall • واجهة كرتن وول', icon: '🏢',
      smart: asm('cwall', 'واجهة كرتن وول ستيك: قوائم وعوارض، والزجاج بيتقسم أعمدة وصفوف، بريشر وغطا ظاهر أو سيليكون إنشائي، وفتحات قلاب مخفية.'),
      inputs: [{ k: 'W', label: 'عرض الواجهة', def: 600 }, { k: 'H', label: 'ارتفاع الواجهة', def: 400 }, { k: 'C', label: 'عدد الأعمدة', def: 4 }, { k: 'R', label: 'عدد الصفوف', def: 2 },
        { k: 'SYS', label: 'السيستم', t: 'choice', def: 1, ch: [[1, 'ستيك ظاهر (بريشر + غطا)'], [2, 'ستراكشر (سيليكون من بره)']] }, AGL, { k: 'NV', label: 'عدد فتحات القلاب', def: 0 },
        { k: 'MW', label: 'عرض وش القائم (سم)', def: 5, adv: true }, { k: 'GB', label: 'دخول الزجاج على القائم من كل ناحية (سم)', def: 1.5, adv: true }],
      derived: [{ k: 'MX', f: 'round((W-(C+1)*MW)/C,1)' }, { k: 'MY', f: 'round((H-(R+1)*MW)/R,1)' }],
      parts: [{ name: 'قائم', mat: 'cw_mull', qty: 'C+1', len: 'H', angle: '90°', group: 'frame' }, { name: 'عارضة', mat: 'cw_trans', qty: '(R+1)*C', len: 'MX', angle: '90°', group: 'frame' },
        { name: 'بريشر قائم', mat: 'cw_press', qty: '(SYS==1)*(C+1)', len: 'H', angle: '90°', group: 'bead' }, { name: 'بريشر عارضة', mat: 'cw_press', qty: '(SYS==1)*(R+1)*C', len: 'MX', angle: '90°', group: 'bead' },
        { name: 'غطا قائم', mat: 'cw_cap', qty: '(SYS==1)*(C+1)', len: 'H', angle: '90°', group: 'bead' }, { name: 'غطا عارضة', mat: 'cw_cap', qty: '(SYS==1)*(R+1)*C', len: 'MX', angle: '90°', group: 'bead' }]
        .concat(aglass('لوح الواجهة', 'C*R', 'MX+2*GB', 'MY+2*GB')),
      accs: [{ mat: 'cw_brk', qty: '(C+1)*(ceil(H/350)+1)' }, { mat: 'cw_tcon', qty: '2*(R+1)*C' }, { mat: 'cw_gask', qty: 'round(4*C*R*(MX+MY)/100,1)' }, { mat: 'cw_block', qty: '2*C*R' },
        { mat: 'cw_ssil', qty: '(SYS==2)*round(2*C*R*(MX+MY)/500+0.49,0)' }, { mat: 'cw_wsil', qty: 'round(2*(W+H)/600+0.49,0)' }, { mat: 'cw_vent', qty: 'NV' }, { mat: 'ax_anchor', qty: '(C+1)*(ceil(H/350)+1)*2' }],
      labor: 'A*450'
    }),
    T('smx_pergola', {
      ind: 'alu', name: 'Aluminium Pergola • برجولة ألومنيوم', icon: '⛱️',
      smart: asm('apergola', 'برجولة ألومنيوم: شرائح ثابتة أو بيوكلايمتك متحركة بموتور أو سقف بولي كربونات، بأعمدة وكمرات ومزراب داخلي وLED.'),
      inputs: [{ k: 'W', label: 'العرض', def: 400 }, { k: 'H', label: 'الارتفاع', def: 260 }, { k: 'D', label: 'العمق', def: 300 },
        { k: 'TY', label: 'السقف', t: 'choice', def: 2, ch: [[1, 'شرائح ثابتة'], [2, 'شرائح متحركة بموتور (بيوكلايمتك)'], [3, 'بولي كربونات']] },
        { k: 'WALL', label: 'جنب منها على الحيطة', t: 'bool', def: 0 }, { k: 'LED', label: 'إضاءة LED', t: 'bool', def: 1 }, { k: 'LS', label: 'المسافة بين الشرائح الثابتة', def: 15 }],
      derived: [{ k: 'NP', f: 'if(WALL,2,4)+(W>450)*if(WALL,1,2)' }, { k: 'NL', f: 'if(TY==2,ceil(W/19),if(TY==1,ceil(W/max(LS,8)),ceil(W/80)))' }],
      parts: [{ name: 'عمود', mat: 'pg_post', qty: 'NP', len: 'H', angle: '90°', group: 'frame' }, { name: 'كمرة عرض', mat: 'pg_beam', qty: '2-WALL', len: 'W', angle: '45°', group: 'frame' },
        { name: 'كمرة عمق', mat: 'pg_beam', qty: '2', len: 'D', angle: '45°', group: 'frame' }, { name: 'شريحة متحركة', mat: 'pg_louv', qty: '(TY==2)*NL', len: 'D-12', angle: '90°', group: 'sash' },
        { name: 'شريحة ثابتة', mat: 'pg_rafter', qty: '(TY==1)*NL+(TY==3)*NL', len: 'D-12', angle: '90°', group: 'sash' }],
      accs: [{ mat: 'pg_motor', qty: '(TY==2)' }, { mat: 'pg_kit', qty: '(TY==2)*NL' }, { mat: 'pg_gut', qty: 'round(2*(W+D)/100,1)' }, { mat: 'pg_poly', qty: '(TY==3)*round(W*D/10000*1.05,1)' },
        { mat: 'pg_plate', qty: 'NP' }, { mat: 'pg_led', qty: 'LED*round(2*(W+D)/100,1)' }, { mat: 'ax_anchor', qty: 'NP*4+WALL*6' }],
      labor: 'W*D/10000*600'
    }),
    T('smx_screen', {
      ind: 'alu', name: 'Louver Screen • ساتر شرائح ألومنيوم', icon: '🟫',
      smart: asm('ascreen', 'ساتر أو شيش ثابت ألومنيوم: شرائح Z أو بيضاوي أو شرائح ديكور بفواصل، أفقي أو رأسي، في إطار.'),
      inputs: [{ k: 'W', label: 'العرض', def: 200 }, { k: 'H', label: 'الارتفاع', def: 200 },
        { k: 'LT', label: 'الشريحة', t: 'choice', def: 1, ch: [[1, 'شريحة Z'], [2, 'شريحة بيضاوي'], [3, 'شريحة ديكور 2×6 بفواصل']] },
        { k: 'OR', label: 'الاتجاه', t: 'choice', def: 1, ch: [[1, 'أفقي'], [2, 'رأسي']] }, { k: 'S', label: 'المسافة بين الشرائح', def: 8 }, { k: 'FR', label: 'إطار', t: 'bool', def: 1 }],
      derived: [{ k: 'FW', f: 'FR*4' }, { k: 'NL', f: 'max(1,ceil((if(OR==1,H,W)-2*FW)/max(S,2)))' }, { k: 'LL', f: 'round(if(OR==1,W,H)-2*FW,1)' }, { k: 'NM', f: 'ceil(LL/150)-1' }],
      parts: [{ name: 'إطار عرضي', mat: 'sc_frame', qty: '2*FR', len: 'W', angle: '45°', group: 'frame' }, { name: 'إطار رأسي', mat: 'sc_frame', qty: '2*FR', len: 'H', angle: '45°', group: 'frame' },
        { name: 'قائم تقوية', mat: 'sc_frame', qty: 'NM', len: 'if(OR==1,H,W)-2*FW', angle: '90°', group: 'frame' },
        { name: 'شريحة', mat: 'sc_louvz', qty: '(LT==1)*NL', len: 'LL', angle: '90°', group: 'sash' }, { name: 'شريحة', mat: 'sc_louvo', qty: '(LT==2)*NL', len: 'LL', angle: '90°', group: 'sash' },
        { name: 'شريحة', mat: 'sc_slat', qty: '(LT==3)*NL', len: 'LL', angle: '90°', group: 'sash' }],
      accs: [{ mat: 'sc_clip', qty: '2*NL*(NM+1)' }, { mat: 'alu_corner', qty: '4*FR' }, { mat: 'ax_anchor', qty: 'round((W+H)/50+0.49,0)' }],
      labor: 'A*250'
    }),
    T('smx_rail', {
      ind: 'alu', name: 'Aluminium Railing • درابزين ألوميتال', icon: '🛤️',
      smart: asm('arail', 'درابزين ألوميتال: قوائم وهاندريل وعارضة سفلية، وحشو أسياخ ألومنيوم أو زجاج لامينيتد أو بانوه مخرم.'),
      inputs: [{ k: 'W', label: 'طول الدرابزين', def: 400 }, { k: 'H', label: 'الارتفاع', def: 100 }, { k: 'PS', label: 'المسافة بين القوائم', def: 120 },
        { k: 'INF', label: 'الحشو', t: 'choice', def: 1, ch: [[1, 'أسياخ ألومنيوم'], [2, 'زجاج لامينيتد'], [3, 'بانوه ألومنيوم مخرم']] }, { k: 'S', label: 'المسافة بين الأسياخ', def: 11 }],
      derived: [{ k: 'NP', f: 'ceil(W/max(PS,30))+1' }, { k: 'NSG', f: 'ceil(W/590)' }, { k: 'SL', f: 'round(W/NSG,1)' }, { k: 'BW', f: 'round(W/(NP-1)-6,1)' }, { k: 'NB', f: '(INF==1)*max(0,ceil(W/S)-NP)' }],
      parts: [{ name: 'قائم', mat: 'ar_post', qty: 'NP', len: 'H', angle: '90°', group: 'frame' }, { name: 'هاندريل', mat: 'ar_hand', qty: 'NSG', len: 'SL', angle: '90°', group: 'frame' },
        { name: 'عارضة سفلية', mat: 'ar_brail', qty: 'NSG', len: 'SL', angle: '90°', group: 'frame' }, { name: 'سيخ', mat: 'ar_bal', qty: 'NB', len: 'H-18', angle: '90°', group: 'sash' },
        { name: 'مجرى زجاج', mat: 'ar_gch', qty: '(INF==2)*2*NSG', len: 'SL', angle: '90°', group: 'bead' }, { name: 'زجاج الدرابزين', mat: 'gl_lam', qty: '(INF==2)*(NP-1)', w: 'BW', h: 'H-16', group: 'glass' }],
      accs: [{ mat: 'ar_brk', qty: 'NP' }, { mat: 'ar_cap', qty: '2' }, { mat: 'ar_gask', qty: '(INF==2)*round(4*W/100,1)' }, { mat: 'ap_perf', qty: '(INF==3)*round(W*(H-18)/10000,2)' }, { mat: 'ax_anchor', qty: 'NP*4' }],
      labor: 'W/100*400'
    }),
    T('smx_part', {
      ind: 'alu', name: 'Office Partition • قاطوع مكاتب ألوميتال', icon: '🏢',
      smart: asm('apart', 'قاطوع مكاتب ألوميتال بزجاج سنجل أو دبل بستارة جوه، وباب ألوميتال لو حبيت.'),
      inputs: [{ k: 'W', label: 'عرض القاطوع', def: 400 }, { k: 'H', label: 'ارتفاع القاطوع', def: 280 },
        { k: 'NS', label: 'عدد الألواح', def: 4 }, { k: 'DR', label: 'باب', t: 'bool', def: 1 }, { k: 'DW', label: 'عرض الباب', def: 90 }, { k: 'DH', label: 'ارتفاع الباب', def: 215 },
        { k: 'GL2', label: 'الزجاج', t: 'choice', def: 1, ch: [[1, 'سنجل 6 مم'], [2, 'دبل بستارة جوه']] }, { k: 'TR', label: 'عارضة أفقية في النص', t: 'bool', def: 0 }, { k: 'FW', label: 'عرض وش القطاع (سم)', def: 4.5, adv: true }],
      derived: [{ k: 'DO', f: 'DR*DW' }, { k: 'PW', f: 'round((W-DO-(NS+1)*FW)/NS,1)' }, { k: 'PH', f: 'round(H-2*FW,1)' }, { k: 'LW', f: 'round(DW-2*FW-0.6,1)' }, { k: 'LH', f: 'round(DH-FW-1,1)' }, { k: 'TH', f: 'round(H-DH-2*FW,1)' }],
      parts: [{ name: 'حلق فوق وتحت', mat: 'ap_frame', qty: '2', len: 'W', angle: '90°', group: 'frame' }, { name: 'حلق جناب', mat: 'ap_frame', qty: '2', len: 'H', angle: '90°', group: 'frame' },
        { name: 'قائم', mat: 'ap_mull', qty: 'NS-1+DR*2', len: 'PH', angle: '90°', group: 'frame' }, { name: 'عارضة', mat: 'ap_mull', qty: 'TR*NS+DR', len: 'if(TR,PW,DW-2*FW)', angle: '90°', group: 'frame' },
        { name: 'ضلفة باب رأسي', mat: 'ap_door', qty: '2*DR', len: 'LH', angle: '45°', group: 'sash' }, { name: 'ضلفة باب عرضي', mat: 'ap_door', qty: '2*DR', len: 'LW', angle: '45°', group: 'sash' },
        { name: 'كلبس', mat: 'ap_bead', qty: '4*NS', len: 'round((PW+PH)/2,1)', angle: '90°', group: 'bead' },
        { name: 'زجاج القاطوع', mat: 'gl_6f', qty: '(GL2==1)*NS*(1+TR)', w: 'PW-0.6', h: 'round((PH-TR*FW)/(1+TR)-0.6,1)', group: 'glass' }, { name: 'زجاج القاطوع (دبل)', mat: 'gl_dg24', qty: '(GL2==2)*NS*(1+TR)', w: 'PW-0.6', h: 'round((PH-TR*FW)/(1+TR)-0.6,1)', group: 'glass' },
        { name: 'زجاج الباب', mat: 'gl_6f', qty: 'DR', w: 'LW-10', h: 'LH-10', group: 'glass' }, { name: 'زجاج فوق الباب', mat: 'gl_6f', qty: 'DR*(TH>5)', w: 'DW-2*FW-0.6', h: 'TH-0.6', group: 'glass' }],
      accs: [{ mat: 'ap_hinge', qty: 'DR*3' }, { mat: 'ap_lock', qty: 'DR' }, { mat: 'ap_handle', qty: 'DR' }, { mat: 'ap_blind', qty: '(GL2==2)*round(NS*PW*PH/10000,2)' }, { mat: 'alu_rubber', qty: 'round(2*NS*(PW+PH)/100,1)' }, { mat: 'ax_anchor', qty: 'round((W+H)/40+0.49,0)' }],
      labor: 'A*300'
    })
  );
  // split members longer than the bar
  TEMPLATES.filter(t => /^smx_(cwall|pergola|screen|rail|part)$/.test(t.id)).forEach(t => { t.parts = t.parts.map(p => { if (p.len === undefined) return p; const n = 'ceil((' + p.len + ')/580)'; return Object.assign({}, p, { qty: '(' + p.qty + ')*' + n, len: 'round((' + p.len + ')/' + n + ',1)' }); }); });
  // ======================= زجاج وسيكوريت ومرايات =======================
  // Clearances used by glass fitters (all editable per job under «📏 الخلوصات»):
  // frameless door: 3 mm each side and on top, 8–10 mm under the door for the floor spring;
  // shower: 3–5 mm between glass and wall / between door and fixed panel, ~10 mm under the door for the sweep.
  const GL_COL = [['cl', 'شفاف'], ['fr', 'ساندبلاست (فاميه)'], ['br', 'عسلي (برونز)'], ['gr', 'فيميه (رمادي)'], ['xc', 'اكسترا كلير']];
  const GS = (id, name) => M(id, { ind: 'glass', kind: 'sheet', name, w: 321, h: 225, price: 0, priceMode: 'm2', grain: false });
  const GA = (id, name, o) => M(id, Object.assign({ ind: 'glass', kind: 'acc', name, unit: 'قطعة', price: 0 }, o || {}));
  [6, 8, 10, 12].forEach(t => GL_COL.forEach(c => MATERIALS.push(GS('gs_' + t + '_' + c[0], 'سيكوريت ' + t + ' مم — ' + c[1]))));
  MATERIALS.push(GS('gs_l55', 'سيكوريت لامينيتد 5+5 (مزدوج)'), GS('gs_l66', 'سيكوريت لامينيتد 6+6 (مزدوج)'), GS('gs_l88', 'سيكوريت لامينيتد 8+8 (مزدوج)'));
  [3, 4, 5, 6, 8, 10, 12].forEach(t => GL_COL.forEach(c => MATERIALS.push(GS('gf_' + t + '_' + c[0], 'زجاج عادي ' + t + ' مم — ' + c[1]))));
  MATERIALS.push(GS('gf_6_gn', 'زجاج عادي 6 مم — أخضر'), GS('gf_6_bl', 'زجاج عادي 6 مم — أزرق'), GS('gf_6_rf', 'زجاج عاكس 6 مم (ريفلكتيف)'), GS('gf_4_pt', 'زجاج مشجر 4 مم'));
  const MR_COL = [['si', 'فضي'], ['br', 'برونز'], ['gr', 'رمادي (فيميه)'], ['an', 'أنتيك']];
  [4, 5].forEach(t => MR_COL.forEach(c => MATERIALS.push(GS('mr_' + t + '_' + c[0], 'مراية ' + t + ' مم — ' + c[1]))));
  MATERIALS.push(
    GA('ge_polish', 'تجليخ وتلميع حرف', { unit: 'متر' }), GA('ge_bevel', 'شطف بيزوه 1 سم', { unit: 'متر' }), GA('ge_bevelw', 'شطف بيزوه عريض 2.5 سم', { unit: 'متر' }),
    GA('ge_hole', 'خرم في الزجاج'), GA('ge_cut', 'تفريغ (نقر) لمكان الإكسسوار'), GA('ge_sand', 'رسم / شريط ساندبلاست', { unit: 'م²' }),
    GA('ga_sil', 'سيليكون شفاف', { unit: 'أنبوبة' }), GA('ga_anchor', 'خوابير ومسامير', { unit: 'علبة' }), GA('ga_block', 'كوالين ومخدات زجاج'),
    GA('ga_uch', 'مجرى U ألومنيوم للزجاج', { unit: 'متر' }), GA('ga_gask', 'جوان (كاوتش) زجاج', { unit: 'متر' }),
    GA('ga_sweep', 'جوان أرضي باب شاور', { unit: 'متر' }), GA('ga_sseal', 'جوان جانبي باب شاور', { unit: 'متر' }), GA('ga_mseal', 'جوان مغناطيس', { unit: 'متر' }),
    GA('ga_glue', 'غراء مرايات', { unit: 'أنبوبة' }), GA('ga_mclip', 'كلبس مراية'), GA('ga_mscrew', 'مسمار مراية بطاسة ديكور'),
    GA('ga_led', 'شريط LED', { unit: 'متر' }), GA('ga_drv', 'محول LED'), GA('ga_touch', 'سويتش تاتش للمراية'),
    GA('ga_bracket', 'حامل رف زجاج (بيليكان)'), GA('ga_nclip', 'كلبس رف نيش'), GA('ga_shrail', 'مجرى رف زجاج مخفي', { unit: 'متر' }),
    GA('ga_chinge', 'مفصلة ضلفة دولاب زجاج'), GA('ga_knob', 'زرار / مقبض ضلفة زجاج'), GA('ga_ctrack', 'مجرى ضلف زجاج جرار (دولاب)', { unit: 'متر' }), GA('ga_bump', 'كاوتش تحت سطح الترابيزة'),
    GA('ga_rprof', 'بروفيل درابزين U أرضي', { unit: 'متر' }), GA('ga_wedge', 'كاوتش تثبيت الزجاج في البروفيل', { unit: 'متر' }),
    GA('ga_hrail', 'ماسورة هاندريل استانلس 2 بوصة', { unit: 'متر' }), GA('ga_hbr', 'كابولي هاندريل حيطة'), GA('ga_endcap', 'طبة نهاية ماسورة'),
    GA('ga_spacer', 'سباسر زجاج دبل (ألومنيوم)', { unit: 'متر' }), GA('ga_butyl', 'بيوتيل زجاج دبل', { unit: 'متر' }), GA('ga_pu', 'سيلانت زجاج دبل (بولي سلفايد)', { unit: 'متر' })
  );
  // hardware brands — only the hardware changes between brands; glass and the cutting rules stay the same
  const GL_BR = [
    ['dorma', 'دورما', 'dormakaba', 'DORMA', 'ألماني • بتش Universal • سوستة BTS', '#e2001a', '#8a0010', { spring: 'BTS 75V', pt10: 'PT 10', pt20: 'PT 20', pt30: 'PT 30', pt40: 'PT 40', us10: 'US 10' }],
    ['geze', 'جيز', 'GEZE', 'GEZE', 'ألماني • سوست أرضية TS 550', '#003b7a', '#00224a', { spring: 'TS 550' }],
    ['hafele', 'هافيلي', 'Häfele', 'HÄF', 'ألماني • إكسسوارات زجاج وشاور', '#c8102e', '#7a0a1c', {}],
    ['kinlong', 'كين لونج', 'Kin Long', 'KL', 'صيني فاخر • بتش وسوست ومفصلات شاور', '#00843d', '#004d24', {}],
    ['china', 'صيني / تركي اقتصادي', 'Economy', 'ECO', 'الإكسسوار الاقتصادي المنتشر في السوق', '#64748b', '#334155', {}]
  ];
  const GL_HW = [
    ['spring', 'سوستة أرضية'], ['fpiv', 'بنط أرضي حر (من غير سوستة)'], ['pt10', 'بتش سفلي'], ['pt20', 'بتش علوي'], ['pt30', 'بتش شراعة (فوق الباب)'], ['pt40', 'بتش ركنة L'],
    ['us10', 'بتش كالون أرضي'], ['strike', 'علبة ستريكر أرضي'], ['pivot', 'بنط علوي في السقف / الحلق'], ['pull', 'مقبض شد 60 سم (دبل)', 'طقم'], ['ladder', 'مقبض سلم 120 سم (دبل)', 'طقم'],
    ['dhw', 'مفصلة باب سيكوريت حيطة-زجاج'], ['gconn', 'وصلة زجاج-زجاج 180°'], ['wclamp', 'كلامب حيطة-زجاج'], ['finc', 'كلامب ريشة زجاج'],
    ['sp1', 'سبايدر دراع واحد'], ['sp2', 'سبايدر دراعين'], ['sp4', 'سبايدر 4 دراع'], ['routel', 'روتيل (مسمار سبايدر)'],
    ['shw', 'مفصلة شاور حيطة-زجاج'], ['shg180', 'مفصلة شاور زجاج-زجاج 180°'], ['shg90', 'مفصلة شاور زجاج-زجاج 90°'], ['scw', 'كلامب شاور حيطة-زجاج'], ['scg90', 'كلامب شاور زجاج-زجاج 90°'],
    ['sbar', 'دراع تثبيت شاور (حيطة-زجاج)'], ['shpull', 'مقبض شاور شد 30 سم', 'طقم'], ['sknob', 'زرار شاور (نوب)', 'طقم'], ['skit', 'طقم جرار شاور (ماسورة + عجل + ستوب)', 'طقم'], ['sguide', 'دليل أرضي باب جرار'],
    ['spig', 'سبيجوت درابزين استانلس'], ['stand', 'بوينت (ستاند أوف) درابزين']
  ];
  GL_BR.forEach(b => GL_HW.forEach(h => MATERIALS.push(GA('gh_' + b[0] + '_' + h[0], h[1] + ' — ' + b[1] + (b[7][h[0]] ? ' (' + b[7][h[0]] + ')' : ''), h[2] ? { unit: h[2] } : {}))));

  const GTq = (k, def, ch) => ({ k, label: 'سُمك الزجاج', t: 'choice', def, ch });
  const GT_DOOR = GTq('GT', 10, [[10, '10 مم'], [12, '12 مم']]), GT_FIX = GTq('GT', 10, [[8, '8 مم'], [10, '10 مم'], [12, '12 مم']]);
  const GT_SHW = GTq('GT', 8, [[6, '6 مم'], [8, '8 مم'], [10, '10 مم']]);
  const GT_RAIL = GTq('GT', 66, [[66, 'لامينيتد 6+6 (أأمن)'], [55, 'لامينيتد 5+5'], [88, 'لامينيتد 8+8'], [10, 'سيكوريت 10 مم'], [12, 'سيكوريت 12 مم']]);
  const GC_IN = { k: 'GC', label: 'لون الزجاج', t: 'choice', def: 1, ch: [[1, 'شفاف'], [2, 'ساندبلاست (فاميه)'], [3, 'عسلي (برونز)'], [4, 'فيميه (رمادي)'], [5, 'اكسترا كلير']] };
  const gap = (k, label, def) => ({ k, label, def, adv: true });
  // glass part rows for every thickness × colour (only the chosen one gets a quantity)
  function gParts(name, qty, w, h, o) {
    o = o || {}; const T = o.t || 'GT', C = o.c || 'GC', out = [];
    const ths = o.kind === 'f' ? [3, 4, 5, 6, 8, 10, 12] : [6, 8, 10, 12]; const pre = o.kind === 'f' ? 'gf_' : 'gs_';
    ths.forEach(t => GL_COL.forEach((c, i) => out.push({ name, mat: pre + t + '_' + c[0], qty: '(' + qty + ')*(' + T + '==' + t + ')*(' + C + '==' + (i + 1) + ')', w, h, group: 'glass' })));
    if (o.kind === 'f') [['gn', 6], ['bl', 7], ['rf', 8]].forEach(x => out.push({ name, mat: 'gf_6_' + x[0], qty: '(' + qty + ')*(' + C + '==' + x[1] + ')', w, h, group: 'glass' }));
    if (o.kind === 'f') out.push({ name, mat: 'gf_4_pt', qty: '(' + qty + ')*(' + C + '==9)', w, h, group: 'glass' });
    if (o.lam) [55, 66, 88].forEach(t => out.push({ name, mat: 'gs_l' + t, qty: '(' + qty + ')*(' + T + '==' + t + ')', w, h, group: 'glass' }));
    return out;
  }
  const edge = per => ({ mat: 'ge_polish', qty: 'round((' + per + ')/100,1)' });
  const sil = n => ({ mat: 'ga_sil', qty: String(n) });
  const DOOR_IN = [{ k: 'OPN', label: 'حركة الباب', t: 'choice', def: 1, ch: [[1, 'سوستة أرضية (بيقفل لوحده)'], [2, 'بنط أرضي حر']] },
    { k: 'LK', label: 'كالون أرضي', t: 'bool', def: 1 }, { k: 'HD', label: 'المقبض', t: 'choice', def: 1, ch: [[1, 'مقبض شد 60 سم'], [2, 'مقبض سلم 120 سم'], [0, 'من غير']] }];
  const DOOR_GAPS = [gap('SG', 'خلوص جنب الباب (سم)', 0.3), gap('TG', 'خلوص فوق الباب (سم)', 0.3), gap('BG', 'خلوص تحت الباب (سم)', 1), gap('MG', 'خلوص بين الضلفتين (سم)', 0.3)];
  // door hardware for ND leaves (ND may be a formula); tr = has transom; piv = top pivot when no transom
  const doorHW = (h, nd, tr) => [
    { mat: h + 'spring', qty: '(' + nd + ')*(OPN==1)' }, { mat: h + 'fpiv', qty: '(' + nd + ')*(OPN==2)' }, { mat: h + 'pt10', qty: nd }, { mat: h + 'pt20', qty: nd },
    { mat: h + 'pt30', qty: '(' + nd + ')*(' + tr + ')' }, { mat: h + 'pivot', qty: '(' + nd + ')*(1-(' + tr + '))' },
    { mat: h + 'us10', qty: '(' + nd + ')*LK' }, { mat: h + 'strike', qty: '(' + nd + ')*LK' },
    { mat: h + 'pull', qty: '(' + nd + ')*(HD==1)' }, { mat: h + 'ladder', qty: '(' + nd + ')*(HD==2)' }];
  const doorWork = (nd, tr) => [{ mat: 'ge_cut', qty: '(' + nd + ')*(2+LK+(' + tr + '))' }, { mat: 'ge_hole', qty: '(' + nd + ')*2*(HD>0)' }];

  function glassSystems(b) {
    const [id, bn, en, mark, ser] = b; const p = 'g' + id; const h = 'gh_' + id + '_';
    const sm = (type, desc) => ({ type, brandId: id, brand: bn, series: ser, verified: false, desc: desc + ' الخلوصات في «📏 مقاسات القطاع» هي المتعارف عليها — عدّلها لو شغلك مختلف، وبتتحفظ للشغلانة.' });
    const out = [];
    // ---------- أبواب سيكوريت ----------
    out.push(T(p + '_door', {
      ind: 'glass', name: 'Frameless Door • باب سيكوريت', icon: '🚪',
      smart: sm('gdoor', 'باب سيكوريت ضلفة أو ضلفتين ببتش وسوستة أرضية، بنط في السقف أو شراعة زجاج فوقه.'),
      inputs: [{ k: 'W', label: 'عرض الفتحة', def: 100 }, { k: 'H', label: 'ارتفاع الفتحة (للسقف / الحلق)', def: 240 },
        { k: 'N', label: 'عدد الضلف', t: 'choice', def: 1, ch: [[1, 'ضلفة'], [2, 'ضلفتين']] },
        { k: 'TOP', label: 'فوق الباب', t: 'choice', def: 2, ch: [[1, 'بنط علوي في السقف / الحلق'], [2, 'شراعة زجاج ثابتة']] },
        { k: 'DH', label: 'ارتفاع الباب (لو فيه شراعة)', def: 220 }].concat(DOOR_IN, [GT_DOOR, GC_IN], DOOR_GAPS, [gap('UB', 'دخول الشراعة في مجرى U (سم)', 1)]),
      derived: [{ k: 'TR', f: '(TOP==2)*(H-DH>5)' }, { k: 'DHH', f: 'if(TR,DH,H)' }, { k: 'LW', f: 'round((W-2*SG-(N-1)*MG)/N,1)' }, { k: 'LH', f: 'round(DHH-BG-TG,1)' }, { k: 'TH', f: 'round(H-DHH+UB,1)' }],
      parts: gParts('ضلفة الباب', 'N', 'LW', 'LH').concat(gParts('شراعة ثابتة فوق الباب', 'TR', 'W-2*SG', 'TH')),
      accs: doorHW(h, 'N', 'TR').concat(doorWork('N', 'TR'), [{ mat: 'ga_uch', qty: 'TR*round(W/100,1)' }, edge('N*2*(LW+LH)+TR*2*(W+TH)'), sil('1+TR'), { mat: 'ga_anchor', qty: '1' }]),
      labor: 'A*300'
    }));
    // ---------- واجهات ----------
    out.push(T(p + '_front', {
      ind: 'glass', name: 'Shop Front • واجهة سيكوريت', icon: '🏬',
      smart: sm('gfront', 'واجهة محل: ألواح ثابتة + باب ضلفة أو ضلفتين + شراعة فوق الباب، بمجرى U أو كلامبات، وريش تدعيم للواجهات العالية.'),
      inputs: [{ k: 'W', label: 'عرض الواجهة كلها', def: 400 }, { k: 'H', label: 'ارتفاع الواجهة', def: 300 },
        { k: 'ND', label: 'الباب', t: 'choice', def: 2, ch: [[0, 'من غير باب'], [1, 'باب ضلفة'], [2, 'باب ضلفتين']] },
        { k: 'DW', label: 'عرض فتحة الباب', def: 160 }, { k: 'DH', label: 'ارتفاع الباب', def: 230 },
        { k: 'NS', label: 'عدد الألواح الثابتة', t: 'choice', def: 2, ch: [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5'], [6, '6']] },
        { k: 'FIX', label: 'تثبيت الثابت', t: 'choice', def: 1, ch: [[1, 'مجرى U فوق وتحت'], [2, 'مجرى U تحت + كلامب فوق'], [3, 'كلامبات بس']] },
        { k: 'FIN', label: 'ريش زجاج تدعيم (للواجهات العالية)', t: 'bool', def: 0 }, { k: 'FD', label: 'عمق الريشة', def: 30 }].concat(DOOR_IN, [GT_FIX, GC_IN], DOOR_GAPS,
        [gap('JG', 'فاصل بين الألواح (سم)', 0.3), gap('UL', 'خصم ارتفاع الثابت (سم)', 0.6)]),
      derived: [{ k: 'DO', f: '(ND>0)*DW' }, { k: 'PW', f: 'round((W-DO-NS*JG)/NS,1)' }, { k: 'PH', f: 'round(H-UL,1)' },
        { k: 'TR', f: '(ND>0)*(H-DH>5)' }, { k: 'LW', f: 'round((DO-2*SG-(ND-1)*MG)/max(ND,1),1)' }, { k: 'LH', f: 'round(min(DH,H)-BG-TG,1)' }, { k: 'TW', f: 'round(DO-2*JG,1)' }, { k: 'TH', f: 'round(H-DH-UL/2,1)' }],
      parts: gParts('لوح ثابت', 'NS', 'PW', 'PH').concat(gParts('ضلفة الباب', 'ND', 'LW', 'LH'), gParts('شراعة فوق الباب', 'TR', 'TW', 'TH'), gParts('ريشة تدعيم', 'FIN*NS', 'FD', 'PH')),
      accs: doorHW(h, 'ND', 'TR').concat(doorWork('ND', 'TR'), [{ mat: h + 'pt40', qty: 'TR*2' },
        { mat: 'ga_uch', qty: 'round((if(FIX==1,2,if(FIX==2,1,0))*(W-DO)+TR*(FIX<3)*DO)/100,1)' }, { mat: h + 'wclamp', qty: 'NS*if(FIX==2,2,if(FIX==3,4,0))' },
        { mat: h + 'gconn', qty: '(FIX==3)*2*(NS-1)' }, { mat: h + 'finc', qty: 'FIN*NS*3' }, { mat: 'ge_cut', qty: 'TR*2' },
        edge('NS*2*(PW+PH)+ND*2*(LW+LH)+TR*2*(TW+TH)+FIN*NS*2*(FD+PH)'), sil('round(H*(NS+1)/300+0.49,0)+1'), { mat: 'ga_block', qty: 'NS*2' }, { mat: 'ga_anchor', qty: 'round(W/200+0.49,0)' }]),
      labor: 'A*250'
    }));
    out.push(T(p + '_spider', {
      ind: 'glass', name: 'Spider Wall • واجهة سبايدر', icon: '🕸️',
      smart: sm('gfront', 'واجهة زجاج كاملة على سبايدر: الألواح بتتقسم أعمدة وصفوف، والبرنامج بيحسب السبايدر (1 و2 و4 دراع) والروتيل والخروم.'),
      inputs: [{ k: 'W', label: 'عرض الواجهة', def: 600 }, { k: 'H', label: 'ارتفاع الواجهة', def: 400 },
        { k: 'C', label: 'عدد الأعمدة (الألواح في العرض)', def: 4 }, { k: 'R', label: 'عدد الصفوف (الألواح في الارتفاع)', def: 2 },
        { k: 'FIN', label: 'ريش زجاج خلف الفواصل', t: 'bool', def: 0 }, { k: 'FD', label: 'عمق الريشة', def: 30 },
        GTq('GT', 12, [[10, '10 مم'], [12, '12 مم']]), GC_IN, gap('JG', 'فاصل السيليكون بين الألواح (سم)', 1)],
      derived: [{ k: 'PW', f: 'round((W-(C-1)*JG)/C,1)' }, { k: 'PH', f: 'round((H-(R-1)*JG)/R,1)' }, { k: 'NE', f: '2*(C-1)+2*(R-1)' }, { k: 'NI', f: '(C-1)*(R-1)' }],
      parts: gParts('لوح سبايدر', 'C*R', 'PW', 'PH').concat(gParts('ريشة تدعيم', 'FIN*(C-1)', 'FD', 'H')),
      accs: [{ mat: h + 'sp1', qty: '4' }, { mat: h + 'sp2', qty: 'NE' }, { mat: h + 'sp4', qty: 'NI' }, { mat: h + 'routel', qty: '4*C*R' }, { mat: 'ge_hole', qty: '4*C*R' },
        { mat: h + 'finc', qty: 'FIN*(C-1)*(R+1)' }, edge('C*R*2*(PW+PH)+FIN*(C-1)*2*(FD+H)'), sil('round(((C-1)*H+(R-1)*W+2*(W+H))/600+0.49,0)'), { mat: 'ga_anchor', qty: 'round((C+1)*(R+1)/4+0.49,0)' }],
      labor: 'A*400'
    }));
    // ---------- فواصل مكاتب ----------
    out.push(T(p + '_part', {
      ind: 'glass', name: 'Office Partition • فاصل مكتب', icon: '🏢',
      smart: sm('gpart', 'فاصل زجاج للمكاتب والعيادات: ألواح ثابتة في مجرى U + باب ببتش وسوستة أو بمفصلات (من غير حفر أرض)، وشريط ساندبلاست للخصوصية.'),
      inputs: [{ k: 'W', label: 'عرض الفاصل كله', def: 400 }, { k: 'H', label: 'ارتفاع الفاصل (للسقف)', def: 280 },
        { k: 'ND', label: 'الباب', t: 'choice', def: 1, ch: [[0, 'من غير باب'], [1, 'باب ضلفة'], [2, 'باب ضلفتين']] },
        { k: 'DW', label: 'عرض فتحة الباب', def: 90 }, { k: 'DH', label: 'ارتفاع الباب', def: 220 },
        { k: 'DT', label: 'نوع الباب', t: 'choice', def: 1, ch: [[1, 'بتش + سوستة أرضية'], [2, 'مفصلات حيطة-زجاج']] },
        { k: 'NS', label: 'عدد الألواح الثابتة', t: 'choice', def: 3, ch: [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5'], [6, '6'], [8, '8']] },
        { k: 'FIX', label: 'تثبيت الثابت', t: 'choice', def: 1, ch: [[1, 'مجرى U فوق وتحت'], [2, 'مجرى U تحت + كلامب فوق']] },
        { k: 'SB', label: 'شريط ساندبلاست للخصوصية', t: 'bool', def: 1 }, { k: 'SBH', label: 'عرض شريط الساندبلاست', def: 30 }].concat(DOOR_IN, [GT_FIX, GC_IN], DOOR_GAPS,
        [gap('JG', 'فاصل بين الألواح (سم)', 0.3), gap('UL', 'خصم ارتفاع الثابت (سم)', 0.6)]),
      derived: [{ k: 'DO', f: '(ND>0)*DW' }, { k: 'PW', f: 'round((W-DO-NS*JG)/NS,1)' }, { k: 'PH', f: 'round(H-UL,1)' }, { k: 'TR', f: '(ND>0)*(H-DH>5)' },
        { k: 'LW', f: 'round((DO-2*SG-(ND-1)*MG)/max(ND,1),1)' }, { k: 'LH', f: 'round(min(DH,H)-BG-TG,1)' }, { k: 'TW', f: 'round(DO-2*JG,1)' }, { k: 'TH', f: 'round(H-DH-UL/2,1)' },
        { k: 'PD', f: '(DT==1)*ND' }, { k: 'HN', f: '(DT==2)*ND*if(LH>200,3,2)' }],
      parts: gParts('لوح ثابت', 'NS', 'PW', 'PH').concat(gParts('ضلفة الباب', 'ND', 'LW', 'LH'), gParts('شراعة فوق الباب', 'TR', 'TW', 'TH')),
      accs: doorHW(h, 'PD', 'TR').concat([{ mat: h + 'dhw', qty: 'HN' }, { mat: h + 'pt40', qty: 'TR*(DT==1)*2' }, { mat: h + 'gconn', qty: 'TR*(DT==2)*2' },
        { mat: 'ge_cut', qty: 'PD*(2+LK+TR)+TR*2+HN' }, { mat: 'ge_hole', qty: 'ND*2*(HD>0)' },
        { mat: 'ga_uch', qty: 'round((if(FIX==1,2,1)*(W-DO)+TR*DO)/100,1)' }, { mat: h + 'wclamp', qty: '(FIX==2)*NS*2' },
        { mat: 'ge_sand', qty: 'round(SB*(W-DO+ND*DO)*SBH/10000,2)' }, edge('NS*2*(PW+PH)+ND*2*(LW+LH)+TR*2*(TW+TH)'), sil('round(H*(NS+1)/300+0.49,0)'), { mat: 'ga_block', qty: 'NS*2' }, { mat: 'ga_anchor', qty: 'round(W/200+0.49,0)' }]),
      labor: 'A*220'
    }));
    // ---------- درابزين ----------
    const RAIL_IN = [{ k: 'FX', label: 'تثبيت الزجاج', t: 'choice', def: 1, ch: [[1, 'سبيجوت أرضي'], [2, 'بروفيل U أرضي'], [3, 'بوينت جانبي (على حرف البلاطة)']] },
      { k: 'MPW', label: 'أقصى عرض للوح', def: 120 },
      { k: 'HR', label: 'الهاندريل', t: 'choice', def: 1, ch: [[1, 'ماسورة استانلس فوق الزجاج'], [2, 'هاندريل على الحيطة'], [0, 'من غير']] }, GT_RAIL, GC_IN,
      gap('RG', 'الفاصل بين الألواح (سم)', 2), gap('SPH', 'الفراغ تحت الزجاج مع السبيجوت (سم)', 10), gap('OV', 'نزول الزجاج تحت البلاطة مع البوينت (سم)', 12)];
    const railHW = (len, np) => [{ mat: h + 'spig', qty: '(FX==1)*(' + np + ')*if(PWd>100,3,2)' }, { mat: 'ga_rprof', qty: '(FX==2)*round(' + len + '/100,1)' }, { mat: 'ga_wedge', qty: '(FX==2)*round(2*' + len + '/100,1)' },
      { mat: h + 'stand', qty: '(FX==3)*(' + np + ')*4' }, { mat: 'ge_hole', qty: '(FX==3)*(' + np + ')*4' },
      { mat: 'ga_hrail', qty: '(HR>0)*round(' + len + '/100,1)' }, { mat: 'ga_endcap', qty: '(HR>0)*2' }, { mat: 'ga_hbr', qty: '(HR==2)*(round(' + len + '/100+0.49,0)+1)' }, { mat: 'ga_anchor', qty: 'round(' + len + '/300+0.49,0)' }];
    out.push(T(p + '_rail', {
      ind: 'glass', name: 'Glass Railing • درابزين بلكونة', icon: '🧱',
      smart: sm('grail', 'درابزين زجاج مستقيم للبلكونات والأسطح والميزانين: سبيجوت أو بروفيل U أو بوينت جانبي، والألواح بتتقسم أوتوماتيك على الطول.'),
      inputs: [{ k: 'W', label: 'طول الدرابزين', def: 400 }, { k: 'H', label: 'ارتفاع الدرابزين من الأرض', def: 110 }].concat(RAIL_IN),
      derived: [{ k: 'NP', f: 'max(1,ceil(W/max(MPW,30)))' }, { k: 'PWd', f: 'round((W-(NP-1)*RG-1)/NP,1)' }, { k: 'CAP', f: '(HR==1)*2.5' },
        { k: 'GH', f: 'round(if(FX==1,H-SPH,if(FX==2,H-1,H+OV))-CAP,1)' }],
      parts: gParts('لوح درابزين', 'NP', 'PWd', 'GH', { lam: true }),
      accs: railHW('W', 'NP').concat([edge('NP*2*(PWd+GH)'), sil('1')]),
      labor: 'W/100*350'
    }));
    out.push(T(p + '_stair', {
      ind: 'glass', name: 'Stair Railing • درابزين سلم', icon: '🪜',
      smart: sm('grail', 'درابزين زجاج للسلالم: الألواح مايلة (متوازي أضلاع) — البرنامج بيطلّع مقاس المستطيل اللي هيتقص منه كل لوح.'),
      inputs: [{ k: 'W', label: 'الطول الأفقي للسلم (المسقط)', def: 400 }, { k: 'H', label: 'ارتفاع الدرابزين', def: 100 }, { k: 'R', label: 'فرق الارتفاع من أول درجة لآخر درجة', def: 250 }].concat(RAIL_IN),
      derived: [{ k: 'SL', f: 'round(sqrt(W*W+R*R),1)' }, { k: 'NP', f: 'max(1,ceil(SL/max(MPW,30)))' }, { k: 'PWd', f: 'round((W-(NP-1)*RG*W/SL)/NP,1)' }, { k: 'CAP', f: '(HR==1)*2.5' },
        { k: 'GH', f: 'round(if(FX==1,H-SPH,if(FX==2,H-1,H+OV))-CAP,1)' }],
      parts: gParts('لوح مايل (مقاس المستطيل اللي هيتقص منه)', 'NP', 'PWd', 'GH+round(R/NP,1)', { lam: true }),
      accs: railHW('SL', 'NP').concat([edge('NP*2*(PWd+GH)'), sil('1')]),
      labor: 'SL/100*450'
    }));
    // ---------- كبائن شاور ----------
    const SH_KN = { k: 'KN', label: 'المقبض', t: 'choice', def: 1, ch: [[1, 'مقبض شد 30 سم'], [2, 'زرار (نوب)']] };
    const shSeal = (dw, dh) => [{ mat: 'ga_sseal', qty: 'round(2*' + dh + '/100,1)' }, { mat: 'ga_sweep', qty: 'round(' + dw + '/100,1)' }, { mat: h + 'shpull', qty: '(KN==1)' }, { mat: h + 'sknob', qty: '(KN==2)' }];
    const SH_GAPS = [gap('WG', 'خلوص الباب من الحيطة (سم)', 0.5), gap('JG', 'خلوص الباب من الثابت (سم)', 0.5), gap('BG', 'خلوص تحت الباب للجوان (سم)', 1), gap('FG', 'خلوص الثابت من الحيطة (سم)', 0.2)];
    out.push(T(p + '_shd', {
      ind: 'glass', name: 'Shower Door • باب شاور بين حيطتين', icon: '🚿',
      smart: sm('shower', 'باب شاور سيكوريت لوحده في فتحة بين حيطتين، على مفصلات حيطة-زجاج.'),
      inputs: [{ k: 'W', label: 'عرض الفتحة بين الحيطتين', def: 80 }, { k: 'H', label: 'ارتفاع الكابينة', def: 195 }, SH_KN, GT_SHW, GC_IN].concat(SH_GAPS),
      derived: [{ k: 'DWl', f: 'round(W-2*WG,1)' }, { k: 'DHh', f: 'round(H-BG,1)' }, { k: 'HN', f: 'if(DWl>85,3,if(DHh>200,3,2))' }],
      parts: gParts('باب الشاور', '1', 'DWl', 'DHh'),
      accs: [{ mat: h + 'shw', qty: 'HN' }, { mat: 'ge_cut', qty: 'HN' }, { mat: 'ge_hole', qty: 'if(KN==1,2,1)' }].concat(shSeal('DWl', 'DHh'), [edge('2*(DWl+DHh)'), sil('1'), { mat: 'ga_anchor', qty: '1' }]),
      labor: 'A*350'
    }));
    out.push(T(p + '_shfd', {
      ind: 'glass', name: 'Fixed + Door • ثابت وباب', icon: '🚿',
      smart: sm('shower', 'كابينة على خط واحد بين حيطتين: لوح ثابت + باب، الباب على الحيطة أو على الثابت.'),
      inputs: [{ k: 'W', label: 'عرض الكابينة بين الحيطتين', def: 120 }, { k: 'H', label: 'ارتفاع الكابينة', def: 195 }, { k: 'DW', label: 'عرض فتحة الباب', def: 70 },
        { k: 'HS', label: 'الباب متركب على', t: 'choice', def: 1, ch: [[1, 'الحيطة'], [2, 'اللوح الثابت']] },
        { k: 'FXP', label: 'تثبيت الثابت', t: 'choice', def: 1, ch: [[1, 'كلامبات'], [2, 'مجرى U أرضي']] }, { k: 'SBAR', label: 'دراع تثبيت للثابت', t: 'bool', def: 1 }, SH_KN, GT_SHW, GC_IN].concat(SH_GAPS),
      derived: [{ k: 'DWl', f: 'round(DW-JG-WG,1)' }, { k: 'DHh', f: 'round(H-BG,1)' }, { k: 'FPw', f: 'round(W-DW-FG,1)' }, { k: 'HN', f: 'if(DWl>85,3,if(DHh>200,3,2))' }],
      parts: gParts('اللوح الثابت', '1', 'FPw', 'H').concat(gParts('باب الشاور', '1', 'DWl', 'DHh')),
      accs: [{ mat: h + 'shw', qty: '(HS==1)*HN' }, { mat: h + 'shg180', qty: '(HS==2)*HN' }, { mat: h + 'scw', qty: 'if(FXP==1,4,1)' }, { mat: 'ga_uch', qty: '(FXP==2)*round(FPw/100,1)' },
        { mat: h + 'sbar', qty: 'SBAR' }, { mat: 'ge_cut', qty: 'HN*if(HS==2,2,1)+if(FXP==1,4,1)' }, { mat: 'ge_hole', qty: 'if(KN==1,2,1)+SBAR' }].concat(shSeal('DWl', 'DHh'), [edge('2*(DWl+DHh)+2*(FPw+H)'), sil('2'), { mat: 'ga_anchor', qty: '1' }]),
      labor: 'A*350'
    }));
    out.push(T(p + '_shc', {
      ind: 'glass', name: 'Corner Shower • كابينة ركنة', icon: '🚿',
      smart: sm('shower', 'كابينة ركنة (L): وش فيه باب (وثابت لو حبيت) + جنب ثابت، متوصلين بكلامبات أو مفصلات 90°.'),
      inputs: [{ k: 'W', label: 'عرض الوش', def: 120 }, { k: 'H', label: 'ارتفاع الكابينة', def: 195 }, { k: 'D', label: 'عمق الجنب', def: 90 },
        { k: 'CT', label: 'الشكل', t: 'choice', def: 1, ch: [[1, 'وش: ثابت + باب • جنب: ثابت'], [2, 'وش: باب بس • جنب: ثابت']] }, { k: 'DW', label: 'عرض فتحة الباب (لو فيه ثابت في الوش)', def: 70 },
        { k: 'SBAR', label: 'دراع تثبيت', t: 'bool', def: 1 }, SH_KN, GT_SHW, GC_IN].concat(SH_GAPS),
      derived: [{ k: 'DWl', f: 'round(if(CT==1,DW,W)-JG-WG,1)' }, { k: 'DHh', f: 'round(H-BG,1)' }, { k: 'FPw', f: 'round((CT==1)*(W-DW-FG),1)' }, { k: 'SPw', f: 'round(D-FG-GT/10,1)' }, { k: 'HN', f: 'if(DWl>85,3,if(DHh>200,3,2))' }],
      parts: gParts('ثابت الوش', '(CT==1)', 'FPw', 'H').concat(gParts('الجنب الثابت', '1', 'SPw', 'H'), gParts('باب الشاور', '1', 'DWl', 'DHh')),
      accs: [{ mat: h + 'shw', qty: '(CT==1)*HN' }, { mat: h + 'shg90', qty: '(CT==2)*HN' }, { mat: h + 'scg90', qty: '(CT==1)*2' }, { mat: h + 'scw', qty: '2+(CT==1)*2' },
        { mat: h + 'sbar', qty: 'SBAR' }, { mat: 'ge_cut', qty: 'HN*if(CT==2,2,1)+(CT==1)*4+2+(CT==1)*2' }, { mat: 'ge_hole', qty: 'if(KN==1,2,1)+SBAR' }].concat(shSeal('DWl', 'DHh'),
        [edge('2*(DWl+DHh)+2*(SPw+H)+(CT==1)*2*(FPw+H)'), sil('2'), { mat: 'ga_anchor', qty: '1' }]),
      labor: '(W+D)*H/10000*380'
    }));
    out.push(T(p + '_shs', {
      ind: 'glass', name: 'Sliding Shower • شاور جرار سيكوريت', icon: '🚿',
      smart: sm('shower', 'كابينة جرار سيكوريت على ماسورة استانلس: ثابت + ضلفة جرار، أو ضلفتين جرار بتفتح من النص.'),
      inputs: [{ k: 'W', label: 'عرض الكابينة بين الحيطتين', def: 140 }, { k: 'H', label: 'ارتفاع الكابينة', def: 195 },
        { k: 'N', label: 'الشكل', t: 'choice', def: 1, ch: [[1, 'ثابت + ضلفة جرار'], [2, '2 ثابت + 2 جرار (من النص)']] }, { k: 'OVL', label: 'ركوب الضلفة على الثابت', def: 5 }, SH_KN, GT_SHW, GC_IN,
        gap('FG', 'خلوص من الحيطة (سم)', 0.5), gap('RC', 'خصم ارتفاع الضلفة الجرار للعجل (سم)', 1.5)],
      derived: [{ k: 'PW', f: 'round((W-2*FG+N*OVL)/(2*N),1)' }, { k: 'SHh', f: 'round(H-RC,1)' }],
      parts: gParts('لوح ثابت', 'N', 'PW', 'H').concat(gParts('ضلفة جرار', 'N', 'PW', 'SHh')),
      accs: [{ mat: h + 'skit', qty: 'N' }, { mat: h + 'sguide', qty: 'N' }, { mat: h + 'scw', qty: '2*N' }, { mat: 'ge_hole', qty: 'N*(4+2+if(KN==1,2,1))' },
        { mat: h + 'shpull', qty: '(KN==1)*N' }, { mat: h + 'sknob', qty: '(KN==2)*N' }, { mat: 'ga_mseal', qty: '(N==2)*round(2*SHh/100,1)' }, { mat: 'ga_sseal', qty: 'round(N*SHh/100,1)' },
        { mat: 'ga_sweep', qty: 'round(N*PW/100,1)' }, edge('N*2*(PW+H)+N*2*(PW+SHh)'), sil('2'), { mat: 'ga_anchor', qty: '1' }],
      labor: 'A*380'
    }));
    out.push(T(p + '_shw', {
      ind: 'glass', name: 'Walk-in • ووك إن (لوح ثابت)', icon: '🚿',
      smart: sm('shower', 'لوح سيكوريت ثابت (ووك إن) بكلامبات أو مجرى U، ودراع تثبيت للحيطة.'),
      inputs: [{ k: 'W', label: 'عرض اللوح', def: 100 }, { k: 'H', label: 'ارتفاع اللوح', def: 200 },
        { k: 'FXP', label: 'التثبيت', t: 'choice', def: 1, ch: [[1, 'كلامبات'], [2, 'مجرى U أرضي']] }, { k: 'SBAR', label: 'دراع تثبيت', t: 'bool', def: 1 },
        GTq('GT', 10, [[8, '8 مم'], [10, '10 مم'], [12, '12 مم']]), GC_IN, gap('FG', 'خلوص من الحيطة (سم)', 0.2)],
      derived: [{ k: 'PWd', f: 'round(W-FG,1)' }],
      parts: gParts('لوح ووك إن', '1', 'PWd', 'H'),
      accs: [{ mat: h + 'scw', qty: 'if(FXP==1,3,1)' }, { mat: 'ga_uch', qty: '(FXP==2)*round(W/100,1)' }, { mat: h + 'sbar', qty: 'SBAR' }, { mat: 'ge_cut', qty: 'if(FXP==1,3,1)' }, { mat: 'ge_hole', qty: 'SBAR' },
        edge('2*(PWd+H)'), sil('1'), { mat: 'ga_anchor', qty: '1' }],
      labor: 'A*300'
    }));
    out.push(T(p + '_shb', {
      ind: 'glass', name: 'Bath Screen • حاجز بانيو', icon: '🛁',
      smart: sm('shower', 'لوح سيكوريت على حرف البانيو: ثابت، أو بيتفتح على مفصلات حيطة.'),
      inputs: [{ k: 'W', label: 'عرض اللوح', def: 80 }, { k: 'H', label: 'ارتفاع اللوح', def: 140 },
        { k: 'BT', label: 'النوع', t: 'choice', def: 1, ch: [[1, 'ثابت'], [2, 'بيتفتح (مفصلات حيطة)']] }, GT_SHW, GC_IN, gap('FG', 'خلوص من الحيطة (سم)', 0.5)],
      derived: [{ k: 'PWd', f: 'round(W-FG,1)' }],
      parts: gParts('حاجز البانيو', '1', 'PWd', 'H'),
      accs: [{ mat: h + 'scw', qty: '(BT==1)*3' }, { mat: h + 'sbar', qty: '(BT==1)' }, { mat: h + 'shw', qty: '(BT==2)*2' }, { mat: 'ga_sweep', qty: '(BT==2)*round(W/100,1)' },
        { mat: 'ge_cut', qty: 'if(BT==1,3,2)' }, edge('2*(PWd+H)'), sil('1'), { mat: 'ga_anchor', qty: '1' }],
      labor: 'A*300'
    }));
    return out;
  }
  GL_BR.forEach(b => glassSystems(b).forEach(t => TEMPLATES.push(t)));

  // ---------- مرايات ونيش وأرفف وزجاج عادي (من غير ماركة) ----------
  const gsm = (type, brand, desc) => ({ type, brandId: 'std', brand, series: '', verified: false, desc });
  const mrParts = (name, qty, w, h, T, C) => { T = T || 'MT'; C = C || 'MC'; const out = []; [4, 5].forEach(t => MR_COL.forEach((c, i) => out.push({ name, mat: 'mr_' + t + '_' + c[0], qty: '(' + qty + ')*(' + T + '==' + t + ')*(' + C + '==' + (i + 1) + ')', w, h, group: 'glass' }))); return out; };
  const MR_IN = [{ k: 'MT', label: 'سُمك المراية', t: 'choice', def: 4, ch: [[4, '4 مم'], [5, '5 مم']] },
    { k: 'MC', label: 'لون المراية', t: 'choice', def: 1, ch: [[1, 'فضي'], [2, 'برونز'], [3, 'رمادي (فيميه)'], [4, 'أنتيك']] }];
  const edgeKind = per => [{ mat: 'ge_polish', qty: '(ED==1)*round((' + per + ')/100,1)' }, { mat: 'ge_bevel', qty: '(ED==2)*round((' + per + ')/100,1)' }, { mat: 'ge_bevelw', qty: '(ED==3)*round((' + per + ')/100,1)' }];
  const ED_IN = { k: 'ED', label: 'الحرف', t: 'choice', def: 1, ch: [[1, 'تجليخ عادي'], [2, 'شطف بيزوه 1 سم'], [3, 'شطف بيزوه عريض 2.5 سم'], [0, 'من غير']] };
  TEMPLATES.push(
    T('gm_mirror', {
      ind: 'glass', name: 'Mirror • مراية', icon: '🪞',
      smart: gsm('mirror', 'مرايات', 'مراية حمام أو صالة أو دريسنج: مستطيل أو دايرة أو قوس، حرف مجلخ أو بيزوه، وإضاءة LED وسويتش تاتش.'),
      inputs: [{ k: 'W', label: 'العرض (أو القطر)', def: 60 }, { k: 'H', label: 'الارتفاع', def: 90 },
        { k: 'SH', label: 'الشكل', t: 'choice', def: 1, ch: [[1, 'مستطيل'], [2, 'دايرة / بيضاوي'], [3, 'قوس من فوق']] }].concat(MR_IN, [ED_IN,
        { k: 'LED', label: 'الإضاءة', t: 'choice', def: 0, ch: [[0, 'من غير'], [1, 'LED من ورا المراية'], [2, 'LED من شريط ساندبلاست']] },
        { k: 'TCH', label: 'سويتش تاتش', t: 'bool', def: 0 },
        { k: 'FX', label: 'التثبيت', t: 'choice', def: 1, ch: [[1, 'غراء'], [2, 'كلبسات'], [3, 'مسامير ديكور (4 خروم)']] }]),
      derived: [{ k: 'PER', f: 'round(if(SH==2,3.1416*(W+H)/2,if(SH==3,2*max(H-W/2,0)+W+1.5708*W,2*(W+H))),1)' }],
      parts: mrParts('مراية', '(SH==1)', 'W', 'H').concat(mrParts('مراية (تتقص دايرة / بيضاوي من المقاس ده)', '(SH==2)', 'W', 'H'), mrParts('مراية (تتقص قوس من فوق)', '(SH==3)', 'W', 'H')),
      accs: edgeKind('PER').concat([{ mat: 'ga_led', qty: '(LED>0)*round(PER/100,1)' }, { mat: 'ga_drv', qty: '(LED>0)' }, { mat: 'ga_touch', qty: 'TCH*(LED>0)' }, { mat: 'ge_sand', qty: '(LED==2)*round(PER*3/10000,2)' },
        { mat: 'ga_glue', qty: '(FX==1)*max(1,round(A/0.5+0.49,0))' }, { mat: 'ga_mclip', qty: '(FX==2)*if(PER>300,6,4)' }, { mat: 'ga_mscrew', qty: '(FX==3)*4' }, { mat: 'ge_hole', qty: '(FX==3)*4+TCH*(LED>0)' }]),
      labor: 'A*150'
    }),
    T('gm_wall', {
      ind: 'glass', name: 'Mirror Wall • حيطة مرايات', icon: '🪞',
      smart: gsm('mirror', 'مرايات', 'تكسية حيطة كاملة بمرايات (بلاطات): البرنامج بيقسّم الحيطة بالتساوي ويحسب البلاطات والبيزوه والغراء.'),
      inputs: [{ k: 'W', label: 'عرض الحيطة', def: 300 }, { k: 'H', label: 'ارتفاع الحيطة', def: 250 }, { k: 'TW', label: 'عرض البلاطة التقريبي', def: 60 }, { k: 'TH', label: 'ارتفاع البلاطة التقريبي', def: 60 }].concat(MR_IN, [ED_IN]),
      derived: [{ k: 'NC', f: 'max(1,ceil(W/max(TW,10)))' }, { k: 'NR', f: 'max(1,ceil(H/max(TH,10)))' }, { k: 'PWt', f: 'round(W/NC-0.1,1)' }, { k: 'PHt', f: 'round(H/NR-0.1,1)' }],
      parts: mrParts('بلاطة مراية', 'NC*NR', 'PWt', 'PHt'),
      accs: edgeKind('NC*NR*2*(PWt+PHt)').concat([{ mat: 'ga_glue', qty: 'max(1,round(A/0.5+0.49,0))' }]),
      labor: 'A*180'
    }),
    T('gn_shelf', {
      ind: 'glass', name: 'Glass Shelves • رفوف زجاج', icon: '📚',
      smart: gsm('gshelf', 'نيش وأرفف', 'رفوف زجاج على الحيطة أو جوه نيش: حوامل بيليكان أو مجرى مخفي أو كلبسات.'),
      inputs: [{ k: 'W', label: 'طول الرف', def: 80 }, { k: 'H', label: 'عمق الرف', def: 25 }, { k: 'N', label: 'عدد الرفوف', def: 3 },
        { k: 'BR', label: 'التثبيت', t: 'choice', def: 1, ch: [[1, 'حوامل (بيليكان)'], [2, 'مجرى مخفي في الحيطة'], [3, 'كلبسات نيش']] },
        { k: 'GK', label: 'نوع الزجاج', t: 'choice', def: 1, ch: [[1, 'سيكوريت'], [2, 'زجاج عادي']] }, GTq('GT', 8, [[6, '6 مم'], [8, '8 مم'], [10, '10 مم'], [12, '12 مم']]), GC_IN],
      parts: gParts('رف زجاج', '(GK==1)*N', 'W', 'H').concat(gParts('رف زجاج', '(GK==2)*N', 'W', 'H', { kind: 'f' })),
      accs: [{ mat: 'ga_bracket', qty: '(BR==1)*N*if(W>90,3,2)' }, { mat: 'ga_shrail', qty: '(BR==2)*round(N*W/100,1)' }, { mat: 'ga_nclip', qty: '(BR==3)*N*4' }, edge('N*2*(W+H)'), { mat: 'ga_anchor', qty: '1' }],
      labor: 'N*W/100*120'
    }),
    T('gn_niche', {
      ind: 'glass', name: 'Niche / Vitrine • نيش وفاترينة', icon: '🗄️',
      smart: gsm('gshelf', 'نيش وأرفف', 'نيش أو فاترينة: رفوف زجاج + ضلف زجاج مفصلي أو جرار، وظهر مراية وإضاءة LED لو حبيت.'),
      inputs: [{ k: 'W', label: 'عرض النيش من جوه', def: 100 }, { k: 'H', label: 'ارتفاع النيش من جوه', def: 180 }, { k: 'D', label: 'عمق النيش', def: 35 }, { k: 'NSH', label: 'عدد الرفوف', def: 4 },
        { k: 'DR', label: 'الضلف', t: 'choice', def: 2, ch: [[0, 'من غير ضلف'], [1, 'ضلفة مفصلي'], [2, 'ضلفتين مفصلي'], [3, 'ضلفتين جرار']] },
        GTq('GT', 8, [[6, '6 مم'], [8, '8 مم'], [10, '10 مم']]), GC_IN, { k: 'MB', label: 'ظهر مراية', t: 'bool', def: 0 }, { k: 'LEDn', label: 'إضاءة LED', t: 'bool', def: 0 }],
      derived: [{ k: 'NL', f: 'if(DR==1,1,if(DR>1,2,0))' }, { k: 'LW', f: 'round(if(DR==1,W-0.6,if(DR==2,(W-0.9)/2,(W+3)/2)),1)' }, { k: 'LH', f: 'round(H-if(DR==3,3,0.6),1)' }, { k: 'HN', f: 'if(LH>120,3,2)' }],
      parts: gParts('رف النيش', 'NSH', 'W-0.4', 'D-2', { c: '1' }).concat(gParts('ضلفة النيش', 'NL', 'LW', 'LH', { t: '6' }), mrParts('ظهر مراية', 'MB', 'W-0.4', 'H-0.4', '4', '1')),
      accs: [{ mat: 'ga_nclip', qty: 'NSH*4' }, { mat: 'ga_chinge', qty: '(DR==1)*HN+(DR==2)*2*HN' }, { mat: 'ga_knob', qty: 'NL' }, { mat: 'ga_ctrack', qty: '(DR==3)*round(2*W/100,1)' },
        { mat: 'ge_hole', qty: '(DR==1)*HN+(DR==2)*2*HN+NL' }, { mat: 'ga_led', qty: 'LEDn*round(2*H/100,1)' }, { mat: 'ga_drv', qty: 'LEDn' }, { mat: 'ga_glue', qty: 'MB*max(1,round(A/0.5+0.49,0))' },
        edge('NSH*2*(W+D-2.4)+NL*2*(LW+LH)')],
      labor: 'A*250'
    }),
    T('gn_door', {
      ind: 'glass', name: 'Cabinet Glass Door • ضلفة دولاب زجاج', icon: '🚪',
      smart: gsm('gshelf', 'نيش وأرفف', 'ضلفة زجاج لدولاب أو مطبخ أو مكتبة بمفصلات زجاج وزرار.'),
      inputs: [{ k: 'W', label: 'عرض الضلفة', def: 40 }, { k: 'H', label: 'ارتفاع الضلفة', def: 70 }, { k: 'KNb', label: 'زرار / مقبض', t: 'bool', def: 1 },
        GTq('GT', 6, [[6, '6 مم'], [8, '8 مم']]), GC_IN],
      derived: [{ k: 'HN', f: 'if(H>100,3,2)' }],
      parts: gParts('ضلفة زجاج', '1', 'W', 'H'),
      accs: [{ mat: 'ga_chinge', qty: 'HN' }, { mat: 'ga_knob', qty: 'KNb' }, { mat: 'ge_hole', qty: 'HN+KNb' }, edge('2*(W+H)')],
      labor: 'A*150'
    }),
    T('gp_pane', {
      ind: 'glass', name: 'Glass Pane • لوح زجاج', icon: '▭',
      smart: gsm('gsheet', 'زجاج عادي', 'أي لوح زجاج بالمقاس: عادي أو سيكوريت، بأي سُمك ولون، مع التجليخ والخروم والتفريغ.'),
      inputs: [{ k: 'W', label: 'العرض', def: 100 }, { k: 'H', label: 'الارتفاع', def: 100 },
        { k: 'GK', label: 'نوع الزجاج', t: 'choice', def: 1, ch: [[1, 'زجاج عادي'], [2, 'سيكوريت']] },
        { k: 'GT', label: 'السُمك', t: 'choice', def: 6, ch: [[3, '3 مم'], [4, '4 مم'], [5, '5 مم'], [6, '6 مم'], [8, '8 مم'], [10, '10 مم'], [12, '12 مم']] },
        { k: 'GC', label: 'اللون', t: 'choice', def: 1, ch: [[1, 'شفاف'], [2, 'ساندبلاست / مصنفر'], [3, 'عسلي (برونز)'], [4, 'فيميه (رمادي)'], [5, 'اكسترا كلير'], [6, 'أخضر 6 مم'], [7, 'أزرق 6 مم'], [8, 'عاكس 6 مم'], [9, 'مشجر 4 مم']] },
        { k: 'ED', label: 'الحرف', t: 'choice', def: 0, ch: [[0, 'من غير'], [1, 'تجليخ'], [2, 'شطف بيزوه 1 سم'], [3, 'بيزوه عريض']] }, { k: 'HO', label: 'عدد الخروم', def: 0 }, { k: 'NQ', label: 'عدد التفريغات (نقر)', def: 0 }],
      derived: [{ k: 'GTe', f: 'max(GT,6)' }, { k: 'GCt', f: 'if(GC>5,1,GC)' }],
      parts: gParts('لوح زجاج', '(GK==1)', 'W', 'H', { kind: 'f' }).concat(gParts('لوح سيكوريت', '(GK==2)', 'W', 'H', { t: 'GTe', c: 'GCt' })),
      accs: edgeKind('2*(W+H)').concat([{ mat: 'ge_hole', qty: 'HO' }, { mat: 'ge_cut', qty: 'NQ' }]),
      labor: 'A*40'
    }),
    T('gp_table', {
      ind: 'glass', name: 'Table Top • سطح ترابيزة', icon: '🔲',
      smart: gsm('gsheet', 'زجاج عادي', 'سطح ترابيزة سفرة أو أنتريه أو مكتب: مستطيل أو دايرة أو بيضاوي، بحرف مجلخ أو بيزوه.'),
      inputs: [{ k: 'W', label: 'الطول (أو القطر للدايرة)', def: 160 }, { k: 'H', label: 'العرض', def: 90 },
        { k: 'SH', label: 'الشكل', t: 'choice', def: 1, ch: [[1, 'مستطيل'], [2, 'دايرة'], [3, 'بيضاوي'], [4, 'مستطيل بزوايا مدورة']] },
        { k: 'GK', label: 'نوع الزجاج', t: 'choice', def: 2, ch: [[1, 'زجاج عادي'], [2, 'سيكوريت']] }, GTq('GT', 10, [[6, '6 مم'], [8, '8 مم'], [10, '10 مم'], [12, '12 مم']]), GC_IN,
        Object.assign({}, ED_IN, { def: 2 }), { k: 'BMP', label: 'كاوتش تحت الزجاج', t: 'bool', def: 1 }],
      derived: [{ k: 'H2', f: 'if(SH==2,W,H)' }, { k: 'PER', f: 'round(if(SH==2,3.1416*W,if(SH==3,3.1416*(W+H)/2,2*(W+H))),1)' }],
      parts: gParts('سطح الترابيزة', '(GK==1)', 'W', 'H2', { kind: 'f' }).concat(gParts('سطح الترابيزة', '(GK==2)', 'W', 'H2')),
      accs: edgeKind('PER').concat([{ mat: 'ga_bump', qty: 'BMP*if(W>150,6,4)' }]),
      labor: 'W*H2/10000*80'
    }),
    T('gp_window', {
      ind: 'glass', name: 'Window Glass • زجاج شباك / حلق', icon: '🪟',
      smart: gsm('gsheet', 'زجاج عادي', 'تركيب أو تغيير زجاج في شباك أو باب أو حلق: البرنامج بيخصم خلوص الزجاج ويحسب الجوان أو السيليكون.'),
      inputs: [{ k: 'W', label: 'عرض فتحة الزجاج (بين البكت)', def: 60 }, { k: 'H', label: 'ارتفاع فتحة الزجاج', def: 100 },
        { k: 'GK', label: 'نوع الزجاج', t: 'choice', def: 1, ch: [[1, 'زجاج عادي'], [2, 'سيكوريت']] },
        { k: 'GT', label: 'السُمك', t: 'choice', def: 6, ch: [[4, '4 مم'], [5, '5 مم'], [6, '6 مم'], [8, '8 مم'], [10, '10 مم']] },
        { k: 'GC', label: 'اللون', t: 'choice', def: 1, ch: [[1, 'شفاف'], [2, 'ساندبلاست / مصنفر'], [3, 'عسلي (برونز)'], [4, 'فيميه (رمادي)'], [5, 'اكسترا كلير'], [6, 'أخضر 6 مم'], [7, 'أزرق 6 مم'], [8, 'عاكس 6 مم'], [9, 'مشجر 4 مم']] },
        { k: 'FX', label: 'التثبيت', t: 'choice', def: 1, ch: [[1, 'جوان (كاوتش)'], [2, 'سيليكون']] }, gap('GD', 'خصم الزجاج من الفتحة (سم)', 0.3)],
      derived: [{ k: 'GTe', f: 'max(GT,6)' }, { k: 'GCt', f: 'if(GC>5,1,GC)' }, { k: 'GW', f: 'round(W-GD,1)' }, { k: 'GH', f: 'round(H-GD,1)' }],
      parts: gParts('لوح الشباك', '(GK==1)', 'GW', 'GH', { kind: 'f' }).concat(gParts('لوح الشباك', '(GK==2)', 'GW', 'GH', { t: 'GTe', c: 'GCt' })),
      accs: [{ mat: 'ga_gask', qty: '(FX==1)*round(4*(GW+GH)/100,1)' }, { mat: 'ga_sil', qty: '(FX==2)*max(1,round(2*(GW+GH)/600+0.49,0))' }, { mat: 'ga_block', qty: '4' }],
      labor: 'A*60'
    }),
    T('gp_dgu', {
      ind: 'glass', name: 'Double Glazing • وحدة زجاج دبل', icon: '🧊',
      smart: gsm('gsheet', 'زجاج عادي', 'تصنيع وحدة زجاج دبل (معزول): لوحين + سباسر + بيوتيل + سيلانت.'),
      inputs: [{ k: 'W', label: 'العرض', def: 100 }, { k: 'H', label: 'الارتفاع', def: 120 },
        { k: 'CF', label: 'التركيبة', t: 'choice', def: 20, ch: [[20, '4+12+4 = 20 مم'], [24, '4+16+4 = 24 مم'], [26, '5+16+5 = 26 مم'], [28, '6+16+6 = 28 مم']] },
        { k: 'GC', label: 'لون اللوح الخارجي', t: 'choice', def: 1, ch: [[1, 'شفاف'], [2, 'ساندبلاست'], [3, 'عسلي (برونز)'], [4, 'فيميه (رمادي)'], [5, 'اكسترا كلير']] }],
      derived: [{ k: 'TT', f: 'if(CF<26,4,if(CF==26,5,6))' }],
      parts: gParts('اللوح الخارجي', '1', 'W', 'H', { kind: 'f', t: 'TT' }).concat(gParts('اللوح الداخلي', '1', 'W', 'H', { kind: 'f', t: 'TT', c: '1' })),
      accs: [{ mat: 'ga_spacer', qty: 'round(2*(W+H)/100,1)' }, { mat: 'ga_butyl', qty: 'round(4*(W+H)/100,1)' }, { mat: 'ga_pu', qty: 'round(2*(W+H)/100,1)' }],
      labor: 'A*120'
    })
  );
  // ---------- tempered leaf weight checks (2.5 kg per mm per m²) ----------
  TEMPLATES.filter(t => /^g(dorma|geze|hafele|kinlong|china)_(door|front|part)$/.test(t.id)).forEach(t => {
    t.inputs.push({ k: 'SPMAX', label: 'أقصى وزن تشيله السوستة الأرضية (كجم) — من كتالوجها', def: 100, adv: true });
    t.derived.push({ k: 'WT', f: 'round(max(LW,0)*max(LH,0)/10000*GT*2.5,1)' });
    t.warns = [{ f: 'WT>SPMAX', msg: 'وزن الضلفة حوالي {WT} كجم — أكبر من أقصى وزن للسوستة ({SPMAX} كجم). استخدم سوستة أتقل أو قلّل عرض الضلفة.' },
      { f: 'LW>120', msg: 'عرض ضلفة السيكوريت {LW} سم — أعرض من المعتاد (لحد 110–120 سم). راجع حمولة السوستة والبتش.' }];
  });
  TEMPLATES.filter(t => /^g(dorma|geze|hafele|kinlong|china)_(shd|shfd|shc)$/.test(t.id)).forEach(t => {
    t.inputs.push({ k: 'HCAP', label: 'حمولة مفصلة الشاور الواحدة (كجم) — من كتالوجها', def: 22, adv: true });
    t.derived.push({ k: 'WT', f: 'round(DWl*DHh/10000*GT*2.5,1)' });
    t.warns = [{ f: 'WT>HN*HCAP', msg: 'وزن باب الشاور حوالي {WT} كجم — أكبر من حمولة المفصلات ({HN} × {HCAP} كجم). زوّد مفصلة أو قلّل عرض الباب.' },
      { f: 'DWl>90', msg: 'باب شاور عرضه {DWl} سم — أعرض من المعتاد (لحد 90 سم).' }];
  });
  // ---------- أسقف زجاج وسكاي لايت ومظلات زجاج ----------
  MATERIALS.push(
    M('gr_rafter', { ind: 'glass', kind: 'bar', name: 'عارضة سكاي لايت ألومنيوم', code: '', weight: 2.2, length: 600, price: 0, priceMode: 'bar' }),
    M('gr_cap', { ind: 'glass', kind: 'bar', name: 'غطا عارضة سكاي لايت', code: '', weight: 0.5, length: 600, price: 0, priceMode: 'bar' }),
    M('gr_steel', { ind: 'glass', kind: 'bar', name: 'ماسورة حديد 5×10 (هيكل سقف)', code: '', weight: 11.5, length: 600, price: 0, priceMode: 'kg' }),
    GA('gr_gask', 'جوان سكاي لايت', { unit: 'متر' }), GA('gr_gutter', 'مزراب سكاي لايت', { unit: 'متر' }), GA('gr_rod', 'شداد استانلس (تاي رود) للمظلة'), GA('gr_brk', 'كانة تثبيت مظلة / سقف'), GA('gr_wsil', 'سيليكون عزل للأسطح', { unit: 'أنبوبة' })
  );
  TEMPLATES.push(
    T('gp_sky', {
      ind: 'glass', name: 'Skylight • سكاي لايت / سقف زجاج', icon: '🔆',
      smart: gsm('groof', 'أسقف زجاج', 'سقف أو سكاي لايت زجاج على عوارض ألومنيوم أو هيكل حديد. لأي زجاج فوق الراس لازم لامينيتد عشان لو اتكسر ما يقعش.'),
      inputs: [{ k: 'W', label: 'عرض الفتحة', def: 300 }, { k: 'H', label: 'طول الفتحة (في اتجاه الميل)', def: 400 }, { k: 'SL', label: 'الميل %', def: 10 },
        { k: 'STR', label: 'الهيكل', t: 'choice', def: 1, ch: [[1, 'عوارض ألومنيوم'], [2, 'هيكل حديد + عوارض ألومنيوم']] },
        { k: 'GT', label: 'الزجاج', t: 'choice', def: 66, ch: [[55, 'لامينيتد 5+5'], [66, 'لامينيتد 6+6'], [88, 'لامينيتد 8+8']] }, GC_IN,
        { k: 'PS', label: 'المسافة بين العوارض', def: 100 }, { k: 'MPL', label: 'أقصى طول للوح', def: 300 }, gap('RW', 'عرض العارضة (سم)', 6), gap('GB', 'دخول الزجاج على العارضة (سم)', 1.5)],
      derived: [{ k: 'SLN', f: 'round(H*sqrt(1+SL*SL/10000),1)' }, { k: 'NC', f: 'max(1,ceil(W/max(PS,40)))' }, { k: 'NR', f: 'max(1,ceil(SLN/max(MPL,60)))' },
        { k: 'PW', f: 'round((W-(NC+1)*RW)/NC+2*GB,1)' }, { k: 'PH', f: 'round((SLN-(NR-1)*RW)/NR,1)' }, { k: 'NSG', f: 'ceil(SLN/580)' }],
      parts: gParts('لوح سقف', 'NC*NR', 'PW', 'PH', { lam: true }).concat([{ name: 'عارضة', mat: 'gr_rafter', qty: '(NC+1)*NSG', len: 'round(SLN/NSG,1)', angle: '90°', group: 'frame' },
        { name: 'غطا عارضة', mat: 'gr_cap', qty: '(NC+1)*NSG', len: 'round(SLN/NSG,1)', angle: '90°', group: 'frame' }, { name: 'عارضة عرضية', mat: 'gr_rafter', qty: '(NR-1)*NC', len: 'round((W-(NC+1)*RW)/NC,1)', angle: '90°', group: 'frame' },
        { name: 'هيكل حديد — عرض', mat: 'gr_steel', qty: '(STR==2)*2*ceil(W/580)', len: 'round(W/ceil(W/580),1)', angle: '90°', group: 'frame' }, { name: 'هيكل حديد — طول', mat: 'gr_steel', qty: '(STR==2)*2*NSG', len: 'round(SLN/NSG,1)', angle: '90°', group: 'frame' }]),
      accs: [{ mat: 'gr_gask', qty: 'round(4*NC*NR*(PW+PH)/100,1)' }, { mat: 'gr_gutter', qty: 'round(W/100,1)' }, { mat: 'gr_wsil', qty: 'round(2*(W+SLN)/400+0.49,0)' }, { mat: 'gr_brk', qty: '2*(NC+1)' },
        { mat: 'ga_block', qty: '2*NC*NR' }, edge('NC*NR*2*(PW+PH)')],
      labor: 'A*600'
    }),
    T('gp_canopy', {
      ind: 'glass', name: 'Glass Canopy • مظلة زجاج معلقة', icon: '⛱️',
      smart: gsm('groof', 'أسقف زجاج', 'مظلة زجاج لامينيتد فوق مدخل أو شباك، متعلقة بكانات وشدادات استانلس للحيطة.'),
      inputs: [{ k: 'W', label: 'عرض المظلة', def: 240 }, { k: 'H', label: 'بروز المظلة', def: 120 },
        { k: 'GT', label: 'الزجاج', t: 'choice', def: 88, ch: [[66, 'لامينيتد 6+6'], [88, 'لامينيتد 8+8']] }, GC_IN, { k: 'MPW', label: 'أقصى عرض للوح', def: 120 }],
      derived: [{ k: 'NP', f: 'max(1,ceil(W/max(MPW,40)))' }, { k: 'PW', f: 'round((W-(NP-1)*1)/NP,1)' }],
      parts: gParts('لوح المظلة', 'NP', 'PW', 'H', { lam: true }),
      accs: [{ mat: 'gr_rod', qty: 'NP*2' }, { mat: 'gr_brk', qty: 'NP*4' }, { mat: 'ge_hole', qty: 'NP*4' }, edge('NP*2*(PW+H)'), sil('1'), { mat: 'ga_anchor', qty: '1' }],
      labor: 'A*500'
    })
  );
  // ======================= نجارة (أثاث وأبواب ومطابخ خشب) =======================
  // Board furniture rules used by carpenters (all editable per job under «📏 مقاسات القطاع»):
  // sides run full height, top/bottom sit between the sides (W-2T), back HDF sits in a groove or is nailed on,
  // overlay doors leave 2 mm around and between leaves, ball-bearing runners need ~12.5 mm each side.
  const WS = (id, name, o) => M(id, Object.assign({ ind: 'wood', kind: 'sheet', name, w: 244, h: 122, price: 0, priceMode: 'sheet', grain: false }, o || {}));
  const WB = (id, name, o) => M(id, Object.assign({ ind: 'wood', kind: 'bar', name, code: '', weight: 0, length: 400, price: 0, priceMode: 'bar' }, o || {}));
  const WA = (id, name, o) => M(id, Object.assign({ ind: 'wood', kind: 'acc', name, unit: 'قطعة', price: 0 }, o || {}));
  // board choices (carcass «CM» and fronts «FM»)
  const WD_BOARDS = [['wd_mel18', 'MDF ملامين (كبس) 18 مم'], ['wd_mdf18', 'MDF خام 18 مم (للدهان)'], ['wd_hpl18', 'MDF عليه HPL 18 مم'], ['wd_acr18', 'MDF أكريليك هاي جلوس 18 مم'],
    ['wd_ver18', 'MDF قشرة خشب طبيعي 18 مم'], ['wd_ply', 'كونتر (أبلكاش) 18 مم'], ['wd_chip18', 'خشب حبيبي ملامين 18 مم'], ['wd_green18', 'MDF أخضر مقاوم للرطوبة 18 مم'], ['wd_mel16', 'MDF ملامين 16 مم']];
  MATERIALS.push(
    WS('wd_mel18', 'لوح MDF ملامين (كبس) 18 مم'), WS('wd_hpl18', 'لوح MDF عليه HPL 18 مم'), WS('wd_acr18', 'لوح MDF أكريليك هاي جلوس 18 مم'),
    WS('wd_ver18', 'لوح MDF قشرة خشب طبيعي 18 مم', { grain: true }), WS('wd_chip18', 'لوح خشب حبيبي (تشيب بورد) ملامين 18 مم'), WS('wd_green18', 'لوح MDF أخضر مقاوم للرطوبة 18 مم'),
    WS('wd_mel16', 'لوح MDF ملامين 16 مم'), WS('wd_mdf6', 'لوح MDF 6 مم'), WS('wd_dskin', 'جلدة باب HDF مضغوطة (كبس)', { w: 95, h: 215, priceMode: 'sheet' }),
    WS('wd_mirror', 'مراية 4 مم', { w: 321, h: 225, priceMode: 'm2' }), WS('wd_glass', 'زجاج 4 مم (ضلف)', { w: 321, h: 225, priceMode: 'm2' }),
    WB('wd_stud', 'عرق خشب سويدي 3×4 سم (إطار الأبواب والسرير)'), WB('wd_frame', 'حلق باب خشب (بعرض الحيطة)', { length: 300 }), WB('wd_arch', 'برواز (كرنيشة) باب 7 سم', { length: 300 }),
    WB('wd_slat', 'عرق سرير (شريحة) 7 سم'), WB('wd_batten', 'مدادات خشب 2×4 سم للتجاليد'), WB('wd_wpc', 'شريحة WPC / بديل خشب للتجاليد', { length: 290 }), WB('wd_slatw', 'شريحة خشب ديكور (قواطيع)', { length: 300 }),
    WA('wd_edge2', 'شريط حرف 2 مم (للوش)', { unit: 'متر' }), WA('wd_rod', 'ماسورة شماعة', { unit: 'متر' }), WA('wd_rodsup', 'حامل ماسورة شماعة'), WA('wd_pin', 'مسمار رف'),
    WA('wd_glue', 'غراء خشب', { unit: 'عبوة' }), WA('wd_lev', 'رجل ضبط (ميزان)'), WA('wd_plinthclip', 'كلبس وزرة'), WA('wd_hyd', 'طقم مكابس سرير هيدروليك', { unit: 'طقم' }),
    WA('wd_honey', 'كرتون خلية (حشو أبواب)', { unit: 'م²' }), WA('wd_dleaf', 'ضلفة باب خشب حشو جاهزة'), WA('wd_dsolid', 'ضلفة باب زان مصمت جاهزة'),
    WA('wd_dhinge', 'مفصلة باب'), WA('wd_lock', 'كالون باب'), WA('wd_knob', 'طقم أكرة / مقبض باب', { unit: 'طقم' }), WA('wd_stop', 'ستوب باب'), WA('wd_dseal', 'جوان حلق', { unit: 'متر' }),
    WA('wd_flap', 'مكبس ضلفة قلاب (جزامة / علوي)'), WA('wd_cable', 'فتحة كابلات'), WA('wd_tray', 'مجرى درج كيبورد', { unit: 'جوز' }), WA('wd_clip', 'كلبس تثبيت تجاليد'), WA('wd_nail', 'مسامير / دبابيس', { unit: 'علبة' }),
    WA('wd_putty', 'معجون وسيلر ودهان', { unit: 'م²' }), WA('wd_led', 'شريط LED', { unit: 'متر' })
  );
  // hardware brands
  const WD_BR = [
    ['blum', 'بلوم', 'Blum', 'BLUM', 'نمساوي • مفصلات BLUMOTION • مجاري TANDEM • رافع AVENTOS', '#f39200', '#9a5b00', { hinge: 'CLIP top BLUMOTION', slideU: 'TANDEM / MOVENTO', lift: 'AVENTOS HK' }],
    ['hettich', 'هيتيش', 'Hettich', 'HET', 'ألماني • مفصلات Sensys • مجاري Quadro', '#0067b1', '#003e6b', { hinge: 'Sensys', slideU: 'Quadro' }],
    ['hafele', 'هافيلي', 'Häfele', 'HÄF', 'ألماني • إكسسوارات أثاث ومطابخ', '#c8102e', '#7a0a1c', {}],
    ['samet', 'سامت', 'Samet', 'SMT', 'تركي • مفصلات ومجاري سوفت كلوز', '#1d4ed8', '#1e3a8a', {}],
    ['china', 'صيني / تركي اقتصادي', 'Economy', 'ECO', 'الإكسسوار الاقتصادي المنتشر في السوق', '#64748b', '#334155', {}]
  ];
  const WD_HW = [['hinge', 'مفصلة سوفت كلوز'], ['hingeN', 'مفصلة عادية'], ['slideB', 'مجرى بلي (فول إكستنشن)', 'جوز'], ['slideU', 'مجرى تحت الدرج سوفت كلوز', 'جوز'],
    ['lift', 'رافع ضلفة علوية (قلاب)', 'طقم'], ['wsl', 'طقم جرار دولاب (لكل ضلفة)', 'طقم'], ['wtrack', 'مجرى جرار دولاب (فوق وتحت)', 'متر'], ['push', 'بوش أوبن (تاتش)'], ['handle', 'مقبض']];
  WD_BR.forEach(b => WD_HW.forEach(h => MATERIALS.push(WA('wh_' + b[0] + '_' + h[0], h[1] + ' — ' + b[1] + (b[7][h[0]] ? ' (' + b[7][h[0]] + ')' : ''), h[2] ? { unit: h[2] } : {}))));

  const CM_IN = { k: 'CM', label: 'خشب الهيكل', t: 'choice', def: 1, ch: WD_BOARDS.map((b, i) => [i + 1, b[1]]) };
  const FM_IN = { k: 'FM', label: 'خشب الضلف (الوش)', t: 'choice', def: 1, ch: WD_BOARDS.map((b, i) => [i + 1, b[1]]) };
  const T_IN = { k: 'T', label: 'تخانة اللوح (سم)', def: 1.8, adv: true };
  const wg = (k, label, def) => ({ k, label, def, adv: true });
  // board rows (only the chosen board gets a quantity); grp: 'body' carcass / 'front' fronts
  const bParts = (name, qty, w, h, v, grp) => WD_BOARDS.map((b, i) => ({ name, mat: b[0], qty: '(' + qty + ')*(' + (v || 'CM') + '==' + (i + 1) + ')', w, h, group: grp || 'body' }));
  const back = (name, qty, w, h) => ({ name, mat: 'wd_hdf3', qty, w, h, group: 'back' });
  const eb = (m, f) => ({ mat: m, qty: 'round((' + f + ')/100*1.1,1)' });
  const hingeN = h => 'if(' + h + '>180,4,if(' + h + '>120,3,2))';

  function woodSystems(b) {
    const [id, bn, en, mark, ser] = b; const p = 'w' + id; const hw = x => 'wh_' + id + '_' + x;
    const sm = (type, desc) => ({ type, brandId: id, brand: bn, series: ser, verified: false, desc: desc + ' الخلوصات في «📏 مقاسات القطاع» متعارف عليها — عدّلها لو شغلك مختلف.' });
    const SL_IN = { k: 'SLT', label: 'مجاري الأدراج', t: 'choice', def: 1, ch: [[1, 'مجرى بلي'], [2, 'تحت الدرج سوفت كلوز']] };
    const HG_IN = { k: 'HGT', label: 'المفصلات', t: 'choice', def: 1, ch: [[1, 'سوفت كلوز'], [2, 'عادية']] };
    const HDL_IN = { k: 'HDL', label: 'الفتح', t: 'choice', def: 1, ch: [[1, 'مقابض'], [2, 'بوش أوبن (من غير مقابض)'], [3, 'مقبض بيلت إن (مجرى في الوش)']] };
    // drawer boxes: n drawers inside an opening of inner width iw and depth d, front height fh
    const drawers = (n, iw, d, fh, fw) => bParts('وش درج', n, fw, fh, 'FM', 'front').concat(
      bParts('جنب درج', '2*(' + n + ')', 'round(' + d + '-5,0)', 'round(' + fh + '-5,1)', 'CM'), bParts('ضهر وقدام درج من جوه', '2*(' + n + ')', 'round(' + iw + '-2*RC-2*T,1)', 'round(' + fh + '-7,1)', 'CM'),
      [back('قاع درج', n, 'round(' + iw + '-2*RC,1)', 'round(' + d + '-5,0)')]);
    const drawerHW = n => [{ mat: hw('slideB'), qty: '(' + n + ')*(SLT==1)' }, { mat: hw('slideU'), qty: '(' + n + ')*(SLT==2)' }];
    const doorHW = (n, h) => [{ mat: hw('hinge'), qty: '(' + n + ')*' + hingeN(h) + '*(HGT==1)' }, { mat: hw('hingeN'), qty: '(' + n + ')*' + hingeN(h) + '*(HGT==2)' }];
    const handles = n => [{ mat: hw('handle'), qty: '(' + n + ')*(HDL==1)' }, { mat: hw('push'), qty: '(' + n + ')*(HDL==2)' }];
    const out = [];
    // ---------- دولاب مفصلي ----------
    out.push(T(p + '_ward', {
      ind: 'wood', name: 'Hinged Wardrobe • دولاب ضلف مفصلي', icon: '🚪',
      smart: sm('wardrobe', 'دولاب ضلف مفصلي: البرنامج بيقسّمه قواطيع (كل ضلفتين قاطوع)، ويحسب الرفوف والشماعات والأدراج الداخلية والمفصلات والأدراج.'),
      inputs: [{ k: 'W', label: 'عرض الدولاب', def: 200 }, { k: 'H', label: 'ارتفاع الدولاب', def: 240 }, { k: 'D', label: 'عمق الدولاب', def: 60 },
        { k: 'N', label: 'عدد الضلف', t: 'choice', def: 4, ch: [[2, '2'], [3, '3'], [4, '4'], [5, '5'], [6, '6'], [8, '8']] },
        { k: 'NSH', label: 'عدد الرفوف (إجمالي)', def: 6 }, { k: 'NR', label: 'عدد الشماعات', def: 2 }, { k: 'NDR', label: 'أدراج داخلية', def: 2 },
        { k: 'TOPU', label: 'دولاب علوي (كرار) فوقه', t: 'bool', def: 0 }, { k: 'TH', label: 'ارتفاع العلوي', def: 50 },
        CM_IN, FM_IN, HG_IN, SL_IN, HDL_IN, T_IN, wg('KB', 'ارتفاع الوزرة (سم)', 8), wg('GP', 'خلوص الضلف (سم)', 0.2), wg('RC', 'خلوص المجرى لكل جنب (سم)', 1.3)],
      derived: [{ k: 'NP', f: 'ceil(N/2)-1' }, { k: 'IW', f: 'W-2*T' }, { k: 'CW', f: 'round((IW-NP*T)/(NP+1),1)' }, { k: 'TU', f: 'TOPU*TH' }, { k: 'BH', f: 'H-TU' },
        { k: 'LW', f: 'round((W-(N+1)*GP)/N,1)' }, { k: 'LH', f: 'round(BH-KB-2*GP,1)' }, { k: 'TLH', f: 'round(TU-2*GP,1)' }],
      parts: bParts('جنب', '2', 'D', 'H').concat(bParts('أرضية وسقف', '2+TOPU', 'IW', 'D-1'), bParts('قاطوع', 'NP', 'D-1', 'BH-KB-2*T'), bParts('رف', 'NSH', 'CW', 'D-2'),
        bParts('وزرة', '1', 'IW', 'KB'), [back('ضهر', '1', 'W-0.4', 'H-0.4')], bParts('ضلفة', 'N', 'LW', 'LH', 'FM', 'front'), bParts('ضلفة علوي', 'TOPU*N', 'LW', 'TLH', 'FM', 'front'),
        drawers('NDR', 'CW', 'D-2', '18', 'CW-0.4')),
      accs: doorHW('N', 'LH').concat(doorHW('TOPU*N', 'TLH'), handles('N*(1+TOPU)+NDR'), drawerHW('NDR'), [{ mat: 'wd_rod', qty: 'round(NR*CW/100,1)' }, { mat: 'wd_rodsup', qty: '2*NR' },
        { mat: 'wd_pin', qty: '4*NSH' }, { mat: 'wd_screw', qty: '8+4*(NP+NSH)+8*NDR' }, { mat: 'wd_lev', qty: '4+NP*2' },
        eb('wd_edge', '2*H+2*(IW)+NP*(BH-KB)+NSH*CW+NDR*4*(D-5)'), eb('wd_edge2', '(N*(1+TOPU))*2*(LW+LH)+NDR*2*(CW+18)'), { mat: 'wd_glue', qty: '1' }]),
      labor: 'W*H/10000*600'
    }));
    // ---------- دولاب جرار ----------
    out.push(T(p + '_slide', {
      ind: 'wood', name: 'Sliding Wardrobe • دولاب جرار', icon: '↔️',
      smart: sm('wardrobe', 'دولاب ضلف جرار: الضلف بتركب على بعض، والبرنامج بيحسب الضلف (خشب أو مراية أو زجاج) وأطقم الجرار والمجاري.'),
      inputs: [{ k: 'W', label: 'عرض الدولاب', def: 240 }, { k: 'H', label: 'ارتفاع الدولاب', def: 250 }, { k: 'D', label: 'عمق الدولاب', def: 65 },
        { k: 'N', label: 'عدد الضلف الجرار', t: 'choice', def: 2, ch: [[2, '2'], [3, '3'], [4, '4']] },
        { k: 'DF', label: 'وش الضلف', t: 'choice', def: 1, ch: [[1, 'خشب'], [2, 'مراية'], [3, 'زجاج'], [4, 'نص خشب ونص مراية']] },
        { k: 'NSH', label: 'عدد الرفوف', def: 6 }, { k: 'NR', label: 'عدد الشماعات', def: 2 }, { k: 'NDR', label: 'أدراج داخلية', def: 2 },
        CM_IN, FM_IN, SL_IN, T_IN, wg('OV', 'ركوب الضلف على بعض (سم)', 3), wg('SC', 'خصم ارتفاع الضلفة للمجاري (سم)', 5), wg('RC', 'خلوص المجرى لكل جنب (سم)', 1.3)],
      derived: [{ k: 'NP', f: 'N-1' }, { k: 'IW', f: 'W-2*T' }, { k: 'CW', f: 'round((IW-NP*T)/N,1)' }, { k: 'LW', f: 'round((IW+(N-1)*OV)/N,1)' }, { k: 'LH', f: 'round(H-2*T-SC,1)' }],
      parts: bParts('جنب', '2', 'D', 'H').concat(bParts('أرضية وسقف', '2', 'IW', 'D'), bParts('قاطوع', 'NP', 'D-10', 'H-2*T'), bParts('رف', 'NSH', 'CW', 'D-11'), [back('ضهر', '1', 'W-0.4', 'H-0.4')],
        bParts('ضلفة جرار', 'N*(DF==1)', 'LW', 'LH', 'FM', 'front'), bParts('ضلفة جرار (نص خشب)', 'N*(DF==4)', 'LW', 'round(LH/2,1)', 'FM', 'front'),
        [{ name: 'مراية الضلفة', mat: 'wd_mirror', qty: 'N*(DF==2)', w: 'LW', h: 'LH', group: 'glass' }, { name: 'مراية الضلفة (النص)', mat: 'wd_mirror', qty: 'N*(DF==4)', w: 'LW', h: 'round(LH/2,1)', group: 'glass' },
          { name: 'زجاج الضلفة', mat: 'wd_glass', qty: 'N*(DF==3)', w: 'LW', h: 'LH', group: 'glass' }], drawers('NDR', 'CW', 'D-11', '18', 'CW-0.4')),
      accs: [{ mat: hw('wsl'), qty: 'N' }, { mat: hw('wtrack'), qty: 'round(2*IW/100,1)' }].concat(drawerHW('NDR'), [{ mat: 'wd_rod', qty: 'round(NR*CW/100,1)' }, { mat: 'wd_rodsup', qty: '2*NR' },
        { mat: 'wd_pin', qty: '4*NSH' }, { mat: 'wd_screw', qty: '8+4*(NP+NSH)+8*NDR' }, { mat: 'wd_lev', qty: '4+NP*2' }, eb('wd_edge', '2*H+2*IW+NP*H+NSH*CW+NDR*4*(D-16)'),
        eb('wd_edge2', 'N*(DF==1)*2*(LW+LH)+N*(DF==4)*2*(LW+LH/2)+NDR*2*(CW+18)'), { mat: 'wd_glue', qty: '1' }]),
      labor: 'W*H/10000*650'
    }));
    // ---------- دريسنج (وحدة مفتوحة) ----------
    out.push(T(p + '_dress', {
      ind: 'wood', name: 'Dressing Unit • وحدة دريسنج', icon: '👔',
      smart: sm('wardrobe', 'وحدة دريسنج مفتوحة (عمود): رفوف وشماعات وأدراج وأرفف جزم، وممكن LED.'),
      inputs: [{ k: 'W', label: 'عرض الوحدة', def: 90 }, { k: 'H', label: 'ارتفاع الوحدة', def: 240 }, { k: 'D', label: 'عمق الوحدة', def: 55 },
        { k: 'NSH', label: 'عدد الرفوف', def: 4 }, { k: 'NR', label: 'عدد الشماعات', def: 1 }, { k: 'NDR', label: 'عدد الأدراج', def: 3 }, { k: 'NSHOE', label: 'أرفف جزم مايلة', def: 0 },
        { k: 'LED', label: 'إضاءة LED', t: 'bool', def: 0 }, CM_IN, FM_IN, SL_IN, HDL_IN, T_IN, wg('KB', 'ارتفاع الوزرة (سم)', 8), wg('RC', 'خلوص المجرى لكل جنب (سم)', 1.3), wg('DRH', 'ارتفاع وش الدرج (سم)', 20)],
      derived: [{ k: 'IW', f: 'W-2*T' }],
      parts: bParts('جنب', '2', 'D', 'H').concat(bParts('أرضية وسقف', '2', 'IW', 'D'), bParts('رف', 'NSH+1', 'IW', 'D-2'), bParts('رف جزم مايل', 'NSHOE', 'IW', 'D-8'), bParts('وزرة', '1', 'IW', 'KB'),
        [back('ضهر', '1', 'W-0.4', 'H-0.4')], drawers('NDR', 'IW', 'D-2', 'DRH', 'IW-0.4')),
      accs: drawerHW('NDR').concat(handles('NDR'), [{ mat: 'wd_rod', qty: 'round(NR*IW/100,1)' }, { mat: 'wd_rodsup', qty: '2*NR' }, { mat: 'wd_pin', qty: '4*(NSH+NSHOE)' }, { mat: 'wd_screw', qty: '12+8*NDR' },
        { mat: 'wd_lev', qty: '4' }, { mat: 'wd_led', qty: 'LED*round(2*H/100,1)' }, eb('wd_edge', '2*H+2*IW+(NSH+1+NSHOE)*IW+NDR*4*(D-7)'), eb('wd_edge2', 'NDR*2*(IW+DRH)'), { mat: 'wd_glue', qty: '1' }]),
      labor: 'W*H/10000*450'
    }));
    // ---------- وحدة أدراج / كومودينو / شيفونيرة ----------
    out.push(T(p + '_drawers', {
      ind: 'wood', name: 'Drawer Chest • كومودينو / شيفونيرة', icon: '🗃️',
      smart: sm('bedroom', 'وحدة أدراج: كومودينو أو شيفونيرة أو وحدة أدراج — البرنامج بيقسّم الارتفاع على الأدراج ويحسب صناديقها والمجاري.'),
      inputs: [{ k: 'W', label: 'العرض', def: 50 }, { k: 'H', label: 'الارتفاع', def: 55 }, { k: 'D', label: 'العمق', def: 40 },
        { k: 'NDR', label: 'عدد الأدراج', t: 'choice', def: 2, ch: [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5'], [6, '6']] },
        { k: 'COL', label: 'عدد الأعمدة', t: 'choice', def: 1, ch: [[1, 'عمود واحد'], [2, 'عمودين']] }, { k: 'LEGS', label: 'رجول', t: 'bool', def: 1 },
        CM_IN, FM_IN, SL_IN, HDL_IN, T_IN, wg('GP', 'خلوص الأوش (سم)', 0.3), wg('RC', 'خلوص المجرى لكل جنب (سم)', 1.3)],
      derived: [{ k: 'IW', f: 'W-2*T' }, { k: 'CW', f: 'round((IW-(COL-1)*T)/COL,1)' }, { k: 'FH', f: 'round((H-2*T-(NDR+1)*GP)/NDR+0,1)' }, { k: 'ND', f: 'NDR*COL' }],
      parts: bParts('جنب', '2', 'D', 'H-T').concat(bParts('سقف', '1', 'W', 'D'), bParts('أرضية', '1', 'IW', 'D-1'), bParts('قاطوع', 'COL-1', 'D-1', 'H-2*T'), [back('ضهر', '1', 'W-0.4', 'H-0.4')],
        bParts('وش درج', 'ND', 'round(CW+2*T-0.4-(COL-1)*0.2,1)', 'FH', 'FM', 'front'), bParts('جنب درج', '2*ND', 'round(D-5,0)', 'round(FH-5,1)', 'CM'), bParts('ضهر وقدام درج من جوه', '2*ND', 'round(CW-2*RC-2*T,1)', 'round(FH-7,1)', 'CM'),
        [back('قاع درج', 'ND', 'round(CW-2*RC,1)', 'round(D-5,0)')]),
      accs: drawerHW('ND').concat(handles('ND'), [{ mat: 'wd_lev', qty: 'LEGS*4' }, { mat: 'wd_screw', qty: '8+8*ND' }, eb('wd_edge', '2*H+2*W+ND*4*(D-5)'), eb('wd_edge2', 'ND*2*(CW+FH)'), { mat: 'wd_glue', qty: '1' }]),
      labor: 'ND*250'
    }));
    // ---------- مكتب ----------
    out.push(T(p + '_desk', {
      ind: 'wood', name: 'Desk • مكتب', icon: '🖥️',
      smart: sm('office', 'مكتب بجنب أدراج (درج أو أكتر) ورف كيبورد وفتحة كابلات.'),
      inputs: [{ k: 'W', label: 'عرض المكتب', def: 140 }, { k: 'H', label: 'ارتفاع المكتب', def: 75 }, { k: 'D', label: 'عمق المكتب', def: 65 },
        { k: 'NDR', label: 'عدد الأدراج (الجنب)', t: 'choice', def: 3, ch: [[0, 'من غير'], [1, '1'], [2, '2'], [3, '3'], [4, '4']] }, { k: 'PW', label: 'عرض جنب الأدراج', def: 40 },
        { k: 'KB', label: 'رف كيبورد', t: 'bool', def: 0 }, { k: 'MOD', label: 'لوح أمامي (خصوصية)', t: 'bool', def: 1 }, CM_IN, FM_IN, SL_IN, HDL_IN, T_IN, wg('RC', 'خلوص المجرى لكل جنب (سم)', 1.3)],
      derived: [{ k: 'HP', f: '(NDR>0)' }, { k: 'FH', f: 'round((H-3*T)/max(NDR,1)-0.3,1)' }],
      parts: bParts('سطح المكتب', '1', 'W', 'D').concat(bParts('جنب', '2+HP', 'D-2', 'H-T'), bParts('لوح أمامي', 'MOD', 'W-2*T-HP*T', '35'), bParts('أرضية جنب الأدراج', 'HP', 'PW-T', 'D-3'),
        bParts('رف كيبورد', 'KB', 'round((W-2*T-HP*PW)*0.7,0)', '35'), drawers('NDR', 'PW-T', 'D-4', 'FH', 'PW-0.4')),
      accs: drawerHW('NDR').concat(handles('NDR'), [{ mat: 'wd_tray', qty: 'KB' }, { mat: 'wd_cable', qty: '1' }, { mat: 'wd_lev', qty: '4+2*HP' }, { mat: 'wd_screw', qty: '12+8*NDR' },
        eb('wd_edge2', '2*(W+D)+NDR*2*(PW+FH)'), eb('wd_edge', '2*(2+HP)*(H)+MOD*W+NDR*4*(D-9)'), { mat: 'wd_glue', qty: '1' }]),
      labor: '700+NDR*200'
    }));
    // ---------- وحدة تلفزيون ----------
    out.push(T(p + '_tv', {
      ind: 'wood', name: 'TV Unit • وحدة تلفزيون', icon: '📺',
      smart: sm('units', 'وحدة تلفزيون: وحدة أرضية بضلف قلاب أو أدراج + بانوه حيطة ورفوف معلقة لو حبيت.'),
      inputs: [{ k: 'W', label: 'عرض الوحدة', def: 200 }, { k: 'H', label: 'ارتفاع الوحدة الأرضية', def: 45 }, { k: 'D', label: 'عمق الوحدة', def: 40 },
        { k: 'N', label: 'عدد الخانات', t: 'choice', def: 3, ch: [[2, '2'], [3, '3'], [4, '4'], [5, '5']] },
        { k: 'FT', label: 'الخانات', t: 'choice', def: 1, ch: [[1, 'ضلف قلاب'], [2, 'أدراج'], [3, 'مفتوحة']] },
        { k: 'PNL', label: 'بانوه حيطة خلف التلفزيون', t: 'bool', def: 1 }, { k: 'PH', label: 'ارتفاع البانوه', def: 150 }, { k: 'NFS', label: 'رفوف معلقة', def: 2 },
        { k: 'LED', label: 'إضاءة LED', t: 'bool', def: 0 }, CM_IN, FM_IN, HG_IN, SL_IN, HDL_IN, T_IN, wg('GP', 'خلوص الأوش (سم)', 0.2), wg('RC', 'خلوص المجرى لكل جنب (سم)', 1.3)],
      derived: [{ k: 'IW', f: 'W-2*T' }, { k: 'CW', f: 'round((IW-(N-1)*T)/N,1)' }, { k: 'FW', f: 'round(CW+T-GP,1)' }, { k: 'FH', f: 'round(H-2*T-2*GP,1)' }, { k: 'DOOR', f: '(FT==1)*N' }, { k: 'DRW', f: '(FT==2)*N' }],
      parts: bParts('جنب', '2', 'D', 'H').concat(bParts('سقف وأرضية', '2', 'IW', 'D'), bParts('قاطوع', 'N-1', 'D-1', 'H-2*T'), [back('ضهر', '1', 'W-0.4', 'H-0.4')],
        bParts('ضلفة قلاب', 'DOOR', 'FW', 'FH', 'FM', 'front'), drawers('DRW', 'CW', 'D-2', 'FH', 'FW'), bParts('بانوه حيطة', 'PNL', 'W', 'PH', 'FM', 'front'), bParts('رف معلق', 'NFS', 'round(W/2,0)', '25', 'FM', 'front')),
      accs: [{ mat: hw('hinge'), qty: 'DOOR*2*(HGT==1)' }, { mat: hw('hingeN'), qty: 'DOOR*2*(HGT==2)' }, { mat: 'wd_flap', qty: 'DOOR*2' }].concat(drawerHW('DRW'), handles('DOOR+DRW'), [{ mat: 'wd_cable', qty: '1+PNL' },
        { mat: 'wd_led', qty: 'LED*round((W+PNL*2*PH)/100,1)' }, { mat: 'wd_screw', qty: '12+8*DRW+6*NFS+8*PNL' }, eb('wd_edge', '2*H+2*W+(N-1)*H+DRW*4*(D-7)'), eb('wd_edge2', '(DOOR+DRW)*2*(FW+FH)+PNL*2*(W+PH)+NFS*2*(W/2+25)'), { mat: 'wd_glue', qty: '1' }]),
      labor: 'W/100*600+PNL*400'
    }));
    // ---------- جزامة ----------
    out.push(T(p + '_shoe', {
      ind: 'wood', name: 'Shoe Cabinet • جزامة', icon: '👞',
      smart: sm('units', 'جزامة بضلف قلاب (رفيعة) أو ضلف مفصلي ورفوف.'),
      inputs: [{ k: 'W', label: 'العرض', def: 100 }, { k: 'H', label: 'الارتفاع', def: 110 }, { k: 'D', label: 'العمق', def: 30 },
        { k: 'TY', label: 'النوع', t: 'choice', def: 1, ch: [[1, 'ضلف قلاب (رفيعة)'], [2, 'ضلف مفصلي ورفوف']] }, { k: 'NF', label: 'عدد الصفوف (القلاب) / الرفوف', def: 3 },
        { k: 'NC', label: 'عدد الأعمدة', t: 'choice', def: 2, ch: [[1, '1'], [2, '2'], [3, '3']] }, CM_IN, FM_IN, HG_IN, HDL_IN, T_IN, wg('GP', 'خلوص الأوش (سم)', 0.3)],
      derived: [{ k: 'IW', f: 'W-2*T' }, { k: 'CW', f: 'round((IW-(NC-1)*T)/NC,1)' }, { k: 'FW', f: 'round((W-(NC+1)*GP)/NC,1)' },
        { k: 'FH', f: 'round(if(TY==1,(H-(NF+1)*GP)/NF,H-2*GP),1)' }, { k: 'NFR', f: 'if(TY==1,NC*NF,NC)' }],
      parts: bParts('جنب', '2', 'D', 'H').concat(bParts('سقف وأرضية', '2', 'IW', 'D'), bParts('قاطوع', 'NC-1', 'D-1', 'H-2*T'), bParts('رف', '(TY==2)*NC*NF', 'CW', 'D-2'),
        bParts('رف قلاب داخلي', '(TY==1)*NC*NF', 'CW', 'D-6'), [back('ضهر', '1', 'W-0.4', 'H-0.4')], bParts('ضلفة', 'NFR', 'FW', 'FH', 'FM', 'front')),
      accs: [{ mat: 'wd_flap', qty: '(TY==1)*NFR*2' }].concat(doorHW('(TY==2)*NFR', 'FH'), handles('NFR'), [{ mat: 'wd_pin', qty: '(TY==2)*4*NC*NF' }, { mat: 'wd_lev', qty: '4' }, { mat: 'wd_screw', qty: '12+4*NC*NF' },
        eb('wd_edge', '2*H+2*W+(NC-1)*H+NC*NF*CW'), eb('wd_edge2', 'NFR*2*(FW+FH)'), { mat: 'wd_glue', qty: '1' }]),
      labor: 'W*H/10000*450'
    }));
    // ---------- دولاب حمام ----------
    out.push(T(p + '_vanity', {
      ind: 'wood', name: 'Bathroom Vanity • دولاب حمام', icon: '🚿',
      smart: sm('units', 'دولاب حوض حمام (معلق أو على رجول) بضلف أو أدراج — الأفضل خشب أخضر مقاوم للرطوبة.'),
      inputs: [{ k: 'W', label: 'العرض', def: 80 }, { k: 'H', label: 'الارتفاع', def: 55 }, { k: 'D', label: 'العمق', def: 46 },
        { k: 'FT', label: 'الوش', t: 'choice', def: 1, ch: [[1, 'ضلفتين'], [2, 'درجين'], [3, 'ضلفة واحدة']] }, { k: 'MIR', label: 'مراية + وحدة علوية', t: 'bool', def: 1 },
        Object.assign({}, CM_IN, { def: 8 }), Object.assign({}, FM_IN, { def: 8 }), HG_IN, SL_IN, HDL_IN, T_IN, wg('GP', 'خلوص الأوش (سم)', 0.2), wg('RC', 'خلوص المجرى لكل جنب (سم)', 1.3)],
      derived: [{ k: 'IW', f: 'W-2*T' }, { k: 'NL', f: 'if(FT==1,2,if(FT==3,1,0))' }, { k: 'NDV', f: '(FT==2)*2' }, { k: 'LW', f: 'round((W-(max(NL,1)+1)*GP)/max(NL,1),1)' }, { k: 'FH', f: 'round(H-2*GP,1)' }, { k: 'DH', f: 'round((H-3*GP)/2,1)' }],
      parts: bParts('جنب', '2', 'D', 'H').concat(bParts('أرضية', '1', 'IW', 'D'), bParts('مربط فوق', '2', 'IW', '10'), [back('ضهر', '1', 'W-0.4', 'H-0.4')],
        bParts('ضلفة', 'NL', 'LW', 'FH', 'FM', 'front'), drawers('NDV', 'IW', 'D-15', 'DH', 'W-0.4'), [{ name: 'مراية', mat: 'wd_mirror', qty: 'MIR', w: 'W', h: '70', group: 'glass' }], bParts('وحدة علوية — جنب', '2*MIR', '15', '70'), bParts('وحدة علوية — رف', '2*MIR', 'IW', '14')),
      accs: doorHW('NL', 'FH').concat(drawerHW('NDV'), handles('NL+NDV'), [{ mat: 'wd_screw', qty: '12+8*NDV' }, eb('wd_edge', '2*H+W+NDV*4*(D-20)+MIR*(140+2*W)'), eb('wd_edge2', 'NL*2*(LW+FH)+NDV*2*(W+DH)'), { mat: 'wd_glue', qty: '1' }]),
      labor: '600+MIR*250'
    }));
    // ---------- مكتبة ----------
    out.push(T(p + '_book', {
      ind: 'wood', name: 'Bookcase • مكتبة', icon: '📚',
      smart: sm('office', 'مكتبة: رفوف مفتوحة فوق، وضلف مقفولة تحت لو حبيت.'),
      inputs: [{ k: 'W', label: 'العرض', def: 120 }, { k: 'H', label: 'الارتفاع', def: 200 }, { k: 'D', label: 'العمق', def: 35 },
        { k: 'NC', label: 'عدد الأعمدة', t: 'choice', def: 2, ch: [[1, '1'], [2, '2'], [3, '3'], [4, '4']] }, { k: 'NSH', label: 'عدد الرفوف في العمود', def: 4 },
        { k: 'LD', label: 'ضلف تحت', t: 'bool', def: 1 }, { k: 'LDH', label: 'ارتفاع الجزء المقفول', def: 80 }, CM_IN, FM_IN, HG_IN, HDL_IN, T_IN, wg('GP', 'خلوص الضلف (سم)', 0.2)],
      derived: [{ k: 'IW', f: 'W-2*T' }, { k: 'CW', f: 'round((IW-(NC-1)*T)/NC,1)' }, { k: 'NDO', f: 'LD*NC' }, { k: 'LW', f: 'round(CW+T-GP,1)' }, { k: 'LHH', f: 'round(LDH-2*GP,1)' }],
      parts: bParts('جنب', '2', 'D', 'H').concat(bParts('سقف وأرضية', '2', 'IW', 'D'), bParts('قاطوع', 'NC-1', 'D-1', 'H-2*T'), bParts('رف', 'NC*NSH+LD*NC', 'CW', 'D-2'), [back('ضهر', '1', 'W-0.4', 'H-0.4')],
        bParts('ضلفة', 'NDO', 'LW', 'LHH', 'FM', 'front')),
      accs: doorHW('NDO', 'LHH').concat(handles('NDO'), [{ mat: 'wd_pin', qty: '4*NC*NSH' }, { mat: 'wd_screw', qty: '12+4*NC*(NSH+1)' }, { mat: 'wd_lev', qty: '4' },
        eb('wd_edge', '2*H+2*W+(NC-1)*H+NC*(NSH+LD)*CW'), eb('wd_edge2', 'NDO*2*(LW+LHH)'), { mat: 'wd_glue', qty: '1' }]),
      labor: 'W*H/10000*400'
    }));
    // ---------- تسريحة ----------
    out.push(T(p + '_dresser', {
      ind: 'wood', name: 'Dresser • تسريحة', icon: '🪞',
      smart: sm('bedroom', 'تسريحة: سطح + أدراج + مراية (بإطار خشب أو من غير).'),
      inputs: [{ k: 'W', label: 'العرض', def: 120 }, { k: 'H', label: 'ارتفاع السطح', def: 78 }, { k: 'D', label: 'العمق', def: 45 },
        { k: 'NDR', label: 'عدد الأدراج', t: 'choice', def: 3, ch: [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [6, '6']] }, { k: 'MW', label: 'عرض المراية', def: 80 }, { k: 'MH', label: 'ارتفاع المراية', def: 100 },
        { k: 'MF', label: 'إطار خشب للمراية', t: 'bool', def: 1 }, CM_IN, FM_IN, SL_IN, HDL_IN, T_IN, wg('RC', 'خلوص المجرى لكل جنب (سم)', 1.3)],
      derived: [{ k: 'IW', f: 'W-2*T' }, { k: 'CW', f: 'round(if(NDR>3,(IW-T)/2,IW),1)' }, { k: 'NR', f: 'if(NDR>3,NDR/2,NDR)' }, { k: 'FH', f: 'round((H-2*T)/NR-0.3,1)' }],
      parts: bParts('سطح', '1', 'W', 'D').concat(bParts('جنب', '2', 'D-1', 'H-T'), bParts('أرضية', '1', 'IW', 'D-2'), bParts('قاطوع', '(NDR>3)', 'D-2', 'H-2*T'), [back('ضهر', '1', 'W-0.4', 'H-0.4')],
        drawers('NDR', 'CW', 'D-3', 'FH', 'CW+T-0.4'), [{ name: 'مراية', mat: 'wd_mirror', qty: '1', w: 'MW', h: 'MH', group: 'glass' }], bParts('إطار المراية', 'MF', 'MW+10', 'MH+10', 'FM', 'front')),
      accs: drawerHW('NDR').concat(handles('NDR'), [{ mat: 'wd_lev', qty: '4' }, { mat: 'wd_screw', qty: '10+8*NDR' }, eb('wd_edge2', '2*(W+D)+NDR*2*(CW+FH)+MF*2*(MW+MH+20)'), eb('wd_edge', '2*H+NDR*4*(D-8)'), { mat: 'wd_glue', qty: '1' }]),
      labor: '800+NDR*150'
    }));
    return out;
  }
  WD_BR.forEach(b => woodSystems(b).forEach(t => TEMPLATES.push(t)));

  // ---------- من غير ماركة: سراير وأبواب وتجاليد وألواح ----------
  const wsm = (type, brand, desc) => ({ type, brandId: 'std', brand, series: '', verified: false, desc });
  TEMPLATES.push(
    T('wf_bed', {
      ind: 'wood', name: 'Bed • سرير', icon: '🛏️',
      smart: wsm('bedroom', 'عام', 'سرير على مقاس المرتبة: جناب ورجول وضهر (هيدبورد) وعروق، ومخزن تحت بمكابس هيدروليك أو أدراج لو حبيت.'),
      inputs: [{ k: 'W', label: 'عرض المرتبة (90 / 120 / 160 / 180)', def: 160 }, { k: 'H', label: 'طول المرتبة (190 / 200)', def: 200 },
        { k: 'SH', label: 'ارتفاع الجناب', def: 35 }, { k: 'HB', label: 'ارتفاع الضهر (الهيدبورد) من الأرض', def: 120 },
        { k: 'ST', label: 'التخزين', t: 'choice', def: 1, ch: [[0, 'من غير'], [1, 'مكابس هيدروليك (القاعدة بتترفع)'], [2, 'درجين تحت']] },
        { k: 'SLS', label: 'المسافة بين العروق', def: 7 }, CM_IN, FM_IN, T_IN, wg('MG', 'خلوص المرتبة (سم)', 2)],
      derived: [{ k: 'IW', f: 'W+MG' }, { k: 'IL', f: 'H+MG' }, { k: 'NSL', f: 'ceil(IL/(7+SLS))' }],
      parts: bParts('جنب السرير', '2', 'IL+2*T', 'SH', 'FM', 'front').concat(bParts('رجلية', '1', 'IW', 'SH', 'FM', 'front'), bParts('ضهر (هيدبورد)', '1', 'IW+2*T', 'HB', 'FM', 'front'),
        bParts('قاعدة المخزن', '(ST==1)*2', 'IW', 'round(IL/2,1)', 'CM'), bParts('قاطوع وسط', '1', 'IL', 'SH-T', 'CM'),
        [{ name: 'عرق سرير', mat: 'wd_slat', qty: '(ST!=1)*NSL', len: 'IW', angle: '90°', group: 'slat' }, { name: 'مرابط عروق (جانبي)', mat: 'wd_stud', qty: '2', len: 'IL', angle: '90°', group: 'slat' }],
        bParts('وش درج', '(ST==2)*2', 'round(IL/2-2,1)', 'round(SH-8,1)', 'FM', 'front'), bParts('جنب درج', '(ST==2)*4', 'round(IW/2-10,0)', 'round(SH-12,1)')),
      accs: [{ mat: 'wd_hyd', qty: '(ST==1)' }, { mat: 'wh_china_slideB', qty: '(ST==2)*2' }, { mat: 'wd_lev', qty: '6' }, { mat: 'wd_screw', qty: '24+NSL*2' },
        eb('wd_edge2', '2*(IL+2*T)+IW+2*(IW+HB)'), { mat: 'wd_glue', qty: '1' }],
      labor: '1500+(ST>0)*500'
    }),
    T('wf_door', {
      ind: 'wood', name: 'Interior Door • باب خشب داخلي', icon: '🚪',
      smart: wsm('wdoor', 'عام', 'باب داخلي بالحلق والبرواز: كبس HDF مضغوط أو MDF أملس أو حشو جاهز أو زان مصمت، ويحسب الإطار والحشو والمفصلات والكالون.'),
      inputs: [{ k: 'W', label: 'عرض فتحة الحيطة', def: 90 }, { k: 'H', label: 'ارتفاع فتحة الحيطة', def: 215 }, { k: 'WT', label: 'تخانة الحيطة (عرض الحلق)', def: 15 },
        { k: 'DT', label: 'نوع الضلفة', t: 'choice', def: 1, ch: [[1, 'كبس — جلدة HDF مضغوطة'], [2, 'كبس — MDF أملس (للدهان)'], [3, 'خشب حشو (جاهز)'], [4, 'زان مصمت (جاهز)']] },
        { k: 'ARC', label: 'برواز (كرنيشة) من الناحيتين', t: 'bool', def: 1 }, { k: 'GLS', label: 'شباك زجاج في الضلفة', t: 'bool', def: 0 },
        wg('FT', 'تخانة الحلق (سم)', 4), wg('DG', 'خلوص الضلفة من الحلق (سم)', 0.3), wg('BG', 'خلوص تحت الضلفة (سم)', 1), wg('ST', 'عرض إطار الضلفة الداخلي (سم)', 4)],
      derived: [{ k: 'LW', f: 'round(W-2*FT-2*DG,1)' }, { k: 'LH', f: 'round(H-FT-DG-BG,1)' }, { k: 'KB', f: '(DT<=2)' }],
      parts: [{ name: 'حلق جنب', mat: 'wd_frame', qty: '2', len: 'H', angle: '90°', group: 'frame' }, { name: 'حلق راس', mat: 'wd_frame', qty: '1', len: 'W', angle: '90°', group: 'frame' },
        { name: 'برواز جنب', mat: 'wd_arch', qty: 'ARC*4', len: 'H+7', angle: '45°', group: 'frame' }, { name: 'برواز راس', mat: 'wd_arch', qty: 'ARC*2', len: 'W+14', angle: '45°', group: 'frame' },
        { name: 'إطار الضلفة — قايم', mat: 'wd_stud', qty: 'KB*2', len: 'LH', angle: '90°', group: 'leaf' }, { name: 'إطار الضلفة — عرضي', mat: 'wd_stud', qty: 'KB*(3+GLS)', len: 'LW-2*ST', angle: '90°', group: 'leaf' },
        { name: 'جلدة الضلفة HDF', mat: 'wd_dskin', qty: '(DT==1)*2', w: 'LW', h: 'LH', group: 'front' }, { name: 'جلدة الضلفة MDF', mat: 'wd_mdf6', qty: '(DT==2)*2', w: 'LW', h: 'LH', group: 'front' },
        { name: 'زجاج شباك الضلفة', mat: 'wd_glass', qty: 'GLS', w: 'round(LW-2*ST-8,1)', h: '60', group: 'glass' }],
      accs: [{ mat: 'wd_dleaf', qty: '(DT==3)' }, { mat: 'wd_dsolid', qty: '(DT==4)' }, { mat: 'wd_honey', qty: 'KB*round(LW*LH/10000,2)' }, { mat: 'wd_dhinge', qty: '3' },
        { mat: 'wd_lock', qty: '1' }, { mat: 'wd_knob', qty: '1' }, { mat: 'wd_stop', qty: '1' }, { mat: 'wd_dseal', qty: 'round((2*H+W)/100,1)' }, { mat: 'wd_glue', qty: '1' }, { mat: 'wd_nail', qty: '1' },
        { mat: 'wd_putty', qty: '(DT==2)*round(2*LW*LH/10000,2)' }],
      labor: '1*650'
    }),
    T('wf_clad', {
      ind: 'wood', name: 'Wall Cladding • تجليد حيطة', icon: '🧱',
      smart: wsm('clad', 'عام', 'تجليد حيطة: بانوهات MDF أو شرائح WPC / خشب على مدادات — البرنامج بيحسب الألواح أو الشرائح والمدادات والكلبسات.'),
      inputs: [{ k: 'W', label: 'عرض الحيطة', def: 300 }, { k: 'H', label: 'ارتفاع الحيطة', def: 270 },
        { k: 'TY', label: 'النوع', t: 'choice', def: 2, ch: [[1, 'بانوهات MDF / HPL (ألواح)'], [2, 'شرائح WPC / بديل خشب'], [3, 'شرائح خشب ديكور بفواصل (قواطيع)']] },
        { k: 'PN', label: 'عدد البانوهات في العرض', def: 3 }, { k: 'SW', label: 'عرض الشريحة', def: 16 }, { k: 'SG', label: 'الفاصل بين الشرائح', def: 0 }, FM_IN, wg('BS', 'المسافة بين المدادات (سم)', 40)],
      derived: [{ k: 'NS', f: 'ceil(W/max(SW+SG,1))' }, { k: 'NB', f: 'ceil(H/max(BS,10))+1' }, { k: 'PWd', f: 'round(W/max(PN,1)-0.2,1)' }],
      parts: bParts('بانوه', '(TY==1)*PN', 'PWd', 'H', 'FM', 'front').concat([{ name: 'شريحة WPC', mat: 'wd_wpc', qty: '(TY==2)*NS', len: 'H', angle: '90°', group: 'clad' },
        { name: 'شريحة خشب', mat: 'wd_slatw', qty: '(TY==3)*NS', len: 'H', angle: '90°', group: 'clad' }, { name: 'مداد خشب', mat: 'wd_batten', qty: 'NB', len: 'W', angle: '90°', group: 'clad' }]),
      accs: [{ mat: 'wd_clip', qty: '(TY>1)*NS*NB' }, { mat: 'wd_nail', qty: 'round(A/3+0.49,0)' }, { mat: 'wd_glue', qty: 'round(A/4+0.49,0)' }, eb('wd_edge2', '(TY==1)*PN*2*(PWd+H)')],
      labor: 'A*250'
    }),
    T('wf_panel', {
      ind: 'wood', name: 'Cut Panel • لوح بالمقاس', icon: '▭',
      smart: wsm('wpanel', 'عام', 'أي لوح بالمقاس (رف، سطح، ترابيزة، قاطوع) من أي خشب، بشريط الحرف.'),
      inputs: [{ k: 'W', label: 'الطول', def: 120 }, { k: 'H', label: 'العرض', def: 60 }, FM_IN, { k: 'EB', label: 'شريط حرف', t: 'choice', def: 4, ch: [[0, 'من غير'], [1, 'حرف واحد'], [2, 'حرفين طول'], [4, 'الأربع حروف']] }],
      parts: bParts('لوح', '1', 'W', 'H', 'FM', 'front'),
      accs: [eb('wd_edge2', 'if(EB==4,2*(W+H),if(EB==2,2*W,EB*W))')],
      labor: 'A*80'
    }),
    T('wf_table', {
      ind: 'wood', name: 'Table • ترابيزة', icon: '🍽️',
      smart: wsm('wpanel', 'عام', 'ترابيزة سفرة أو أنتريه أو مكتب: سطح + 4 رجول + إطار تحت السطح.'),
      inputs: [{ k: 'W', label: 'الطول', def: 160 }, { k: 'H', label: 'العرض', def: 90 }, { k: 'TH', label: 'ارتفاع الترابيزة', def: 76 }, FM_IN, CM_IN],
      parts: bParts('سطح الترابيزة', '1', 'W', 'H', 'FM', 'front').concat(bParts('رجل (لوحين متلزقين)', '8', '8', 'TH-1.8', 'CM'), bParts('إطار تحت السطح — طول', '2', 'W-20', '10', 'CM'), bParts('إطار تحت السطح — عرض', '2', 'H-20', '10', 'CM')),
      accs: [eb('wd_edge2', '2*(W+H)+8*2*TH'), { mat: 'wd_screw', qty: '16' }, { mat: 'wd_glue', qty: '1' }],
      labor: '500'
    })
  );
  // ---------- أرضيات وأسقف خشب وبرجولات ----------
  MATERIALS.push(
    WA('wd_park', 'علبة باركيه HDF 8 مم', { unit: 'علبة' }), WA('wd_parkn', 'باركيه خشب طبيعي', { unit: 'م²' }), WA('wd_spc', 'أرضيات SPC / فينيل', { unit: 'م²' }), WA('wd_under', 'فرشة تحت الباركيه', { unit: 'م²' }),
    WB('wd_skirt', 'وزرة باركيه', { length: 240 }), WA('wd_trans', 'بروفيل عتبة / نهاية باركيه'), WA('wd_ceilp', 'لوح سقف MDF / بديل خشب', { unit: 'م²' }), WA('wd_spot', 'فتحة سبوت لايت'),
    WB('wd_post', 'عرق برجولة 12×12 سم'), WB('wd_beam', 'كمرة خشب 7×20 سم'), WB('wd_raft', 'عارضة خشب 5×15 سم'), WB('wd_lath', 'شريحة برجولة 3×5 سم'),
    WA('wd_varn', 'ورنيش / حماية خشب خارجي', { unit: 'م²' }), WA('wd_pbrk', 'كانة / فلنشة عمود خشب'), WA('wd_bolt', 'مسامير وصواميل تجميع', { unit: 'علبة' })
  );
  TEMPLATES.push(
    T('wf_floor', {
      ind: 'wood', name: 'Wood Flooring • باركيه / أرضيات', icon: '🟫',
      smart: wsm('wfloor', 'عام', 'أرضية باركيه HDF أو خشب طبيعي أو SPC: البرنامج بيحسب العلب بالهالك، والفرشة، والوزرة بعد خصم الأبواب، والعتب.'),
      inputs: [{ k: 'W', label: 'طول الأوضة', def: 500 }, { k: 'H', label: 'عرض الأوضة', def: 400 },
        { k: 'TY', label: 'النوع', t: 'choice', def: 1, ch: [[1, 'باركيه HDF (علب)'], [2, 'باركيه خشب طبيعي'], [3, 'SPC / فينيل']] },
        { k: 'PK', label: 'مساحة العلبة (م²)', def: 2.2 }, { k: 'WST', label: 'الهالك %', def: 8 }, { k: 'ND', label: 'عدد الأبواب', def: 1 }, { k: 'DWD', label: 'عرض الباب', def: 90 },
        { k: 'SK', label: 'وزرة', t: 'bool', def: 1 }],
      derived: [{ k: 'AR', f: 'round(W*H/10000*(1+WST/100),2)' }, { k: 'PER', f: 'round(2*(W+H)-ND*DWD,1)' }, { k: 'NSK', f: 'SK*ceil(PER/230)' }],
      parts: [{ name: 'وزرة', mat: 'wd_skirt', qty: 'NSK', len: 'round(PER/max(NSK,1),1)', angle: '45°', group: 'clad' }],
      accs: [{ mat: 'wd_park', qty: '(TY==1)*ceil(AR/max(PK,0.5))' }, { mat: 'wd_parkn', qty: '(TY==2)*AR' }, { mat: 'wd_spc', qty: '(TY==3)*AR' }, { mat: 'wd_under', qty: '(TY!=3)*round(W*H/10000*1.05,2)' },
        { mat: 'wd_trans', qty: 'ND' }, { mat: 'wd_nail', qty: 'SK' }],
      labor: 'A*90'
    }),
    T('wf_ceil', {
      ind: 'wood', name: 'Wood Ceiling • سقف خشب / بديل خشب', icon: '🪵',
      smart: wsm('wfloor', 'عام', 'سقف أو جزء سقف خشب: شرائح WPC أو ألواح MDF أو بيمز ديكور، على مدادات، مع فتحات السبوتات.'),
      inputs: [{ k: 'W', label: 'طول السقف', def: 400 }, { k: 'H', label: 'عرض السقف', def: 300 },
        { k: 'TY', label: 'النوع', t: 'choice', def: 1, ch: [[1, 'شرائح WPC / بديل خشب'], [2, 'ألواح MDF / بديل خشب'], [3, 'بيمز ديكور (عروق ظاهرة)']] },
        { k: 'SW', label: 'عرض الشريحة / المسافة بين البيمز', def: 16 }, { k: 'NSP', label: 'عدد السبوتات', def: 6 }, wg('BS', 'المسافة بين المدادات (سم)', 40)],
      derived: [{ k: 'NS', f: 'ceil(H/max(SW,4))' }, { k: 'NB', f: 'ceil(W/max(BS,20))+1' }, { k: 'SG', f: 'ceil(W/280)' }],
      parts: [{ name: 'شريحة سقف', mat: 'wd_wpc', qty: '(TY==1)*NS*SG', len: 'round(W/SG,1)', angle: '90°', group: 'clad' }, { name: 'بيم ديكور', mat: 'wd_raft', qty: '(TY==3)*NS*ceil(W/390)', len: 'round(W/ceil(W/390),1)', angle: '90°', group: 'clad' },
        { name: 'مداد', mat: 'wd_batten', qty: 'NB*ceil(H/390)', len: 'round(H/ceil(H/390),1)', angle: '90°', group: 'clad' }],
      accs: [{ mat: 'wd_ceilp', qty: '(TY==2)*round(A*1.05,2)' }, { mat: 'wd_clip', qty: '(TY==1)*NS*NB' }, { mat: 'wd_spot', qty: 'NSP' }, { mat: 'wd_nail', qty: 'round(A/4+0.49,0)' }, { mat: 'wd_glue', qty: '(TY==3)*1' }],
      labor: 'A*300'
    }),
    T('wf_pergola', {
      ind: 'wood', name: 'Wood Pergola • برجولة خشب', icon: '⛱️',
      smart: wsm('wfloor', 'عام', 'برجولة خشب للجناين والأسطح: أعمدة وكمرات وعوارض كل مسافة وشرايح فوق لو حبيت، ومعالجة ورنيش للخارج.'),
      inputs: [{ k: 'W', label: 'العرض', def: 400 }, { k: 'H', label: 'الارتفاع', def: 260 }, { k: 'D', label: 'العمق', def: 300 },
        { k: 'RS', label: 'المسافة بين العوارض', def: 50 }, { k: 'LT', label: 'شرايح فوق العوارض', t: 'bool', def: 1 }, { k: 'LS', label: 'المسافة بين الشرايح', def: 15 }, { k: 'WALL', label: 'جنب منها على الحيطة', t: 'bool', def: 0 }],
      derived: [{ k: 'NP', f: 'if(WALL,2,4)+(W>450)*if(WALL,1,2)' }, { k: 'NR', f: 'ceil(W/max(RS,20))+1' }, { k: 'NL', f: 'LT*ceil((D+40)/max(LS,6))' }, { k: 'BG', f: 'ceil((W+40)/390)' }],
      parts: [{ name: 'عمود', mat: 'wd_post', qty: 'NP', len: 'H', angle: '90°', group: 'frame' }, { name: 'كمرة', mat: 'wd_beam', qty: '(2-WALL)*BG', len: 'round((W+40)/BG,1)', angle: '90°', group: 'frame' },
        { name: 'عارضة', mat: 'wd_raft', qty: 'NR*ceil((D+40)/390)', len: 'round((D+40)/ceil((D+40)/390),1)', angle: '90°', group: 'frame' }, { name: 'شريحة', mat: 'wd_lath', qty: 'NL*BG', len: 'round((W+40)/BG,1)', angle: '90°', group: 'frame' }],
      accs: [{ mat: 'wd_pbrk', qty: 'NP' }, { mat: 'wd_bolt', qty: '1+ceil(NR/10)' }, { mat: 'wd_varn', qty: 'round(((W+40)*(D+40)/10000)*2.2+NP*H/100*0.5,1)' }],
      labor: 'W*D/10000*400'
    })
  );
  // ======================= حدادة (أبواب وبوابات وحمايات ودرابزين وأسوار ومظلات وهناجر ورول) =======================
  // Weights are steel nominal weights (kg/m or kg/m²) so the report shows the kilos and iron can be priced by the kilo.
  const kgTube = (a, b, t) => Math.round((2 * (a + b) - 4 * t) * t * 0.00785 * 100) / 100;
  const kgAng = (a, t) => Math.round((2 * a - t) * t * 0.00785 * 100) / 100;
  const IB = (id, name, kg, o) => M(id, Object.assign({ ind: 'iron', kind: 'bar', name, code: '', weight: kg, length: 600, price: 0, priceMode: 'kg' }, o || {}));
  const IS = (id, name, t, o) => M(id, Object.assign({ ind: 'iron', kind: 'sheet', name, w: 200, h: 100, weight: Math.round(t * 7.85 * 100) / 100, price: 0, priceMode: 'kg', grain: false }, o || {}));
  const IA = (id, name, o) => M(id, Object.assign({ ind: 'iron', kind: 'acc', name, unit: 'قطعة', price: 0 }, o || {}));
  // sections offered in the choices: [id, label, face width cm]
  const IR_TUBES = [['ir_tube20', 'ماسورة مربعة 2×2 سم', 2], ['ir_t25', 'ماسورة مربعة 2.5×2.5 سم', 2.5], ['ir_t30', 'ماسورة مربعة 3×3 سم', 3], ['ir_tube40', 'ماسورة مربعة 4×4 سم', 4],
    ['ir_t50', 'ماسورة مربعة 5×5 سم', 5], ['ir_t60', 'ماسورة مربعة 6×6 سم', 6], ['ir_t80', 'ماسورة مربعة 8×8 سم', 8], ['ir_t100', 'ماسورة مربعة 10×10 سم', 10],
    ['ir_r24', 'ماسورة مستطيلة 2×4 سم', 2], ['ir_r46', 'ماسورة مستطيلة 4×6 سم', 4], ['ir_r48', 'ماسورة مستطيلة 4×8 سم', 4], ['ir_r510', 'ماسورة مستطيلة 5×10 سم', 5]];
  MATERIALS.forEach(m => { if (m.id === 'ir_tube20') Object.assign(m, { name: 'ماسورة مربعة 2×2 سم (1.2 مم)', weight: kgTube(20, 20, 1.2), priceMode: 'kg' });
    if (m.id === 'ir_tube40') Object.assign(m, { name: 'ماسورة مربعة 4×4 سم (1.5 مم)', weight: kgTube(40, 40, 1.5), priceMode: 'kg' });
    if (m.id === 'ir_angle') Object.assign(m, { name: 'زاوية 4×4 سم (4 مم)', weight: kgAng(40, 4), priceMode: 'kg' });
    if (m.id === 'ir_sq12') Object.assign(m, { name: 'حديد مربع مصمت 12 مم', weight: 1.13, priceMode: 'kg' });
    if (m.id === 'ir_sheet') Object.assign(m, { name: 'لوح صاج 1.5 مم (2.5×1.25 م)', w: 250, h: 125, weight: 11.78, priceMode: 'kg' }); });
  MATERIALS.push(
    IB('ir_t25', 'ماسورة مربعة 2.5×2.5 سم (1.2 مم)', kgTube(25, 25, 1.2)), IB('ir_t30', 'ماسورة مربعة 3×3 سم (1.5 مم)', kgTube(30, 30, 1.5)),
    IB('ir_t50', 'ماسورة مربعة 5×5 سم (2 مم)', kgTube(50, 50, 2)), IB('ir_t60', 'ماسورة مربعة 6×6 سم (2 مم)', kgTube(60, 60, 2)),
    IB('ir_t80', 'ماسورة مربعة 8×8 سم (2.5 مم)', kgTube(80, 80, 2.5)), IB('ir_t100', 'ماسورة مربعة 10×10 سم (3 مم)', kgTube(100, 100, 3)),
    IB('ir_r24', 'ماسورة مستطيلة 2×4 سم (1.5 مم)', kgTube(20, 40, 1.5)), IB('ir_r46', 'ماسورة مستطيلة 4×6 سم (1.8 مم)', kgTube(40, 60, 1.8)),
    IB('ir_r48', 'ماسورة مستطيلة 4×8 سم (2 مم)', kgTube(40, 80, 2)), IB('ir_r510', 'ماسورة مستطيلة 5×10 سم (2.5 مم)', kgTube(50, 100, 2.5)),
    IB('ir_a30', 'زاوية 3×3 سم (3 مم)', kgAng(30, 3)), IB('ir_a50', 'زاوية 5×5 سم (5 مم)', kgAng(50, 5)), IB('ir_a60', 'زاوية 6×6 سم (6 مم)', kgAng(60, 6)),
    IB('ir_f30', 'حديد مبسط 3 سم × 5 مم', 1.18), IB('ir_f40', 'حديد مبسط 4 سم × 5 مم', 1.57), IB('ir_f50', 'حديد مبسط 5 سم × 6 مم', 2.36),
    IB('ir_sq14', 'حديد مربع مصمت 14 مم', 1.54), IB('ir_sq16', 'حديد مربع مصمت 16 مم', 2.01), IB('ir_rb12', 'حديد مدور مصمت 12 مم', 0.89),
    IB('ir_p1', 'ماسورة مدورة 1 بوصة', 1.55), IB('ir_p15', 'ماسورة مدورة 1.5 بوصة', 2.82), IB('ir_p2', 'ماسورة مدورة 2 بوصة', 3.9), IB('ir_p3', 'ماسورة مدورة 3 بوصة', 6.36),
    IB('ir_c10', 'مجرى (شاسيه) U 10 سم', 10.6, { length: 1200 }), IB('ir_ipe120', 'كمرة IPE 120', 10.4, { length: 1200 }), IB('ir_ipe160', 'كمرة IPE 160', 15.8, { length: 1200 }), IB('ir_ipe200', 'كمرة IPE 200', 22.4, { length: 1200 }),
    IB('ir_guide', 'مجرى باب رول جانبي', 2.5), IB('ir_axle', 'عمود باب رول (ماسورة 4 بوصة)', 9.0),
    IS('ir_s10', 'لوح صاج 1 مم (2.5×1.25 م)', 1, { w: 250, h: 125 }), IS('ir_s12', 'لوح صاج 1.2 مم (2.5×1.25 م)', 1.2, { w: 250, h: 125 }), IS('ir_s20', 'لوح صاج 2 مم (2.5×1.25 م)', 2, { w: 250, h: 125 }), IS('ir_s30', 'لوح صاج 3 مم (2×1 م)', 3),
    IS('ir_chk', 'صاج بقلاوة 3 مم (2×1 م)', 3.4), IS('ir_perf', 'صاج مخرم / ليزر 1.5 مم (2.5×1.25 م)', 1.2, { w: 250, h: 125 }),
    M('ir_glass', { ind: 'iron', kind: 'sheet', name: 'زجاج 6 مم (للأبواب)', w: 321, h: 225, price: 0, priceMode: 'm2', grain: false }),
    IA('ir_roof', 'صاج معرج مجلفن للأسقف', { unit: 'م²' }), IA('ir_sand', 'ساندوتش بانل 5 سم', { unit: 'م²' }), IA('ir_poly', 'بولي كربونات 6 مم', { unit: 'م²' }), IA('ir_fab', 'قماش / مشمع مظلات', { unit: 'م²' }),
    IA('ir_mesh', 'شبك حديد مجلفن', { unit: 'م²' }), IA('ir_deck', 'صاج ديك للأسقف الخرسانية', { unit: 'م²' }), IA('ir_board', 'سطح (خشب / رخام) جاهز'), IA('ir_slat', 'شرائح باب رول', { unit: 'م²' }),
    IA('ir_hgate', 'مفصلة بوابة تقيلة (بلية)'), IA('ir_bolt', 'ترباس'), IA('ir_handle', 'طقم مقبض باب', { unit: 'طقم' }), IA('ir_eye', 'عين سحرية'),
    IA('ir_wheel', 'عجلة بوابة جرار'), IA('ir_track', 'قضيب بوابة جرار أرضي', { unit: 'متر' }), IA('ir_guider', 'عجل علوي (دليل) بوابة'), IA('ir_stopper', 'ستوب بوابة'),
    IA('ir_mslide', 'طقم موتور بوابة جرار', { unit: 'طقم' }), IA('ir_mswing', 'طقم موتور بوابة مفصلي', { unit: 'طقم' }), IA('ir_mroll', 'موتور باب رول + ريموت', { unit: 'طقم' }),
    IA('ir_spring', 'سوستة باب رول'), IA('ir_rlock', 'كالون باب رول'), IA('ir_rbox', 'صندوق باب رول', { unit: 'متر' }), IA('ir_rbrk', 'كرسي عمود رول'),
    IA('ir_spear', 'رأس حربة'), IA('ir_orn', 'زخرفة / وردة مسبوكة'), IA('ir_cap', 'طبة ماسورة'), IA('ir_plate', 'فلنشة قاعدة'), IA('ir_anchor', 'مسمار تثبيت (فيشر / جويط)'),
    IA('ir_rscrew', 'مسامير سقف بالجوان'), IA('ir_gutter', 'مزراب (سقاطة)', { unit: 'متر' }), IA('ir_brace', 'شداد تقوية'), IA('ir_rbolt', 'مسمار راك'),
    IA('ir_paintm', 'دهان (سلاقون + وش)', { unit: 'م²' }), IA('ir_elec', 'دهان الكتروستاتيك', { unit: 'م²' }), IA('ir_galv', 'جلفنة', { unit: 'كجم' }), IA('ir_disc', 'صاروخ قطع وصنفرة')
  );
  const tubeCh = (ids, def) => ({ t: 'choice', def: IR_TUBES.findIndex(x => x[0] === def) + 1, ch: IR_TUBES.map((x, i) => [i + 1, x[1]]).filter((x, i) => ids.includes(IR_TUBES[i][0])) });
  const TUB = (k, label, ids, def) => Object.assign({ k, label }, tubeCh(ids, def));
  // bar rows for a section choice var: one row per section id, only the chosen one counts
  const tParts = (name, qty, len, v, ang, grp) => IR_TUBES.map((x, i) => ({ name, mat: x[0], qty: '(' + qty + ')*(' + v + '==' + (i + 1) + ')', len, angle: ang || '90°', group: grp || 'frame' }));
  const faceOf = v => IR_TUBES.map((x, i) => '(' + v + '==' + (i + 1) + ')*' + x[2]).join('+');
  const FIN_IN = { k: 'FIN', label: 'التشطيب', t: 'choice', def: 1, ch: [[1, 'سلاقون + دهان'], [2, 'دهان الكتروستاتيك'], [3, 'جلفنة + دهان'], [0, 'من غير']] };
  const finish = area => [{ mat: 'ir_paintm', qty: '(FIN==1)*round(' + area + ',1)' }, { mat: 'ir_elec', qty: '(FIN==2)*round(' + area + ',1)' }, { mat: 'ir_paintm', qty: '(FIN==3)*round(' + area + ',1)' }];
  const work = joints => [{ mat: 'ir_rod', qty: 'max(0.5,round((' + joints + ')*0.03,1))' }, { mat: 'ir_disc', qty: 'max(1,round((' + joints + ')/40+0.49,0))' }];
  const ism = (type, desc) => ({ type, brandId: 'std', brand: 'عام', series: '', verified: false, desc: desc + ' الأوزان بالكيلو محسوبة في التقرير، والخلوصات في «📏 مقاسات القطاع».' });
  const ig = (k, label, def) => ({ k, label, def, adv: true });
  const SP = 580; // max piece length before splitting a long member (bar 6 m minus waste)

  TEMPLATES.push(
    // ---------- أبواب حديد ----------
    T('is_door', {
      ind: 'iron', name: 'Steel Door • باب حديد', icon: '🚪',
      smart: ism('idoor', 'باب حديد (شقة، مدخل، سطح، خدمة): ضلفة أو ضلفتين أو ضلفة ونص، صاج من ناحية أو ناحيتين أو أسياخ وزجاج، وشراعة فوقه لو حبيت.'),
      inputs: [{ k: 'W', label: 'عرض الفتحة', def: 100 }, { k: 'H', label: 'ارتفاع الفتحة', def: 220 },
        { k: 'N', label: 'الضلف', t: 'choice', def: 1, ch: [[1, 'ضلفة'], [2, 'ضلفتين'], [3, 'ضلفة ونص']] },
        { k: 'CV', label: 'التكسية', t: 'choice', def: 1, ch: [[1, 'صاج من ناحية'], [2, 'صاج من الناحيتين'], [3, 'أسياخ + زجاج'], [4, 'نص صاج ونص أسياخ']] },
        { k: 'SHT', label: 'تخانة الصاج', t: 'choice', def: 2, ch: [[1, '1 مم'], [2, '1.2 مم'], [3, '1.5 مم'], [4, '2 مم']] },
        TUB('FR', 'قطاع الحلق', ['ir_tube40', 'ir_t50', 'ir_r46'], 'ir_tube40'), TUB('LF', 'قطاع إطار الضلفة', ['ir_r24', 'ir_t30', 'ir_tube40'], 'ir_r24'),
        { k: 'CR', label: 'عوارض داخلية', t: 'choice', def: 2, ch: [[1, '1'], [2, '2'], [3, '3']] }, { k: 'S', label: 'المسافة بين الأسياخ', def: 12 },
        { k: 'TOPL', label: 'شراعة فوق الباب', t: 'bool', def: 0 }, { k: 'TLH', label: 'ارتفاع الشراعة', def: 40 }, { k: 'TH', label: 'عتبة تحت', t: 'bool', def: 0 }, FIN_IN,
        ig('GP', 'خلوص الضلفة من الحلق (سم)', 0.5), ig('BG', 'خلوص تحت الضلفة (سم)', 1)],
      derived: [{ k: 'FF', f: faceOf('FR') }, { k: 'LFF', f: faceOf('LF') }, { k: 'DHH', f: 'H-TOPL*(TLH+FF)' },
        { k: 'IW', f: 'W-2*FF-2*GP-(N>1)*GP' }, { k: 'LW1', f: 'round(if(N==3,IW*2/3,IW/N),1)' }, { k: 'LW2', f: 'round(if(N==3,IW/3,IW/N),1)' }, { k: 'NL', f: 'min(N,2)' },
        { k: 'LH', f: 'round(DHH-FF-GP-BG,1)' }, { k: 'BL', f: 'round(LH-2*LFF,1)' }, { k: 'NB1', f: 'max(0,ceil((LW1-2*LFF)/S)-1)' }, { k: 'NB2', f: '(NL==2)*max(0,ceil((LW2-2*LFF)/S)-1)' }],
      parts: tParts('حلق — جنب', '2', 'H', 'FR', '45°').concat(tParts('حلق — راس', '1', 'W', 'FR', '45°'), tParts('حلق — عرضي فوق الضلفة', 'TOPL', 'W-2*FF', 'FR'), tParts('عتبة', 'TH', 'W-2*FF', 'FR'),
        tParts('ضلفة — قايم', '2*NL', 'LH', 'LF', '45°', 'leaf'), tParts('ضلفة كبيرة — عرضي', '2', 'LW1', 'LF', '45°', 'leaf'), tParts('ضلفة صغيرة — عرضي', '2*(NL==2)', 'LW2', 'LF', '45°', 'leaf'),
        tParts('ضلفة كبيرة — عارضة', 'CR', 'LW1-2*LFF', 'LF', '90°', 'leaf'), tParts('ضلفة صغيرة — عارضة', 'CR*(NL==2)', 'LW2-2*LFF', 'LF', '90°', 'leaf'),
        [{ name: 'سيخ', mat: 'ir_sq12', qty: '((CV==3)+(CV==4))*(NB1+NB2)', len: 'if(CV==4,round(BL/2,1),BL)', angle: '90°', group: 'infill' }],
        [['ir_s10', 1], ['ir_s12', 2], ['ir_sheet', 3], ['ir_s20', 4]].map(([m, k]) => ({ name: 'صاج ضلفة كبيرة', mat: m, qty: '(SHT==' + k + ')*if(CV==2,2,if(CV==1,1,0))+(SHT==' + k + ')*(CV==4)', w: 'LW1', h: 'if(CV==4,round(LH/2,1),LH)', group: 'sheet' })),
        [['ir_s10', 1], ['ir_s12', 2], ['ir_sheet', 3], ['ir_s20', 4]].map(([m, k]) => ({ name: 'صاج ضلفة صغيرة', mat: m, qty: '(NL==2)*((SHT==' + k + ')*if(CV==2,2,if(CV==1,1,0))+(SHT==' + k + ')*(CV==4))', w: 'LW2', h: 'if(CV==4,round(LH/2,1),LH)', group: 'sheet' })),
        [{ name: 'زجاج الضلفة', mat: 'ir_glass', qty: '(CV==3)', w: 'round(LW1-2*LFF,1)', h: 'BL', group: 'glass' }, { name: 'زجاج الضلفة الصغيرة', mat: 'ir_glass', qty: '(CV==3)*(NL==2)', w: 'round(LW2-2*LFF,1)', h: 'BL', group: 'glass' }],
        [['ir_s10', 1], ['ir_s12', 2], ['ir_sheet', 3], ['ir_s20', 4]].map(([m, k]) => ({ name: 'صاج الشراعة', mat: m, qty: 'TOPL*(SHT==' + k + ')', w: 'W-2*FF', h: 'TLH', group: 'sheet' }))),
      accs: [{ mat: 'ir_hinge', qty: 'NL*if(LH>150,3,2)' }, { mat: 'ir_lock', qty: '1' }, { mat: 'ir_handle', qty: '1' }, { mat: 'ir_bolt', qty: '(NL==2)*2' }, { mat: 'ir_eye', qty: '(CV<3)' },
        { mat: 'ir_anchor', qty: '6+2*TOPL' }].concat(finish('2.4*W*H/10000'), work('8+NL*(8+2*CR)+(NB1+NB2)*2')),
      labor: 'A*900'
    }),
    T('is_gate', {
      ind: 'iron', name: 'Gate • بوابة / باب جراج', icon: '🏡',
      smart: ism('idoor', 'بوابة فيلا أو باب جراج: مفصلي ضلفتين أو ضلفة، أو جرار على عجل وقضيب، صاج أو أسياخ أو شرائح، وموتور لو حبيت.'),
      inputs: [{ k: 'W', label: 'عرض الفتحة', def: 350 }, { k: 'H', label: 'ارتفاع البوابة', def: 220 },
        { k: 'TY', label: 'النوع', t: 'choice', def: 1, ch: [[1, 'مفصلي ضلفتين'], [3, 'مفصلي ضلفة واحدة'], [2, 'جرار على عجل']] },
        { k: 'CV', label: 'التكسية', t: 'choice', def: 1, ch: [[1, 'صاج كامل'], [2, 'أسياخ رأسي'], [3, 'شرائح أفقي (ساتر)'], [4, 'نص صاج تحت + أسياخ فوق']] },
        TUB('LF', 'قطاع إطار الضلفة', ['ir_tube40', 'ir_t50', 'ir_t60', 'ir_r48'], 'ir_t50'), TUB('PC', 'قطاع العمودين', ['ir_t80', 'ir_t100'], 'ir_t100'),
        { k: 'PST', label: 'أعمدة جديدة', t: 'bool', def: 1 }, { k: 'S', label: 'المسافة بين الأسياخ / الشرائح', def: 12 }, { k: 'SPK', label: 'رؤوس حراب فوق', t: 'bool', def: 0 },
        { k: 'MOT', label: 'موتور', t: 'bool', def: 0 }, FIN_IN, ig('GP', 'خلوص بين الضلف / من العمود (سم)', 1), ig('BG', 'خلوص تحت البوابة (سم)', 3), ig('OVL', 'زيادة البوابة الجرار عن الفتحة (سم)', 30)],
      derived: [{ k: 'LFF', f: faceOf('LF') }, { k: 'NL', f: 'if(TY==1,2,1)' }, { k: 'LW', f: 'round(if(TY==2,W+OVL,(W-(NL+1)*GP)/NL),1)' }, { k: 'LH', f: 'round(H-BG-(TY==2)*5,1)' },
        { k: 'NM', f: 'max(1,ceil(LW/120))-1' }, { k: 'IWW', f: 'round((LW-2*LFF-NM*LFF)/(NM+1),1)' }, { k: 'NB', f: 'NL*(NM+1)*max(0,ceil(IWW/S)-1)' }, { k: 'NS', f: 'NL*(NM+1)*max(0,ceil((LH-2*LFF)/S)-1)' }, { k: 'SHH', f: 'if(CV==4,(LH-2*LFF)/2,LH-2*LFF)' }, { k: 'SHN', f: 'ceil(SHH/240)' }],
      parts: tParts('ضلفة — قايم', '2*NL', 'LH', 'LF', '45°', 'leaf').concat(tParts('ضلفة — عرضي', '3*NL', 'LW', 'LF', '45°', 'leaf'), tParts('ضلفة — قايم وسط', 'NL*NM', 'LH-2*LFF', 'LF', '90°', 'leaf'),
        tParts('عمود', '2*PST', 'H+60', 'PC', '90°', 'post'),
        [{ name: 'سيخ', mat: 'ir_sq14', qty: '(CV==2)*NB+(CV==4)*NB', len: 'if(CV==4,round((LH-2*LFF)/2,1),LH-2*LFF)', angle: '90°', group: 'infill' },
          { name: 'شريحة ساتر', mat: 'ir_r24', qty: '(CV==3)*NS', len: 'IWW', angle: '90°', group: 'infill' }],
        [{ name: 'صاج الضلفة', mat: 'ir_sheet', qty: '((CV==1)+(CV==4))*NL*(NM+1)*SHN', w: 'IWW', h: 'round(SHH/SHN,1)', group: 'sheet' }]),
      accs: [{ mat: 'ir_hgate', qty: '(TY!=2)*NL*2' }, { mat: 'ir_bolt', qty: '(TY!=2)*2' }, { mat: 'ir_lock', qty: '1' }, { mat: 'ir_handle', qty: '1' },
        { mat: 'ir_wheel', qty: '(TY==2)*2' }, { mat: 'ir_track', qty: '(TY==2)*round(2*W/100,1)' }, { mat: 'ir_guider', qty: '(TY==2)*2' }, { mat: 'ir_stopper', qty: '(TY==2)*2' },
        { mat: 'ir_mslide', qty: 'MOT*(TY==2)' }, { mat: 'ir_mswing', qty: 'MOT*(TY!=2)' }, { mat: 'ir_spear', qty: 'SPK*((CV==2)+(CV==4))*NB' }, { mat: 'ir_cap', qty: '2*PST' }]
        .concat(finish('2.2*W*H/10000'), work('NL*(10+4*NM)+NB*2+NS*2')),
      labor: 'A*800+MOT*1500'
    }),
    // ---------- حمايات ----------
    T('is_guard', {
      ind: 'iron', name: 'Window Guard • حماية شباك', icon: '🔲',
      smart: ism('iwin', 'حماية شباك أو بلكونة: أسياخ رأسي أو مربعات أو بزخرفة، بإطار زاوية أو مبسط أو ماسورة.'),
      inputs: [{ k: 'W', label: 'عرض الفتحة', def: 120 }, { k: 'H', label: 'ارتفاع الفتحة', def: 120 },
        { k: 'DS', label: 'التصميم', t: 'choice', def: 1, ch: [[1, 'أسياخ رأسي'], [2, 'مربعات (رأسي + أفقي)'], [3, 'أسياخ + زخرفة']] },
        { k: 'BAR', label: 'السيخ', t: 'choice', def: 1, ch: [[1, 'مربع 12 مم'], [2, 'مربع 14 مم'], [3, 'مربع 16 مم'], [4, 'ماسورة 2×2']] },
        { k: 'FRM', label: 'الإطار', t: 'choice', def: 1, ch: [[1, 'زاوية 3 سم'], [2, 'مبسط 3 سم'], [3, 'ماسورة 2×2']] }, { k: 'S', label: 'المسافة بين الأسياخ', def: 12 },
        { k: 'MT', label: 'التركيب', t: 'choice', def: 1, ch: [[1, 'جوه الفتحة'], [2, 'على الواجهة (أكبر من الفتحة)']] }, FIN_IN, ig('GP', 'خلوص من الفتحة (سم)', 0.5), ig('OV', 'زيادة على الواجهة من كل ناحية (سم)', 5)],
      derived: [{ k: 'GW', f: 'round(if(MT==1,W-2*GP,W+2*OV),1)' }, { k: 'GH', f: 'round(if(MT==1,H-2*GP,H+2*OV),1)' }, { k: 'NV', f: 'max(0,ceil((GW-6)/S)-1)' }, { k: 'NH', f: '(DS==2)*max(0,ceil((GH-6)/S)-1)+(DS!=2)*max(0,round(GH/60,0)-1)' }],
      parts: [['ir_a30', 1], ['ir_f30', 2], ['ir_tube20', 3]].map(([m, k]) => ({ name: 'إطار — طول', mat: m, qty: '2*(FRM==' + k + ')', len: 'GW', angle: '45°', group: 'frame' }))
        .concat([['ir_a30', 1], ['ir_f30', 2], ['ir_tube20', 3]].map(([m, k]) => ({ name: 'إطار — عرض', mat: m, qty: '2*(FRM==' + k + ')', len: 'GH', angle: '45°', group: 'frame' })),
          [['ir_sq12', 1], ['ir_sq14', 2], ['ir_sq16', 3], ['ir_tube20', 4]].map(([m, k]) => ({ name: 'سيخ رأسي', mat: m, qty: 'NV*(BAR==' + k + ')', len: 'round(GH-6,1)', angle: '90°', group: 'infill' })),
          [['ir_sq12', 1], ['ir_sq14', 2], ['ir_sq16', 3], ['ir_tube20', 4]].map(([m, k]) => ({ name: 'سيخ أفقي', mat: m, qty: 'NH*(BAR==' + k + ')', len: 'round(GW-6,1)', angle: '90°', group: 'infill' }))),
      accs: [{ mat: 'ir_orn', qty: '(DS==3)*NV' }, { mat: 'ir_anchor', qty: 'if(GW+GH>300,8,6)' }].concat(finish('round(GW*GH/10000*0.8,2)'), work('4+NV*(2+NH)')),
      labor: 'A*400'
    }),
    // ---------- درابزين وسلالم ----------
    T('is_rail', {
      ind: 'iron', name: 'Steel Railing • درابزين حديد', icon: '🛤️',
      smart: ism('irail', 'درابزين بلكونة أو سطح أو ميزانين: قوايم كل مسافة، هاندريل، وحشو أسياخ أو عوارض أو صاج ليزر أو زجاج.'),
      inputs: [{ k: 'W', label: 'طول الدرابزين', def: 400 }, { k: 'H', label: 'الارتفاع', def: 100 }, { k: 'PS', label: 'المسافة بين القوايم', def: 120 },
        TUB('PC', 'قطاع القوايم', ['ir_tube40', 'ir_t50', 'ir_t30'], 'ir_tube40'),
        { k: 'HR', label: 'الهاندريل', t: 'choice', def: 1, ch: [[1, 'ماسورة مدورة 2 بوصة'], [2, 'ماسورة 4×4'], [3, 'مبسط 5 سم']] },
        { k: 'INF', label: 'الحشو', t: 'choice', def: 1, ch: [[1, 'أسياخ رأسي'], [2, 'عوارض أفقي (3)'], [3, 'صاج ليزر / مخرم'], [4, 'زجاج (إطار للزجاج)']] }, { k: 'S', label: 'المسافة بين الأسياخ (أقل من 12 للأمان)', def: 11 },
        { k: 'MT', label: 'التثبيت', t: 'choice', def: 1, ch: [[1, 'فلنشة على البلاطة'], [2, 'على جنب البلاطة']] }, FIN_IN],
      derived: [{ k: 'NP', f: 'ceil(W/max(PS,30))+1' }, { k: 'NSEG', f: 'ceil(W/' + SP + ')' }, { k: 'SL', f: 'round(W/NSEG,1)' }, { k: 'NB', f: '(INF==1)*max(0,ceil(W/S)-NP)' }, { k: 'BH', f: 'H-15' }],
      parts: tParts('قايم', 'NP', 'H+(MT==2)*12', 'PC', '90°', 'post').concat(
        [{ name: 'هاندريل', mat: 'ir_p2', qty: '(HR==1)*NSEG', len: 'SL', angle: '90°', group: 'rail' }, { name: 'هاندريل', mat: 'ir_tube40', qty: '(HR==2)*NSEG', len: 'SL', angle: '90°', group: 'rail' },
          { name: 'هاندريل', mat: 'ir_f50', qty: '(HR==3)*NSEG', len: 'SL', angle: '90°', group: 'rail' }, { name: 'عارضة تحت', mat: 'ir_r24', qty: 'NSEG*(INF!=2)', len: 'SL', angle: '90°', group: 'rail' },
          { name: 'عارضة أفقي', mat: 'ir_tube20', qty: '(INF==2)*3*NSEG', len: 'SL', angle: '90°', group: 'infill' }, { name: 'سيخ', mat: 'ir_sq12', qty: 'NB', len: 'BH', angle: '90°', group: 'infill' },
          { name: 'إطار زجاج', mat: 'ir_a30', qty: '(INF==4)*2*(NP-1)', len: 'round(W/(NP-1),1)', angle: '45°', group: 'infill' }],
        [{ name: 'بانوه صاج ليزر', mat: 'ir_perf', qty: '(INF==3)*(NP-1)', w: 'round(W/(NP-1)-5,1)', h: 'BH', group: 'sheet' }, { name: 'زجاج', mat: 'ir_glass', qty: '(INF==4)*(NP-1)', w: 'round(W/(NP-1)-6,1)', h: 'BH-2', group: 'glass' }]),
      accs: [{ mat: 'ir_plate', qty: '(MT==1)*NP' }, { mat: 'ir_anchor', qty: 'NP*if(MT==1,4,2)' }, { mat: 'ir_cap', qty: '2' }].concat(finish('W*H/10000*0.9'), work('NP*4+NB*2')),
      labor: 'W/100*450'
    }),
    T('is_stair', {
      ind: 'iron', name: 'Steel Stair • سلم حديد مستقيم', icon: '🪜',
      smart: ism('irail', 'سلم حديد مستقيم: البرنامج بيحسب عدد الدرج من الارتفاع، وطول الشاسيهات، والدرج (صاج بقلاوة أو كراسي لخشب / رخام)، ودرابزين جنب واحد أو جنبين.'),
      inputs: [{ k: 'W', label: 'عرض السلم', def: 100 }, { k: 'H', label: 'الارتفاع الكلي', def: 300 }, { k: 'RS', label: 'ارتفاع الدرجة', def: 17 }, { k: 'TD', label: 'عمق الدرجة', def: 28 },
        { k: 'STR', label: 'الشاسيه', t: 'choice', def: 1, ch: [[1, 'مجرى U 10'], [2, 'ماسورة 5×10'], [3, 'كمرة IPE 160']] },
        { k: 'TT', label: 'الدرجة', t: 'choice', def: 1, ch: [[1, 'صاج بقلاوة 3 مم'], [2, 'كراسي زاوية لدرج خشب / رخام']] }, { k: 'RL', label: 'درابزين', t: 'choice', def: 1, ch: [[0, 'من غير'], [1, 'جنب واحد'], [2, 'الجنبين']] }, FIN_IN],
      derived: [{ k: 'NS', f: 'max(2,round(H/max(RS,10),0))' }, { k: 'RUN', f: '(NS-1)*TD' }, { k: 'SLEN', f: 'round(sqrt(RUN*RUN+H*H)+10,1)' }, { k: 'NSEG', f: 'ceil(SLEN/1180)' }, { k: 'NRP', f: 'ceil(SLEN/120)+1' }],
      parts: [{ name: 'شاسيه', mat: 'ir_c10', qty: '2*(STR==1)*NSEG', len: 'round(SLEN/NSEG,1)', angle: 'مايل', group: 'frame' }, { name: 'شاسيه', mat: 'ir_r510', qty: '2*(STR==2)*NSEG*ceil(SLEN/NSEG/' + SP + ')', len: 'round(SLEN/NSEG/ceil(SLEN/NSEG/' + SP + '),1)', angle: 'مايل', group: 'frame' },
        { name: 'شاسيه', mat: 'ir_ipe160', qty: '2*(STR==3)*NSEG', len: 'round(SLEN/NSEG,1)', angle: 'مايل', group: 'frame' }, { name: 'كرسي درجة (زاوية)', mat: 'ir_a30', qty: '2*NS', len: 'TD', angle: '90°', group: 'step' },
        { name: 'عارضة تحت الدرجة', mat: 'ir_a30', qty: '(TT==2)*NS', len: 'W-2', angle: '90°', group: 'step' }, { name: 'قايم درابزين', mat: 'ir_tube40', qty: 'RL*NRP', len: '100', angle: '90°', group: 'rail' },
        { name: 'هاندريل', mat: 'ir_p2', qty: 'RL*ceil(SLEN/' + SP + ')', len: 'round(SLEN/ceil(SLEN/' + SP + '),1)', angle: 'مايل', group: 'rail' }, { name: 'سيخ درابزين', mat: 'ir_sq12', qty: 'RL*ceil(RUN/11)', len: '85', angle: '90°', group: 'rail' },
        { name: 'درجة صاج بقلاوة', mat: 'ir_chk', qty: '(TT==1)*NS', w: 'W-2', h: 'TD+3', group: 'sheet' }],
      accs: [{ mat: 'ir_plate', qty: '4' }, { mat: 'ir_anchor', qty: '8' }, { mat: 'ir_board', qty: '(TT==2)*NS' }].concat(finish('(2*SLEN*0.4+NS*W*TD/100)/100'), work('NS*6+RL*NRP*3')),
      labor: 'NS*350'
    }),
    T('is_spiral', {
      ind: 'iron', name: 'Spiral Stair • سلم حلزوني', icon: '🌀',
      smart: ism('irail', 'سلم حلزوني: عمود في النص، ودرج صاج بقلاوة على دراع، وهاندريل ملفوف وأسياخ — البرنامج بيحسب عدد الدرج وطول الهاندريل.'),
      inputs: [{ k: 'W', label: 'قطر السلم', def: 160 }, { k: 'H', label: 'الارتفاع الكلي', def: 300 }, { k: 'RS', label: 'ارتفاع الدرجة', def: 20 },
        { k: 'SPT', label: 'عدد الدرج في اللفة', def: 13 }, FIN_IN],
      derived: [{ k: 'NS', f: 'max(3,round(H/max(RS,10),0))' }, { k: 'R', f: 'W/2' }, { k: 'ARC', f: 'round(2*3.1416*R/max(SPT,6),1)' }, { k: 'HRL', f: 'round(NS*sqrt(ARC*ARC+RS*RS),1)' }, { k: 'NSEG', f: 'ceil(HRL/' + SP + ')' }],
      parts: [{ name: 'عمود النص', mat: 'ir_p3', qty: 'ceil((H+100)/' + SP + ')', len: 'round((H+100)/ceil((H+100)/' + SP + '),1)', angle: '90°', group: 'frame' },
        { name: 'دراع الدرجة', mat: 'ir_r24', qty: '2*NS', len: 'round(R-5,1)', angle: '90°', group: 'step' }, { name: 'سيخ درابزين', mat: 'ir_sq12', qty: 'NS', len: '90', angle: '90°', group: 'rail' },
        { name: 'هاندريل (يتلف)', mat: 'ir_p15', qty: 'NSEG', len: 'round(HRL/NSEG,1)', angle: 'ملفوف', group: 'rail' },
        { name: 'درجة صاج بقلاوة (تتقص مروحة من المقاس ده)', mat: 'ir_chk', qty: 'NS', w: 'round(R-5,1)', h: 'round(ARC+8,1)', group: 'sheet' }],
      accs: [{ mat: 'ir_plate', qty: '1' }, { mat: 'ir_anchor', qty: '6' }].concat(finish('NS*R*ARC/10000*2+0.5'), work('NS*6')),
      labor: 'NS*450'
    }),
    // ---------- أسوار وسواتر ----------
    T('is_fence', {
      ind: 'iron', name: 'Fence • سور حديد', icon: '🧱',
      smart: ism('ifence', 'سور حديد على حيطة أو في الأرض: أعمدة كل مسافة، عوارض، وحشو أسياخ بحراب أو شبك أو شرائح ساتر أو صاج ليزر.'),
      inputs: [{ k: 'W', label: 'طول السور', def: 1000 }, { k: 'H', label: 'ارتفاع السور', def: 180 }, { k: 'PS', label: 'المسافة بين الأعمدة', def: 250 },
        TUB('PC', 'قطاع الأعمدة', ['ir_t50', 'ir_t60', 'ir_t80'], 'ir_t60'), { k: 'NR', label: 'عدد العوارض', t: 'choice', def: 2, ch: [[2, '2'], [3, '3']] },
        { k: 'INF', label: 'الحشو', t: 'choice', def: 1, ch: [[1, 'أسياخ رأسي'], [2, 'شبك مجلفن'], [3, 'شرائح ساتر أفقي'], [4, 'صاج ليزر / مخرم']] }, { k: 'S', label: 'المسافة بين الأسياخ / الشرائح', def: 12 },
        { k: 'SPK', label: 'رؤوس حراب', t: 'bool', def: 1 }, { k: 'MT', label: 'التثبيت', t: 'choice', def: 1, ch: [[1, 'على حيطة (فلنشة)'], [2, 'مدفون في خرسانة']] }, FIN_IN],
      derived: [{ k: 'NB', f: 'ceil(W/max(PS,50))' }, { k: 'NP', f: 'NB+1' }, { k: 'BW', f: 'round(W/NB,1)' }, { k: 'NSG', f: 'ceil(BW/' + SP + ')' }, { k: 'NV', f: 'NB*max(0,ceil(BW/S)-1)' }, { k: 'NHS', f: 'NB*max(0,ceil((H-10)/S)-1)' }],
      parts: tParts('عمود', 'NP', 'H+10+(MT==2)*50', 'PC', '90°', 'post').concat([{ name: 'عارضة', mat: 'ir_r24', qty: 'NR*NB*NSG', len: 'round(BW/NSG,1)', angle: '90°', group: 'rail' },
        { name: 'سيخ', mat: 'ir_sq12', qty: '(INF==1)*NV', len: 'H', angle: '90°', group: 'infill' }, { name: 'شريحة ساتر', mat: 'ir_r24', qty: '(INF==3)*NHS*NSG', len: 'round(BW/NSG,1)', angle: '90°', group: 'infill' }],
        [{ name: 'بانوه صاج ليزر', mat: 'ir_perf', qty: '(INF==4)*NB*ceil(BW/120)*ceil((H-10)/240)', w: 'round(BW/ceil(BW/120),1)', h: 'round((H-10)/ceil((H-10)/240),1)', group: 'sheet' }]),
      accs: [{ mat: 'ir_mesh', qty: '(INF==2)*round(W*H/10000,1)' }, { mat: 'ir_spear', qty: 'SPK*(INF==1)*NV' }, { mat: 'ir_cap', qty: 'NP' }, { mat: 'ir_plate', qty: '(MT==1)*NP' }, { mat: 'ir_anchor', qty: '(MT==1)*NP*4' }]
        .concat(finish('W*H/10000*if(INF==4,2,0.8)'), work('NP*NR*2+NV*2+NHS*2')),
      labor: 'W/100*500'
    }),
    T('is_screen', {
      ind: 'iron', name: 'Privacy Screen • ساتر أسطح وبلكونات', icon: '🟫',
      smart: ism('ifence', 'ساتر على هيكل حديد: صاج معرج أو شرائح صاج أو بولي كربونات، لأسطح وبلكونات وجناين.'),
      inputs: [{ k: 'W', label: 'طول الساتر', def: 600 }, { k: 'H', label: 'ارتفاع الساتر', def: 200 },
        { k: 'TY', label: 'التكسية', t: 'choice', def: 1, ch: [[1, 'صاج معرج'], [2, 'شرائح صاج زاوية (ساتر)'], [3, 'بولي كربونات']] }, { k: 'PS', label: 'المسافة بين الأعمدة', def: 200 }, FIN_IN],
      derived: [{ k: 'NB', f: 'ceil(W/max(PS,50))' }, { k: 'NP', f: 'NB+1' }, { k: 'NRW', f: 'ceil(H/100)+1' }, { k: 'NSG', f: 'ceil(W/' + SP + ')' }, { k: 'NSL', f: '(TY==2)*ceil(H/10)' }],
      parts: [{ name: 'عمود', mat: 'ir_tube40', qty: 'NP', len: 'H+10', angle: '90°', group: 'post' }, { name: 'عارضة', mat: 'ir_r24', qty: 'NRW*NSG', len: 'round(W/NSG,1)', angle: '90°', group: 'rail' },
        { name: 'شريحة ساتر (زاوية)', mat: 'ir_a30', qty: 'NSL*NB', len: 'round(W/NB,1)', angle: '90°', group: 'infill' }],
      accs: [{ mat: 'ir_roof', qty: '(TY==1)*round(W*H/10000*1.05,1)' }, { mat: 'ir_poly', qty: '(TY==3)*round(W*H/10000*1.05,1)' }, { mat: 'ir_rscrew', qty: '(TY!=2)*round(W*H/10000*6,0)' },
        { mat: 'ir_plate', qty: 'NP' }, { mat: 'ir_anchor', qty: 'NP*4' }].concat(finish('W*H/10000*0.5'), work('NP*NRW*2+NSL*NB*2')),
      labor: 'A*250'
    }),
    // ---------- مظلات وبرجولات ----------
    T('is_carport', {
      ind: 'iron', name: 'Carport • مظلة سيارات / جراج', icon: '🚗',
      smart: ism('ishade', 'مظلة سيارات أو جراج أو تراس: على أعمدة أو كابولي على الحيطة، بسقف صاج معرج أو ساندوتش بانل أو بولي كربونات أو قماش.'),
      inputs: [{ k: 'W', label: 'العرض (الواجهة)', def: 600 }, { k: 'H', label: 'ارتفاع المظلة', def: 260 }, { k: 'D', label: 'العمق (البروز)', def: 500 },
        { k: 'TY', label: 'النوع', t: 'choice', def: 1, ch: [[1, 'على 4 أعمدة أو أكتر'], [2, 'على الحيطة + أعمدة قدام'], [3, 'كابولي بشدادات على الحيطة']] },
        { k: 'RF', label: 'السقف', t: 'choice', def: 1, ch: [[1, 'صاج معرج'], [2, 'ساندوتش بانل'], [3, 'بولي كربونات'], [4, 'قماش / مشمع']] },
        TUB('PC', 'قطاع الأعمدة', ['ir_t80', 'ir_t100'], 'ir_t100'), { k: 'PS', label: 'المسافة بين الأعمدة', def: 400 }, { k: 'GUT', label: 'مزراب', t: 'bool', def: 1 }, FIN_IN, ig('PUS', 'المسافة بين المدادات (سم)', 100)],
      derived: [{ k: 'NBY', f: 'ceil(W/max(PS,100))' }, { k: 'NPL', f: 'NBY+1' }, { k: 'NCOL', f: 'if(TY==1,2*NPL,if(TY==2,NPL,0))' }, { k: 'NBM', f: 'if(TY==1,2,1)+(D>450)' },
        { k: 'NSG', f: 'ceil(W/' + SP + ')' }, { k: 'NPU', f: 'ceil(D/max(PUS,40))+1' }, { k: 'NRAF', f: 'NPL' }],
      parts: tParts('عمود', 'NCOL', 'H', 'PC', '90°', 'post').concat([{ name: 'كمرة', mat: 'ir_r510', qty: 'NBM*NSG', len: 'round(W/NSG,1)', angle: '90°', group: 'beam' },
        { name: 'جسر (عمق)', mat: 'ir_r510', qty: 'NRAF*ceil((D+20)/' + SP + ')', len: 'round((D+20)/ceil((D+20)/' + SP + '),1)', angle: '90°', group: 'beam' },
        { name: 'مداد', mat: 'ir_tube40', qty: 'NPU*NSG', len: 'round(W/NSG,1)', angle: '90°', group: 'purlin' }]),
      accs: [{ mat: 'ir_roof', qty: '(RF==1)*round(W*(D+20)/10000*1.05,1)' }, { mat: 'ir_sand', qty: '(RF==2)*round(W*(D+20)/10000*1.05,1)' }, { mat: 'ir_poly', qty: '(RF==3)*round(W*(D+20)/10000*1.05,1)' },
        { mat: 'ir_fab', qty: '(RF==4)*round(W*(D+20)/10000*1.1,1)' }, { mat: 'ir_rscrew', qty: '(RF<4)*round(W*D/10000*6,0)' }, { mat: 'ir_gutter', qty: 'GUT*round(W/100,1)' },
        { mat: 'ir_plate', qty: 'NCOL' }, { mat: 'ir_anchor', qty: 'NCOL*4+(TY>1)*NPL*4' }, { mat: 'ir_brace', qty: '(TY==3)*NPL' }].concat(finish('(W*D/10000)*0.6+NCOL*H/100*0.4'), work('NCOL*4+NPU*NPL*2+NRAF*4')),
      labor: 'W*D/10000*350'
    }),
    T('is_pergola', {
      ind: 'iron', name: 'Pergola • برجولة حديد', icon: '⛱️',
      smart: ism('ishade', 'برجولة حديد بشكل الخشب: أعمدة وكمرات وعوارض (رافترز) كل مسافة، ودهان تأثير خشب لو حبيت.'),
      inputs: [{ k: 'W', label: 'العرض', def: 400 }, { k: 'H', label: 'الارتفاع', def: 260 }, { k: 'D', label: 'العمق', def: 300 },
        TUB('PC', 'قطاع الأعمدة', ['ir_t60', 'ir_t80', 'ir_t100'], 'ir_t80'), { k: 'RS', label: 'المسافة بين العوارض', def: 40 }, { k: 'WALL', label: 'جنب منها على الحيطة', t: 'bool', def: 0 }, FIN_IN],
      derived: [{ k: 'NCOL', f: 'if(WALL,2,4)+(W>450)*if(WALL,1,2)' }, { k: 'NSG', f: 'ceil((W+40)/' + SP + ')' }, { k: 'NR', f: 'ceil(W/max(RS,15))+1' }],
      parts: tParts('عمود', 'NCOL', 'H', 'PC', '90°', 'post').concat([{ name: 'كمرة', mat: 'ir_r510', qty: '(2-WALL)*NSG', len: 'round((W+40)/NSG,1)', angle: '90°', group: 'beam' },
        { name: 'عارضة (رافتر)', mat: 'ir_r48', qty: 'NR*ceil((D+40)/' + SP + ')', len: 'round((D+40)/ceil((D+40)/' + SP + '),1)', angle: '90°', group: 'beam' }]),
      accs: [{ mat: 'ir_plate', qty: 'NCOL' }, { mat: 'ir_anchor', qty: 'NCOL*4+WALL*6' }, { mat: 'ir_cap', qty: '2*NR' }].concat(finish('(NCOL*H*0.3+NR*(D+40)*0.24+2*W*0.3)/100'), work('NCOL*4+NR*4')),
      labor: 'W*D/10000*300'
    }),
    // ---------- هناجر وميزانين ----------
    T('is_shed', {
      ind: 'iron', name: 'Steel Shed • هنجر / سقف حديد', icon: '🏭',
      smart: ism('istruct', 'هنجر أو سقف حديد بجمالونات: أعمدة وكمرات مايلة كل بحر، ومدادات، وسقف صاج أو ساندوتش بانل، وتجليد جناب لو حبيت.'),
      inputs: [{ k: 'W', label: 'البحر (العرض)', def: 1200 }, { k: 'H', label: 'ارتفاع الحيطة (الأعمدة)', def: 500 }, { k: 'L', label: 'طول الهنجر', def: 2000 },
        { k: 'BS', label: 'المسافة بين الجمالونات', def: 500 }, { k: 'SLP', label: 'ميل السقف %', def: 10 },
        { k: 'COL', label: 'الأعمدة والكمرات', t: 'choice', def: 2, ch: [[1, 'IPE 160'], [2, 'IPE 200'], [3, 'ماسورة 10×10 / 5×10']] },
        { k: 'RF', label: 'السقف', t: 'choice', def: 1, ch: [[1, 'صاج معرج'], [2, 'ساندوتش بانل']] }, { k: 'SIDE', label: 'تجليد الجناب', t: 'bool', def: 0 }, { k: 'GUT', label: 'مزاريب', t: 'bool', def: 1 }, FIN_IN,
        ig('PUS', 'المسافة بين المدادات (سم)', 120)],
      derived: [{ k: 'NF', f: 'ceil(L/max(BS,200))+1' }, { k: 'BAY', f: 'round(L/(NF-1),1)' }, { k: 'RISE', f: 'W/2*SLP/100' }, { k: 'RL', f: 'round(sqrt(W*W/4+RISE*RISE),1)' },
        { k: 'NPU', f: '2*(ceil(RL/max(PUS,60))+1)' }, { k: 'NGR', f: 'SIDE*(ceil(H/150)+1)' }, { k: 'RSG', f: 'ceil(RL/1180)' }],
      parts: [{ name: 'عمود', mat: 'ir_ipe160', qty: '(COL==1)*2*NF', len: 'H', angle: '90°', group: 'post' }, { name: 'عمود', mat: 'ir_ipe200', qty: '(COL==2)*2*NF', len: 'H', angle: '90°', group: 'post' },
        { name: 'عمود', mat: 'ir_t100', qty: '(COL==3)*2*NF', len: 'H', angle: '90°', group: 'post' },
        { name: 'كمرة مايلة', mat: 'ir_ipe160', qty: '(COL==1)*2*NF*RSG', len: 'round(RL/RSG,1)', angle: 'مايل', group: 'beam' }, { name: 'كمرة مايلة', mat: 'ir_ipe200', qty: '(COL==2)*2*NF*RSG', len: 'round(RL/RSG,1)', angle: 'مايل', group: 'beam' },
        { name: 'كمرة مايلة', mat: 'ir_r510', qty: '(COL==3)*2*NF*ceil(RL/' + SP + ')', len: 'round(RL/ceil(RL/' + SP + '),1)', angle: 'مايل', group: 'beam' },
        { name: 'مداد سقف', mat: 'ir_r510', qty: 'NPU*(NF-1)', len: 'BAY', angle: '90°', group: 'purlin' }, { name: 'مداد جناب', mat: 'ir_r48', qty: 'NGR*2*(NF-1)', len: 'BAY', angle: '90°', group: 'purlin' }],
      accs: [{ mat: 'ir_roof', qty: '(RF==1)*round(L*2*RL/10000*1.05,1)+SIDE*round(2*L*H/10000*1.05,1)' }, { mat: 'ir_sand', qty: '(RF==2)*round(L*2*RL/10000*1.05,1)' },
        { mat: 'ir_rscrew', qty: 'round(L*2*RL/10000*6+SIDE*2*L*H/10000*5,0)' }, { mat: 'ir_gutter', qty: 'GUT*round(2*L/100,1)' }, { mat: 'ir_plate', qty: '2*NF' }, { mat: 'ir_anchor', qty: '8*NF' },
        { mat: 'ir_brace', qty: '8' }].concat(finish('(2*NF*H*0.6+2*NF*RL*0.7+NPU*L*0.3)/100'), work('NF*12+NPU*NF*2')),
      labor: 'W*L/10000*250'
    }),
    T('is_mezz', {
      ind: 'iron', name: 'Mezzanine • ميزانين حديد', icon: '🏗️',
      smart: ism('istruct', 'ميزانين حديد جوه محل أو مخزن: أعمدة وكمرات رئيسية وفرعية، وأرضية صاج بقلاوة أو صاج ديك أو خشب.'),
      inputs: [{ k: 'W', label: 'عرض الميزانين', def: 400 }, { k: 'H', label: 'ارتفاع الميزانين', def: 280 }, { k: 'D', label: 'عمق الميزانين', def: 500 },
        { k: 'CS', label: 'المسافة بين الأعمدة', def: 300 }, { k: 'FL', label: 'الأرضية', t: 'choice', def: 1, ch: [[1, 'صاج بقلاوة 3 مم'], [2, 'صاج ديك + خرسانة'], [3, 'ألواح خشب / MDF']] },
        { k: 'WALL', label: 'جنب منه على الحيطة', t: 'bool', def: 1 }, FIN_IN, ig('SBS', 'المسافة بين الكمرات الفرعية (سم)', 60)],
      derived: [{ k: 'NX', f: 'ceil(W/max(CS,100))+1' }, { k: 'NY', f: 'ceil(D/max(CS,100))+1-WALL' }, { k: 'NCOL', f: 'NX*NY' }, { k: 'NMB', f: 'ceil(D/max(CS,100))+1' },
        { k: 'NSB', f: 'ceil(D/max(SBS,30))+1' }, { k: 'MSG', f: 'ceil(W/1180)' }],
      parts: [{ name: 'عمود', mat: 'ir_t100', qty: 'NCOL', len: 'H', angle: '90°', group: 'post' }, { name: 'كمرة رئيسية', mat: 'ir_ipe200', qty: 'NMB*MSG', len: 'round(W/MSG,1)', angle: '90°', group: 'beam' },
        { name: 'كمرة فرعية', mat: 'ir_ipe120', qty: 'NSB*(NX-1)', len: 'round(W/(NX-1),1)', angle: '90°', group: 'beam' },
        { name: 'أرضية صاج بقلاوة', mat: 'ir_chk', qty: '(FL==1)*ceil(W/100)*ceil(D/200)', w: 'round(W/ceil(W/100),1)', h: 'round(D/ceil(D/200),1)', group: 'sheet' }],
      accs: [{ mat: 'ir_deck', qty: '(FL==2)*round(W*D/10000*1.05,1)' }, { mat: 'ir_board', qty: '(FL==3)*round(W*D/10000,1)' }, { mat: 'ir_plate', qty: 'NCOL' }, { mat: 'ir_anchor', qty: 'NCOL*4+WALL*NMB*4' }]
        .concat(finish('(NCOL*H*0.4+NMB*W*0.8+NSB*W*0.5)/100'), work('NCOL*4+NSB*NX*2')),
      labor: 'W*D/10000*400'
    }),
    // ---------- أبواب رول ----------
    T('is_roll', {
      ind: 'iron', name: 'Roller Shutter • باب صاج رول', icon: '🏪',
      smart: ism('iroll', 'باب صاج رول (سحاب) لمحل أو جراج: شرائح ومجاري وعمود وسوست أو موتور، وصندوق لو حبيت.'),
      inputs: [{ k: 'W', label: 'عرض الفتحة', def: 300 }, { k: 'H', label: 'ارتفاع الفتحة', def: 300 },
        { k: 'SL', label: 'الشرائح', t: 'choice', def: 1, ch: [[1, 'صاج مجلفن عادي'], [2, 'صاج مخرم (للعرض)'], [3, 'ألومنيوم معزول']] },
        { k: 'MOT', label: 'التشغيل', t: 'choice', def: 0, ch: [[0, 'يدوي بسوست'], [1, 'موتور + ريموت']] }, { k: 'BOX', label: 'صندوق فوق العمود', t: 'bool', def: 0 }, ig('OVL', 'زيادة الشرائح للفة (سم)', 40)],
      derived: [{ k: 'SA', f: 'round((W+10)*(H+OVL)/10000,2)' }, { k: 'NSP', f: '(MOT==0)*max(2,2*ceil(SA/4))' }],
      parts: [{ name: 'مجرى جانبي', mat: 'ir_guide', qty: '2', len: 'H+15', angle: '90°', group: 'frame' }, { name: 'عمود الرول', mat: 'ir_axle', qty: '1', len: 'W+20', angle: '90°', group: 'frame' },
        { name: 'لسان تحت', mat: 'ir_a30', qty: '1', len: 'W+8', angle: '90°', group: 'frame' }],
      accs: [{ mat: 'ir_slat', qty: 'SA' }, { mat: 'ir_spring', qty: 'NSP' }, { mat: 'ir_mroll', qty: 'MOT' }, { mat: 'ir_rlock', qty: '2' }, { mat: 'ir_rbrk', qty: '2' }, { mat: 'ir_rbox', qty: 'BOX*round((W+20)/100,1)' },
        { mat: 'ir_anchor', qty: '10' }, { mat: 'ir_handle', qty: '(MOT==0)' }],
      labor: 'SA*300+MOT*800'
    }),
    // ---------- رفوف وأثاث حديد ----------
    T('is_rack', {
      ind: 'iron', name: 'Storage Rack • رفوف مخازن', icon: '🗄️',
      smart: ism('ifurn', 'رفوف مخازن (راك) زوايا مخرمة أو مواسير: عدد الخانات والأدوار، وأرفف صاج أو خشب.'),
      inputs: [{ k: 'W', label: 'طول الخانة', def: 100 }, { k: 'H', label: 'ارتفاع الراك', def: 200 }, { k: 'D', label: 'عمق الراك', def: 50 },
        { k: 'NB', label: 'عدد الخانات (جنب بعض)', def: 3 }, { k: 'NS', label: 'عدد الأدوار', def: 5 },
        { k: 'UP', label: 'القوايم', t: 'choice', def: 1, ch: [[1, 'زاوية 4 سم'], [2, 'ماسورة 4×4']] }, { k: 'SH', label: 'الأرفف', t: 'choice', def: 1, ch: [[1, 'صاج 1 مم'], [2, 'خشب / MDF جاهز']] }, FIN_IN],
      derived: [{ k: 'NU', f: '2*(NB+1)' }],
      parts: [{ name: 'قايم', mat: 'ir_angle', qty: '(UP==1)*NU', len: 'H', angle: '90°', group: 'post' }, { name: 'قايم', mat: 'ir_tube40', qty: '(UP==2)*NU', len: 'H', angle: '90°', group: 'post' },
        { name: 'عارضة طول', mat: 'ir_a30', qty: '2*NS*NB', len: 'W', angle: '90°', group: 'beam' }, { name: 'عارضة عمق', mat: 'ir_a30', qty: 'NS*(NB+1)', len: 'D', angle: '90°', group: 'beam' },
        { name: 'رف صاج', mat: 'ir_s10', qty: '(SH==1)*NS*NB', w: 'W', h: 'D', group: 'sheet' }],
      accs: [{ mat: 'ir_board', qty: '(SH==2)*NS*NB' }, { mat: 'ir_rbolt', qty: '(UP==1)*8*NS*NB' }, { mat: 'ir_cap', qty: 'NU' }].concat(finish('(NU*H*0.16+NS*NB*(2*W*0.12+W*D/100))/100'), work('(UP==2)*NS*NB*8')),
      labor: 'NB*NS*150'
    }),
    T('is_tbase', {
      ind: 'iron', name: 'Table Base • قاعدة ترابيزة / مكتب حديد', icon: '🍽️',
      smart: ism('ifurn', 'قاعدة حديد لترابيزة أو مكتب أو بنك (كاونتر): رجول وإطار فوق وعارضة تحت، والسطح جاهز.'),
      inputs: [{ k: 'W', label: 'الطول', def: 160 }, { k: 'H', label: 'الارتفاع', def: 75 }, { k: 'D', label: 'العرض', def: 80 },
        TUB('LG', 'قطاع الرجول', ['ir_tube40', 'ir_t50', 'ir_t60', 'ir_r48'], 'ir_t50'), { k: 'LR', label: 'عارضة تحت', t: 'bool', def: 1 }, { k: 'TOP', label: 'السطح', t: 'bool', def: 1 }, FIN_IN],
      derived: [{ k: 'LF', f: faceOf('LG') }],
      parts: tParts('رجل', '4', 'H-3', 'LG', '90°', 'post').concat([{ name: 'إطار فوق — طول', mat: 'ir_r24', qty: '2', len: 'W-10', angle: '45°', group: 'frame' }, { name: 'إطار فوق — عرض', mat: 'ir_r24', qty: '2', len: 'D-10', angle: '45°', group: 'frame' },
        { name: 'عارضة تحت', mat: 'ir_r24', qty: 'LR*2', len: 'D-10-2*LF', angle: '90°', group: 'frame' }, { name: 'عارضة تحت — طول', mat: 'ir_r24', qty: 'LR', len: 'W-10-2*LF', angle: '90°', group: 'frame' }]),
      accs: [{ mat: 'ir_board', qty: 'TOP' }, { mat: 'ir_cap', qty: '4' }].concat(finish('(4*H*0.2+2*(W+D)*0.12)/100'), work('8+LR*6')),
      labor: '1*600'
    })
  );
  // ---------- حدادة: شبابيك حديد، أبواب مصفحة، كرفانات، مظلات انتظار ----------
  MATERIALS.push(
    IB('ir_t_profile', 'قطاع حرف T للشبابيك 3 سم', 1.2), IB('ir_fold', 'حلق صاج مثني 2 مم (باب مصفح)', 6.5),
    IA('ir_wool', 'صوف صخري / عزل', { unit: 'م²' }), IA('ir_mlock', 'كالون مصفح متعدد النقاط'), IA('ir_ahinge', 'مفصلة باب مصفح'), IA('ir_pin', 'مسمار أمان ضد الخلع'), IA('ir_skin', 'تجليد باب مصفح (MDF / HPL) — للوش الواحد'),
    IA('ir_vinyl', 'أرضية فينيل', { unit: 'م²' }), IA('ir_ply', 'لوح كونتر بحري 18 مم', { unit: 'م²' }), IA('ir_bench', 'مقعد انتظار (شرائح خشب / بلاستيك)', { unit: 'متر' }),
    IA('ir_cdoor', 'باب كرفان جاهز'), IA('ir_cwin', 'شباك كرفان ألوميتال'), IA('ir_celec', 'تأسيس كهربا كرفان', { unit: 'طقم' })
  );
  TEMPLATES.push(
    T('is_window', {
      ind: 'iron', name: 'Steel Window • شباك حديد بزجاج', icon: '🪟',
      smart: ism('iwin', 'شباك حديد بزجاج: ثابت أو ضلفة أو ضلفتين أو 3، حلق ماسورة أو زاوية، وضلف قطاع T أو ماسورة، وحماية أسياخ لو حبيت.'),
      inputs: [{ k: 'W', label: 'عرض الفتحة', def: 120 }, { k: 'H', label: 'ارتفاع الفتحة', def: 120 },
        { k: 'N', label: 'الضلف', t: 'choice', def: 2, ch: [[0, 'ثابت'], [1, 'ضلفة'], [2, 'ضلفتين'], [3, '3 ضلف']] },
        { k: 'FRM', label: 'الحلق', t: 'choice', def: 1, ch: [[1, 'ماسورة 3×3'], [2, 'زاوية 3 سم']] }, { k: 'SS', label: 'قطاع الضلفة', t: 'choice', def: 1, ch: [[1, 'حرف T'], [2, 'ماسورة 2×2']] },
        { k: 'BARS', label: 'حماية أسياخ جوه', t: 'bool', def: 0 }, { k: 'S', label: 'المسافة بين الأسياخ', def: 12 }, FIN_IN, ig('GP', 'خلوص الضلفة (سم)', 0.4), ig('GD', 'خصم الزجاج (سم)', 0.6)],
      derived: [{ k: 'FF', f: '3' }, { k: 'NL', f: 'max(N,1)' }, { k: 'LW', f: 'round((W-2*FF-(NL+1)*GP)/NL,1)' }, { k: 'LH', f: 'round(H-2*FF-2*GP,1)' }, { k: 'NB', f: 'BARS*max(0,ceil((W-2*FF)/S)-1)' }],
      parts: [{ name: 'حلق عرضي', mat: 'ir_t30', qty: '2*(FRM==1)', len: 'W', angle: '45°', group: 'frame' }, { name: 'حلق رأسي', mat: 'ir_t30', qty: '2*(FRM==1)', len: 'H', angle: '45°', group: 'frame' },
        { name: 'حلق عرضي', mat: 'ir_a30', qty: '2*(FRM==2)', len: 'W', angle: '45°', group: 'frame' }, { name: 'حلق رأسي', mat: 'ir_a30', qty: '2*(FRM==2)', len: 'H', angle: '45°', group: 'frame' },
        { name: 'ضلفة عرضي', mat: 'ir_t_profile', qty: '(N>0)*2*N*(SS==1)', len: 'LW', angle: '45°', group: 'leaf' }, { name: 'ضلفة رأسي', mat: 'ir_t_profile', qty: '(N>0)*2*N*(SS==1)', len: 'LH', angle: '45°', group: 'leaf' },
        { name: 'ضلفة عرضي', mat: 'ir_tube20', qty: '(N>0)*2*N*(SS==2)', len: 'LW', angle: '45°', group: 'leaf' }, { name: 'ضلفة رأسي', mat: 'ir_tube20', qty: '(N>0)*2*N*(SS==2)', len: 'LH', angle: '45°', group: 'leaf' },
        { name: 'سيخ حماية', mat: 'ir_sq12', qty: 'NB', len: 'H-2*FF', angle: '90°', group: 'infill' },
        { name: 'زجاج', mat: 'ir_glass', qty: 'NL', w: 'round(if(N>0,LW,W-2*FF)-2*GD-if(N>0,4,0),1)', h: 'round(if(N>0,LH,H-2*FF)-2*GD-if(N>0,4,0),1)', group: 'glass' }],
      accs: [{ mat: 'ir_hinge', qty: 'N*2' }, { mat: 'ir_handle', qty: '(N>0)' }, { mat: 'ir_bolt', qty: '(N>1)*2' }, { mat: 'ir_anchor', qty: '6' }].concat(finish('W*H/10000*0.8'), work('8+N*8+NB*2')),
      labor: 'A*500'
    }),
    T('is_armored', {
      ind: 'iron', name: 'Armored Door • باب مصفح (سيكيوريتي)', icon: '🛡️',
      smart: ism('idoor', 'باب شقة مصفح: حلق صاج مثني، ضلفة صاج من الناحيتين بتقويات وعزل، كالون متعدد النقاط ومسامير ضد الخلع، وتجليد MDF أو HPL من بره وجوه.'),
      inputs: [{ k: 'W', label: 'عرض الفتحة', def: 100 }, { k: 'H', label: 'ارتفاع الفتحة', def: 215 },
        { k: 'SHT', label: 'تخانة صاج الضلفة', t: 'choice', def: 3, ch: [[2, '1.2 مم'], [3, '1.5 مم'], [4, '2 مم']] }, { k: 'NST', label: 'عدد التقويات (أوميجا) جوه الضلفة', def: 4 },
        { k: 'SK', label: 'التجليد', t: 'choice', def: 2, ch: [[0, 'من غير (دهان)'], [1, 'وش واحد'], [2, 'الوشين']] }, FIN_IN, ig('FT', 'تخانة وش الحلق (سم)', 5), ig('GP', 'خلوص الضلفة (سم)', 0.4), ig('BG', 'خلوص تحت (سم)', 1)],
      derived: [{ k: 'LW', f: 'round(W-2*FT-2*GP,1)' }, { k: 'LH', f: 'round(H-FT-GP-BG,1)' }],
      parts: [{ name: 'حلق جنب', mat: 'ir_fold', qty: '2', len: 'H', angle: '45°', group: 'frame' }, { name: 'حلق راس', mat: 'ir_fold', qty: '1', len: 'W', angle: '45°', group: 'frame' },
        { name: 'إطار الضلفة — قايم', mat: 'ir_r24', qty: '2', len: 'LH', angle: '45°', group: 'leaf' }, { name: 'إطار الضلفة — عرضي', mat: 'ir_r24', qty: '2', len: 'LW', angle: '45°', group: 'leaf' },
        { name: 'تقوية جوه الضلفة', mat: 'ir_r24', qty: 'NST', len: 'LW-4', angle: '90°', group: 'leaf' }]
        .concat([['ir_s12', 2], ['ir_sheet', 3], ['ir_s20', 4]].map(([m, k]) => ({ name: 'صاج الضلفة (وشين)', mat: m, qty: '2*(SHT==' + k + ')', w: 'LW+2', h: 'LH+2', group: 'sheet' }))),
      accs: [{ mat: 'ir_mlock', qty: '1' }, { mat: 'ir_ahinge', qty: 'if(LH>200,4,3)' }, { mat: 'ir_pin', qty: '3' }, { mat: 'ir_eye', qty: '1' }, { mat: 'ir_handle', qty: '1' }, { mat: 'ir_wool', qty: 'round(LW*LH/10000,2)' },
        { mat: 'ir_skin', qty: 'SK' }, { mat: 'ir_anchor', qty: '8' }].concat(finish('(SK<2)*(2-SK)*W*H/10000*1.2'), work('20+NST*4')),
      labor: '1*1800'
    }),
    T('is_caravan', {
      ind: 'iron', name: 'Caravan • كرفان / غرفة حراسة', icon: '🏠',
      smart: ism('istruct', 'كرفان أو غرفة حراسة: شاسيه وهيكل حديد، حيطان وسقف ساندوتش بانل، أرضية كونتر بحري وفينيل، وباب وشبابيك وتأسيس كهربا.'),
      inputs: [{ k: 'W', label: 'طول الكرفان', def: 600 }, { k: 'H', label: 'الارتفاع', def: 260 }, { k: 'D', label: 'العرض', def: 250 },
        { k: 'NWIN', label: 'عدد الشبابيك', def: 2 }, { k: 'NDR', label: 'عدد الأبواب', def: 1 }, { k: 'EL', label: 'تأسيس كهربا', t: 'bool', def: 1 }, FIN_IN, ig('PS', 'المسافة بين قوايم الهيكل (سم)', 120)],
      derived: [{ k: 'NPW', f: 'ceil(W/max(PS,60))+1' }, { k: 'NPD', f: 'ceil(D/max(PS,60))+1' }, { k: 'NSG', f: 'ceil(W/1180)' }, { k: 'WA', f: 'round((2*(W+D)*H)/10000-NWIN*1.2-NDR*1.9,2)' }],
      parts: [{ name: 'شاسيه', mat: 'ir_c10', qty: '2*NSG', len: 'round(W/NSG,1)', angle: '90°', group: 'frame' }, { name: 'شاسيه عرضي', mat: 'ir_c10', qty: 'NPW', len: 'D', angle: '90°', group: 'frame' },
        { name: 'قايم هيكل', mat: 'ir_t50', qty: '2*NPW+2*(NPD-2)', len: 'H', angle: '90°', group: 'post' }, { name: 'عارضة سقف', mat: 'ir_r48', qty: 'NPW', len: 'D', angle: '90°', group: 'beam' },
        { name: 'عارضة طولية', mat: 'ir_r48', qty: '4*ceil(W/580)', len: 'round(W/ceil(W/580),1)', angle: '90°', group: 'beam' }],
      accs: [{ mat: 'ir_sand', qty: 'round(WA+W*D/10000*1.05,2)' }, { mat: 'ir_ply', qty: 'round(W*D/10000*1.05,2)' }, { mat: 'ir_vinyl', qty: 'round(W*D/10000*1.05,2)' }, { mat: 'ir_cdoor', qty: 'NDR' }, { mat: 'ir_cwin', qty: 'NWIN' },
        { mat: 'ir_celec', qty: 'EL' }, { mat: 'ir_rscrew', qty: 'round((WA+W*D/10000)*5,0)' }].concat(finish('(2*NPW*H+W*4+NPW*D*2)/100*0.25'), work('NPW*8+NPD*4')),
      labor: 'W*D/10000*900'
    }),
    T('is_waiting', {
      ind: 'iron', name: 'Waiting Shelter • مظلة انتظار', icon: '🚏',
      smart: ism('ishade', 'مظلة انتظار (أتوبيس، مدرسة، مدخل): أعمدة كابولي وسقف بولي كربونات أو صاج، ومقعد لو حبيت.'),
      inputs: [{ k: 'W', label: 'الطول', def: 400 }, { k: 'H', label: 'الارتفاع', def: 260 }, { k: 'D', label: 'العمق', def: 150 },
        { k: 'RF', label: 'السقف', t: 'choice', def: 1, ch: [[1, 'بولي كربونات'], [2, 'صاج معرج'], [3, 'ساندوتش بانل']] }, { k: 'BN', label: 'مقعد', t: 'bool', def: 1 }, { k: 'BKW', label: 'ضهر بولي كربونات', t: 'bool', def: 1 }, FIN_IN],
      derived: [{ k: 'NP', f: 'ceil(W/200)+1' }, { k: 'NSG', f: 'ceil(W/580)' }],
      parts: [{ name: 'عمود', mat: 'ir_t80', qty: 'NP', len: 'H+50', angle: '90°', group: 'post' }, { name: 'كابولي', mat: 'ir_r510', qty: 'NP', len: 'D', angle: 'مايل', group: 'beam' },
        { name: 'مداد', mat: 'ir_tube40', qty: '3*NSG', len: 'round(W/NSG,1)', angle: '90°', group: 'purlin' }, { name: 'إطار الضهر', mat: 'ir_tube40', qty: 'BKW*2*NSG', len: 'round(W/NSG,1)', angle: '90°', group: 'frame' }],
      accs: [{ mat: 'ir_poly', qty: '(RF==1)*round(W*(D+10)/10000*1.05,2)+BKW*round(W*150/10000,2)' }, { mat: 'ir_roof', qty: '(RF==2)*round(W*(D+10)/10000*1.05,2)' }, { mat: 'ir_sand', qty: '(RF==3)*round(W*(D+10)/10000*1.05,2)' },
        { mat: 'ir_bench', qty: 'BN*round(W/100*0.8,1)' }, { mat: 'ir_rscrew', qty: 'round(W*D/10000*6,0)' }, { mat: 'ir_cap', qty: 'NP' }].concat(finish('(NP*(H+D)*0.35+3*W*0.16)/100'), work('NP*6')),
      labor: 'W/100*700'
    })
  );
  // structural rules of thumb — the app warns, a structural engineer decides
  const IW = (id, w) => { const t = TEMPLATES.find(x => x.id === id); if (t) t.warns = (t.warns || []).concat(w); };
  IW('is_shed', [{ f: 'W>if(COL==1,16,if(COL==2,20,10))*30', msg: 'البحر {W} سم كبير على القطاع المختار (تقديري: عمق الكمرة حوالي البحر ÷ 30). الهناجر لازم مهندس إنشائي يحدد القطاعات.' }]);
  IW('is_carport', [{ f: 'PS>300', msg: 'المسافة بين الأعمدة {PS} سم كبيرة على كمرة 5×10 (تقديري لحد 3 م). زوّد الأعمدة أو كبّر الكمرة.' }, { f: '(TY==3)*(D>300)', msg: 'مظلة كابولي بروزها {D} سم — أكتر من 3 م محتاج حسابات وشدادات أتقل.' }]);
  IW('is_mezz', [{ f: 'CS>400', msg: 'المسافة بين الأعمدة {CS} سم كبيرة على كمرة IPE 200 للميزانين (تقديري لحد 4 م). الأحمال لازم يحسبها مهندس.' }]);
  IW('is_pergola', [{ f: 'D>500', msg: 'عمق البرجولة {D} سم — العوارض 4×8 مش هتشيل أكتر من 5 م من غير سند في النص.' }]);
  IW('is_gate', [{ f: '(TY==2)*(W>600)', msg: 'بوابة جرار عرضها {W} سم — محتاجة عجل وقضيب تقيل وموتور مناسب للوزن.' }, { f: '(TY!=2)*(LW>250)', msg: 'ضلفة البوابة عرضها {LW} سم — المفصلات لازم تكون تقيلة جداً أو قسّمها ضلفتين.' }]);
  // split any sheet piece that is bigger than its sheet into equal pieces that fit (welded / joined on site)
  TEMPLATES.filter(t => t.ind === 'iron' && t.smart).forEach(t => { t.parts = t.parts.map(p => {
    const m = MATERIALS.find(x => x.id === p.mat); if (!m) return p;
    if (p.len !== undefined) { const Lm = (m.length || 600) - 20, n = 'ceil((' + p.len + ')/' + Lm + ')'; return Object.assign({}, p, { qty: '(' + p.qty + ')*' + n, len: 'round((' + p.len + ')/' + n + ',1)' }); }
    if (p.w === undefined) return p;
    const Lx = Math.max(m.w, m.h) - 2, Sx = Math.min(m.w, m.h) - 2, w = '(' + p.w + ')', h = '(' + p.h + ')';
    const nL = 'ceil(max(' + w + ',' + h + ')/' + Lx + ')', nS = 'ceil(min(' + w + ',' + h + ')/' + Sx + ')';
    return Object.assign({}, p, { qty: '(' + p.qty + ')*' + nL + '*' + nS, w: 'round(' + w + '/if(' + w + '>=' + h + ',' + nL + ',' + nS + '),1)', h: 'round(' + h + '/if(' + w + '>=' + h + ',' + nS + ',' + nL + '),1)' });
  }); });
  // keep every craft self-contained: aluminium templates use aluminium-shop glass & silicone
  MATERIALS.push(M('alu_sil', { ind: 'alu', kind: 'acc', name: 'سيليكون', unit: 'أنبوبة', price: 0 }));
  TEMPLATES.filter(t => t.ind === 'alu').forEach(t => { (t.parts || []).forEach(p => { if (p.mat === 'gl_6') p.mat = 'gl_6f'; }); (t.accs || []).forEach(p => { if (p.mat === 'gl_silicon') p.mat = 'alu_sil'; }); });
  const BRANDS = {
    iron: [{ id: 'std', name: 'عام', en: 'General', mark: 'FE', sub: 'قطاعات حديد مصري قياسية بالوزن', color: '#475569', color2: '#1e293b', logo: '', catalogs: [] }],
    wood: [
      { id: 'blum', name: 'بلوم', en: 'Blum', mark: 'BLUM', sub: 'نمساوي • مفصلات BLUMOTION • مجاري TANDEM • رافع AVENTOS', color: '#f39200', color2: '#9a5b00', logo: '', catalogs: [{ name: 'Blum — الموقع الرسمي', url: 'https://www.blum.com' }] },
      { id: 'hettich', name: 'هيتيش', en: 'Hettich', mark: 'HET', sub: 'ألماني • مفصلات Sensys • مجاري Quadro', color: '#0067b1', color2: '#003e6b', logo: '', catalogs: [{ name: 'Hettich — الموقع الرسمي', url: 'https://www.hettich.com' }] },
      { id: 'hafele', name: 'هافيلي', en: 'Häfele', mark: 'HÄF', sub: 'ألماني • إكسسوارات أثاث ومطابخ', color: '#c8102e', color2: '#7a0a1c', logo: '', catalogs: [{ name: 'Häfele — الموقع الرسمي', url: 'https://www.hafele.com' }] },
      { id: 'samet', name: 'سامت', en: 'Samet', mark: 'SMT', sub: 'تركي • مفصلات ومجاري سوفت كلوز', color: '#1d4ed8', color2: '#1e3a8a', logo: '', catalogs: [] },
      { id: 'china', name: 'صيني / تركي اقتصادي', en: 'Economy', mark: 'ECO', sub: 'الإكسسوار الاقتصادي المنتشر في السوق', color: '#64748b', color2: '#334155', logo: '', catalogs: [] },
      { id: 'std', name: 'عام', en: 'General', mark: 'WD', sub: 'سراير وأبواب وتجاليد وألواح', color: '#92400e', color2: '#5b2a06', logo: '', catalogs: [] }
    ],
    glass: [
      { id: 'dorma', name: 'دورما', en: 'dormakaba', mark: 'DORMA', sub: 'ألماني • بتش Universal (PT 10/20/30/40) • سوستة BTS 75V', color: '#e2001a', color2: '#8a0010', logo: '', catalogs: [{ name: 'dormakaba — الموقع الرسمي', url: 'https://www.dormakaba.com' }] },
      { id: 'geze', name: 'جيز', en: 'GEZE', mark: 'GEZE', sub: 'ألماني • سوست أرضية TS 550 • إكسسوارات زجاج', color: '#003b7a', color2: '#00224a', logo: '', catalogs: [{ name: 'GEZE — الموقع الرسمي', url: 'https://www.geze.com' }] },
      { id: 'hafele', name: 'هافيلي', en: 'Häfele', mark: 'HÄF', sub: 'ألماني • إكسسوارات زجاج وشاور', color: '#c8102e', color2: '#7a0a1c', logo: '', catalogs: [{ name: 'Häfele — الموقع الرسمي', url: 'https://www.hafele.com' }] },
      { id: 'kinlong', name: 'كين لونج', en: 'Kin Long', mark: 'KL', sub: 'صيني فاخر • بتش وسوست ومفصلات شاور', color: '#00843d', color2: '#004d24', logo: '', catalogs: [] },
      { id: 'china', name: 'صيني / تركي اقتصادي', en: 'Economy', mark: 'ECO', sub: 'الإكسسوار الاقتصادي المنتشر في السوق', color: '#64748b', color2: '#334155', logo: '', catalogs: [] },
      { id: 'std', name: 'عام', en: 'General', mark: 'GL', sub: 'مرايات ونيش وأرفف وزجاج عادي', color: '#0e7490', color2: '#164e63', logo: '', catalogs: [] }
    ],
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
    KC('ac_white', 'acr', 'أبيض هاي جلوس', '#fafafa', 'gloss', 'أكريليك'), KC('ac_cream', 'acr', 'كريمي هاي جلوس', '#f1e8d4', 'gloss', 'أكريليك'), KC('ac_lgrey', 'acr', 'رمادي فاتح هاي جلوس', '#d5d8dc', 'gloss', 'أكريليك'), KC('ac_dgrey', 'acr', 'رصاصي هاي جلوس', '#5d6166', 'gloss', 'أكريليك'), KC('ac_black', 'acr', 'أسود هاي جلوس', '#151618', 'gloss', 'أكريليك'), KC('ac_navy', 'acr', 'كحلي هاي جلوس', '#1d2b4a', 'gloss', 'أكريليك'), KC('ac_red', 'acr', 'نبيتي هاي جلوس', '#6d1a25', 'gloss', 'أكريليك'), KC('ac_olive', 'acr', 'زيتوني هاي جلوس', '#5e6b45', 'gloss', 'أكريليك'), KC('pb_white', 'pvcb', 'أبيض لامع', '#f7f7f5', 'gloss', 'PVC'), KC('pb_cream', 'pvcb', 'كريمي لامع', '#efe5cf', 'gloss', 'PVC'), KC('pb_grey', 'pvcb', 'رمادي لامع', '#c9cdd1', 'gloss', 'PVC'), KC('pb_anth', 'pvcb', 'أنتراسيت مط', '#3e4145', 'solid', 'PVC'), KC('pb_black', 'pvcb', 'أسود مط', '#1f2022', 'solid', 'PVC'), KC('pb_beige', 'pvcb', 'بيج مط', '#d8c6a6', 'solid', 'PVC'), KC('pb_red', 'pvcb', 'نبيتي لامع', '#6a1c26', 'gloss', 'PVC'), KC('pb_oak', 'pvcb', 'أوك (ورق خشب)', '#c39a6b', 'wood', 'PVC'), KC('pb_walnut', 'pvcb', 'جوز (ورق خشب)', '#6c4a30', 'wood', 'PVC'), KC('pb_wenge', 'pvcb', 'ونجي (ورق خشب)', '#3d2c24', 'wood', 'PVC'),
    KC('eg_w1000', 'wood', 'أبيض بريميوم', '#f4f4f1', 'solid', 'Egger (ملامين)', 'W1000'), KC('eg_w980', 'wood', 'أبيض بلاتيني', '#efeeea', 'solid', 'Egger (ملامين)', 'W980'), KC('eg_u702', 'wood', 'كشمير رمادي', '#cdc5b8', 'solid', 'Egger (ملامين)', 'U702'), KC('eg_u732', 'wood', 'رمادي غباري', '#a39f98', 'solid', 'Egger (ملامين)', 'U732'), KC('eg_u960', 'wood', 'رمادي أونيكس', '#55575a', 'solid', 'Egger (ملامين)', 'U960'), KC('eg_u999', 'wood', 'أسود', '#232325', 'solid', 'Egger (ملامين)', 'U999'), KC('eg_h1145', 'wood', 'أوك باردولينو طبيعي', '#b89466', 'wood', 'Egger (ملامين)', 'H1145'), KC('eg_h1180', 'wood', 'أوك هاليفاكس طبيعي', '#a57a4e', 'wood', 'Egger (ملامين)', 'H1180'), KC('eg_h1176', 'wood', 'أوك هاليفاكس أبيض', '#d9cfc0', 'wood', 'Egger (ملامين)', 'H1176'), KC('eg_h3303', 'wood', 'أوك هاميلتون طبيعي', '#b48a5c', 'wood', 'Egger (ملامين)', 'H3303'), KC('eg_h3170', 'wood', 'أوك كيندال طبيعي', '#c19b6c', 'wood', 'Egger (ملامين)', 'H3170'), KC('eg_h1318', 'wood', 'أوك وايلد طبيعي', '#b7935f', 'wood', 'Egger (ملامين)', 'H1318'), KC('eg_h3734', 'wood', 'جوز ديجون طبيعي', '#7b5a3e', 'wood', 'Egger (ملامين)', 'H3734'), KC('eg_f186', 'wood', 'كونكريت شيكاغو فاتح', '#b3b1ab', 'marble', 'Egger (ملامين)', 'F186'), KC('eg_f187', 'wood', 'كونكريت شيكاغو غامق', '#6f6e6a', 'marble', 'Egger (ملامين)', 'F187'), KC('ml_sugar', 'wood', 'سكري', '#efe6d2', 'solid', 'ملامين محلي'), KC('ml_lgrey', 'wood', 'رمادي فاتح', '#d4d6d8', 'solid', 'ملامين محلي'), KC('ml_anth', 'wood', 'أنتراسيت', '#3d4044', 'solid', 'ملامين محلي'), KC('ml_capp', 'wood', 'كابتشينو', '#a58b70', 'solid', 'ملامين محلي'), KC('ml_redbeech', 'wood', 'زان أحمر', '#c98a5f', 'wood', 'ملامين محلي'), KC('ml_cherry', 'wood', 'كريز', '#9c5a3c', 'wood', 'ملامين محلي'), KC('ml_teak', 'wood', 'تيك', '#a8743f', 'wood', 'ملامين محلي'), KC('ml_sonoma', 'wood', 'أوك سونوما', '#c8a77c', 'wood', 'ملامين محلي'),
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
  const KB_OPT = {
    pvc: { pre: 'p', brand: 'مطابخ PVC', panel: 'kp_pvc18', back: 'kp_back5', front: 'kp_hg18', edge: 'kp_edge', cam: 'kp_cam', glue: 'kp_glue',
      kpre: 'kp', panels: ['kp_pvc18', 'kp_pvc16', 'kp_pvc12', 'kp_hg18', 'kp_mt18', 'kp_wd18'], backs: ['kp_back5', 'kp_pvc12'], fronts: ['kp_hg18', 'kp_mt18', 'kp_wd18', 'kp_pvc18', 'kp_pvc16'] },
    wood: { pre: 'w', brand: 'مطابخ خشب', panel: 'wd_mel18', back: 'wd_hdf3', front: 'wd_acr18', edge: 'wd_edge', cam: 'wd_screw', glue: 'wd_glue',
      kpre: 'kw', panels: ['wd_mel18', 'wd_mel16', 'wd_green18', 'wd_mdf18', 'wd_chip18', 'wd_ply', 'wd_hpl18'], backs: ['wd_hdf3', 'wd_mdf6'], fronts: ['wd_acr18', 'wd_hpl18', 'wd_mel18', 'wd_mdf18', 'wd_ver18', 'wd_ply', 'wd_green18'] }
  };
  // each craft gets its own copy of the kitchen hardware (no aluminium materials inside PVC / wood kitchens)
  const K_SHARED = ['k_hbar', 'k_glass4', 'k_cargo', 'k_rack', 'k_bracket', 'k_basket', 'k_slide', 'k_cmech', 'k_hinge', 'k_flap', 'k_handle', 'k_rail', 'k_leg', 'k_hanger', 'k_screw', 'k_pin'];
  Object.keys(KB_OPT).forEach(ind => { const O = KB_OPT[ind]; K_SHARED.forEach(id => { const m = MATERIALS.find(x => x.id === id); if (m) MATERIALS.push(Object.assign(JSON.parse(JSON.stringify(m)), { id: O.kpre + id.slice(1), ind })); }); });
  function kBoard(t, ind) {
    ind = ind || 'pvc'; const O = KB_OPT[ind];
    const c = JSON.parse(JSON.stringify(t)); c.id = O.pre + t.id; c.ind = ind;
    c.smart.brand = O.brand; c.smart.k = Object.assign({}, c.smart.k, { board: true });
    if (!c.parts.length) return c; // appliances
    const glassLeaf = new Set(c.parts.filter(p => p.mat === 'k_glass4').map(p => p.name.replace(/^زجاج /, '')));
    const leafOf = n => n.replace(' رأسي', '').replace(' عرضي', '');
    const strip = f => String(f).replace(/-2\*DPF\+2\*DPI$/, '');
    const LL = {}; c.parts.filter(p => p.mat === '@door').forEach(p => { const L = LL[leafOf(p.name)] = LL[leafOf(p.name)] || {}; L[/ رأسي$/.test(p.name) ? 'v' : 'h'] = p.len; });
    const fronts = []; const kmat = id => (/^k_/.test(id) && K_SHARED.includes(id) ? O.kpre + id.slice(1) : id);
    c.parts = c.parts.filter(p => p.mat !== '@tube' && !(p.mat === '@door' && !glassLeaf.has(leafOf(p.name)))).map(p => {
      if (p.mat === '@infill') { const q = Object.assign({}, p, { name: p.name.replace(/^حشو /, '').replace('وش الدرج', 'وش درج'), w: strip(p.w), h: strip(p.h), group: 'front' }); fronts.push(q); return q; }
      // glass leaves: frame of 7 cm strips cut from the front board instead of an aluminium profile
      if (p.mat === '@door') { const v = / رأسي$/.test(p.name); const q = { name: 'إطار ' + leafOf(p.name) + ' زجاج — ' + (v ? 'قايم' : 'عرضي'), mat: '@infill', qty: p.qty, w: v ? '7' : '(' + p.len + ')-14', h: v ? p.len : '7', group: 'front' }; fronts.push(q); return q; }
      if (p.mat === 'k_glass4') { const L = LL[p.name.replace(/^زجاج /, '')]; if (L && L.v && L.h) return Object.assign({}, p, { mat: kmat(p.mat), w: '(' + L.h + ')-12', h: '(' + L.v + ')-12' }); }
      return Object.assign({}, p, { mat: kmat(p.mat) });
    });
    const eb = fronts.map(p => '(' + p.qty + ')*2*((' + p.w + ')+(' + p.h + '))');
    c.accs = c.accs.filter(a => a.mat !== 'k_conn' && a.mat !== 'k_drub').map(a => Object.assign({}, a, { mat: kmat(a.mat) })).concat([
      { mat: O.edge, qty: 'round((' + (eb.length ? eb.join('+') + '+' : '') + '2*H+2*W+S*W)/100*1.1,1)' },
      { mat: O.cam, qty: '8+4*S' }, { mat: O.glue, qty: '1' }]);
    c.slots = (c.slots || []).filter(s => s.k !== 'tube').map(s => {
      if (s.k === 'panel') return Object.assign({}, s, { label: 'ألواح الهيكل', def: O.panel, opts: O.panels });
      if (s.k === 'back') return Object.assign({}, s, { def: O.back, opts: O.backs });
      if (s.k === 'infill') return Object.assign({}, s, { label: 'ألواح الدرف (الوش)', def: O.front, opts: O.fronts });
      return s;
    }).filter(s => s.k !== 'door');
    return c;
  }
  TEMPLATES.filter(t => t.smart && t.smart.type === 'kitchen' && t.ind === 'alu').map(t => kBoard(t, 'pvc')).forEach(t => TEMPLATES.push(t));
  TEMPLATES.filter(t => t.smart && t.smart.type === 'kitchen' && t.ind === 'alu').map(t => kBoard(t, 'wood')).forEach(t => TEMPLATES.push(t));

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
