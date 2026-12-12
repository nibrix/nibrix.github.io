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
      return { id: i.id, name: i.name, icon: i.icon, color: i.color, active: true, desc: '', materials: mats, templates: tpls };
    });
    return {
      version: 1, updated: '2026-12-12',
      config: { whatsapp: '', trialDays: 14, welcomeTitle: 'أهلاً بيك في الأسطى', welcomeText: 'برنامج الورشة اللي في جيبك: ارفع المقاسات، اعرف هتقطع إزاي بأقل هالك، اطلع عرض السعر، وتابع شغلك وفلوسك.', allowSpecChange: true },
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

  const api = { INDUSTRIES, MATERIALS, TEMPLATES, SETTINGS, STAGES, freshDB, defaultCatalog };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.OstaData = api;
})(typeof self !== 'undefined' ? self : this);
