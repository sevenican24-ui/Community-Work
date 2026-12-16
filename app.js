// ตั้งค่า Tailwind CSS เบื้องต้น
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Noto Sans Thai"', 'Inter', 'sans-serif'],
          },
          colors: {
            brand: {
              50: '#eff8f2',
              100: '#dcefe2',
              200: '#b8dec5',
              500: '#278358',
              600: '#176c47',
              700: '#12583b',
              800: '#104a33',
            }
          }
        }
      }
    };

// =========================================================================
    // 1. ข้อมูลหมวดหมู่หลักทั้ง 12 หมวด และงานย่อยทั้งหมด (ปรับชื่อที่ซ้ำกันให้ชัดเจน)
    //    พร้อมคำค้นหาที่เกี่ยวข้องเพื่อให้ผู้ใช้ค้นหาเจอได้ง่ายขึ้น
    // =========================================================================
    const CATEGORIES = [
      {
        id: 'agri',
        name: 'งานเกษตรและปศุสัตว์',
        shortName: 'เกษตรและปศุสัตว์',
        icon: '🌾',
        subCategories: [
          'ดำนา',
          'ปลูกข้าว',
          'เกี่ยวข้าว',
          'เก็บเกี่ยวผลผลิต',
          'ปลูกมันสำปะหลัง',
          'ขุดมันสำปะหลัง',
          'ปลูกอ้อย',
          'ตัดอ้อย',
          'กรีดยางพารา',
          'เก็บน้ำยาง',
          'เก็บยางก้อนถ้วย',
          'ปลูกผัก',
          'เก็บผัก',
          'ปลูกพืชไร่',
          'ดูแลสวนเกษตร',
          'พรวนดิน',
          'ใส่ปุ๋ย',
          'ฉีดพ่นยา',
          'รดน้ำต้นไม้',
          'เก็บผลไม้',
          'เลี้ยงสัตว์',
          'ให้อาหารสัตว์',
          'ทำความสะอาดคอกสัตว์'
        ]
      },
      {
        id: 'land_clear',
        name: 'งานดูแลพื้นที่และภูมิทัศน์',
        shortName: 'ดูแลพื้นที่',
        icon: '🌿',
        subCategories: [
          'ตัดหญ้า',
          'ถางป่า',
          'ถางสวน',
          'เคลียร์พื้นที่',
          'ตัดต้นไม้',
          'ตัดแต่งกิ่งไม้ใหญ่',
          'ถอนวัชพืช',
          'กำจัดวัชพืชและพุ่มไม้',
          'ขุดตอไม้',
          'เก็บเศษไม้',
          'ทำความสะอาดที่ดิน',
          'ปรับพื้นที่สวน'
        ]
      },
      {
        id: 'construction',
        name: 'งานก่อสร้างและต่อเติม',
        shortName: 'ก่อสร้างและต่อเติม',
        icon: '🏗️',
        subCategories: [
          'ก่ออิฐ',
          'ฉาบปูน',
          'เทพื้นคอนกรีต',
          'ปูกระเบื้อง',
          'ทำรั้ว',
          'ทำกำแพง',
          'มุงหลังคา',
          'ต่อเติมบ้าน',
          'สร้างบ้าน',
          'ทำโรงจอดรถ',
          'ทำถนน',
          'ซ่อมถนน',
          'ทำทางเดิน',
          'ทำรางระบายน้ำ',
          'ติดตั้งประตู',
          'ติดตั้งหน้าต่าง',
          'ทาสีบ้าน',
          'รื้อถอนอาคาร',
          'รับเหมาค่าแรงก่อสร้าง'
        ]
      },
      {
        id: 'earthwork',
        name: 'งานดินและเครื่องจักรกล',
        shortName: 'ดินและเครื่องจักรกล',
        icon: '🚜',
        subCategories: [
          'ขุดดิน',
          'ถมดิน',
          'ปรับระดับพื้นที่',
          'ขุดสระน้ำ',
          'ขุดบ่อ',
          'ขุดร่องน้ำ',
          'ขุดลอกคลอง',
          'ขุดลอกห้วย',
          'ไถนา',
          'ไถสวน',
          'ไถปรับพื้นที่',
          'บดอัดดิน',
          'รถแบ็คโฮรับจ้าง',
          'รถไถรับจ้าง',
          'รถเกรดดินรับจ้าง',
          'รถบดรับจ้าง',
          'รถขุดรับจ้าง'
        ]
      },
      {
        id: 'transport',
        name: 'งานขนส่งและขนย้าย',
        shortName: 'ขนส่งและขนย้าย',
        icon: '🚚',
        subCategories: [
          'ขนดิน',
          'ขนทราย',
          'ขนหิน',
          'ขนปูน',
          'ขนวัสดุก่อสร้าง',
          'ขนไม้',
          'ขนสินค้า',
          'ขนของย้ายบ้าน',
          'ขนเฟอร์นิเจอร์',
          'ย้ายสำนักงาน',
          'รถกระบะรับจ้าง',
          'รถบรรทุกรับจ้าง',
          'รถไถลากจูง',
          'รถขนส่งผลผลิตเกษตร',
          'รับส่งสินค้า',
          'ขนย้ายเครื่องจักร'
        ]
      },
      {
        id: 'technician',
        name: 'งานช่างและซ่อมบำรุง',
        shortName: 'ช่างและซ่อมบำรุง',
        icon: '🛠️',
        subCategories: [
          'ช่างไฟฟ้า',
          'ช่างประปา',
          'ช่างแอร์ (ซ่อม/ติดตั้ง)',
          'ช่างเชื่อม',
          'ช่างเหล็ก',
          'ช่างไม้',
          'ช่างปูน',
          'ช่างสี',
          'ช่างหลังคา',
          'ช่างกระจก',
          'ช่างอลูมิเนียม',
          'ช่างประตู',
          'ช่างซ่อมรถยนต์',
          'ช่างซ่อมรถจักรยานยนต์',
          'ช่างซ่อมเครื่องจักรเกษตร',
          'ช่างซ่อมเครื่องใช้ไฟฟ้า',
          'ช่างติดตั้งกล้องวงจรปิด',
          'ช่างติดตั้งระบบโซลาร์เซลล์'
        ]
      },
      {
        id: 'home_service',
        name: 'งานบริการภายในบ้าน',
        shortName: 'บริการภายในบ้าน',
        icon: '🏡',
        subCategories: [
          'ทำความสะอาดบ้าน',
          'ทำความสะอาดห้องน้ำ',
          'ล้างพื้น',
          'ล้างบ้าน',
          'ล้างแอร์ (ทำความสะอาด)',
          'ล้างถังน้ำ',
          'ตัดแต่งสวนในบ้าน',
          'ดูแลสวนประจำบ้าน',
          'ล้างรถ',
          'รีดผ้า',
          'ซักผ้า',
          'ทำอาหารประจำบ้าน',
          'ดูแลเด็ก',
          'ดูแลผู้สูงอายุ',
          'ดูแลสัตว์เลี้ยง',
          'เฝ้าบ้าน',
          'ทำความสะอาดหลังการก่อสร้าง'
        ]
      },
      {
        id: 'food_event',
        name: 'งานอาหารและจัดเลี้ยง',
        shortName: 'อาหารและจัดเลี้ยง',
        icon: '🍱',
        subCategories: [
          'แม่ครัวรับจ้าง',
          'พ่อครัวรับจ้าง',
          'ผู้ช่วยทำอาหาร',
          'พนักงานเสิร์ฟ',
          'ล้างจาน',
          'จัดเตรียมอาหาร',
          'ทำอาหารงานบุญ',
          'ทำอาหารงานแต่ง',
          'จัดเลี้ยง',
          'จัดโต๊ะจีน',
          'จัดสถานที่',
          'กางเต็นท์',
          'จัดเวที',
          'ติดตั้งเครื่องเสียง',
          'จัดดอกไม้',
          'ถ่ายภาพงาน',
          'ถ่ายวิดีโองาน'
        ]
      },
      {
        id: 'waste_env',
        name: 'งานจัดการขยะและสิ่งแวดล้อม',
        shortName: 'ขยะและสิ่งแวดล้อม',
        icon: '♻️',
        subCategories: [
          'เก็บขยะ',
          'คัดแยกขยะ',
          'ขนขยะ',
          'เก็บของเก่า',
          'รับซื้อของเก่า',
          'เก็บเศษเหล็ก',
          'เก็บเศษวัสดุก่อสร้าง',
          'ทำความสะอาดชุมชน',
          'ทำความสะอาดพื้นที่สาธารณะ',
          'กำจัดวัชพืชในพื้นที่สาธารณะ',
          'ลอกท่อระบายน้ำ',
          'ทำความสะอาดคูคลอง'
        ]
      },
      {
        id: 'retail_biz',
        name: 'งานร้านค้าและคลังสินค้า',
        shortName: 'ร้านค้าและคลังสินค้า',
        icon: '🏪',
        subCategories: [
          'พนักงานขาย',
          'ช่วยขายของ',
          'จัดเรียงสินค้า',
          'แพ็กสินค้า',
          'ติดฉลากสินค้า',
          'นับสต็อกสินค้า',
          'ยกสินค้า',
          'ช่วยงานร้านอาหาร',
          'ช่วยงานร้านค้า',
          'พนักงานคลังสินค้า',
          'พนักงานส่งสินค้า',
          'พนักงานหน้าร้าน',
          'พนักงานชั่วคราวร้านค้า',
          'แจกใบปลิว',
          'ออกบูธขายสินค้า'
        ]
      },
      {
        id: 'online_it',
        name: 'งานคอมพิวเตอร์และออนไลน์',
        shortName: 'คอมพิวเตอร์และออนไลน์',
        icon: '💻',
        subCategories: [
          'พิมพ์เอกสาร',
          'คีย์ข้อมูล',
          'ทำ Excel',
          'ออกแบบกราฟิก',
          'ออกแบบโลโก้',
          'ทำป้ายโฆษณา',
          'ตัดต่อวิดีโอ',
          'ถ่ายภาพสินค้า',
          'ทำเว็บไซต์',
          'ดูแลเพจ Facebook',
          'ทำคอนเทนต์',
          'ไลฟ์ขายสินค้า',
          'ดูแลร้านค้าออนไลน์',
          'ตอบแชตลูกค้า',
          'ซ่อมคอมพิวเตอร์',
          'ติดตั้งโปรแกรม'
        ]
      },
      {
        id: 'others',
        name: 'งานทั่วไป',
        shortName: 'งานทั่วไป',
        icon: '📌',
        subCategories: [
          'งานทั่วไป',
          'งานใช้แรงงานทั่วไป',
          'งานยกของทั่วไป',
          'งานช่วยเหลือทั่วไป',
          'งานเฝ้าสถานที่',
          'งานดูแลสถานที่',
          'งานแจกของ',
          'งานจัดบูธทั่วไป',
          'งานชั่วคราวเบ็ดเตล็ด',
          'งานตามที่ตกลง',
          'งานจ้างเหมาพิเศษ'
        ]
      }
    ];

    // อำเภอที่รองรับ
    const DISTRICTS = ['นาแก', 'ธาตุพนม', 'เรณูนคร', 'ดงหลวง'];

    // สถานะงานที่รองรับ
    const JOB_STATUSES = ['เปิดรับสมัคร', 'จับคู่แล้ว', 'ปิดงาน'];
    const PAY_TYPE_OPTIONS = [
      { value: 'รายวัน', unit: 'บาท/วัน', placeholder: 'เช่น 450' },
      { value: 'รายเดือน', unit: 'บาท/เดือน', placeholder: 'เช่น 15,000' },
      { value: 'งานเหมา', unit: 'บาท/งาน', placeholder: 'เช่น 3,500' },
      { value: 'รายชั่วโมง', unit: 'บาท/ชั่วโมง', placeholder: 'เช่น 150' }
    ];

    const ADMIN_EMAIL = 'a@gmail.com';
    const JOB_SITE_PHOTOS_BUCKET = 'job-site-photos';
    const MAX_JOB_SITE_PHOTOS = 5;
    const MAX_JOB_SITE_PHOTO_SIZE = 5 * 1024 * 1024;
    const SUPABASE_URL = 'https://exqcyymjxdsqvrapcdfb.supabase.co';
    const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV4cWN5eW1qeGRzcXZyYXBjZGZiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyNTc2NDAsImV4cCI6MjExMjgzMzY0MH0.vRN5YTH5sleEI6ldOYnjcsqLwLp6FXx8APO5tmIzR2g';

    let supabaseClient = null;

    // =========================================================================
    // 3. ตัวแปรสถานะ (State) และการโหลดข้อมูลจาก Supabase
    // =========================================================================
    let state = {
      jobs: [],
      selectedCategory: 'ALL',
      selectedSubCategory: 'ALL',
      selectedDistrict: 'ALL',
      selectedStatus: 'เปิดรับสมัคร',
      selectedPayTypes: [],
      searchQuery: '',
      user: null,
      isAdmin: false,
      currentPage: 'jobs',
      usageMode: '',
      reports: [],
      notifications: [],
      notificationsUnavailable: false,
      applications: [],
      applicationsUnavailable: false,
      workerProfiles: [],
      workerFilters: {
        query: '',
        district: 'ALL',
        category: 'ALL',
        payTypes: []
      },
      myWorkerProfile: null,
      workerProfileContacts: new Map(),
      editingJobId: null,
      pendingSitePhotos: [],
      removedSitePhotos: new Set(),
      sitePhotoPreviewUrls: []
    };

    function initializeSupabase() {
      if (!window.supabase || !SUPABASE_URL || !SUPABASE_ANON_KEY) {
        throw new Error('Supabase client or project configuration is unavailable.');
      }
      if (!supabaseClient) {
        supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      }
      return supabaseClient;
    }

    function toSupabaseJob(job) {
      return {
        id: job.id,
        type: job.type,
        category_id: job.categoryId,
        sub_category: job.subCategory,
        title: job.title,
        district: job.district,
        pay_type: getPayTypes(job).join(' + '),
        pay_types: getPayTypes(job),
        pay_rates: getPayRates(job),
        pay_amount: getPayAmountSummary(job),
        equipment_status: job.equipmentStatus,
        equipment_detail: job.equipmentDetail,
        description: job.description,
        location_detail: job.locationDetail,
        latitude: job.latitude,
        longitude: job.longitude,
        workers_needed: job.workersNeeded,
        work_start_date: job.workStartDate || null,
        work_schedule: job.workSchedule,
        requirements: job.requirements,
        benefits: job.benefits,
        site_photos: job.sitePhotos,
        author_name: job.authorName,
        contact: job.contact,
        facebook_url: job.facebookUrl || '',
        line_id: job.lineId || '',
        phone: job.phone || '',
        status: job.status,
        approved: Boolean(job.approved),
        moderation_status: job.moderationStatus || (job.approved ? 'approved' : 'pending'),
        moderation_note: job.moderationNote || '',
        created_at: job.createdAt,
        created_by: job.createdBy
      };
    }

    function toAppJob(row) {
      return {
        id: row.id,
        type: row.type,
        categoryId: row.category_id,
        subCategory: row.sub_category,
        title: row.title,
        district: row.district,
        payType: row.pay_type,
        payTypes: Array.isArray(row.pay_types) && row.pay_types.length
          ? row.pay_types
          : (row.pay_type ? [row.pay_type] : []),
        payRates: row.pay_rates && typeof row.pay_rates === 'object' && !Array.isArray(row.pay_rates)
          ? row.pay_rates
          : {},
        payAmount: row.pay_amount,
        equipmentStatus: row.equipment_status,
        equipmentDetail: row.equipment_detail,
        description: row.description,
        locationDetail: row.location_detail || '',
        latitude: row.latitude === null || row.latitude === undefined ? null : Number(row.latitude),
        longitude: row.longitude === null || row.longitude === undefined ? null : Number(row.longitude),
        workersNeeded: row.workers_needed || 1,
        workStartDate: row.work_start_date || '',
        workSchedule: row.work_schedule || '',
        requirements: row.requirements || '',
        benefits: row.benefits || '',
        sitePhotos: Array.isArray(row.site_photos) ? row.site_photos : [],
        authorName: row.author_name,
        contact: row.contact || '',
        facebookUrl: row.facebook_url || '',
        lineId: row.line_id || '',
        phone: row.phone || '',
        status: row.status,
        approved: row.approved,
        approvedAt: row.approved_at || null,
        moderationStatus: row.moderation_status || (row.approved ? 'approved' : 'pending'),
        moderationNote: row.moderation_note || '',
        createdAt: row.created_at,
        createdBy: row.created_by,
        reviews: (row.reviews || []).map(review => ({
          id: review.id,
          reviewer: review.reviewer,
          rating: Number(review.rating),
          comment: review.comment
        }))
      };
    }

    function getPayTypes(job) {
      const savedTypes = Array.isArray(job?.payTypes) && job.payTypes.length
        ? job.payTypes
        : (job?.payType ? String(job.payType).split(' + ') : []);
      const normalizedTypes = savedTypes
        .flatMap(payType => String(payType).split(' + '))
        .map(payType => String(payType).trim() === 'เหมางาน' ? 'งานเหมา' : String(payType).trim())
        .filter(Boolean);
      return [...new Set(normalizedTypes)];
    }

    function getApplicationPayTypes(job) {
      return getPayTypes(job)
        .filter(payType => PAY_TYPE_OPTIONS.some(option => option.value === payType));
    }

    function getPayRates(job) {
      if (job?.payRates && typeof job.payRates === 'object' && !Array.isArray(job.payRates)
        && Object.keys(job.payRates).length > 0) {
        return job.payRates;
      }
      const payTypes = getPayTypes(job);
      if (payTypes.length !== 1) return {};
      const payType = payTypes[0];
      return payType && job?.payAmount ? { [payType]: job.payAmount } : {};
    }

    function getPayAmountSummary(job) {
      const rates = getPayRates(job);
      const summary = getPayTypes(job)
        .map(payType => rates[payType]
          ? `${payType}: ${getPayRateDisplayAmount(job, payType, rates[payType])}`
          : '')
        .filter(Boolean);
      return summary.length ? summary.join(' • ') : (job?.payAmount || '');
    }

    function getPayRateDisplayAmount(job, payType, amount) {
      const hasStructuredRates = job?.payRates && typeof job.payRates === 'object'
        && !Array.isArray(job.payRates) && Object.keys(job.payRates).length > 0;
      if (!hasStructuredRates) return amount;
      const unit = PAY_TYPE_OPTIONS.find(option => option.value === payType)?.unit;
      return unit ? `${amount} ${unit}` : amount;
    }

    function renderPayRateDetails(job) {
      const rates = getPayRates(job);
      const entries = getPayTypes(job)
        .map(payType => ({ payType, amount: rates[payType] }))
        .filter(entry => entry.amount);
      if (entries.length === 0) return escapeHTML(job.payAmount || 'ไม่ระบุ');
      return entries.map(({ payType, amount }) =>
        `<div class="flex items-start justify-between gap-3"><span class="text-slate-500">${escapeHTML(payType)}</span><span class="text-right font-bold text-brand-700">${escapeHTML(getPayRateDisplayAmount(job, payType, amount))}</span></div>`
      ).join('');
    }

    function renderPayTypeBadges(job) {
      return getPayTypes(job).map(payType =>
        `<span class="inline-flex rounded-full border border-brand-200 bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-700">${escapeHTML(payType)}</span>`
      ).join('');
    }

    async function loadJobsFromSupabase() {
      const client = initializeSupabase();
      const publicColumns = [
        'id',
        'type',
        'category_id',
        'sub_category',
        'title',
        'district',
        'pay_type',
        'pay_types',
        'pay_rates',
        'pay_amount',
        'equipment_status',
        'equipment_detail',
        'description',
        'workers_needed',
        'work_start_date',
        'work_schedule',
        'requirements',
        'benefits',
        'site_photos',
        'author_name',
        'status',
        'approved',
        'approved_at',
        'created_at'
      ].join(',');
      const columns = state.user ? '*, reviews(*)' : `${publicColumns},reviews(*)`;

      const { data, error } = await client
        .from('jobs')
        .select(columns)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data.map(toAppJob);
    }

    function clearPrivateJobDetails() {
      state.jobs = state.jobs.map(job => ({
        ...job,
        contact: '',
        locationDetail: '',
        latitude: null,
        longitude: null
      }));
      closeDetailModal();
      closePostModal();
      renderJobsList();
    }

    async function refreshJobsAfterAuthChange() {
      try {
        state.jobs = await loadJobsFromSupabase();
      } catch (err) {
        console.error('Error refreshing jobs after auth change:', err);
        showToast('โหลดประกาศหลังเปลี่ยนสถานะเข้าสู่ระบบไม่สำเร็จ', 'error');
      }

      renderCategoryTabs();
      populateSubCategoryFilter();
      renderMyJobsPanel();
      renderJobsList();
      if (state.isAdmin) renderAdminPanel();
      await loadOwnerNotifications();
      await loadJobApplications();
    }

    async function insertJobToSupabase(job) {
      const client = initializeSupabase();
      const { error } = await client.from('jobs').insert(toSupabaseJob(job));
      if (error) throw error;
    }

    async function updateOwnedJobInSupabase(job) {
      const updates = toSupabaseJob(job);
      delete updates.id;
      delete updates.created_by;
      delete updates.created_at;
      const client = initializeSupabase();
      const { data, error } = await client
        .from('jobs')
        .update(updates)
        .eq('id', job.id)
        .select('id')
        .maybeSingle();
      if (error) throw error;
      if (!data) throw new Error('Job was not found or is not owned by the current user.');
    }

    async function updateJobInSupabase(jobId, updates) {
      const client = initializeSupabase();
      const { data, error } = await client
        .from('jobs')
        .update(updates)
        .eq('id', jobId)
        .select('id, approved_at')
        .maybeSingle();
      if (error) throw error;
      if (!data) throw new Error('Job was not found or update is not permitted.');
      return data;
    }

    async function insertReviewToSupabase(jobId, review) {
      const client = initializeSupabase();
      const { error } = await client.from('reviews').insert({
        id: review.id,
        job_id: jobId,
        reviewer: review.reviewer,
        rating: Number(review.rating),
        comment: review.comment
      });
      if (error) throw error;
    }

    async function deleteJobFromSupabase(jobId) {
      const client = initializeSupabase();
      const { data, error } = await client
        .from('jobs')
        .delete()
        .eq('id', jobId)
        .select('id')
        .maybeSingle();
      if (error) throw error;
      if (!data) throw new Error('Job was not found or delete is not permitted.');
    }

    function getSitePhotoUrl(path) {
      const { data } = initializeSupabase().storage.from(JOB_SITE_PHOTOS_BUCKET).getPublicUrl(path);
      return data.publicUrl;
    }

    async function removeSitePhotos(paths) {
      if (!paths.length) return;
      const { error } = await initializeSupabase().storage.from(JOB_SITE_PHOTOS_BUCKET).remove(paths);
      if (error) throw error;
    }

    async function uploadSitePhotos(jobId, files) {
      const client = initializeSupabase();
      const uploadedPaths = [];
      const extensionByType = {
        'image/jpeg': 'jpg',
        'image/png': 'png',
        'image/webp': 'webp'
      };

      try {
        for (const file of files) {
          const extension = extensionByType[file.type];
          if (!extension || file.size > MAX_JOB_SITE_PHOTO_SIZE) {
            throw new Error('Unsupported or oversized job site photo.');
          }
          const uniqueId = window.crypto?.randomUUID?.()
            || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
          const path = `${state.user.id}/${jobId}/${uniqueId}.${extension}`;
          const { error } = await client.storage
            .from(JOB_SITE_PHOTOS_BUCKET)
            .upload(path, file, { cacheControl: '3600', contentType: file.type, upsert: false });
          if (error) throw error;
          uploadedPaths.push(path);
        }
        return uploadedPaths;
      } catch (error) {
        try {
          await removeSitePhotos(uploadedPaths);
        } catch (cleanupError) {
          console.error('Uploaded site photo cleanup error:', cleanupError);
        }
        throw error;
      }
    }

    function resetSitePhotoSelections() {
      state.sitePhotoPreviewUrls.forEach(url => URL.revokeObjectURL(url));
      state.sitePhotoPreviewUrls = [];
      state.pendingSitePhotos = [];
      state.removedSitePhotos = new Set();
      const input = document.getElementById('postSitePhotos');
      if (input) input.value = '';
      const cameraInput = document.getElementById('postSitePhotoCamera');
      if (cameraInput) cameraInput.value = '';
    }

    function renderSitePhotoPreviews() {
      const container = document.getElementById('postSitePhotoPreview');
      if (!container) return;
      state.sitePhotoPreviewUrls.forEach(url => URL.revokeObjectURL(url));
      state.sitePhotoPreviewUrls = [];

      const editingJob = state.editingJobId
        ? state.jobs.find(job => job.id === state.editingJobId)
        : null;
      const existingPhotos = (editingJob?.sitePhotos || [])
        .map((path, index) => ({ path, index }))
        .filter(photo => !state.removedSitePhotos.has(photo.path));
      const previews = existingPhotos.map(photo => ({
        url: getSitePhotoUrl(photo.path),
        label: 'รูปที่บันทึกแล้ว',
        kind: 'existing',
        index: photo.index
      }));

      state.pendingSitePhotos.forEach((file, index) => {
        const url = URL.createObjectURL(file);
        state.sitePhotoPreviewUrls.push(url);
        previews.push({ url, label: file.name, kind: 'pending', index });
      });

      if (!previews.length) {
        container.innerHTML = '<p class="col-span-full rounded-lg bg-slate-50 p-3 text-xs text-slate-500">ยังไม่มีรูปภาพแนบ</p>';
        return;
      }

      container.innerHTML = previews.map(photo => `
        <figure class="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          <img src="${escapeHTML(photo.url)}" alt="${escapeHTML(photo.label)}" class="job-photo-preview" />
          <figcaption class="truncate px-2 py-1.5 text-[11px] text-slate-600">${escapeHTML(photo.label)}</figcaption>
          <button type="button" data-photo-kind="${photo.kind}" data-photo-index="${photo.index}" aria-label="นำรูปออก" class="absolute right-2 top-2 rounded-full bg-slate-900/80 px-2 py-1 text-xs font-bold text-white hover:bg-rose-700">นำออก</button>
        </figure>
      `).join('');
    }

    function handleSitePhotoSelection(event) {
      const input = event.currentTarget;
      const editingJob = state.editingJobId
        ? state.jobs.find(job => job.id === state.editingJobId)
        : null;
      const existingCount = (editingJob?.sitePhotos || [])
        .filter(path => !state.removedSitePhotos.has(path)).length;
      const acceptedTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);
      let rejected = 0;

      for (const file of Array.from(input.files || [])) {
        if (!acceptedTypes.has(file.type) || file.size > MAX_JOB_SITE_PHOTO_SIZE) {
          rejected += 1;
          continue;
        }
        if (state.pendingSitePhotos.some(existing =>
          existing.name === file.name && existing.size === file.size && existing.lastModified === file.lastModified
        )) continue;
        if (state.pendingSitePhotos.length + existingCount >= MAX_JOB_SITE_PHOTOS) {
          rejected += 1;
          continue;
        }
        state.pendingSitePhotos.push(file);
      }

      input.value = '';
      renderSitePhotoPreviews();
      if (rejected) showToast('บางรูปไม่ถูกเพิ่ม: รองรับ JPG, PNG, WebP ขนาดไม่เกิน 5 MB และรวมไม่เกิน 5 รูป', 'warning');
    }

    function updatePostLocationPreview() {
      const latitudeInput = document.getElementById('postLatitude');
      const longitudeInput = document.getElementById('postLongitude');
      const preview = document.getElementById('postLocationPreview');
      const latitudeText = latitudeInput.value.trim();
      const longitudeText = longitudeInput.value.trim();

      if (!latitudeText && !longitudeText) {
        preview.textContent = 'กดปุ่มเพื่อระบุตำแหน่งปัจจุบัน';
        return;
      }
      if (!latitudeText || !longitudeText) {
        preview.textContent = 'พิกัดไม่ครบ กรุณากดใช้ตำแหน่งปัจจุบันอีกครั้ง';
        return;
      }
      const latitude = Number(latitudeText);
      const longitude = Number(longitudeText);
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)
        || latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
        preview.textContent = 'พิกัดไม่ถูกต้อง กรุณาตรวจสอบตัวเลข';
        return;
      }

      const mapUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;
      preview.innerHTML = `<a href="${mapUrl}" target="_blank" rel="noopener noreferrer" class="font-semibold text-brand-700 underline">ดูตำแหน่งบน Google Maps</a>`;
    }

    function useCurrentLocation() {
      const button = document.getElementById('useCurrentLocationButton');
      const preview = document.getElementById('postLocationPreview');
      if (!navigator.geolocation) {
        preview.textContent = 'เบราว์เซอร์นี้ไม่รองรับการระบุตำแหน่ง กรุณาระบุที่อยู่หน้างานให้ชัดเจน';
        return;
      }

      button.disabled = true;
      preview.textContent = 'กำลังขอตำแหน่งจากอุปกรณ์...';
      navigator.geolocation.getCurrentPosition(
        position => {
          document.getElementById('postLatitude').value = position.coords.latitude.toFixed(6);
          document.getElementById('postLongitude').value = position.coords.longitude.toFixed(6);
          button.disabled = false;
          updatePostLocationPreview();
        },
        error => {
          button.disabled = false;
          const message = error.code === error.PERMISSION_DENIED
            ? 'ไม่ได้รับอนุญาตให้ใช้ตำแหน่ง กรุณาอนุญาตการเข้าถึงตำแหน่งแล้วลองอีกครั้ง'
            : error.code === error.POSITION_UNAVAILABLE
              ? 'ไม่สามารถระบุตำแหน่งได้ กรุณาลองอีกครั้ง'
              : 'การระบุตำแหน่งใช้เวลานานเกินไป กรุณาลองอีกครั้ง';
          preview.textContent = message;
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
      );
    }

    async function loadState() {
      try {
        state.jobs = await loadJobsFromSupabase();
      } catch (err) {
        console.error('Error loading Supabase data:', err);
        state.jobs = [];
        showToast('โหลดประกาศจาก Supabase ไม่สำเร็จ กรุณาตรวจการเชื่อมต่อและตารางฐานข้อมูล', 'error');
      }

    }

    async function loadJobApplications() {
      if (!state.user || state.applicationsUnavailable) {
        state.applications = [];
        renderMyJobsPanel();
        return;
      }

      try {
        const { data, error } = await initializeSupabase()
          .from('job_applications')
          .select('id,job_id,applicant_id,applicant_name,applicant_contact,selected_pay_types,message,status,created_at')
          .order('created_at', { ascending: false });
        if (error) throw error;
        state.applications = data || [];
        renderMyJobsPanel();
      } catch (err) {
        console.error('Job application load error:', err);
        if (err.code === 'PGRST205' || err.code === '42P01') {
          state.applicationsUnavailable = true;
          showToast('ระบบสมัครงานยังไม่พร้อม กรุณา apply migration ระบบใบสมัครใน Supabase', 'error');
        } else {
          showToast('โหลดใบสมัครไม่สำเร็จ กรุณาลองใหม่อีกครั้ง', 'error');
        }
      }
    }

    async function loadOwnerNotifications() {
      if (state.notificationsUnavailable) return;
      if (!state.user) {
        state.notifications = [];
        renderOwnerNotifications();
        return;
      }

      try {
        const { data, error } = await initializeSupabase()
          .from('job_notifications')
          .select('id,job_id,event_type,message,created_at')
          .eq('recipient_id', state.user.id)
          .is('read_at', null)
          .order('created_at', { ascending: false })
          .limit(20);
        if (error) throw error;

        const previousIds = new Set(state.notifications.map(notification => notification.id));
        state.notifications = data || [];
        const newNotifications = state.notifications.filter(notification => !previousIds.has(notification.id));
        if (newNotifications.length) {
          showToast(newNotifications[0].message, 'success');
        }
        renderOwnerNotifications();
      } catch (err) {
        console.error('Job owner notification load error:', err);
        if (err.code === 'PGRST205' || err.code === '42P01') {
          state.notificationsUnavailable = true;
          showToast('ยังโหลดการแจ้งเตือนไม่ได้ กรุณา apply migration ล่าสุดใน Supabase', 'error');
        } else {
          showToast('โหลดการแจ้งเตือนประกาศไม่สำเร็จ', 'error');
        }
      }
    }

    function renderOwnerNotifications() {
      const container = document.getElementById('myJobNotifications');
      if (!container) return;
      if (!state.notifications.length) {
        container.innerHTML = '';
        return;
      }

      container.innerHTML = state.notifications.map(notification => `
        <div class="flex items-start justify-between gap-3 rounded-xl border border-sky-200 bg-sky-50 p-3">
          <p class="text-xs leading-relaxed text-sky-900">${escapeHTML(notification.message)}</p>
          <button type="button" data-notification-read="${escapeHTML(notification.id)}" class="shrink-0 rounded-lg border border-sky-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-sky-800 hover:bg-sky-100">
            รับทราบ
          </button>
        </div>
      `).join('');
      container.querySelectorAll('[data-notification-read]').forEach(button => {
        button.addEventListener('click', () => markOwnerNotificationRead(button.dataset.notificationRead));
      });
    }

    async function markOwnerNotificationRead(notificationId) {
      if (!state.user) return;
      try {
        const { error } = await initializeSupabase()
          .from('job_notifications')
          .update({ read_at: new Date().toISOString() })
          .eq('id', notificationId)
          .eq('recipient_id', state.user.id);
        if (error) throw error;
        state.notifications = state.notifications.filter(notification => notification.id !== notificationId);
        renderOwnerNotifications();
      } catch (err) {
        console.error('Job owner notification update error:', err);
        showToast('ทำเครื่องหมายแจ้งเตือนว่าอ่านแล้วไม่สำเร็จ', 'error');
      }
    }

    async function loadAdminReports() {
      if (!state.isAdmin) return;
      try {
        const { data, error } = await initializeSupabase()
          .from('job_reports')
          .select('id,job_id,reason,details,created_at,jobs(title)')
          .eq('status', 'open')
          .order('created_at', { ascending: false });
        if (error) throw error;
        state.reports = data || [];
        renderAdminReports();
      } catch (err) {
        console.error('Admin job report load error:', err);
        showToast('โหลดรายงานประกาศไม่สำเร็จ กรุณาตรวจ migration และสิทธิ์ฐานข้อมูล', 'error');
      }
    }

    function renderAdminReports() {
      const container = document.getElementById('adminReportList');
      const count = document.getElementById('adminReportCount');
      if (!container || !count) return;
      count.textContent = String(state.reports.length);
      if (!state.reports.length) {
        container.innerHTML = '<p class="rounded-xl border border-dashed border-slate-300 bg-white p-4 text-xs text-slate-600">ไม่มีรายงานที่รอตรวจ</p>';
        return;
      }

      container.innerHTML = state.reports.map(report => {
        const jobTitle = Array.isArray(report.jobs) ? report.jobs[0]?.title : report.jobs?.title;
        return `
          <article class="rounded-xl border border-rose-200 bg-white p-4">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h4 class="text-sm font-bold text-slate-900">${escapeHTML(jobTitle || 'ประกาศถูกลบแล้ว')}</h4>
                <p class="mt-1 text-xs font-semibold text-rose-800">${escapeHTML(report.reason)}</p>
                ${report.details ? `<p class="mt-1 whitespace-pre-line text-xs text-slate-600">${escapeHTML(report.details)}</p>` : ''}
              </div>
              <button type="button" onclick="resolveJobReport('${escapeHTML(report.id)}')" class="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">ปิดรายงาน</button>
            </div>
            <div class="mt-3 flex justify-end border-t border-slate-100 pt-2">
              <button type="button" onclick="deleteJobByAdmin('${escapeHTML(report.job_id)}')" class="rounded-lg border border-rose-200 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50">ลบประกาศ</button>
            </div>
          </article>
        `;
      }).join('');
    }

    function getFacebookIdentityData(user = state.user) {
      return user?.identities?.find(identity => identity.provider === 'facebook')?.identity_data || {};
    }

    function getAuthDisplayName(user = state.user) {
      if (!user) return '';
      const metadata = user.user_metadata || {};
      const identityData = getFacebookIdentityData(user);
      const name = [
        metadata.full_name,
        metadata.name,
        metadata.display_name,
        identityData.full_name,
        identityData.name,
        identityData.username,
        metadata.user_name
      ].find(value => typeof value === 'string' && value.trim());
      return name?.trim() || user.email || 'ผู้ใช้ Facebook';
    }

    function getAuthFacebookProfileUrl(user = state.user) {
      if (!user) return '';
      const metadata = user.user_metadata || {};
      const identityData = getFacebookIdentityData(user);
      const profileUrl = [metadata.link, metadata.profile_url, identityData.link, identityData.profile_url]
        .find(value => typeof value === 'string' && getFacebookProfileUrl(value));
      if (profileUrl) return getFacebookProfileUrl(profileUrl);

      const providerId = [metadata.provider_id, identityData.provider_id, identityData.id]
        .find(value => /^\d{5,}$/.test(String(value || '').trim()));
      return providerId
        ? `https://www.facebook.com/profile.php?id=${encodeURIComponent(String(providerId).trim())}`
        : '';
    }

    function isAdminUser(user = state.user) {
      return String(user?.email || '').trim().toLowerCase() === ADMIN_EMAIL;
    }

    function getAuthAvatarUrl(user = state.user) {
      if (!user) return '';
      const metadata = user.user_metadata || {};
      const picture = metadata.picture;
      const candidate = metadata.avatar_url
        || (typeof picture === 'string' ? picture : picture?.data?.url)
        || metadata.avatar;
      if (typeof candidate !== 'string') return '';

      try {
        const url = new URL(candidate);
        return url.protocol === 'https:' ? url.href : '';
      } catch {
        return '';
      }
    }

    function renderAuthArea() {
      const authArea = document.getElementById('authArea');
      if (!authArea) return;
      document.getElementById('myJobsQuickButton')?.classList.toggle('hidden', !state.user);

      if (state.user) {
        const displayName = getAuthDisplayName();
        const avatarUrl = getAuthAvatarUrl();
        const avatarInitial = escapeHTML([...displayName][0] || 'U');
        authArea.innerHTML = `
          <div class="profile-chip" role="group" aria-label="โปรไฟล์ผู้ใช้">
            <span class="profile-avatar relative flex items-center justify-center overflow-hidden text-sm font-bold" aria-hidden="true">
              <span>${avatarInitial}</span>
              ${avatarUrl ? `<img src="${escapeHTML(avatarUrl)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()" class="absolute inset-0 w-full h-full object-cover" />` : ''}
            </span>
            <span class="profile-name truncate" title="${escapeHTML(displayName)}">${escapeHTML(displayName)}</span>
            <button type="button" onclick="logoutUser()" class="profile-logout" aria-label="ออกจากระบบ" title="ออกจากระบบ">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/></svg>
              <span class="profile-logout-label">ออกจากระบบ</span>
            </button>
          </div>
        `;
        const myJobsSection = document.getElementById('myJobsSection');
        if (myJobsSection && !myJobsSection.classList.contains('hidden')) renderMyJobsPanel();
        return;
      }

      authArea.innerHTML = `
        <button
          type="button"
          onclick="openFacebookLoginRequiredModal()"
          aria-label="เข้าสู่ระบบด้วย Facebook"
          class="facebook-login-button inline-flex items-center gap-1.5 rounded-lg bg-[#1877F2] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#1565d8]">
          <svg aria-hidden="true" viewBox="0 0 24 24" class="h-4 w-4 fill-current"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.4-.1-2.7-.1-2.7 0-4.6 1.6-4.6 4.7V10H6.8v3h2.7v8z"/></svg>
          <span class="facebook-login-label">เข้าสู่ระบบด้วย Facebook</span>
          <span class="facebook-login-label-compact">เข้าสู่ระบบ</span>
        </button>
      `;
      if (state.currentPage === 'my-jobs') navigateToPage('jobs');
    }

    function toggleMyJobsPanel() {
      if (!state.user) {
        showToast('กรุณาเข้าสู่ระบบก่อนดูประกาศของคุณ', 'warning');
        return;
      }

      navigateToPage(state.currentPage === 'my-jobs' ? 'jobs' : 'my-jobs');
    }

    function renderUsageModeNavigation(mode) {
      state.usageMode = mode;
      const hasMode = mode === 'seeker' || mode === 'employer';
      document.getElementById('usageModeLanding').classList.add('hidden');
      document.getElementById('headerControls').classList.toggle('hidden', !hasMode);
      document.getElementById('usageModeNavigation').classList.toggle('hidden', !hasMode);
      document.getElementById('jobsNavBtn').classList.toggle('hidden', mode !== 'seeker');
      document.getElementById('postNavBtn').classList.toggle('hidden', mode !== 'employer');
      document.getElementById('workersNavBtn').classList.toggle('hidden', mode !== 'employer');

      const primaryNav = document.getElementById('primaryNav');
      primaryNav.classList.toggle('primary-nav-one', mode === 'seeker');
      primaryNav.classList.toggle('primary-nav-two', mode === 'employer');
      if (!hasMode) {
        ['marketplacePage', 'myJobsSection', 'workerDirectorySection', 'adminSection'].forEach(id => {
          document.getElementById(id).classList.add('hidden');
        });
      }
    }

    function selectUsageMode(mode) {
      if (mode !== 'seeker' && mode !== 'employer') {
        throw new Error(`Unknown usage mode: ${mode}`);
      }
      if (!state.user) {
        openFacebookLoginRequiredModal();
        return;
      }
      sessionStorage.setItem('communityUsageMode', mode);
      renderUsageModeNavigation(mode);
      navigateToPage(mode === 'seeker' ? 'jobs' : 'workers');
    }

    function changeUsageMode() {
      sessionStorage.removeItem('communityUsageMode');
      renderUsageModeNavigation('');
      openUsageModeChooser();
    }

    function openFacebookLoginRequiredModal() {
      if (state.user) {
        openUsageModeChooser();
        return;
      }
      document.getElementById('facebookLoginRequiredModal').classList.remove('hidden');
    }

    function openAdminLoginFromFacebookGate() {
      document.getElementById('facebookLoginRequiredModal').classList.add('hidden');
      navigateToPage('admin');
    }

    function openUsageModeChooser() {
      if (!state.user) {
        openFacebookLoginRequiredModal();
        return;
      }
      document.getElementById('facebookLoginRequiredModal').classList.add('hidden');
      document.getElementById('usageModeLanding').classList.remove('hidden');
    }

    function navigateToRoleHome() {
      if (!state.usageMode) return;
      navigateToPage(state.usageMode === 'employer' ? 'workers' : 'jobs');
    }

    function navigateToPage(page) {
      if (!state.usageMode && page !== 'admin') {
        renderUsageModeNavigation('');
        return;
      }
      if (page === 'my-jobs' && !state.user) {
        showToast('กรุณาเข้าสู่ระบบก่อนดูประกาศของคุณ', 'warning');
        return;
      }
      if (page === 'admin' && !state.isAdmin) {
        openAdminLoginModal();
        return;
      }
      if (!['jobs', 'my-jobs', 'workers', 'admin'].includes(page)) {
        throw new Error(`Unknown page: ${page}`);
      }

      state.currentPage = page;
      document.getElementById('marketplacePage').classList.toggle('hidden', page !== 'jobs');
      document.getElementById('myJobsSection').classList.toggle('hidden', page !== 'my-jobs');
      document.getElementById('workerDirectorySection').classList.toggle('hidden', page !== 'workers');
      document.getElementById('adminSection').classList.toggle('hidden', page !== 'admin');
      if (page === 'admin') document.getElementById('usageModeLanding').classList.add('hidden');

      const activeClass = ['border-brand-200', 'bg-brand-50', 'text-brand-700'];
      const inactiveClass = ['border-slate-200', 'bg-white', 'text-slate-600'];
      [['jobsNavBtn', 'jobs'], ['workersNavBtn', 'workers'], ['adminToggleBtn', 'admin']].forEach(([id, pageName]) => {
        const button = document.getElementById(id);
        const active = page === pageName;
        button.setAttribute('aria-current', active ? 'page' : 'false');
        button.classList.remove(...(active ? inactiveClass : activeClass));
        button.classList.add(...(active ? activeClass : inactiveClass));
      });

      if (page === 'workers') void loadWorkerProfiles();
      if (page === 'my-jobs') {
        renderMyJobsPanel();
        void loadJobApplications();
      }
      if (page === 'admin') {
        renderAdminPanel();
        void loadAdminReports();
      }
    }

    async function loadWorkerProfiles() {
      const container = document.getElementById('workerProfilesList');
      if (!container) return;
      state.workerProfiles = [];
      state.myWorkerProfile = null;
      state.workerProfileContacts = new Map();
      container.innerHTML = '<p class="col-span-full rounded-xl border border-slate-200 bg-white p-5 text-center text-sm text-slate-500">กำลังโหลดประวัติ...</p>';

      try {
        const client = initializeSupabase();
        const publicColumns = 'id,display_name,district,desired_categories,desired_pay_types,skills,experience,availability,bio,contact_public,created_at';
        const { data: profiles, error: profilesError } = await client
          .from('worker_profiles')
          .select(publicColumns)
          .eq('is_public', true)
          .order('updated_at', { ascending: false });
        if (profilesError) throw profilesError;

        let myProfile = null;
        if (state.user) {
          const { data, error } = await client
            .from('worker_profiles')
            .select('id,user_id,display_name,district,desired_categories,desired_pay_types,skills,experience,availability,bio,is_public,contact_public,created_at,updated_at')
            .eq('user_id', state.user.id)
            .maybeSingle();
          if (error) throw error;
          myProfile = data;
        }

        const profileIds = [...new Set([...(profiles || []).map(profile => profile.id), myProfile?.id].filter(Boolean))];
        let contacts = [];
        if (profileIds.length) {
          const { data, error } = await client
            .from('worker_profile_contacts')
            .select('profile_id,phone,line_id,facebook_url')
            .in('profile_id', profileIds);
          if (error) throw error;
          contacts = data || [];
        }

        state.workerProfiles = profiles || [];
        state.myWorkerProfile = myProfile;
        state.workerProfileContacts = new Map(contacts.map(contact => [contact.profile_id, contact]));
        renderWorkerProfiles();
      } catch (error) {
        console.error('Worker profile load error:', error);
        renderWorkerFilters();
        container.innerHTML = `
          <div class="col-span-full rounded-xl border border-amber-200 bg-amber-50 p-5 text-center">
            <p class="text-sm font-semibold text-amber-900">โหลดประวัติผู้หางานไม่สำเร็จ</p>
            <p class="mt-1 text-xs text-amber-800">ตรวจการเชื่อมต่อ และตรวจว่าได้ติดตั้ง migration ระบบฝากประวัติใน Supabase แล้ว</p>
            <button type="button" onclick="loadWorkerProfiles()" class="mt-3 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900">ลองอีกครั้ง</button>
          </div>
        `;
      }
    }

    function renderWorkerFilters() {
      const categorySelect = document.getElementById('workerCategoryFilter');
      const categoryTabs = document.getElementById('workerCategoryTabs');
      if (categorySelect) {
        categorySelect.innerHTML = [
          '<option value="ALL">ทุกหมวดงาน</option>',
          ...CATEGORIES.map(category =>
            `<option value="${escapeHTML(category.id)}">${escapeHTML(category.icon)} ${escapeHTML(category.name)}</option>`
          )
        ].join('');
        categorySelect.value = state.workerFilters.category;
      }

      const allActive = state.workerFilters.category === 'ALL';
      const allTab = `
        <button type="button" onclick="selectWorkerCategory('ALL')" aria-pressed="${allActive}" class="flex min-h-[72px] w-full items-center gap-2.5 rounded-xl border p-2.5 text-left transition ${
          allActive
            ? 'border-brand-600 bg-brand-50 text-brand-800 ring-1 ring-brand-600/20'
            : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50/50'
        }">
          <span class="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-xl ${allActive ? 'bg-brand-600 text-white' : 'bg-slate-100'}">📋</span>
          <span class="min-w-0 flex-1">
            <span class="block text-xs font-semibold leading-snug sm:text-sm">ทุกหมวดงาน</span>
            <span class="mt-1 block text-[10px] text-slate-500">แสดงทุกประเภท</span>
          </span>
          <span class="grid h-7 min-w-7 shrink-0 place-items-center rounded-full px-1.5 text-xs font-semibold ${allActive ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600'}">${state.workerProfiles.length}</span>
        </button>
      `;
      const categoryButtons = CATEGORIES.map(category => {
        const active = state.workerFilters.category === category.id;
        const count = state.workerProfiles.filter(profile => (profile.desired_categories || []).includes(category.id)).length;
        return `
          <button type="button" onclick="selectWorkerCategory('${category.id}')" aria-pressed="${active}" class="flex min-h-[72px] w-full items-center gap-2.5 rounded-xl border p-2.5 text-left transition ${
            active
              ? 'border-brand-600 bg-brand-50 text-brand-800 ring-1 ring-brand-600/20'
              : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50/50'
          }">
            <span class="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-xl ${active ? 'bg-brand-600 text-white' : 'bg-slate-100'}">${escapeHTML(category.icon)}</span>
            <span class="min-w-0 flex-1">
              <span class="block text-xs font-semibold leading-snug sm:text-sm">${escapeHTML(category.name)}</span>
              <span class="mt-1 block text-[10px] text-slate-500">หมวดงาน</span>
            </span>
            <span class="grid h-7 min-w-7 shrink-0 place-items-center rounded-full px-1.5 text-xs font-semibold ${active ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600'}">${count}</span>
          </button>
        `;
      }).join('');
      if (categoryTabs) categoryTabs.innerHTML = allTab + categoryButtons;

      const payTypeFilters = document.getElementById('workerPayTypeFilters');
      if (payTypeFilters) {
        payTypeFilters.innerHTML = PAY_TYPE_OPTIONS.map(option => {
          const selected = state.workerFilters.payTypes.includes(option.value);
          const count = state.workerProfiles.filter(profile => (profile.desired_pay_types || []).includes(option.value)).length;
          return `
            <label class="flex cursor-pointer items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-sm transition ${
              selected ? 'border-brand-300 bg-brand-50 text-brand-800' : 'border-transparent bg-white text-slate-700 hover:bg-brand-50'
            }">
              <input type="checkbox" name="workerPayTypeFilter" value="${escapeHTML(option.value)}" onchange="handleWorkerPayTypeFilterChange()" ${selected ? 'checked' : ''} class="rounded text-brand-600 focus:ring-brand-500" />
              <span class="flex flex-1 items-center justify-between gap-2">
                <span>${escapeHTML(option.value)}</span>
                <span class="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600">${count}</span>
              </span>
            </label>
          `;
        }).join('');
      }

      const paySummary = document.getElementById('workerPayTypeDropdownSummary');
      if (paySummary) {
        const selectedPayTypes = state.workerFilters.payTypes;
        paySummary.textContent = selectedPayTypes.length
          ? `${selectedPayTypes[0]}${selectedPayTypes.length > 1 ? ` +${selectedPayTypes.length - 1}` : ''}`
          : 'ทุกรูปแบบ';
      }

      const categorySummary = document.getElementById('workerJobFilterSummaryText');
      const categoryCount = document.getElementById('workerJobFilterCount');
      if (categorySummary && categoryCount) {
        const selectedCategory = state.workerFilters.category === 'ALL'
          ? null
          : CATEGORIES.find(category => category.id === state.workerFilters.category);
        categorySummary.textContent = selectedCategory?.shortName || 'เลือกหมวดงานที่สนใจ';
        categoryCount.textContent = selectedCategory ? '1' : '0';
        categoryCount.classList.toggle('hidden', !selectedCategory);
        categoryCount.setAttribute('aria-label', selectedCategory ? `เลือกหมวด ${selectedCategory.shortName}` : 'ยังไม่ได้เลือกหมวดงาน');
      }
    }

    function handleWorkerFilterChange() {
      state.workerFilters.query = document.getElementById('workerSearchInput').value.trim().toLowerCase();
      state.workerFilters.district = document.getElementById('workerDistrictFilter').value;
      document.getElementById('workerClearSearchBtn')?.classList.toggle('hidden', !state.workerFilters.query);
      renderWorkerProfiles();
    }

    function selectWorkerCategory(categoryId) {
      state.workerFilters.category = categoryId;
      renderWorkerProfiles();
    }

    function handleWorkerPayTypeFilterChange() {
      state.workerFilters.payTypes = [...document.querySelectorAll('input[name="workerPayTypeFilter"]:checked')]
        .map(input => input.value);
      renderWorkerProfiles();
    }

    function clearWorkerSearch() {
      document.getElementById('workerSearchInput').value = '';
      handleWorkerFilterChange();
    }

    function clearWorkerPayTypeFilter() {
      state.workerFilters.payTypes = [];
      renderWorkerProfiles();
    }

    function resetWorkerFilters() {
      state.workerFilters = { query: '', district: 'ALL', category: 'ALL', payTypes: [] };
      document.getElementById('workerSearchInput').value = '';
      document.getElementById('workerDistrictFilter').value = 'ALL';
      document.getElementById('workerClearSearchBtn')?.classList.add('hidden');
      renderWorkerProfiles();
    }

    function renderWorkerProfiles() {
      const container = document.getElementById('workerProfilesList');
      const ownerTools = document.getElementById('workerProfileOwnerTools');
      if (!container) return;
      renderWorkerFilters();

      if (ownerTools) {
        ownerTools.innerHTML = state.user
          ? state.myWorkerProfile
            ? `<div class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-brand-100 bg-brand-50 p-3">
                <p class="text-xs text-brand-900">ประวัติของคุณ: <strong>${state.myWorkerProfile.is_public ? 'เผยแพร่ให้ค้นหาได้' : 'บันทึกส่วนตัว'}</strong></p>
                <button type="button" onclick="openWorkerProfileModal()" class="rounded-lg border border-brand-200 bg-white px-3 py-1.5 text-xs font-semibold text-brand-800">แก้ไขประวัติ</button>
              </div>`
            : `<div class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-3">
                <p class="text-xs text-slate-600">ยังไม่มีประวัติของคุณ</p>
                <button type="button" onclick="openWorkerProfileModal()" class="rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700">ฝากประวัติหางาน</button>
              </div>`
          : '';
      }

      const { query, district, category, payTypes } = state.workerFilters;
      const profiles = state.workerProfiles.filter(profile => {
        if (district !== 'ALL' && profile.district !== district) return false;
        if (category !== 'ALL' && !(profile.desired_categories || []).includes(category)) return false;
        if (payTypes.length && !payTypes.some(payType => (profile.desired_pay_types || []).includes(payType))) return false;
        if (query) {
          const desiredCategories = CATEGORIES
            .filter(item => (profile.desired_categories || []).includes(item.id))
            .flatMap(item => [item.name, item.shortName]);
          const searchableText = [
            profile.display_name,
            profile.district,
            profile.desired_pay_types,
            desiredCategories,
            profile.skills,
            profile.experience,
            profile.availability,
            profile.bio
          ].flat().join(' ').toLowerCase();
          if (!searchableText.includes(query)) return false;
        }
        return true;
      });
      const count = document.getElementById('workerProfilesCount');
      if (count) count.textContent = `${profiles.length} คน`;
      if (!profiles.length) {
        container.innerHTML = `
          <div class="col-span-full rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <p class="text-sm font-semibold text-slate-800">${state.workerProfiles.length ? 'ไม่พบผู้หางานที่ตรงกับตัวกรอง' : 'ยังไม่มีประวัติที่เผยแพร่'}</p>
            <p class="mt-1 text-xs text-slate-500">${state.workerProfiles.length ? 'ลองเปลี่ยนคำค้นหาหรือล้างตัวกรอง' : 'ฝากประวัติไว้ให้ผู้ว่าจ้างในชุมชนค้นหาได้'}</p>
            ${state.workerProfiles.length ? '<button type="button" onclick="resetWorkerFilters()" class="mt-3 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">ล้างตัวกรอง</button>' : ''}
          </div>
        `;
        return;
      }

      container.innerHTML = profiles.map(profile => {
        const categories = (profile.desired_categories || [])
          .map(id => CATEGORIES.find(category => category.id === id)?.shortName)
          .filter(Boolean);
        const contacts = state.workerProfileContacts.get(profile.id);
        const contactLinks = [];
        if (contacts?.phone) {
          const phoneHref = contacts.phone.replace(/[^\d+]/g, '');
          contactLinks.push(`<a href="tel:${escapeHTML(phoneHref)}" class="rounded-lg bg-brand-600 px-3 py-2 text-center text-xs font-semibold text-white">โทรติดต่อ</a>`);
        }
        if (contacts?.line_id) {
          const lineUrl = `https://line.me/R/ti/p/~${encodeURIComponent(contacts.line_id.replace(/^@/, ''))}`;
          contactLinks.push(`<a href="${escapeHTML(lineUrl)}" target="_blank" rel="noopener noreferrer" class="rounded-lg border border-emerald-200 bg-white px-3 py-2 text-center text-xs font-semibold text-emerald-800">LINE ${escapeHTML(contacts.line_id)}</a>`);
        }
        const facebookUrl = contacts?.facebook_url ? getFacebookProfileUrl(contacts.facebook_url) : '';
        if (facebookUrl) {
          contactLinks.push(`<a href="${escapeHTML(facebookUrl)}" target="_blank" rel="noopener noreferrer" class="rounded-lg border border-blue-200 bg-white px-3 py-2 text-center text-xs font-semibold text-blue-800">Facebook</a>`);
        }
        return `
          <article class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0">
                <h3 class="truncate text-base font-bold text-slate-900">${escapeHTML(profile.display_name)}</h3>
                <p class="mt-0.5 text-xs text-slate-600">📍 อ.${escapeHTML(profile.district)}</p>
              </div>
              ${profile.availability ? `<span class="shrink-0 rounded-full bg-brand-50 px-2 py-1 text-[10px] font-semibold text-brand-800">${escapeHTML(profile.availability)}</span>` : ''}
            </div>
            <div class="mt-3">
              <p class="text-[11px] font-semibold text-slate-500">สนใจงาน</p>
              <div class="mt-1 flex flex-wrap gap-1">${(profile.desired_pay_types || []).map(type => `<span class="rounded-full bg-amber-50 px-2 py-1 text-[11px] font-medium text-amber-800">${escapeHTML(type)}</span>`).join('')}</div>
              <div class="mt-1 flex flex-wrap gap-1">${categories.map(category => `<span class="rounded-full bg-slate-100 px-2 py-1 text-[10px] text-slate-700">${escapeHTML(category)}</span>`).join('')}</div>
            </div>
            ${profile.skills ? `<p class="mt-3 text-xs text-slate-700"><strong>ทักษะ:</strong> ${escapeHTML(profile.skills)}</p>` : ''}
            ${profile.experience ? `<p class="mt-2 whitespace-pre-line text-xs text-slate-600"><strong>ประสบการณ์:</strong> ${escapeHTML(profile.experience)}</p>` : ''}
            ${profile.bio ? `<p class="mt-2 whitespace-pre-line text-xs text-slate-600">${escapeHTML(profile.bio)}</p>` : ''}
            ${contactLinks.length
              ? `<div class="mt-4 flex flex-wrap gap-2">${contactLinks.join('')}</div>`
              : '<p class="mt-4 rounded-lg bg-slate-50 p-2 text-center text-[11px] text-slate-500">ผู้หางานยังไม่ได้เปิดเผยช่องทางติดต่อ</p>'}
          </article>
        `;
      }).join('');
    }

    async function openWorkerProfileModal() {
      if (!state.user) {
        openFacebookLoginIntentModal('worker-profile');
        return;
      }

      if (!state.myWorkerProfile) await loadWorkerProfiles();
      const profile = state.myWorkerProfile;
      document.getElementById('workerProfileName').value = profile?.display_name || getAuthDisplayName();
      document.getElementById('workerProfileDistrict').value = profile?.district || '';
      document.getElementById('workerProfileSkills').value = profile?.skills || '';
      document.getElementById('workerProfileExperience').value = profile?.experience || '';
      document.getElementById('workerProfileAvailability').value = profile?.availability || '';
      document.getElementById('workerProfileBio').value = profile?.bio || '';
      document.getElementById('workerProfilePublic').checked = Boolean(profile?.is_public);
      document.getElementById('workerProfileContactConsent').checked = Boolean(profile?.contact_public);

      const contacts = profile ? state.workerProfileContacts.get(profile.id) : null;
      document.getElementById('workerProfilePhone').value = contacts?.phone || '';
      document.getElementById('workerProfileLine').value = contacts?.line_id || '';
      document.getElementById('workerProfileFacebook').value = contacts?.facebook_url || '';
      document.getElementById('workerProfileCategories').innerHTML = CATEGORIES.map(category => `
        <label class="flex cursor-pointer items-start gap-2 rounded-lg border border-slate-200 px-2.5 py-2 text-xs text-slate-700 hover:bg-brand-50">
          <input type="checkbox" name="workerDesiredCategory" value="${escapeHTML(category.id)}" ${profile?.desired_categories?.includes(category.id) ? 'checked' : ''} class="mt-0.5 rounded text-brand-600 focus:ring-brand-500" />
          <span>${escapeHTML(category.icon)} ${escapeHTML(category.shortName)}</span>
        </label>
      `).join('');
      document.getElementById('workerProfilePayTypes').innerHTML = PAY_TYPE_OPTIONS.map(option => `
        <label class="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-xs text-slate-700">
          <input type="checkbox" name="workerDesiredPayType" value="${escapeHTML(option.value)}" ${profile?.desired_pay_types?.includes(option.value) ? 'checked' : ''} class="rounded text-brand-600 focus:ring-brand-500" />
          ${escapeHTML(option.value)}
        </label>
      `).join('');
      document.getElementById('workerProfileModal').classList.remove('hidden');
    }

    function closeWorkerProfileModal() {
      document.getElementById('workerProfileModal').classList.add('hidden');
    }

    async function handleWorkerProfileSubmit(event) {
      event.preventDefault();
      if (!state.user) {
        showToast('กรุณาเข้าสู่ระบบก่อนบันทึกประวัติ', 'warning');
        return;
      }

      const categories = [...document.querySelectorAll('input[name="workerDesiredCategory"]:checked')].map(input => input.value);
      const payTypes = [...document.querySelectorAll('input[name="workerDesiredPayType"]:checked')].map(input => input.value);
      if (!categories.length || !payTypes.length) {
        showToast('กรุณาเลือกงานที่สนใจและรูปแบบค่าตอบแทนอย่างน้อยอย่างละ 1 ข้อ', 'warning');
        return;
      }

      const phone = document.getElementById('workerProfilePhone').value.trim();
      if (phone && !/^\+?[0-9()\-\s]{6,29}$/.test(phone)) {
        showToast('กรุณาตรวจสอบรูปแบบเบอร์โทรศัพท์', 'warning');
        return;
      }
      const rawFacebookUrl = document.getElementById('workerProfileFacebook').value.trim();
      const facebookUrl = rawFacebookUrl ? getFacebookProfileUrl(rawFacebookUrl) : '';
      if (rawFacebookUrl && !facebookUrl) {
        showToast('ลิงก์ Facebook ต้องเป็น URL ที่ขึ้นต้นด้วย https://', 'warning');
        return;
      }

      const submit = document.getElementById('workerProfileSubmit');
      submit.disabled = true;
      submit.textContent = 'กำลังบันทึก...';
      try {
        const client = initializeSupabase();
        const now = new Date().toISOString();
        const { data: savedProfile, error: profileError } = await client
          .from('worker_profiles')
          .upsert({
            user_id: state.user.id,
            display_name: document.getElementById('workerProfileName').value.trim(),
            district: document.getElementById('workerProfileDistrict').value,
            desired_categories: categories,
            desired_pay_types: payTypes,
            skills: document.getElementById('workerProfileSkills').value.trim(),
            experience: document.getElementById('workerProfileExperience').value.trim(),
            availability: document.getElementById('workerProfileAvailability').value.trim(),
            bio: document.getElementById('workerProfileBio').value.trim(),
            is_public: false,
            contact_public: false,
            updated_at: now
          }, { onConflict: 'user_id' })
          .select('id')
          .single();
        if (profileError) throw profileError;

        const { error: contactError } = await client
          .from('worker_profile_contacts')
          .upsert({
            profile_id: savedProfile.id,
            user_id: state.user.id,
            phone,
            line_id: document.getElementById('workerProfileLine').value.trim(),
            facebook_url: facebookUrl
          }, { onConflict: 'profile_id' });
        if (contactError) throw contactError;

        const isPublic = document.getElementById('workerProfilePublic').checked;
        const contactPublic = isPublic && document.getElementById('workerProfileContactConsent').checked;
        const { error: publishError } = await client
          .from('worker_profiles')
          .update({ is_public: isPublic, contact_public: contactPublic, updated_at: now })
          .eq('id', savedProfile.id);
        if (publishError) throw publishError;

        closeWorkerProfileModal();
        showToast(isPublic ? 'บันทึกและเผยแพร่ประวัติแล้ว' : 'บันทึกประวัติเป็นส่วนตัวแล้ว', 'success');
        await loadWorkerProfiles();
      } catch (error) {
        console.error('Worker profile save error:', error);
        showToast('บันทึกประวัติไม่สำเร็จ กรุณาตรวจการเชื่อมต่อและ migration ของ Supabase', 'error');
      } finally {
        submit.disabled = false;
        submit.textContent = 'บันทึกประวัติ';
      }
    }

    function renderMyJobsPanel() {
      const container = document.getElementById('myJobsList');
      if (!container) return;
      renderOwnerNotifications();
      renderMyApplicationsPanel();

      const myJobs = state.user
        ? state.jobs.filter(job => job.createdBy === state.user.id)
        : [];
      if (myJobs.length === 0) {
        container.innerHTML = `
          <div class="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center">
            <p class="text-sm font-semibold text-slate-700">ยังไม่มีประกาศของคุณ</p>
            <p class="mt-1 text-xs text-slate-500">ประกาศใหม่ที่ส่งหลังเข้าสู่ระบบจะแสดงในส่วนนี้</p>
            <button type="button" onclick="openPostModal()" class="mt-3 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">
              ลงประกาศงาน
            </button>
          </div>
        `;
        return;
      }

      container.innerHTML = myJobs.map(job => {
        const category = getCategoryById(job.categoryId);
        const approvalLabel = job.moderationStatus === 'changes_requested'
          ? 'รอแก้ไข'
          : job.approved ? 'เผยแพร่แล้ว' : 'รอแอดมินตรวจ';
        const approvalClass = job.moderationStatus === 'changes_requested'
          ? 'bg-rose-100 text-rose-800'
          : job.approved ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800';
        const ownerStatuses = job.status === 'จับคู่แล้ว'
          ? ['จับคู่แล้ว', 'ปิดงาน']
          : ['เปิดรับสมัคร', 'ปิดงาน'];
        const statusOptions = ownerStatuses.map(status =>
          `<option value="${escapeHTML(status)}" ${job.status === status ? 'selected' : ''}>${escapeHTML(getJobStatusLabel(status))}</option>`
        ).join('');

        return `
          <article class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div class="min-w-0">
                <div class="mb-1 flex flex-wrap items-center gap-2">
                  <span class="rounded-full px-2 py-0.5 text-[11px] font-bold ${approvalClass}">${approvalLabel}</span>
                  <span class="rounded-full border px-2 py-0.5 text-[11px] font-semibold ${getStatusBadgeClass(job.status)}">${escapeHTML(getJobStatusLabel(job.status))}</span>
                </div>
                <h3 class="font-bold text-slate-900">${escapeHTML(job.title)}</h3>
                <p class="mt-1 text-xs text-slate-500">${escapeHTML(category.shortName)} · ${escapeHTML(job.subCategory)} · อ.${escapeHTML(job.district)}</p>
                ${renderApprovalHistory(job, true)}
                <div class="mt-2 space-y-1 rounded-lg bg-slate-50 p-2 text-xs">
                  <span class="font-semibold text-slate-600">ค่าตอบแทนแยกตามรูปแบบ</span>
                  ${renderPayRateDetails(job)}
                </div>
                ${job.moderationStatus === 'changes_requested' && job.moderationNote
                  ? `<p class="mt-2 rounded-lg bg-rose-50 p-2 text-xs text-rose-800"><span class="font-bold">สิ่งที่ควรแก้ไข:</span> ${escapeHTML(job.moderationNote)}</p>`
                  : ''}
                ${job.approved ? '<p class="mt-2 text-xs text-amber-700">การแก้ไขประกาศนี้จะส่งกลับให้แอดมินตรวจอีกครั้ง</p>' : ''}
              </div>
              <div class="flex shrink-0 flex-wrap gap-2">
                <button type="button" data-my-job-action="edit" data-job-id="${escapeHTML(job.id)}" class="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                  แก้ไข
                </button>
                <button type="button" data-my-job-action="delete" data-job-id="${escapeHTML(job.id)}" class="rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50">
                  ลบประกาศ
                </button>
              </div>
            </div>
            <div class="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
              <label class="text-xs font-semibold text-slate-600" for="myJobStatus-${escapeHTML(job.id)}">สถานะงาน</label>
              <select id="myJobStatus-${escapeHTML(job.id)}" data-job-status="${escapeHTML(job.id)}" class="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs">
                ${statusOptions}
              </select>
              <button type="button" data-my-job-action="status" data-job-id="${escapeHTML(job.id)}" class="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-900">
                บันทึกสถานะ
              </button>
            </div>
            ${renderOwnerJobApplications(job)}
          </article>
        `;
      }).join('');

      container.querySelectorAll('[data-application-decision]').forEach(button => {
        button.addEventListener('click', () =>
          respondToJobApplication(button.dataset.applicationId, button.dataset.applicationDecision));
      });
      container.querySelectorAll('[data-my-job-action="edit"]').forEach(button => {
        button.addEventListener('click', () => openPostModal(button.dataset.jobId));
      });
      container.querySelectorAll('[data-my-job-action="delete"]').forEach(button => {
        button.addEventListener('click', () => deleteOwnJob(button.dataset.jobId));
      });
      container.querySelectorAll('[data-my-job-action="status"]').forEach(button => {
        button.addEventListener('click', () => {
          const select = [...container.querySelectorAll('[data-job-status]')]
            .find(item => item.dataset.jobStatus === button.dataset.jobId);
          if (select) updateOwnJobStatus(button.dataset.jobId, select.value);
        });
      });
    }

    function getApplicationStatusLabel(status) {
      return ({
        pending: 'รอพิจารณา',
        accepted: 'ตอบรับแล้ว',
        rejected: 'ไม่ผ่านการคัดเลือก',
        withdrawn: 'ถอนใบสมัคร'
      })[status] || 'ไม่ทราบสถานะ';
    }

    function getApplicationStatusClass(status) {
      return ({
        pending: 'bg-amber-100 text-amber-800',
        accepted: 'bg-emerald-100 text-emerald-800',
        rejected: 'bg-rose-100 text-rose-800',
        withdrawn: 'bg-slate-100 text-slate-700'
      })[status] || 'bg-slate-100 text-slate-700';
    }

    function renderApplicationPayTypes(application, job) {
      const selectedTypes = Array.isArray(application.selected_pay_types)
        ? application.selected_pay_types
        : [];
      if (!selectedTypes.length) return '';

      const rates = getPayRates(job);
      const labels = selectedTypes.map(payType => {
        const amount = rates[payType]
          ? ` — ${getPayRateDisplayAmount(job, payType, rates[payType])}`
          : '';
        return `${escapeHTML(payType)}${escapeHTML(amount)}`;
      });
      return `<p class="mt-1 text-xs text-slate-700"><span class="font-semibold">รูปแบบที่สมัคร:</span> ${labels.join(' · ')}</p>`;
    }

    function renderOwnerJobApplications(job) {
      const applications = state.applications.filter(application => application.job_id === job.id);
      const acceptedCount = applications.filter(application => application.status === 'accepted').length;
      const workersNeeded = Math.max(Number(job.workersNeeded) || 1, 1);
      const list = applications.length
        ? applications.map(application => `
            <article class="rounded-lg border border-slate-200 bg-white p-3">
              <div class="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p class="text-sm font-bold text-slate-900">${escapeHTML(application.applicant_name)}</p>
                  <p class="mt-0.5 text-xs text-slate-600">ติดต่อ: ${escapeHTML(application.applicant_contact)}</p>
                    ${renderApplicationPayTypes(application, job)}
                </div>
                <span class="rounded-full px-2 py-0.5 text-[11px] font-semibold ${getApplicationStatusClass(application.status)}">${getApplicationStatusLabel(application.status)}</span>
              </div>
              ${application.message ? `<p class="mt-2 whitespace-pre-line text-xs text-slate-700">${escapeHTML(application.message)}</p>` : ''}
              ${application.status === 'pending' && job.status === 'เปิดรับสมัคร' ? `
                <div class="mt-3 flex flex-wrap justify-end gap-2">
                  <button type="button" data-application-decision="reject" data-application-id="${escapeHTML(application.id)}" class="rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50">ไม่รับสมัคร</button>
                  <button type="button" data-application-decision="accept" data-application-id="${escapeHTML(application.id)}" class="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800">รับเข้าทำงาน</button>
                </div>
              ` : ''}
            </article>
          `).join('')
        : '<p class="rounded-lg border border-dashed border-slate-300 bg-white p-3 text-xs text-slate-500">ยังไม่มีผู้สมัครผ่านระบบ</p>';

      return `
        <section class="mt-3 border-t border-slate-100 pt-3">
          <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h4 class="text-xs font-bold text-slate-800">ผู้สมัคร (${applications.length})</h4>
            <span class="text-xs text-slate-600">ตอบรับแล้ว ${acceptedCount} / ${workersNeeded} คน</span>
          </div>
          <div class="space-y-2">${list}</div>
        </section>
      `;
    }

    function renderMyApplicationsPanel() {
      const container = document.getElementById('myApplicationsList');
      if (!container) return;

      const applications = state.user
        ? state.applications.filter(application => application.applicant_id === state.user.id)
        : [];
      if (applications.length === 0) {
        container.innerHTML = state.applicationsUnavailable
          ? '<p class="rounded-xl border border-dashed border-rose-200 bg-white p-4 text-xs text-rose-800">ระบบใบสมัครยังไม่พร้อม กรุณาตรวจว่าติดตั้ง migration ล่าสุดแล้ว</p>'
          : '<p class="rounded-xl border border-dashed border-slate-300 bg-white p-4 text-xs text-slate-500">คุณยังไม่ได้สมัครงานผ่านระบบ</p>';
        return;
      }

      container.innerHTML = applications.map(application => {
        const job = state.jobs.find(item => item.id === application.job_id);
        const canWithdraw = application.status === 'pending';
        return `
          <article class="rounded-xl border border-slate-200 bg-white p-4">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h4 class="text-sm font-bold text-slate-900">${escapeHTML(job?.title || 'ประกาศงาน')}</h4>
                <p class="mt-1 text-xs text-slate-600">ชื่อผู้สมัคร: ${escapeHTML(application.applicant_name)} · ติดต่อ: ${escapeHTML(application.applicant_contact)}</p>
                  ${renderApplicationPayTypes(application, job || {})}
              </div>
              <span class="rounded-full px-2.5 py-1 text-xs font-semibold ${getApplicationStatusClass(application.status)}">${getApplicationStatusLabel(application.status)}</span>
            </div>
            ${application.message ? `<p class="mt-2 whitespace-pre-line text-xs text-slate-700">${escapeHTML(application.message)}</p>` : ''}
            ${application.status === 'accepted'
              ? '<p class="mt-2 text-xs font-semibold text-emerald-800">ผู้ว่าจ้างตอบรับแล้ว กรุณาติดต่อผู้ว่าจ้างเพื่อยืนยันรายละเอียดการเริ่มงาน</p>'
              : ''}
            ${canWithdraw
              ? `<div class="mt-3 flex justify-end"><button type="button" data-withdraw-application="${escapeHTML(application.id)}" class="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">ถอนใบสมัคร</button></div>`
              : ''}
          </article>
        `;
      }).join('');

      container.querySelectorAll('[data-withdraw-application]').forEach(button => {
        button.addEventListener('click', () => respondToJobApplication(button.dataset.withdrawApplication, 'withdraw'));
      });
    }

    async function handleJobApplicationSubmit(event, jobId) {
      event.preventDefault();
      const job = state.jobs.find(item => item.id === jobId);
      if (!state.user || !job || !job.approved || job.status !== 'เปิดรับสมัคร'
        || !job.createdBy || job.createdBy === state.user.id) {
        showToast('ประกาศนี้ไม่สามารถรับใบสมัครจากบัญชีของคุณได้', 'error');
        return;
      }

      const selectedPayTypes = [...document.querySelectorAll('input[name="applicationPayType"]:checked')]
        .map(input => input.value);
      const availablePayTypes = getApplicationPayTypes(job);
      if (selectedPayTypes.length === 0
        || selectedPayTypes.some(payType => !availablePayTypes.includes(payType))) {
        showToast('กรุณาเลือกรูปแบบรายได้จากตัวเลือกในประกาศอย่างน้อย 1 แบบ', 'warning');
        return;
      }

      const submitButton = document.getElementById('jobApplicationSubmit');
      submitButton.disabled = true;
      try {
        const { data: application, error } = await initializeSupabase()
          .from('job_applications')
          .insert({
            job_id: jobId,
            applicant_name: document.getElementById('applicationName').value.trim(),
            applicant_contact: document.getElementById('applicationContact').value.trim(),
            selected_pay_types: selectedPayTypes,
            message: document.getElementById('applicationMessage').value.trim()
          })
          .select('id,job_id,applicant_id,applicant_name,applicant_contact,selected_pay_types,message,status,created_at')
          .single();
        if (error) throw error;

        state.applications = [
          application,
          ...state.applications.filter(item => item.id !== application.id)
        ];
        renderMyJobsPanel();
        openJobDetail(jobId);
        showToast('ส่งใบสมัครแล้ว ผู้ว่าจ้างจะตรวจและติดต่อกลับ', 'success');
      } catch (err) {
        console.error('Job application submission error:', err);
        const message = err.code === '23505'
          ? 'คุณส่งใบสมัครงานนี้ไปแล้ว'
          : err.code === 'PGRST205' || err.code === '42P01'
            ? 'ระบบสมัครงานยังไม่พร้อม กรุณาติดตั้ง migration ล่าสุดใน Supabase'
            : 'ส่งใบสมัครไม่สำเร็จ ประกาศอาจปิดรับแล้ว หรือกรุณาลองอีกครั้ง';
        showToast(message, err.code === '23505' ? 'warning' : 'error');
      } finally {
        const currentSubmitButton = document.getElementById('jobApplicationSubmit');
        if (currentSubmitButton) currentSubmitButton.disabled = false;
      }
    }

    async function respondToJobApplication(applicationId, decision) {
      if (!state.user || !['accept', 'reject', 'withdraw'].includes(decision)) return;
      const application = state.applications.find(item => item.id === applicationId);
      if (!application || application.status !== 'pending') {
        showToast('ใบสมัครนี้ได้รับการดำเนินการแล้ว', 'warning');
        return;
      }
      if (decision === 'withdraw' && application.applicant_id !== state.user.id) {
        showToast('คุณถอนใบสมัครนี้ไม่ได้', 'error');
        return;
      }
      if (decision !== 'withdraw' && !state.jobs.some(job =>
        job.id === application.job_id && job.createdBy === state.user.id)) {
        showToast('เฉพาะเจ้าของประกาศเท่านั้นที่ตอบรับใบสมัครได้', 'error');
        return;
      }

      const confirmation = decision === 'accept'
        ? 'ยืนยันรับผู้สมัครคนนี้เข้าทำงานหรือไม่?'
        : decision === 'reject'
          ? 'ยืนยันว่าไม่รับใบสมัครนี้หรือไม่?'
          : 'ยืนยันถอนใบสมัครนี้หรือไม่?';
      if (!window.confirm(confirmation)) return;

      let result;
      try {
        const { data, error } = await initializeSupabase().rpc('respond_to_job_application', {
          p_application_id: applicationId,
          p_decision: decision
        });
        if (error) throw error;
        if (!data) throw new Error('The application response returned no result.');
        result = data;
      } catch (err) {
        console.error('Job application response error:', err);
        const message = String(err.message || '');
        showToast(message.includes('already been processed')
          ? 'ใบสมัครนี้ได้รับการดำเนินการแล้ว'
          : message.includes('filled') || message.includes('no longer accepting')
            ? 'งานนี้รับคนครบหรือปิดรับสมัครแล้ว'
            : err.code === 'PGRST202'
              ? 'ระบบตอบรับใบสมัครยังไม่พร้อม กรุณาติดตั้ง migration ล่าสุดใน Supabase'
              : 'ดำเนินการกับใบสมัครไม่สำเร็จ กรุณาลองอีกครั้ง', 'error');
        return;
      }

      state.applications = state.applications.map(item => {
        if (item.id === applicationId) {
          return { ...item, status: result.application_status };
        }
        if (result.job_status === 'จับคู่แล้ว'
          && item.job_id === application.job_id
          && item.status === 'pending') {
          return { ...item, status: 'rejected' };
        }
        return item;
      });
      const job = state.jobs.find(item => item.id === application.job_id);
      if (job) job.status = result.job_status;
      renderMyJobsPanel();
      renderJobsList();

      if (decision === 'accept') {
        showToast(result.job_status === 'จับคู่แล้ว'
          ? `รับผู้สมัครแล้ว ครบ ${result.accepted_count} คน ระบบปิดรับสมัครให้แล้ว`
          : `รับผู้สมัครแล้ว ${result.accepted_count} / ${result.workers_needed} คน งานยังเปิดรับสมัครอยู่`, 'success');
      } else if (decision === 'reject') {
        showToast('บันทึกผลการพิจารณาแล้ว และแจ้งผู้สมัครเรียบร้อย', 'success');
      } else {
        showToast('ถอนใบสมัครแล้ว', 'success');
      }

      try {
        state.jobs = await loadJobsFromSupabase();
        await Promise.all([loadJobApplications(), loadOwnerNotifications()]);
        renderJobsList();
        if (state.isAdmin) renderAdminPanel();
      } catch (err) {
        console.error('Job application refresh error after successful response:', err);
        showToast('บันทึกผลใบสมัครแล้ว แต่โหลดข้อมูลล่าสุดไม่สำเร็จ กรุณารีเฟรชหน้า', 'warning');
      }
    }

    async function updateOwnJobStatus(jobId, status) {
      const job = state.jobs.find(item => item.id === jobId && item.createdBy === state.user?.id);
      const allowedStatuses = job?.status === 'จับคู่แล้ว'
        ? ['จับคู่แล้ว', 'ปิดงาน']
        : ['เปิดรับสมัคร', 'ปิดงาน'];
      if (!job || !allowedStatuses.includes(status)) {
        showToast('ไม่พบประกาศของคุณหรือสถานะไม่ถูกต้อง', 'error');
        return;
      }

      try {
        await updateJobInSupabase(jobId, { status });
      } catch (err) {
        console.error('Owner job status update error:', err);
        showToast('เปลี่ยนสถานะประกาศไม่สำเร็จ กรุณาลองอีกครั้ง', 'error');
        return;
      }

      job.status = status;
      try {
        state.jobs = await loadJobsFromSupabase();
      } catch (err) {
        console.error('Owner job status refresh error:', err);
        showToast('เปลี่ยนสถานะแล้ว แต่โหลดสถานะล่าสุดไม่สำเร็จ กรุณารีเฟรชหน้า', 'warning');
      }
      await Promise.all([loadJobApplications(), loadOwnerNotifications()]);
      renderMyJobsPanel();
      renderJobsList();
      showToast('อัปเดตสถานะประกาศแล้ว', 'success');
    }

    async function deleteOwnJob(jobId) {
      const jobIndex = state.jobs.findIndex(item => item.id === jobId && item.createdBy === state.user?.id);
      if (jobIndex === -1) {
        showToast('ไม่พบประกาศของคุณ', 'error');
        return;
      }
      if (!window.confirm('ต้องการลบประกาศนี้ใช่หรือไม่? การลบไม่สามารถย้อนกลับได้')) return;

      try {
        await deleteJobFromSupabase(jobId);
      } catch (err) {
        console.error('Owner job delete error:', err);
        showToast('ลบประกาศไม่สำเร็จ กรุณาลองอีกครั้ง', 'error');
        return;
      }

      let photoCleanupFailed = false;
      try {
        await removeSitePhotos(state.jobs[jobIndex].sitePhotos || []);
      } catch (err) {
        console.error('Owner deleted job photo cleanup error:', err);
        photoCleanupFailed = true;
      }
      state.jobs.splice(jobIndex, 1);
      renderCategoryTabs();
      renderMyJobsPanel();
      renderJobsList();
      showToast(photoCleanupFailed
        ? 'ลบประกาศแล้ว แต่ลบไฟล์รูปบางรูปไม่สำเร็จ'
        : 'ลบประกาศแล้ว', photoCleanupFailed ? 'warning' : 'success');
    }

    async function loadAuthState() {
      try {
        const client = initializeSupabase();
        const { data, error } = await client.auth.getSession();
        if (error) throw error;

        state.user = data.session ? data.session.user : null;
        state.isAdmin = isAdminUser();
        renderAuthArea();

        client.auth.onAuthStateChange((event, session) => {
          const previousUserId = state.user?.id || null;
          state.user = session ? session.user : null;
          const userChanged = previousUserId !== (state.user?.id || null);
          state.isAdmin = isAdminUser();
          if (userChanged) {
            state.notifications = [];
            state.applications = [];
            clearPrivateJobDetails();
            window.setTimeout(() => {
              void refreshJobsAfterAuthChange();
              if (state.currentPage === 'workers') void loadWorkerProfiles();
            }, 0);
          }
          renderAuthArea();
          if (!state.isAdmin) {
            document.getElementById('adminSection').classList.add('hidden');
            if (state.currentPage === 'admin') navigateToPage('jobs');
          } else if (!document.getElementById('adminSection').classList.contains('hidden')) {
            renderAdminPanel();
          }
          if (event === 'PASSWORD_RECOVERY') openAdminPasswordRecoveryView();
        });

        const authHash = new URLSearchParams(window.location.hash.slice(1));
        if (authHash.get('type') === 'recovery') openAdminPasswordRecoveryView();
      } catch (err) {
        console.error('Error loading Supabase auth state:', err);
        state.user = null;
        state.isAdmin = false;
        renderAuthArea();
        showToast('โหลดสถานะ Facebook Login ไม่สำเร็จ', 'error');
      }
    }

    function openFacebookLoginIntentModal(purpose = '', jobId = null) {
      const modal = document.getElementById('facebookLoginIntentModal');
      modal.dataset.purpose = purpose;
      modal.dataset.jobId = jobId || '';
      document.getElementById('facebookLoginIntentTitle').textContent = purpose === 'post'
        ? 'เข้าสู่ระบบ Facebook ก่อนลงประกาศ'
        : 'เข้าสู่ระบบ Facebook ก่อนฝากประวัติ';
      document.getElementById('facebookLoginIntentDescription').textContent =
        'เข้าสู่ระบบเพื่อดำเนินการต่อ ระบบจะเปิดแบบฟอร์มให้อัตโนมัติ';
      modal.classList.remove('hidden');
    }

    function closeFacebookLoginIntentModal() {
      document.getElementById('facebookLoginIntentModal').classList.add('hidden');
    }

    function startFacebookLoginForPurpose(purpose, jobId = null) {
      closeFacebookLoginIntentModal();
      sessionStorage.removeItem('pendingWorkerProfile');
      sessionStorage.removeItem('pendingPostModal');
      if (purpose === 'post') {
        sessionStorage.setItem('communityUsageMode', 'employer');
        sessionStorage.setItem('pendingPostModal', jobId || 'new');
      } else if (purpose === 'worker-profile') {
        sessionStorage.setItem('communityUsageMode', 'employer');
        sessionStorage.setItem('pendingWorkerProfile', 'true');
      }
      void loginWithFacebook();
    }

    function confirmFacebookLoginForPurpose() {
      const modal = document.getElementById('facebookLoginIntentModal');
      startFacebookLoginForPurpose(modal.dataset.purpose, modal.dataset.jobId || null);
    }

    async function loginWithFacebook(jobId = null) {
      if (window.location.protocol === 'file:') {
        if (!jobId) {
          sessionStorage.removeItem('pendingPostModal');
          sessionStorage.removeItem('pendingWorkerProfile');
          sessionStorage.removeItem('communityUsageMode');
        }
        showToast('กรุณาเปิดเว็บผ่าน localhost หรือโดเมน https ก่อนเข้าสู่ระบบ', 'warning');
        return;
      }

      try {
        if (jobId) sessionStorage.setItem('pendingContactJobId', jobId);
        const { error } = await initializeSupabase().auth.signInWithOAuth({
          provider: 'facebook',
          options: {
            redirectTo: new URL('./', window.location.href).href,
            scopes: 'public_profile'
          }
        });
        if (error) throw error;
      } catch (err) {
        sessionStorage.removeItem('pendingContactJobId');
        sessionStorage.removeItem('pendingWorkerProfile');
        sessionStorage.removeItem('pendingPostModal');
        if (!state.user) sessionStorage.removeItem('communityUsageMode');
        console.error('Facebook OAuth error:', err);
        showToast('เริ่มเข้าสู่ระบบ Facebook ไม่สำเร็จ กรุณาตรวจการตั้งค่า Supabase และ Meta', 'error');
      }
    }

    async function logoutUser() {
      try {
        const { error } = await initializeSupabase().auth.signOut();
        if (error) throw error;
        state.user = null;
        state.isAdmin = false;
        state.applications = [];
        sessionStorage.removeItem('communityUsageMode');
        renderUsageModeNavigation('');
        clearPrivateJobDetails();
        renderAuthArea();
        openFacebookLoginRequiredModal();
        showToast('ออกจากระบบแล้ว', 'success');
      } catch (err) {
        console.error('Supabase sign-out error:', err);
        showToast('ออกจากระบบไม่สำเร็จ กรุณาลองอีกครั้ง', 'error');
      }
    }

    // =========================================================================
    // 4. ฟังก์ชันช่วยเหลือ (Helpers)
    // =========================================================================
    function getCategoryById(categoryId) {
      return CATEGORIES.find(c => c.id === categoryId) || {
        id: 'others',
        name: 'งานทั่วไป',
        shortName: 'งานทั่วไป',
        icon: '📌',
        subCategories: []
      };
    }

    function escapeHTML(str = '') {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }

    function getFacebookProfileUrl(value = '') {
      try {
        const url = new URL(value.trim());
        const host = url.hostname.toLowerCase();
        const isFacebookHost = host === 'facebook.com'
          || host.endsWith('.facebook.com')
          || host === 'fb.com'
          || host.endsWith('.fb.com')
          || host === 'fb.me'
          || host.endsWith('.fb.me');
        return url.protocol === 'https:' && isFacebookHost ? url.href : '';
      } catch {
        return '';
      }
    }

    function getLineProfileUrl(value = '') {
      const lineValue = value.trim();
      try {
        const url = new URL(lineValue);
        const host = url.hostname.toLowerCase();
        if (url.protocol === 'https:' && (host === 'line.me' || host === 'www.line.me' || host === 'lin.ee')) {
          return url.href;
        }
      } catch {
        // A LINE ID is also accepted and converted to its add-friend URL below.
      }

      const lineId = lineValue.replace(/^@/, '');
      return /^[A-Za-z0-9._-]{1,64}$/.test(lineId)
        ? `https://line.me/ti/p/~${encodeURIComponent(lineId)}`
        : '';
    }

    function getTelephoneUrl(value = '') {
      const phone = value.trim();
      if (!/^[\d\s()+.-]+$/.test(phone)) return '';
      const number = phone.replace(/[^\d+]/g, '');
      return /^\+?\d{6,15}$/.test(number) ? `tel:${number}` : '';
    }

    function getLegacyContactUrl(value = '') {
      const contact = value.trim();
      const phoneValue = contact.replace(/^(?:โทร(?:ศัพท์)?|เบอร์โทร|phone)\s*[:：]\s*/i, '');
      const phoneUrl = getTelephoneUrl(phoneValue);
      if (phoneUrl) return phoneUrl;

      const lineMatch = contact.match(/^(?:line(?: id)?|ไลน์)\s*[:：]\s*(.+)$/i);
      if (lineMatch) return getLineProfileUrl(lineMatch[1]);

      const facebookMatch = contact.match(/^(?:facebook|เฟซบุ๊ก)\s*[:：]\s*(.+)$/i);
      return getFacebookProfileUrl(facebookMatch ? facebookMatch[1] : contact);
    }

    function renderContactChannel(label, value, href) {
      if (!value) return '';
      const content = `<span class="font-semibold">${escapeHTML(label)}:</span> <span class="break-all">${escapeHTML(value)}</span>`;
      return href
        ? `<a href="${escapeHTML(href)}" ${href.startsWith('https:') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="inline-flex max-w-full items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-brand-700 hover:bg-brand-50">${content}${href.startsWith('https:') ? ' ↗' : ''}</a>`
        : `<span class="inline-flex max-w-full items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">${content}</span>`;
    }

    function renderJobContactChannels(job) {
      return [
        renderContactChannel('โทร', job.phone, getTelephoneUrl(job.phone)),
        renderContactChannel('LINE', job.lineId, getLineProfileUrl(job.lineId)),
        renderContactChannel('Facebook', job.facebookUrl, getFacebookProfileUrl(job.facebookUrl)),
        renderContactChannel('ช่องทางอื่น', job.contact, getLegacyContactUrl(job.contact))
      ].filter(Boolean).join('');
    }

    function getStatusBadgeClass(status) {
      switch (status) {
        case 'เปิดรับสมัคร':
          return 'bg-emerald-100 text-emerald-800 border-emerald-200';
        case 'จับคู่แล้ว':
          return 'bg-sky-100 text-sky-800 border-sky-200';
        case 'ปิดงาน':
          return 'bg-slate-200 text-slate-700 border-slate-300';
        default:
          return 'bg-slate-100 text-slate-700 border-slate-200';
      }
    }

    function getJobStatusLabel(status) {
      return status === 'จับคู่แล้ว' ? 'รับคนครบแล้ว' : status;
    }

    function getAverageRating(reviews = []) {
      if (!reviews.length) return null;
      const sum = reviews.reduce((acc, r) => acc + Number(r.rating || 0), 0);
      return (sum / reviews.length).toFixed(1);
    }

    function formatJobStartDate(date) {
      if (!date) return 'ยังไม่ระบุ';
      const [year, month, day] = date.split('-').map(Number);
      return new Date(Date.UTC(year, month - 1, day))
        .toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    }

    function formatApprovalDateTime(value) {
      const timestamp = Date.parse(value || '');
      if (!Number.isFinite(timestamp)) return 'ไม่มีข้อมูลย้อนหลัง';
      return new Date(timestamp).toLocaleString('th-TH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'Asia/Bangkok'
      });
    }

    function formatApprovalDuration(createdAt, approvedAt) {
      const created = Date.parse(createdAt || '');
      const approved = Date.parse(approvedAt || '');
      if (!Number.isFinite(created) || !Number.isFinite(approved)) return 'ไม่มีข้อมูลย้อนหลัง';

      const elapsedMinutes = Math.floor((approved - created) / 60000);
      if (elapsedMinutes < 0) return 'ข้อมูลเวลาไม่ถูกต้อง';
      if (elapsedMinutes < 1) return 'น้อยกว่า 1 นาที';

      const days = Math.floor(elapsedMinutes / 1440);
      const hours = Math.floor((elapsedMinutes % 1440) / 60);
      const minutes = elapsedMinutes % 60;
      const parts = [];
      if (days) parts.push(`${days} วัน`);
      if (hours) parts.push(`${hours} ชม.`);
      if (minutes) parts.push(`${minutes} นาที`);
      return parts.join(' ');
    }

    function renderApprovalHistory(job, compact = false) {
      if (!job.approved) return '';

      const approvedAt = formatApprovalDateTime(job.approvedAt);
      const duration = formatApprovalDuration(job.createdAt, job.approvedAt);
      if (compact) {
        return `
          <div class="approval-history-compact">
            <span class="font-semibold">ลงประกาศเมื่อ ${escapeHTML(approvedAt)}</span>
            <span>ใช้เวลาตั้งแต่ลงประกาศ ${escapeHTML(duration)}</span>
          </div>
        `;
      }

      return `
        <div class="sm:col-span-2 rounded-xl border border-emerald-100 bg-emerald-50/70 p-3.5">
          <h4 class="text-xs font-bold text-emerald-900">ประวัติการอนุมัติ</h4>
          <div class="mt-2 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            <div>
              <span class="block text-xs text-slate-500">วันที่และเวลาอนุมัติ</span>
              <span class="font-semibold text-slate-800">${escapeHTML(approvedAt)}</span>
            </div>
            <div>
              <span class="block text-xs text-slate-500">เวลาตั้งแต่ลงประกาศจนอนุมัติ</span>
              <span class="font-semibold text-slate-800">${escapeHTML(duration)}</span>
            </div>
          </div>
          ${job.approvedAt ? '' : '<p class="mt-2 text-[11px] text-slate-500">ประกาศนี้ไม่มีประวัติเวลาอนุมัติในระบบ</p>'}
        </div>
      `;
    }

    function showToast(message, type = 'success') {
      const container = document.getElementById('toastContainer');
      const toast = document.createElement('div');

      const colors = {
        success: 'bg-slate-900 text-white border-slate-700',
        warning: 'bg-amber-600 text-white border-amber-700',
        error: 'bg-rose-600 text-white border-rose-700'
      };

      toast.className = `pointer-events-auto px-4 py-3 rounded-xl border shadow-lg text-xs sm:text-sm font-medium transition-all duration-300 ${colors[type] || colors.success}`;
      toast.textContent = message;

      container.appendChild(toast);

      setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 300);
      }, 3000);
    }

    // =========================================================================
    // 5. การเรนเดอร์ส่วนแอดมินและแถบ 12 หมวดหมู่
    // =========================================================================
    function updatePendingBadge() {
      const pendingCount = state.jobs.filter(j => !j.approved).length;
      const badge = document.getElementById('pendingBadge');
      if (pendingCount > 0) {
        badge.textContent = pendingCount;
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    }

    function renderCategoryTabs() {
      const container = document.getElementById('categoryTabs');
      const mobileSelect = document.getElementById('mobileCategoryFilter');
      const approvedJobs = state.jobs.filter(j => j.approved);
      const allActive = state.selectedCategory === 'ALL';
      mobileSelect.innerHTML = [
        '<option value="ALL">ทุกหมวดงาน</option>',
        ...CATEGORIES.map(cat =>
          `<option value="${cat.id}">${escapeHTML(cat.icon)} ${escapeHTML(cat.name)}</option>`
        )
      ].join('');
      mobileSelect.value = state.selectedCategory;

      const allTab = `
        <button
          type="button"
          onclick="selectCategory('ALL')"
          aria-pressed="${allActive}"
          class="flex min-h-[72px] w-full items-center gap-2.5 rounded-xl border p-2.5 text-left transition ${
            allActive
              ? 'border-brand-600 bg-brand-50 text-brand-800 ring-1 ring-brand-600/20'
              : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50/50'
          }">
          <span class="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-xl ${
            allActive ? 'bg-brand-600 text-white' : 'bg-slate-100'
          }">📋</span>
          <span class="min-w-0 flex-1">
            <span class="block text-xs font-semibold leading-snug sm:text-sm">ทุกหมวดงาน</span>
            <span class="mt-1 block text-[10px] text-slate-500">แสดงทุกประเภท</span>
          </span>
          <span class="grid h-7 min-w-7 shrink-0 place-items-center rounded-full px-1.5 text-xs font-semibold ${
            allActive ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600'
          }">${approvedJobs.length}</span>
        </button>
      `;

      const catTabs = CATEGORIES.map(cat => {
        const count = approvedJobs.filter(j => j.categoryId === cat.id).length;
        const active = state.selectedCategory === cat.id;
        return `
          <button
            type="button"
            onclick="selectCategory('${cat.id}')"
            aria-pressed="${active}"
            class="flex min-h-[72px] w-full items-center gap-2.5 rounded-xl border p-2.5 text-left transition ${
              active
                ? 'border-brand-600 bg-brand-50 text-brand-800 ring-1 ring-brand-600/20'
                : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50/50'
            }">
            <span class="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-xl ${
              active ? 'bg-brand-600 text-white' : 'bg-slate-100'
            }">${cat.icon}</span>
            <span class="min-w-0 flex-1">
              <span class="block text-xs font-semibold leading-snug sm:text-sm">${escapeHTML(cat.name)}</span>
              <span class="mt-1 block text-[10px] text-slate-500">หมวดงาน</span>
            </span>
            <span class="grid h-7 min-w-7 shrink-0 place-items-center rounded-full px-1.5 text-xs font-semibold ${
              active ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600'
            }">${count}</span>
          </button>
        `;
      }).join('');

      container.innerHTML = allTab + catTabs;
      renderPayTypeFilters();
    }

    function renderPayTypeFilters() {
      const container = document.getElementById('payTypeFilters');
      if (!container) return;
      const approvedJobs = state.jobs.filter(job => job.approved);

      container.innerHTML = PAY_TYPE_OPTIONS.map(option => {
        const selected = state.selectedPayTypes.includes(option.value);
        const count = approvedJobs.filter(job => getPayTypes(job).includes(option.value)).length;
        return `
          <label class="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-transparent px-3 py-2.5 text-sm transition ${
            selected
              ? 'border-brand-300 bg-brand-50 text-brand-800'
              : 'border-transparent bg-white text-slate-700 hover:bg-brand-50'
          }">
            <input type="checkbox" name="payTypeFilter" value="${escapeHTML(option.value)}" onchange="handlePayTypeFilterChange(this)" ${selected ? 'checked' : ''} class="rounded text-brand-600 focus:ring-brand-500" />
            <span class="flex flex-1 items-center justify-between gap-2">
              <span>${escapeHTML(option.value)}</span>
              <span class="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600">${count}</span>
            </span>
          </label>
        `;
      }).join('');
      updatePayTypeDropdownSummary();
    }

    function updatePayTypeDropdownSummary() {
      const summary = document.getElementById('payTypeDropdownSummary');
      if (!summary) return;
      const selected = state.selectedPayTypes;
      summary.textContent = selected.length
        ? `${selected[0]}${selected.length > 1 ? ` +${selected.length - 1}` : ''}`
        : 'ทุกรูปแบบ';
    }

    function populateSubCategoryFilter() {
      const select = document.getElementById('subCategoryFilter');
      const hint = document.getElementById('subCategoryFilterHint');
      const currentVal = state.selectedSubCategory;

      const categorySelected = state.selectedCategory !== 'ALL';
      const cat = categorySelected ? getCategoryById(state.selectedCategory) : null;
      const options = [
        `<option value="ALL">${categorySelected ? 'ทุกงานย่อยในหมวดนี้' : 'เลือกหมวดหลักก่อนเพื่อดูงานย่อย'}</option>`
      ];

      if (cat) {
        cat.subCategories.forEach(sub => {
          options.push(`<option value="${escapeHTML(sub)}">${escapeHTML(sub)}</option>`);
        });
      }

      select.innerHTML = options.join('');
      select.disabled = !categorySelected;
      hint.textContent = categorySelected
        ? `งานย่อยในหมวด${cat.shortName}`
        : 'เลือกหมวดหลักก่อน แล้วจึงเลือกงานย่อย';

      // รักษางานย่อยที่เลือกไว้หากยังอยู่ในรายการ
      const exists = Array.from(select.options).some(opt => opt.value === currentVal);
      if (exists) {
        select.value = currentVal;
      } else {
        select.value = 'ALL';
        state.selectedSubCategory = 'ALL';
      }
    }

    // =========================================================================
    // 6. การกรองและการค้นหา (Filter & Search)
    // =========================================================================
    function selectCategory(categoryId) {
      state.selectedCategory = categoryId;
      state.selectedSubCategory = 'ALL';
      populateSubCategoryFilter();
      renderCategoryTabs();
      updateJobFilterSummary();
      renderJobsList();
    }

    function updateJobFilterSummary() {
      const summary = document.getElementById('jobFilterSummaryText');
      const countBadge = document.getElementById('jobFilterCount');
      if (!summary || !countBadge) return;

      const activeFilters = [];
      if (state.selectedCategory !== 'ALL') {
        activeFilters.push(getCategoryById(state.selectedCategory).shortName);
      }
      if (state.selectedSubCategory !== 'ALL') activeFilters.push(state.selectedSubCategory);

      countBadge.textContent = activeFilters.length;
      countBadge.classList.toggle('hidden', activeFilters.length === 0);
      countBadge.setAttribute('aria-label', `เลือกหมวดงานแล้ว ${activeFilters.length} รายการ`);
      summary.textContent = activeFilters.length
        ? activeFilters.join(' · ')
        : 'เลือกหมวดหลักหรืองานย่อย';
    }

    function handleFilterChange() {
      state.searchQuery = document.getElementById('searchInput').value.trim();
      state.selectedDistrict = document.getElementById('districtFilter').value;
      state.selectedSubCategory = document.getElementById('subCategoryFilter').value;
      state.selectedPayTypes = [...document.querySelectorAll('input[name="payTypeFilter"]:checked')]
        .map(input => input.value);

      const clearBtn = document.getElementById('clearSearchBtn');
      if (clearBtn) {
        clearBtn.classList.toggle('hidden', !state.searchQuery);
      }

      updateJobFilterSummary();
      renderJobsList();
    }

    function handlePayTypeFilterChange(input) {
      state.selectedPayTypes = [...document.querySelectorAll('input[name="payTypeFilter"]:checked')]
        .map(item => item.value);
      const label = input.closest('label');
      if (label) {
        const selected = input.checked;
        label.classList.toggle('border-brand-300', selected);
        label.classList.toggle('bg-brand-50', selected);
        label.classList.toggle('text-brand-800', selected);
        label.classList.toggle('border-slate-200', !selected);
        label.classList.toggle('bg-white', !selected);
        label.classList.toggle('text-slate-700', !selected);
        label.classList.toggle('hover:border-brand-300', !selected);
        label.classList.toggle('hover:bg-brand-50/50', !selected);
      }
      updatePayTypeDropdownSummary();
      updateJobFilterSummary();
      renderJobsList();
    }

    function clearPayTypeFilter() {
      state.selectedPayTypes = [];
      renderPayTypeFilters();
      handleFilterChange();
    }

    function clearSearch() {
      document.getElementById('searchInput').value = '';
      handleFilterChange();
    }

    function applyQuickKeyword(keyword) {
      document.getElementById('searchInput').value = keyword;
      handleFilterChange();
      showToast(`กรองด้วยคีย์เวิร์ด "${keyword}"`, 'success');
    }

    function resetAllFilters() {
      state.selectedCategory = 'ALL';
      state.selectedSubCategory = 'ALL';
      state.selectedDistrict = 'ALL';
      state.selectedStatus = 'เปิดรับสมัคร';
      state.selectedPayTypes = [];
      state.searchQuery = '';

      document.getElementById('searchInput').value = '';
      document.getElementById('districtFilter').value = 'ALL';
      populateSubCategoryFilter();
      renderCategoryTabs();
      updateJobFilterSummary();
      renderJobsList();
    }

    function getFilteredJobs() {
      const q = state.searchQuery.toLowerCase();

      return state.jobs.filter(job => {
        // แสดงเฉพาะโพสต์ที่อนุมัติแล้วในหน้าสาธารณะ
        if (!job.approved) return false;

        if (state.selectedCategory !== 'ALL' && job.categoryId !== state.selectedCategory) {
          return false;
        }

        if (state.selectedSubCategory !== 'ALL' && job.subCategory !== state.selectedSubCategory) {
          return false;
        }

        if (state.selectedDistrict !== 'ALL' && job.district !== state.selectedDistrict) {
          return false;
        }

        if (state.selectedStatus !== 'ALL' && job.status !== state.selectedStatus) {
          return false;
        }

        if (state.selectedPayTypes.length
          && !state.selectedPayTypes.some(payType => getPayTypes(job).includes(payType))) {
          return false;
        }

        if (q) {
          const cat = getCategoryById(job.categoryId);
          const searchableText = [
            job.title,
            job.subCategory,
            job.description,
            job.district,
            job.payType,
            job.payAmount,
            job.equipmentStatus,
            job.equipmentDetail,
            job.authorName,
            cat.name,
            cat.shortName
          ].join(' ').toLowerCase();

          if (!searchableText.includes(q)) return false;
        }

        return true;
      });
    }

    // =========================================================================
    // 7. การเรนเดอร์การ์ดประกาศงาน (Jobs Grid)
    // =========================================================================
    function renderJobsList() {
      const filtered = getFilteredJobs();
      const grid = document.getElementById('jobsGrid');
      const emptyState = document.getElementById('emptyState');
      const countEl = document.getElementById('resultsCount');
      const titleEl = document.getElementById('resultsTitle');
      const summaryEl = document.getElementById('activeFilterSummary');

      countEl.textContent = `${filtered.length} รายการ`;

      if (state.selectedCategory === 'ALL') {
        titleEl.textContent = state.selectedStatus === 'เปิดรับสมัคร'
          ? 'งานที่กำลังเปิดรับ'
          : 'ประกาศงานทั้งหมด';
      } else {
        const cat = getCategoryById(state.selectedCategory);
        titleEl.textContent = cat.name;
      }

      // สรุปตัวกรองที่ใช้งานอยู่
      const parts = [];
      if (state.selectedDistrict !== 'ALL') parts.push(`อำเภอ${state.selectedDistrict}`);
      if (state.selectedSubCategory !== 'ALL') parts.push(`งานย่อย: ${state.selectedSubCategory}`);
      if (state.selectedPayTypes.length) parts.push(`รูปแบบค่าตอบแทน: ${state.selectedPayTypes.join(', ')}`);
      if (state.searchQuery) parts.push(`คำค้นหา: "${state.searchQuery}"`);
      summaryEl.textContent = parts.length
        ? `กำลังกรอง: ${parts.join(' • ')}`
        : state.selectedStatus === 'เปิดรับสมัคร'
          ? 'แสดงประกาศที่เปิดรับสมัครและผ่านการอนุมัติแล้ว'
          : 'แสดงประกาศงานที่อนุมัติแล้วทั้งหมด';

      if (filtered.length === 0) {
        grid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
      }

      emptyState.classList.add('hidden');

      grid.innerHTML = filtered.map(job => {
        const cat = getCategoryById(job.categoryId);
        const avgRating = getAverageRating(job.reviews);
        const isHire = job.type === 'จ้างงาน';
        const contactChannels = renderJobContactChannels(job);

        return `
          <article class="job-card bg-white rounded-2xl border border-slate-200 hover:border-brand-300 shadow-xs hover:shadow-md transition p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div class="space-y-3">
              <!-- แถวบน: ประเภทประกาศ + สถานะงาน -->
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold px-2.5 py-1 rounded-lg ${
                  isHire ? 'bg-brand-50 text-brand-700 border border-brand-200' : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                }">
                  ${isHire ? 'ต้องการจ้างงาน' : 'เสนอรับทำงาน'}
                </span>
                <span class="text-xs font-semibold px-2.5 py-1 rounded-full border ${getStatusBadgeClass(job.status)}">
                  ${escapeHTML(getJobStatusLabel(job.status))}
                </span>
              </div>

              <!-- หมวดหมู่และงานย่อย -->
              <div class="text-xs text-slate-500 flex flex-wrap items-center gap-1">
                <span>${cat.icon} ${escapeHTML(cat.shortName)}</span>
                <span>•</span>
                <span class="font-semibold text-slate-700">${escapeHTML(job.subCategory)}</span>
              </div>

              <!-- หัวข้อประกาศ -->
              <h3 class="text-base font-bold text-slate-900 leading-snug line-clamp-2">
                ${escapeHTML(job.title)}
              </h3>

              <!-- รายละเอียดย่อ -->
              <p class="text-[13px] sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                ${escapeHTML(job.description)}
              </p>

              <!-- ค่าตอบแทนและอำเภอ -->
              <div class="job-card-meta rounded-xl border border-brand-100 bg-brand-50/60 p-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex flex-wrap items-center gap-1.5 text-xs">
                    <span class="text-slate-500">ค่าตอบแทน</span>
                    ${renderPayTypeBadges(job)}
                  </div>
                  <span class="text-sm font-bold text-brand-700">${escapeHTML(getPayAmountSummary(job))}</span>
                </div>
                <div class="mt-2 flex items-center justify-between gap-2 border-t border-brand-100 pt-2 text-xs">
                  <span class="font-semibold text-slate-800">📍 อ.${escapeHTML(job.district)}</span>
                  <span class="text-slate-600">ต้องการ ${escapeHTML(job.workersNeeded || 1)} คน</span>
                </div>
              </div>

              ${job.sitePhotos?.length ? `
                <button
                  type="button"
                  class="job-card-photo-frame relative block w-full overflow-hidden rounded-xl border border-slate-200 text-left"
                  data-photo-url="${escapeHTML(getSitePhotoUrl(job.sitePhotos[0]))}"
                  data-photo-alt="ภาพหน้างาน: ${escapeHTML(job.title)}"
                  aria-label="เปิดดูภาพหน้างานขนาดเต็ม${job.sitePhotos.length > 1 ? ` มีทั้งหมด ${job.sitePhotos.length} รูป` : ''}">
                  <img src="${escapeHTML(getSitePhotoUrl(job.sitePhotos[0]))}" alt="" aria-hidden="true" class="job-card-photo-backdrop" loading="lazy" />
                  <img src="${escapeHTML(getSitePhotoUrl(job.sitePhotos[0]))}" alt="ภาพหน้างาน: ${escapeHTML(job.title)}" class="job-card-photo" loading="lazy" />
                  <span class="job-card-photo-hint">แตะเพื่อดูภาพเต็ม</span>
                  ${job.sitePhotos.length > 1 ? `<span class="absolute bottom-2 right-2 rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] font-semibold text-white">+${job.sitePhotos.length - 1} รูป</span>` : ''}
                </button>
              ` : ''}

              <div class="job-equipment text-xs text-slate-600">
                <span class="font-semibold text-slate-700">อุปกรณ์:</span>
                ${escapeHTML(job.equipmentStatus)}${job.equipmentDetail ? ` (${escapeHTML(job.equipmentDetail)})` : ''}
              </div>
              ${renderApprovalHistory(job, true)}
            </div>

            ${state.user && contactChannels ? `
              <div class="flex flex-wrap gap-2" aria-label="ช่องทางติดต่อ">
                ${contactChannels}
              </div>
            ` : ''}

            <!-- แถวล่าง: ผู้ลงประกาศ + คะแนนรีวิว + ปุ่มดูรายละเอียด -->
            <div class="job-card-footer pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="text-xs font-semibold text-slate-800 truncate">${escapeHTML(job.authorName)}</div>
                <div class="text-[11px] text-slate-500 flex items-center gap-1">
                  ${
                    avgRating
                      ? `<span class="text-amber-500 font-bold">★ ${avgRating}</span><span>(${job.reviews.length} รีวิว)</span>`
                      : `<span>ยังไม่มีรีวิว</span>`
                  }
                </div>
              </div>
              <button
                type="button"
                onclick="openJobDetail('${job.id}')"
                class="job-card-detail-button shrink-0 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-brand-700 text-white text-xs font-semibold transition">
                ดูรายละเอียดงาน
              </button>
            </div>
          </article>
        `;
      }).join('');
    }

    // =========================================================================
    // 8. Modal ลงประกาศงานใหม่ (Dependent Dropdown & Form Submit)
    // =========================================================================
    function openPostModal(jobId = null) {
      if (!state.user) {
        openFacebookLoginIntentModal('post', jobId);
        return;
      }

      const editingJob = jobId
        ? state.jobs.find(job => job.id === jobId && job.createdBy === state.user.id)
        : null;
      if (jobId && !editingJob) {
        showToast('คุณไม่มีสิทธิ์แก้ไขประกาศนี้', 'error');
        return;
      }

      document.getElementById('postJobForm').reset();
      resetSitePhotoSelections();
      state.editingJobId = editingJob ? editingJob.id : null;
      const catSelect = document.getElementById('postCategory');
      catSelect.innerHTML = CATEGORIES.map(cat =>
        `<option value="${cat.id}">${escapeHTML(cat.name)}</option>`
      ).join('');

      if (editingJob) {
        catSelect.value = editingJob.categoryId;
      } else if (state.selectedCategory !== 'ALL') {
        catSelect.value = state.selectedCategory;
      }

      populatePostSubCategories();

      const formValues = editingJob || {};
      document.getElementById('postType').value = 'จ้างงาน';
      document.getElementById('postDistrict').value = formValues.district || 'นาแก';
      document.getElementById('postSubCategory').value = formValues.subCategory || document.getElementById('postSubCategory').value;
      document.getElementById('postTitle').value = formValues.title || '';
      const payTypes = getPayTypes(formValues);
      document.querySelectorAll('input[name="postPayType"]').forEach(input => {
        input.checked = payTypes.length ? payTypes.includes(input.value) : input.value === 'รายวัน';
      });
      renderPostPayRateInputs(getPayRates(formValues));
      document.getElementById('postPayAmount').value = getPayAmountSummary(formValues);
      document.getElementById('postEquipmentDetail').value = formValues.equipmentDetail || '';
      document.getElementById('postDescription').value = formValues.description || '';
      document.getElementById('postLocationDetail').value = formValues.locationDetail || '';
      document.getElementById('postLatitude').value = formValues.latitude ?? '';
      document.getElementById('postLongitude').value = formValues.longitude ?? '';
      document.getElementById('postWorkersNeeded').value = formValues.workersNeeded || 1;
      document.getElementById('postStartDate').value = formValues.workStartDate || '';
      document.getElementById('postWorkSchedule').value = formValues.workSchedule || '';
      document.getElementById('postRequirements').value = formValues.requirements || '';
      document.getElementById('postBenefits').value = formValues.benefits || '';
      document.getElementById('postAuthorName').value = formValues.authorName || getAuthDisplayName();
      document.getElementById('postContact').value = formValues.contact || '';
      document.getElementById('postPhone').value = formValues.phone || '';
      document.getElementById('postLineId').value = formValues.lineId || '';
      const authFacebookUrl = getAuthFacebookProfileUrl();
      const facebookUrlInput = document.getElementById('postFacebookUrl');
      const facebookUrl = formValues.facebookUrl || authFacebookUrl;
      const isFacebookUrlFromAccount = Boolean(authFacebookUrl && facebookUrl === authFacebookUrl);
      facebookUrlInput.value = facebookUrl;
      facebookUrlInput.readOnly = isFacebookUrlFromAccount;
      facebookUrlInput.classList.toggle('bg-slate-100', isFacebookUrlFromAccount);
      facebookUrlInput.classList.toggle('cursor-not-allowed', isFacebookUrlFromAccount);
      document.getElementById('postFacebookUrlHint').textContent = isFacebookUrlFromAccount
        ? 'ลิงก์นี้ดึงจากบัญชี Facebook ของคุณและแก้ไขไม่ได้'
        : 'ไม่พบลิงก์จากบัญชี Facebook หรือเป็นลิงก์ที่บันทึกไว้ คุณสามารถกรอกหรือแก้ไขได้';
      document.querySelectorAll('input[name="postEquipment"]').forEach(radio => {
        radio.checked = radio.value === (formValues.equipmentStatus || 'ต้องมีอุปกรณ์/เครื่องจักร');
      });
      document.getElementById('postModalTitle').textContent = editingJob ? 'แก้ไขประกาศของคุณ' : 'ลงประกาศจ้างงาน';
      document.getElementById('postModalDescription').textContent = editingJob?.approved
        ? 'เมื่อบันทึกการแก้ไข ประกาศจะกลับไปรอแอดมินอนุมัติอีกครั้ง'
        : 'กรอกรายละเอียดให้ชัดเจน โพสต์ใหม่จะเข้าสู่คิวรอแอดมินอนุมัติ';
      document.getElementById('postSubmitButton').textContent = editingJob ? 'บันทึกการแก้ไข' : 'ส่งประกาศรออนุมัติ';
      toggleEquipmentDetail();
      renderSitePhotoPreviews();
      updatePostLocationPreview();

      const authorInput = document.getElementById('postAuthorName');
      if (state.user && !authorInput.value) authorInput.value = getAuthDisplayName();

      document.getElementById('postModal').classList.remove('hidden');
    }

    function renderPostPayRateInputs(rates = {}) {
      const selectedPayTypes = [...document.querySelectorAll('input[name="postPayType"]:checked')]
        .map(input => input.value);
      document.getElementById('postPayRates').innerHTML = selectedPayTypes.map(payType => {
        const option = PAY_TYPE_OPTIONS.find(item => item.value === payType);
        if (!option) return '';
        return `
          <label class="block text-xs font-medium text-slate-600">
            ${escapeHTML(option.value)}
            <span class="mt-1 flex items-center gap-2">
              <input type="text" data-pay-rate="${escapeHTML(option.value)}" required value="${escapeHTML(rates[payType] || '')}" placeholder="${escapeHTML(option.placeholder)}" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-brand-600 focus:outline-none" />
              <span class="shrink-0 text-xs text-slate-500">${escapeHTML(option.unit)}</span>
            </span>
          </label>
        `;
      }).join('');
    }

    function handlePayTypeChange() {
      const currentRates = Object.fromEntries(
        [...document.querySelectorAll('[data-pay-rate]')]
          .map(input => [input.dataset.payRate, input.value])
      );
      renderPostPayRateInputs(currentRates);
    }

    function closePostModal() {
      document.getElementById('postModal').classList.add('hidden');
      state.editingJobId = null;
      resetSitePhotoSelections();
    }

    function populatePostSubCategories() {
      const catId = document.getElementById('postCategory').value;
      const subSelect = document.getElementById('postSubCategory');
      const cat = getCategoryById(catId);

      subSelect.innerHTML = cat.subCategories.map(sub =>
        `<option value="${escapeHTML(sub)}">${escapeHTML(sub)}</option>`
      ).join('');
    }

    function toggleEquipmentDetail() {
      const selected = document.querySelector('input[name="postEquipment"]:checked')?.value;
      const box = document.getElementById('equipmentDetailBox');
      if (selected === 'ไม่ต้องใช้อุปกรณ์') {
        box.classList.add('opacity-50');
        document.getElementById('postEquipmentDetail').placeholder = 'ไม่จำเป็นต้องใช้อุปกรณ์เพิ่มเติม (หรือระบุหมายเหตุเพิ่มเติมได้)';
      } else {
        box.classList.remove('opacity-50');
        document.getElementById('postEquipmentDetail').placeholder = 'ระบุอุปกรณ์หรือเครื่องจักร เช่น รถไถเดินตาม, เครื่องตัดหญ้า, รถกระบะ, เครื่องเชื่อม, คอมพิวเตอร์';
      }
    }

    async function handlePostJobSubmit(event) {
      event.preventDefault();
      if (!state.user) {
        closePostModal();
        showToast('กรุณาเข้าสู่ระบบก่อนลงประกาศงาน', 'warning');
        return;
      }

      const editingJob = state.editingJobId
        ? state.jobs.find(job => job.id === state.editingJobId && job.createdBy === state.user.id)
        : null;
      if (state.editingJobId && !editingJob) {
        closePostModal();
        showToast('คุณไม่มีสิทธิ์แก้ไขประกาศนี้', 'error');
        return;
      }

      const phone = document.getElementById('postPhone').value.trim();
      const lineId = document.getElementById('postLineId').value.trim();
      const facebookUrl = document.getElementById('postFacebookUrl').value.trim();
      const contact = document.getElementById('postContact').value.trim();
      if (!lineId) {
        showToast('กรุณากรอก LINE ID สำหรับติดต่อ', 'warning');
        return;
      }
      if (phone && !getTelephoneUrl(phone)) {
        showToast('กรุณาตรวจสอบรูปแบบเบอร์โทรศัพท์', 'warning');
        return;
      }
      if (lineId && !getLineProfileUrl(lineId)) {
        showToast('กรุณากรอก LINE ID หรือ ลิงก์ LINE ที่ถูกต้อง', 'warning');
        return;
      }
      if (facebookUrl && !getFacebookProfileUrl(facebookUrl)) {
        showToast('กรุณากรอกลิงก์ Facebook ที่ขึ้นต้นด้วย https://', 'warning');
        return;
      }

      const payTypes = [...document.querySelectorAll('input[name="postPayType"]:checked')]
        .map(input => input.value);
      if (payTypes.length === 0) {
        showToast('กรุณาเลือกรูปแบบค่าตอบแทนอย่างน้อย 1 แบบ', 'warning');
        return;
      }
      const payRates = Object.fromEntries(
        [...document.querySelectorAll('[data-pay-rate]')]
          .map(input => [input.dataset.payRate, input.value.trim()])
      );
      if (payTypes.some(payType => !payRates[payType])) {
        showToast('กรุณากรอกเรทให้ครบทุกประเภทค่าตอบแทนที่เลือก', 'warning');
        return;
      }
      const payAmount = payTypes.map(payType => `${payType}: ${payRates[payType]}`).join(' • ');
      document.getElementById('postPayAmount').value = payAmount;

      const latitudeInput = document.getElementById('postLatitude');
      const longitudeInput = document.getElementById('postLongitude');
      const hasLatitude = latitudeInput.value.trim() !== '';
      const hasLongitude = longitudeInput.value.trim() !== '';
      if (hasLatitude !== hasLongitude) {
        showToast('พิกัดไม่ครบ กรุณากดใช้ตำแหน่งปัจจุบันอีกครั้ง', 'warning');
        return;
      }
      const latitude = Number(latitudeInput.value);
      const longitude = Number(longitudeInput.value);
      if (hasLatitude && (!Number.isFinite(latitude) || !Number.isFinite(longitude)
        || latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180)) {
        showToast('พิกัดไม่ถูกต้อง กรุณาตรวจสอบละติจูดและลองจิจูด', 'warning');
        return;
      }

      const equipmentStatus = document.querySelector('input[name="postEquipment"]:checked')?.value || 'ไม่ต้องใช้อุปกรณ์';
      const retainedSitePhotos = (editingJob?.sitePhotos || [])
        .filter(path => !state.removedSitePhotos.has(path));
      if (retainedSitePhotos.length + state.pendingSitePhotos.length > MAX_JOB_SITE_PHOTOS) {
        showToast('แนบรูปภาพได้ไม่เกิน 5 รูปต่อประกาศ', 'warning');
        return;
      }
      const newJob = {
        id: editingJob ? editingJob.id : 'job-' + Date.now(),
        createdBy: state.user.id,
        type: 'จ้างงาน',
        categoryId: document.getElementById('postCategory').value,
        subCategory: document.getElementById('postSubCategory').value,
        title: document.getElementById('postTitle').value.trim(),
        district: document.getElementById('postDistrict').value,
        payType: payTypes.join(' + '),
        payTypes,
        payRates,
        payAmount,
        equipmentStatus,
        equipmentDetail: document.getElementById('postEquipmentDetail').value.trim(),
        description: document.getElementById('postDescription').value.trim(),
        locationDetail: document.getElementById('postLocationDetail').value.trim(),
        latitude: hasLatitude ? latitude : null,
        longitude: hasLongitude ? longitude : null,
        workersNeeded: Number(document.getElementById('postWorkersNeeded').value),
        workStartDate: document.getElementById('postStartDate').value,
        workSchedule: document.getElementById('postWorkSchedule').value.trim(),
        requirements: document.getElementById('postRequirements').value.trim(),
        benefits: document.getElementById('postBenefits').value.trim(),
        sitePhotos: retainedSitePhotos,
        authorName: document.getElementById('postAuthorName').value.trim(),
        contact,
        phone,
        lineId,
        facebookUrl,
        status: editingJob ? editingJob.status : 'เปิดรับสมัคร',
        approved: false,
        moderationStatus: 'pending',
        moderationNote: '',
        createdAt: editingJob ? editingJob.createdAt : new Date().toISOString(),
        reviews: editingJob ? editingJob.reviews : []
      };

      const submitButton = document.getElementById('postSubmitButton');
      const removedSitePhotos = [...state.removedSitePhotos];
      let uploadedSitePhotos = [];
      submitButton.disabled = true;
      submitButton.textContent = 'กำลังบันทึกประกาศ...';
      try {
        uploadedSitePhotos = await uploadSitePhotos(newJob.id, state.pendingSitePhotos);
        newJob.sitePhotos.push(...uploadedSitePhotos);
        if (editingJob) {
          await updateOwnedJobInSupabase(newJob);
        } else {
          await insertJobToSupabase(newJob);
        }
      } catch (err) {
        console.error('Supabase job save error:', err);
        if (uploadedSitePhotos.length) {
          try {
            await removeSitePhotos(uploadedSitePhotos);
          } catch (cleanupError) {
            console.error('Failed to remove photos after job save failure:', cleanupError);
          }
        }
        submitButton.disabled = false;
        submitButton.textContent = editingJob ? 'บันทึกการแก้ไข' : 'ส่งประกาศรออนุมัติ';
        showToast('บันทึกประกาศไม่สำเร็จ กรุณาลองอีกครั้ง', 'error');
        return;
      }

      let photoCleanupFailed = false;
      try {
        await removeSitePhotos(removedSitePhotos);
      } catch (err) {
        console.error('Removed job site photo cleanup error:', err);
        photoCleanupFailed = true;
      }
      let dataRefreshFailed = false;
      if (editingJob) {
        try {
          state.jobs = await loadJobsFromSupabase();
          await loadJobApplications();
        } catch (err) {
          console.error('Job refresh error after successful edit:', err);
          dataRefreshFailed = true;
        }
        if (dataRefreshFailed) {
          const index = state.jobs.findIndex(job => job.id === editingJob.id);
          if (index >= 0) state.jobs[index] = newJob;
        }
      } else {
        state.jobs.unshift(newJob);
      }

      submitButton.disabled = false;
      document.getElementById('postJobForm').reset();
      toggleEquipmentDetail();
      closePostModal();

      updatePendingBadge();
      renderCategoryTabs();
      renderMyJobsPanel();
      if (state.isAdmin) renderAdminPanel();
      renderJobsList();

      showToast(photoCleanupFailed
        ? 'บันทึกประกาศแล้ว แต่ลบไฟล์รูปเก่าบางรูปไม่สำเร็จ'
        : dataRefreshFailed
        ? 'บันทึกประกาศแล้ว แต่โหลดข้อมูลล่าสุดไม่สำเร็จ กรุณารีเฟรชหน้า'
        : editingJob
        ? 'บันทึกการแก้ไขแล้ว ประกาศรอแอดมินอนุมัติอีกครั้ง'
        : 'ส่งประกาศเรียบร้อยแล้ว! รอแอดมินอนุมัติก่อนแสดงหน้าหลัก', photoCleanupFailed ? 'warning' : 'success');
    }

    // =========================================================================
    // 9. Modal รายละเอียดงาน อัปเดตสถานะ และรีวิวเบื้องต้น
    // =========================================================================
    function renderJobApplicationPanel(job) {
      if (!job.approved) return '';
      if (!state.user) {
        return `
          <section class="rounded-xl border border-brand-200 bg-brand-50 p-4">
            <h4 class="text-sm font-bold text-slate-900">สมัครงานผ่านระบบ</h4>
            <p class="mt-1 text-xs text-slate-600">เข้าสู่ระบบก่อน แล้วส่งข้อมูลติดต่อให้ผู้ว่าจ้างพิจารณาได้จากที่นี่</p>
            <button type="button" onclick="loginWithFacebook('${escapeHTML(job.id)}')" class="mt-3 rounded-lg bg-[#1877F2] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1565d8]">เข้าสู่ระบบเพื่อสมัคร</button>
          </section>
        `;
      }

      if (job.createdBy === state.user.id) {
        return '<section class="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">นี่คือประกาศของคุณ ตรวจและตอบรับผู้สมัครได้ที่เมนู “งานของฉัน”</section>';
      }

      if (!job.createdBy) {
        return '<section class="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">ประกาศนี้ไม่มีบัญชีผู้ว่าจ้างที่รองรับการสมัครผ่านระบบ กรุณาติดต่อผู้ลงประกาศโดยตรง</section>';
      }

      if (job.status !== 'เปิดรับสมัคร') {
        return `<section class="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">ประกาศนี้อยู่ในสถานะ “${escapeHTML(getJobStatusLabel(job.status))}” จึงไม่รับใบสมัครเพิ่ม</section>`;
      }

      const application = state.applications.find(item =>
        item.job_id === job.id && item.applicant_id === state.user.id);
      if (application) {
        const statusMessage = ({
          pending: 'ผู้ว่าจ้างกำลังพิจารณาใบสมัครของคุณ',
          accepted: 'ผู้ว่าจ้างตอบรับแล้ว กรุณาติดต่อผู้ว่าจ้างเพื่อยืนยันรายละเอียดการเริ่มงาน',
          rejected: 'ใบสมัครนี้ไม่ผ่านการคัดเลือกในครั้งนี้',
          withdrawn: 'คุณถอนใบสมัครนี้แล้ว หากยังสนใจ กรุณาติดต่อผู้ว่าจ้างโดยตรง'
        })[application.status] || 'ตรวจสอบสถานะใบสมัครได้ที่เมนู “งานของฉัน”';
        return `
          <section class="rounded-xl border border-sky-200 bg-sky-50 p-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h4 class="text-sm font-bold text-slate-900">ใบสมัครของคุณ</h4>
              <span class="rounded-full px-2.5 py-1 text-xs font-semibold ${getApplicationStatusClass(application.status)}">${getApplicationStatusLabel(application.status)}</span>
            </div>
            <p class="mt-2 text-xs text-slate-700">${escapeHTML(statusMessage)}</p>
            ${renderApplicationPayTypes(application, job)}
            ${application.status === 'pending'
              ? `<div class="mt-3 flex justify-end"><button type="button" data-detail-withdraw-application="${escapeHTML(application.id)}" class="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">ถอนใบสมัคร</button></div>`
              : ''}
          </section>
        `;
      }

      const availablePayTypes = getApplicationPayTypes(job);
      if (availablePayTypes.length === 0) {
        return '<section class="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">ประกาศนี้ยังไม่ได้ระบุประเภทรายได้ที่รองรับการสมัครผ่านระบบ กรุณาติดต่อผู้ว่าจ้างโดยตรง</section>';
      }
      const payRates = getPayRates(job);
      const payTypeOptions = availablePayTypes.map(payType => {
        const amount = payRates[payType]
          ? getPayRateDisplayAmount(job, payType, payRates[payType])
          : '';
        return `
          <label class="inline-flex cursor-pointer items-start gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">
            <input type="checkbox" name="applicationPayType" value="${escapeHTML(payType)}" class="mt-0.5 rounded text-brand-600 focus:ring-brand-500" />
            <span>
              <span class="block font-semibold">${escapeHTML(payType)}</span>
              ${amount ? `<span class="block text-xs text-slate-500">${escapeHTML(amount)}</span>` : ''}
            </span>
          </label>
        `;
      }).join('');

      return `
        <section class="rounded-xl border border-brand-200 bg-brand-50/60 p-4">
          <h4 class="text-sm font-bold text-slate-900">สมัครงานนี้</h4>
          <p class="mt-1 text-xs text-slate-600">เลือกได้หลายแบบในใบสมัครเดียว ส่งใบสมัครได้หนึ่งครั้งต่อประกาศ</p>
          <form onsubmit="handleJobApplicationSubmit(event, '${escapeHTML(job.id)}')" class="mt-3 space-y-3">
            <fieldset>
              <legend class="mb-1 block text-xs font-semibold text-slate-700">ต้องการสมัครในรูปแบบใด? *</legend>
              <div class="flex flex-wrap gap-2">${payTypeOptions}</div>
            </fieldset>
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label for="applicationName" class="mb-1 block text-xs font-semibold text-slate-700">ชื่อผู้สมัคร *</label>
                <input id="applicationName" type="text" required maxlength="100" value="${escapeHTML(getAuthDisplayName())}" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm" />
              </div>
              <div>
                <label for="applicationContact" class="mb-1 block text-xs font-semibold text-slate-700">เบอร์โทรหรือ LINE ที่ติดต่อได้ *</label>
                <input id="applicationContact" type="text" required maxlength="100" autocomplete="tel" placeholder="เช่น 08x-xxx-xxxx หรือ LINE ID" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm" />
              </div>
            </div>
            <div>
              <label for="applicationMessage" class="mb-1 block text-xs font-semibold text-slate-700">แนะนำตัวหรือฝากข้อความ (ไม่บังคับ)</label>
              <textarea id="applicationMessage" rows="3" maxlength="1000" placeholder="บอกประสบการณ์ ความพร้อม หรือเวลาที่สะดวกให้ติดต่อ" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"></textarea>
            </div>
            <div class="flex justify-end">
              <button id="jobApplicationSubmit" type="submit" class="rounded-lg bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700">ส่งใบสมัคร</button>
            </div>
          </form>
        </section>
      `;
    }

    function openJobDetail(jobId) {
      const job = state.jobs.find(j => j.id === jobId);
      if (!job) return;

      const cat = getCategoryById(job.categoryId);
      const avgRating = getAverageRating(job.reviews);
      const defaultReviewerName = getAuthDisplayName();
      const hasCoordinates = state.user && Number.isFinite(job.latitude) && Number.isFinite(job.longitude);
      const mapUrl = hasCoordinates
        ? `https://www.google.com/maps?q=${job.latitude},${job.longitude}`
        : '';
      const sitePhotosHtml = (job.sitePhotos || []).length
        ? `
          <section>
            <h4 class="mb-2 text-sm font-bold text-slate-900">รูปภาพหน้างาน</h4>
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              ${job.sitePhotos.map((path, index) => `
                <button type="button" data-photo-url="${escapeHTML(getSitePhotoUrl(path))}" data-photo-alt="ภาพหน้างาน ${index + 1}: ${escapeHTML(job.title)}" aria-label="เปิดดูภาพหน้างาน ${index + 1} ขนาดเต็ม" class="job-detail-photo-frame block w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-left focus:outline-none focus:ring-2 focus:ring-brand-500">
                  <img src="${escapeHTML(getSitePhotoUrl(path))}" alt="ภาพหน้างาน ${index + 1} ของ ${escapeHTML(job.title)}" loading="lazy" class="job-detail-photo" />
                  <span class="block px-2 py-1.5 text-center text-xs font-medium text-brand-700">เปิดดูภาพ</span>
                </button>
              `).join('')}
            </div>
          </section>`
        : '';
      const reviewsHtml = job.reviews.length
        ? job.reviews.map(r => `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div class="flex items-center justify-between text-xs">
                <span class="font-bold text-slate-800">${escapeHTML(r.reviewer)}</span>
                <span class="text-amber-500 font-bold">${'★'.repeat(Number(r.rating))}${'☆'.repeat(5 - Number(r.rating))} (${r.rating}/5)</span>
              </div>
              <p class="text-xs sm:text-sm text-slate-600">${escapeHTML(r.comment)}</p>
            </div>
          `).join('')
        : `<p class="text-xs text-slate-500 bg-slate-50 rounded-xl p-3 border border-slate-200">ยังไม่มีรีวิวสำหรับประกาศนี้ เป็นคนแรกที่เขียนรีวิวได้เลย</p>`;

      const editableStatuses = job.status === 'จับคู่แล้ว'
        ? ['จับคู่แล้ว', 'ปิดงาน']
        : ['เปิดรับสมัคร', 'ปิดงาน'];
      const statusOptions = editableStatuses.map(st =>
        `<option value="${escapeHTML(st)}" ${job.status === st ? 'selected' : ''}>${escapeHTML(getJobStatusLabel(st))}</option>`
      ).join('');

      document.getElementById('detailModalContent').innerHTML = `
        <div class="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-start justify-between gap-3">
          <div>
            <div class="flex flex-wrap items-center gap-2 mb-1">
              <span class="text-xs font-bold px-2.5 py-0.5 rounded-lg bg-brand-100 text-brand-800">${escapeHTML(job.type)}</span>
              <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full border ${getStatusBadgeClass(job.status)}">${escapeHTML(getJobStatusLabel(job.status))}</span>
              ${job.moderationStatus === 'changes_requested'
                ? '<span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800">รอแก้ไข</span>'
                : !job.approved ? '<span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">รออนุมัติ</span>' : ''}
            </div>
            <h3 class="text-lg font-bold text-slate-900">${escapeHTML(job.title)}</h3>
            <p class="text-xs text-slate-500">${cat.icon} ${escapeHTML(cat.name)} • <span class="font-semibold text-slate-700">${escapeHTML(job.subCategory)}</span></p>
          </div>
          <div class="flex items-center gap-1">
            ${job.approved && (!state.user || job.createdBy !== state.user.id)
              ? `<button type="button" data-job-report="${escapeHTML(job.id)}" class="rounded-lg border border-rose-200 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50">รายงาน</button>`
              : ''}
            <button type="button" onclick="closeDetailModal()" class="w-8 h-8 rounded-lg hover:bg-slate-200/70 text-slate-500 hover:text-slate-800 flex items-center justify-center text-lg">✕</button>
          </div>
        </div>

        <div class="p-5 space-y-5 overflow-y-auto">
          <!-- ข้อมูลสำคัญ -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-brand-50/60 border border-brand-100 rounded-xl p-4 text-sm">
            <div>
              <span class="text-xs text-slate-500 block mb-1">ค่าตอบแทนแยกตามรูปแบบ</span>
              <div class="space-y-1">${renderPayRateDetails(job)}</div>
            </div>
            <div>
              <span class="text-xs text-slate-500 block">พื้นที่ปฏิบัติงาน</span>
              <span class="font-bold text-slate-900">อำเภอ${escapeHTML(job.district)}</span>
            </div>
            <div>
              <span class="text-xs text-slate-500 block">ผู้ลงประกาศ</span>
              <span class="font-semibold text-slate-800">${escapeHTML(job.authorName)}</span>
            </div>
            ${renderApprovalHistory(job)}
            ${state.user ? `
              <div class="sm:col-span-2">
                <span class="mb-2 block text-xs text-slate-500">ช่องทางติดต่อ</span>
                <div class="flex flex-wrap gap-2">${renderJobContactChannels(job) || '<span class="text-sm text-slate-500">ผู้ลงประกาศยังไม่ได้ระบุช่องทางติดต่อ</span>'}</div>
              </div>
            ` : `
              <div class="sm:col-span-2 rounded-xl border border-brand-100 bg-white p-3">
                <span class="block text-xs font-bold text-slate-800">ข้อมูลติดต่อและตำแหน่งสำหรับผู้สมัคร</span>
                <p class="mb-2 mt-1 text-xs text-slate-500">เข้าสู่ระบบเพื่อดู Facebook, LINE, เบอร์โทร, ที่อยู่ และพิกัดหน้างาน</p>
                <button type="button" onclick="loginWithFacebook('${escapeHTML(job.id)}')" class="rounded-lg bg-[#1877F2] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1565d8]">เข้าสู่ระบบด้วย Facebook</button>
              </div>
            `}
            <div class="sm:col-span-2 pt-1 border-t border-brand-100">
              <span class="text-xs text-slate-500 block">อุปกรณ์ / เครื่องจักร</span>
              <span class="font-medium text-slate-800">
                ${escapeHTML(job.equipmentStatus)}${job.equipmentDetail ? ` — ${escapeHTML(job.equipmentDetail)}` : ''}
              </span>
            </div>
          </div>

          <section class="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <h4 class="text-sm font-bold text-slate-900">สถานที่และเวลาปฏิบัติงาน</h4>
            <div class="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
              <div>
                <span class="block text-xs text-slate-500">ที่อยู่ / จุดนัดหมาย</span>
                <span class="font-medium text-slate-800">${state.user ? escapeHTML(job.locationDetail || 'ยังไม่ระบุ') : 'เข้าสู่ระบบเพื่อดูที่อยู่หน้างาน'}</span>
              </div>
              <div>
                <span class="block text-xs text-slate-500">จำนวนคนที่ต้องการ</span>
                <span class="font-medium text-slate-800">${escapeHTML(job.workersNeeded || 1)} คน</span>
              </div>
              <div>
                <span class="block text-xs text-slate-500">วันที่เริ่มงาน</span>
                <span class="font-medium text-slate-800">${escapeHTML(formatJobStartDate(job.workStartDate))}</span>
              </div>
              <div>
                <span class="block text-xs text-slate-500">ช่วงเวลาทำงาน</span>
                <span class="font-medium text-slate-800">${escapeHTML(job.workSchedule || 'ยังไม่ระบุ')}</span>
              </div>
            </div>
            ${!state.user
              ? '<p class="text-xs text-slate-500">เข้าสู่ระบบเพื่อดูพิกัดหน้างานบนแผนที่</p>'
              : hasCoordinates
                ? `<a href="${mapUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-lg bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-800 hover:bg-sky-100">ดูพิกัดหน้างานบน Google Maps ↗</a>`
                : '<p class="text-xs text-slate-500">ผู้ลงประกาศยังไม่ได้ระบุพิกัดแผนที่</p>'}
          </section>

          <!-- รายละเอียดงาน -->
          <div>
            <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">รายละเอียดงาน</h4>
            <p class="text-sm text-slate-700 whitespace-pre-line leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200">${escapeHTML(job.description)}</p>
          </div>

          ${renderJobApplicationPanel(job)}

          ${job.requirements ? `
            <div>
              <h4 class="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">คุณสมบัติ / ประสบการณ์</h4>
              <p class="whitespace-pre-line rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700">${escapeHTML(job.requirements)}</p>
            </div>
          ` : ''}
          ${job.benefits ? `
            <div>
              <h4 class="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">สวัสดิการ / สิ่งที่จัดเตรียมให้</h4>
              <p class="whitespace-pre-line rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700">${escapeHTML(job.benefits)}</p>
            </div>
          ` : ''}
          ${job.moderationStatus === 'changes_requested' && job.moderationNote && (state.isAdmin || job.createdBy === state.user?.id)
            ? `<div class="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900"><strong>สิ่งที่ควรแก้ไข:</strong> ${escapeHTML(job.moderationNote)}</div>`
            : ''}
          ${sitePhotosHtml}

          ${state.isAdmin ? `
            <div class="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 bg-white">
              <div>
                <span class="text-xs font-bold text-slate-800 block">อัปเดตสถานะงาน</span>
                <span class="text-xs text-slate-500">เปลี่ยนเป็น "ปิดงาน" เมื่อได้คนครบหรือจบงาน</span>
              </div>
              <div class="flex items-center gap-2">
                <select id="detailStatusSelect" class="py-1.5 px-3 rounded-xl border border-slate-300 text-xs sm:text-sm font-semibold bg-white outline-none focus:border-brand-600">
                  ${statusOptions}
                </select>
                <button type="button" onclick="updateJobStatus('${job.id}')" class="px-3.5 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-semibold transition">
                  บันทึกสถานะ
                </button>
              </div>
            </div>
          ` : ''}

          <!-- ส่วนรีวิวเบื้องต้น -->
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <h4 class="text-sm font-bold text-slate-900">
                รีวิวและคะแนนความพึงพอใจ
                ${avgRating ? `<span class="ml-1.5 text-amber-500">★ ${avgRating} (${job.reviews.length})</span>` : ''}
              </h4>
            </div>

            <div class="space-y-2">
              ${reviewsHtml}
            </div>

            <!-- ฟอร์มเพิ่มรีวิว -->
            <form onsubmit="handleAddReview(event, '${job.id}')" class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2.5">
              <div class="text-xs font-bold text-slate-800">เขียนรีวิวเบื้องต้น</div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  id="reviewName"
                  type="text"
                  required
                  value="${escapeHTML(defaultReviewerName)}"
                  placeholder="ชื่อผู้รีวิว"
                  class="py-2 px-3 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm outline-none focus:border-brand-600"
                />
                <select id="reviewRating" class="py-2 px-3 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm outline-none focus:border-brand-600">
                  <option value="5">★★★★★ (5 คะแนน - ยอดเยี่ยม)</option>
                  <option value="4">★★★★☆ (4 คะแนน - ดีมาก)</option>
                  <option value="3">★★★☆☆ (3 คะแนน - พอใช้)</option>
                  <option value="2">★★☆☆☆ (2 คะแนน - ควรปรับปรุง)</option>
                  <option value="1">★☆☆☆☆ (1 คะแนน - ไม่ประทับใจ)</option>
                </select>
              </div>
              <textarea
                id="reviewComment"
                rows="2"
                required
                placeholder="เล่าประสบการณ์การทำงาน การติดต่อ หรือความตรงต่อเวลา..."
                class="w-full py-2 px-3 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm outline-none focus:border-brand-600"
              ></textarea>
              <div class="flex justify-end">
                <button type="submit" class="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold transition">
                  ส่งรีวิว
                </button>
              </div>
            </form>
          </div>
        </div>
      `;

      document.getElementById('detailModal').classList.remove('hidden');
      const reportButton = document.querySelector('[data-job-report]');
      if (reportButton) {
        reportButton.addEventListener('click', () => openJobReportModal(reportButton.dataset.jobReport));
      }
      const withdrawButton = document.querySelector('[data-detail-withdraw-application]');
      if (withdrawButton) {
        withdrawButton.addEventListener('click', () =>
          respondToJobApplication(withdrawButton.dataset.detailWithdrawApplication, 'withdraw'));
      }
    }

    function closeDetailModal() {
      document.getElementById('detailModal').classList.add('hidden');
    }

    function openPhotoViewer(url, alt) {
      const viewer = document.getElementById('photoViewer');
      const image = document.getElementById('photoViewerImage');
      image.src = url;
      image.alt = alt;
      viewer.classList.remove('hidden');
      document.getElementById('closePhotoViewer').focus();
    }

    function closePhotoViewer() {
      const viewer = document.getElementById('photoViewer');
      viewer.classList.add('hidden');
      const image = document.getElementById('photoViewerImage');
      image.removeAttribute('src');
      image.alt = '';
    }

    function openJobReportModal(jobId) {
      if (!state.user) {
        showToast('กรุณาเข้าสู่ระบบก่อนรายงานประกาศ', 'warning');
        return;
      }
      const job = state.jobs.find(item => item.id === jobId);
      if (!job || !job.approved || job.createdBy === state.user.id) {
        showToast('ไม่สามารถรายงานประกาศนี้ได้', 'error');
        return;
      }

      state.reportJobId = jobId;
      document.getElementById('jobReportForm').reset();
      document.getElementById('jobReportModal').classList.remove('hidden');
    }

    function closeJobReportModal() {
      document.getElementById('jobReportModal').classList.add('hidden');
      document.getElementById('jobReportForm').reset();
      state.reportJobId = null;
    }

    async function handleJobReportSubmit(event) {
      event.preventDefault();
      if (!state.user || !state.reportJobId) {
        showToast('กรุณาเข้าสู่ระบบก่อนรายงานประกาศ', 'warning');
        return;
      }

      const submitButton = document.getElementById('jobReportSubmit');
      submitButton.disabled = true;
      try {
        const { error } = await initializeSupabase()
          .from('job_reports')
          .insert({
            job_id: state.reportJobId,
            reason: document.getElementById('jobReportReason').value,
            details: document.getElementById('jobReportDetails').value.trim()
          });
        if (error) throw error;
        closeJobReportModal();
        showToast('ส่งรายงานให้แอดมินตรวจสอบแล้ว ขอบคุณที่ช่วยดูแลชุมชน', 'success');
        if (state.isAdmin) void loadAdminReports();
      } catch (err) {
        console.error('Job report submission error:', err);
        showToast(err.code === '23505'
          ? 'คุณเคยรายงานประกาศนี้แล้ว'
          : 'ส่งรายงานไม่สำเร็จ กรุณาลองอีกครั้ง', err.code === '23505' ? 'warning' : 'error');
      } finally {
        submitButton.disabled = false;
      }
    }

    async function updateJobStatus(jobId) {
      if (!state.isAdmin) {
        showToast('เฉพาะแอดมินเท่านั้นที่เปลี่ยนสถานะงานได้', 'error');
        return;
      }

      const select = document.getElementById('detailStatusSelect');
      if (!select) return;
      const newStatus = select.value;

      const job = state.jobs.find(j => j.id === jobId);
      if (!job) return;

      try {
        await updateJobInSupabase(jobId, { status: newStatus });
      } catch (err) {
        console.error('Supabase job status update error:', err);
        openJobDetail(jobId);
        showToast('อัปเดตสถานะไม่สำเร็จ กรุณาลองอีกครั้ง', 'error');
        return;
      }
      job.status = newStatus;
      try {
        state.jobs = await loadJobsFromSupabase();
      } catch (err) {
        console.error('Admin job status refresh error:', err);
        showToast('เปลี่ยนสถานะแล้ว แต่โหลดสถานะล่าสุดไม่สำเร็จ กรุณารีเฟรชหน้า', 'warning');
      }
      await Promise.all([loadJobApplications(), loadOwnerNotifications()]);
      renderJobsList();
      if (state.isAdmin) {
        renderAdminPanel();
        renderMyJobsPanel();
      }
      openJobDetail(jobId);
      showToast(`อัปเดตสถานะเป็น "${getJobStatusLabel(newStatus)}" แล้ว`, 'success');
    }

    async function handleAddReview(event, jobId) {
      event.preventDefault();
      const job = state.jobs.find(j => j.id === jobId);
      if (!job) return;

      const reviewer = document.getElementById('reviewName').value.trim();
      const rating = Number(document.getElementById('reviewRating').value);
      const comment = document.getElementById('reviewComment').value.trim();

      if (!reviewer || !comment) return;

      job.reviews = job.reviews || [];
      const review = {
        id: 'rev-' + Date.now(),
        reviewer,
        rating,
        comment
      };

      try {
        await insertReviewToSupabase(jobId, review);
      } catch (err) {
        console.error('Supabase review insert error:', err);
        showToast('บันทึกรีวิวไม่สำเร็จ กรุณาลองอีกครั้ง', 'error');
        return;
      }
      job.reviews.unshift(review);
      renderJobsList();
      openJobDetail(jobId);
      showToast('บันทึกรีวิวเรียบร้อยแล้ว ขอบคุณครับ', 'success');
    }

    // =========================================================================
    // 10. ระบบอนุมัติโพสต์สำหรับแอดมิน
    // =========================================================================
    function toggleAdminPanel() {
      if (state.isAdmin) {
        navigateToPage(state.currentPage === 'admin' ? 'jobs' : 'admin');
      } else {
        openAdminLoginModal();
      }
    }

    function openAdminLoginModal() {
      document.getElementById('adminLoginView').classList.remove('hidden');
      document.getElementById('adminPasswordRecoveryView').classList.add('hidden');
      document.getElementById('adminLoginEmail').value = ADMIN_EMAIL;
      document.getElementById('adminLoginPassword').value = '';
      document.getElementById('adminAuthModal').classList.remove('hidden');
      setTimeout(() => document.getElementById('adminLoginEmail').focus(), 50);
    }

    function closeAdminAuthModal() {
      document.getElementById('adminAuthModal').classList.add('hidden');
    }

    async function handleAdminLoginSubmit(event) {
      event.preventDefault();
      const email = document.getElementById('adminLoginEmail').value.trim().toLowerCase();
      const password = document.getElementById('adminLoginPassword').value;
      if (email !== ADMIN_EMAIL) {
        showToast('อีเมลนี้ไม่ได้รับสิทธิ์แอดมิน', 'error');
        return;
      }

      try {
        const { data, error } = await initializeSupabase().auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (!isAdminUser(data.user)) {
          showToast('บัญชีนี้ไม่มีสิทธิ์แอดมิน', 'error');
          return;
        }

        state.user = data.user;
        state.isAdmin = true;
        renderAuthArea();
        closeAdminAuthModal();
        navigateToPage('admin');
        showToast('เข้าสู่ระบบแอดมินสำเร็จ', 'success');
      } catch (err) {
        console.error('Admin sign-in error:', err);
        showToast('เข้าสู่ระบบแอดมินไม่สำเร็จ ตรวจสอบอีเมลและรหัสผ่านแล้วลองอีกครั้ง', 'error');
      }
    }

    async function sendAdminPasswordReset() {
      const email = document.getElementById('adminLoginEmail').value.trim().toLowerCase();
      if (email !== ADMIN_EMAIL) {
        showToast('กรุณาใช้อีเมลแอดมินที่กำหนดเพื่อขอรีเซ็ตรหัสผ่าน', 'error');
        return;
      }

      try {
        const { error } = await initializeSupabase().auth.resetPasswordForEmail(email, {
          redirectTo: new URL('./', window.location.href).href
        });
        if (error) throw error;
        showToast('ส่งลิงก์รีเซ็ตรหัสผ่านไปยังอีเมลแอดมินแล้ว', 'success');
      } catch (err) {
        console.error('Admin password reset request error:', err);
        showToast('ส่งลิงก์รีเซ็ตรหัสผ่านไม่สำเร็จ กรุณาตรวจการตั้งค่าอีเมลใน Supabase', 'error');
      }
    }

    function openAdminPasswordRecoveryView() {
      document.getElementById('adminLoginView').classList.add('hidden');
      document.getElementById('adminPasswordRecoveryView').classList.remove('hidden');
      document.getElementById('adminAuthModal').classList.remove('hidden');
      setTimeout(() => document.getElementById('adminNewPassword').focus(), 50);
    }

    async function handleAdminPasswordUpdate(event) {
      event.preventDefault();
      const password = document.getElementById('adminNewPassword').value;
      const confirmation = document.getElementById('adminConfirmPassword').value;
      if (password !== confirmation) {
        showToast('รหัสผ่านใหม่ทั้งสองช่องไม่ตรงกัน', 'error');
        return;
      }

      try {
        const { error } = await initializeSupabase().auth.updateUser({ password });
        if (error) throw error;
        document.getElementById('adminPasswordUpdateForm').reset();
        closeAdminAuthModal();
        showToast('ตั้งรหัสผ่านใหม่สำเร็จ เข้าสู่ระบบแอดมินได้แล้ว', 'success');
      } catch (err) {
        console.error('Admin password update error:', err);
        showToast('เปลี่ยนรหัสผ่านไม่สำเร็จ กรุณาลองลิงก์รีเซ็ตอีกครั้ง', 'error');
      }
    }

    async function logoutAdmin() {
      await logoutUser();
    }

    function renderAdminPanel() {
      const pendingJobs = state.jobs.filter(j => !j.approved);
      document.getElementById('adminPendingCount').textContent = pendingJobs.length;
      document.getElementById('adminAllCount').textContent = state.jobs.length;
      updatePendingBadge();

      const pendingContainer = document.getElementById('adminPendingList');
      if (pendingJobs.length === 0) {
        pendingContainer.innerHTML = `
          <div class="col-span-full bg-white rounded-xl border border-amber-200 p-4 text-xs sm:text-sm text-amber-900">
            ไม่มีประกาศรออนุมัติในขณะนี้
          </div>
        `;
      } else {
        pendingContainer.innerHTML = pendingJobs.map(job => {
          const cat = getCategoryById(job.categoryId);
          return `
            <div class="bg-white rounded-xl border border-amber-300 p-4 shadow-2xs flex flex-col justify-between gap-3">
              <div class="space-y-1.5">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-bold text-amber-800">${cat.icon} ${escapeHTML(cat.shortName)} • ${escapeHTML(job.subCategory)}</span>
                  <span class="text-slate-500">อ.${escapeHTML(job.district)}</span>
                </div>
                <h4 class="text-sm font-bold text-slate-900">${escapeHTML(job.title)}</h4>
                <span class="inline-flex rounded-full px-2 py-0.5 text-[11px] font-bold ${job.moderationStatus === 'changes_requested' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'}">
                  ${job.moderationStatus === 'changes_requested' ? 'รอผู้ลงประกาศแก้ไข' : 'รอตรวจสอบ'}
                </span>
                ${job.moderationNote ? `<p class="rounded-lg bg-rose-50 p-2 text-xs text-rose-800">${escapeHTML(job.moderationNote)}</p>` : ''}
                <p class="text-xs text-slate-600 line-clamp-2">${escapeHTML(job.description)}</p>
                <div class="text-xs text-slate-700 pt-1">
                  <span class="font-semibold">ค่าตอบแทน:</span> ${escapeHTML(getPayAmountSummary(job))} •
                  <span class="font-semibold">ผู้ลง:</span> ${escapeHTML(job.authorName)}
                </div>
              </div>
              <div class="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button type="button" onclick="requestJobChanges('${escapeHTML(job.id)}')" class="px-3 py-1.5 rounded-lg border border-amber-300 text-amber-800 hover:bg-amber-50 text-xs font-semibold">
                  ขอให้แก้ไข
                </button>
                <button type="button" onclick="deleteJobByAdmin('${escapeHTML(job.id)}')" class="px-3 py-1.5 rounded-lg border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold">
                  ลบ/ปฏิเสธ
                </button>
                <button type="button" onclick="approveJobByAdmin('${escapeHTML(job.id)}')" class="px-3.5 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold">
                  อนุมัติโพสต์
                </button>
              </div>
            </div>
          `;
        }).join('');
      }

      const allContainer = document.getElementById('adminAllList');
      allContainer.innerHTML = state.jobs.map(job => {
        const cat = getCategoryById(job.categoryId);
        return `
          <div class="p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${
                  job.approved ? 'bg-emerald-100 text-emerald-800'
                    : job.moderationStatus === 'changes_requested' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                }">${job.approved ? 'เผยแพร่แล้ว' : job.moderationStatus === 'changes_requested' ? 'รอแก้ไข' : 'รออนุมัติ'}</span>
                <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold border ${getStatusBadgeClass(job.status)}">${escapeHTML(getJobStatusLabel(job.status))}</span>
                <span class="font-bold text-slate-900 truncate">${escapeHTML(job.title)}</span>
              </div>
              <div class="text-xs text-slate-500 mt-0.5">
                ${cat.icon} ${escapeHTML(cat.shortName)} (${escapeHTML(job.subCategory)}) • อ.${escapeHTML(job.district)} • ${escapeHTML(getPayAmountSummary(job))} • โดย ${escapeHTML(job.authorName)}
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              ${!job.approved ? `
                <button type="button" onclick="approveJobByAdmin('${job.id}')" class="px-2.5 py-1 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold">อนุมัติ</button>
              ` : ''}
              <button type="button" onclick="openJobDetail('${job.id}')" class="px-2.5 py-1 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-medium">ดู</button>
              <button type="button" onclick="deleteJobByAdmin('${job.id}')" class="px-2.5 py-1 rounded-lg border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-medium">ลบ</button>
            </div>
          </div>
        `;
      }).join('');
      renderAdminReports();
    }

    async function approveJobByAdmin(jobId) {
      if (!state.isAdmin) {
        showToast('เฉพาะแอดมินเท่านั้นที่อนุมัติประกาศได้', 'error');
        return;
      }

      const job = state.jobs.find(j => j.id === jobId);
      if (!job) return;
      let updatedJob;
      try {
        updatedJob = await updateJobInSupabase(jobId, {
          approved: true,
          moderation_status: 'approved',
          moderation_note: ''
        });
      } catch (err) {
        console.error('Supabase job approval error:', err);
        renderAdminPanel();
        showToast('อนุมัติประกาศไม่สำเร็จ กรุณาลองอีกครั้ง', 'error');
        return;
      }
      job.approved = true;
      job.approvedAt = updatedJob.approved_at || null;
      job.moderationStatus = 'approved';
      job.moderationNote = '';
      updatePendingBadge();
      renderCategoryTabs();
      renderJobsList();
      renderAdminPanel();
      renderMyJobsPanel();
      void loadOwnerNotifications();
      showToast(`อนุมัติประกาศ "${job.title}" แล้ว`, 'success');
    }

    async function requestJobChanges(jobId) {
      if (!state.isAdmin) {
        showToast('เฉพาะแอดมินเท่านั้นที่ขอแก้ไขประกาศได้', 'error');
        return;
      }

      const job = state.jobs.find(item => item.id === jobId);
      if (!job) return;
      const note = window.prompt('ระบุสิ่งที่ผู้ลงประกาศควรแก้ไข');
      if (note === null) return;
      if (!note.trim()) {
        showToast('กรุณาระบุรายละเอียดที่ควรแก้ไข', 'warning');
        return;
      }

      try {
        await updateJobInSupabase(jobId, {
          approved: false,
          moderation_status: 'changes_requested',
          moderation_note: note.trim()
        });
      } catch (err) {
        console.error('Supabase job changes request error:', err);
        showToast('ส่งคำขอแก้ไขไม่สำเร็จ กรุณาลองอีกครั้ง', 'error');
        return;
      }

      job.approved = false;
      job.approvedAt = null;
      job.moderationStatus = 'changes_requested';
      job.moderationNote = note.trim();
      renderAdminPanel();
      renderMyJobsPanel();
      void loadOwnerNotifications();
      showToast(`ส่งคำขอแก้ไขให้ "${job.title}" แล้ว`, 'success');
    }

    async function resolveJobReport(reportId) {
      if (!state.isAdmin) {
        showToast('เฉพาะแอดมินเท่านั้นที่จัดการรายงานได้', 'error');
        return;
      }
      try {
        const { error } = await initializeSupabase()
          .from('job_reports')
          .update({ status: 'resolved' })
          .eq('id', reportId);
        if (error) throw error;
        state.reports = state.reports.filter(report => report.id !== reportId);
        renderAdminReports();
        showToast('ปิดรายงานแล้ว', 'success');
      } catch (err) {
        console.error('Job report resolution error:', err);
        showToast('ปิดรายงานไม่สำเร็จ กรุณาลองอีกครั้ง', 'error');
      }
    }

    async function deleteJobByAdmin(jobId) {
      if (!state.isAdmin) {
        showToast('เฉพาะแอดมินเท่านั้นที่ลบประกาศได้', 'error');
        return;
      }

      const idx = state.jobs.findIndex(j => j.id === jobId);
      if (idx === -1) return;
      const removedTitle = state.jobs[idx].title;
      try {
        await deleteJobFromSupabase(jobId);
      } catch (err) {
        console.error('Supabase delete error:', err);
        showToast('ลบประกาศจาก Supabase ไม่สำเร็จ กรุณาลองอีกครั้ง', 'error');
        return;
      }
      let photoCleanupFailed = false;
      try {
        await removeSitePhotos(state.jobs[idx].sitePhotos || []);
      } catch (err) {
        console.error('Admin deleted job photo cleanup error:', err);
        photoCleanupFailed = true;
      }
      state.jobs.splice(idx, 1);
      updatePendingBadge();
      renderCategoryTabs();
      renderJobsList();
      renderAdminPanel();
      renderMyJobsPanel();
      void loadAdminReports();
      showToast(photoCleanupFailed
        ? `ลบประกาศ "${removedTitle}" แล้ว แต่ลบไฟล์รูปบางรูปไม่สำเร็จ`
        : `ลบประกาศ "${removedTitle}" แล้ว`, photoCleanupFailed ? 'warning' : 'success');
    }

    // =========================================================================
    // 11. เริ่มต้นแอปพลิเคชันเมื่อโหลดหน้าเว็บ
    // =========================================================================
    document.addEventListener('DOMContentLoaded', async () => {
      renderUsageModeNavigation('');
      const jobFilters = document.getElementById('jobFilters');
      const workerJobFilters = document.getElementById('workerJobFilters');
      const quickKeywords = document.getElementById('quickKeywords');
      const payTypeDropdown = document.getElementById('payTypeDropdown');
      const workerPayTypeDropdown = document.getElementById('workerPayTypeDropdown');
      const syncJobFilterDisclosure = () => {
        const mobileMode = window.matchMedia('(max-width: 600px)').matches;
        const modeKey = String(mobileMode);
        if (jobFilters && jobFilters.dataset.mobileMode !== modeKey) {
          jobFilters.open = !mobileMode;
          jobFilters.dataset.mobileMode = modeKey;
        }
        if (workerJobFilters && workerJobFilters.dataset.mobileMode !== modeKey) {
          workerJobFilters.open = !mobileMode;
          workerJobFilters.dataset.mobileMode = modeKey;
        }
        if (quickKeywords && quickKeywords.dataset.mobileMode !== modeKey) {
          quickKeywords.open = !mobileMode;
          quickKeywords.dataset.mobileMode = modeKey;
        }
      };
      if (payTypeDropdown || workerPayTypeDropdown) {
        document.addEventListener('click', event => {
          if (!(event.target instanceof Node)) return;
          if (payTypeDropdown && !payTypeDropdown.contains(event.target)) {
            payTypeDropdown.open = false;
          }
          if (workerPayTypeDropdown && !workerPayTypeDropdown.contains(event.target)) {
            workerPayTypeDropdown.open = false;
          }
        });
      }
      syncJobFilterDisclosure();
      window.addEventListener('resize', syncJobFilterDisclosure);
      document.addEventListener('click', event => {
        const photoButton = event.target.closest('[data-photo-url]');
        if (photoButton) {
          openPhotoViewer(photoButton.dataset.photoUrl, photoButton.dataset.photoAlt || 'ภาพหน้างาน');
          return;
        }
        if (event.target.id === 'photoViewer') closePhotoViewer();
      });
      document.getElementById('closePhotoViewer').addEventListener('click', closePhotoViewer);
      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !document.getElementById('photoViewer').classList.contains('hidden')) {
          closePhotoViewer();
        }
        if (event.key === 'Escape' && !document.getElementById('workerProfileModal').classList.contains('hidden')) {
          closeWorkerProfileModal();
        }
        if (event.key === 'Escape' && !document.getElementById('facebookLoginIntentModal').classList.contains('hidden')) {
          closeFacebookLoginIntentModal();
        }
      });
      document.getElementById('workerProfileModal').addEventListener('click', event => {
        if (event.target.id === 'workerProfileModal') closeWorkerProfileModal();
      });
      document.getElementById('facebookLoginIntentModal').addEventListener('click', event => {
        if (event.target.id === 'facebookLoginIntentModal') closeFacebookLoginIntentModal();
      });

      document.querySelectorAll('input[name="postPayType"]').forEach(input => {
        input.addEventListener('change', handlePayTypeChange);
      });
      renderPostPayRateInputs();
      document.getElementById('postSitePhotos').addEventListener('change', handleSitePhotoSelection);
      document.getElementById('postSitePhotoCamera').addEventListener('change', handleSitePhotoSelection);
      document.getElementById('postSitePhotoPreview').addEventListener('click', event => {
        const button = event.target.closest('button[data-photo-kind]');
        if (!button) return;
        const index = Number(button.dataset.photoIndex);
        if (button.dataset.photoKind === 'pending') {
          state.pendingSitePhotos.splice(index, 1);
        } else if (button.dataset.photoKind === 'existing') {
          const editingJob = state.jobs.find(job => job.id === state.editingJobId);
          const path = editingJob?.sitePhotos?.[index];
          if (path) state.removedSitePhotos.add(path);
        }
        renderSitePhotoPreviews();
      });
      await loadAuthState();
      await loadState();
      await loadOwnerNotifications();
      await loadJobApplications();
      updatePendingBadge();
      renderCategoryTabs();
      populateSubCategoryFilter();
      const pendingWorkerProfile = sessionStorage.getItem('pendingWorkerProfile') === 'true';
      if (state.user && pendingWorkerProfile) {
        sessionStorage.removeItem('pendingWorkerProfile');
        sessionStorage.setItem('communityUsageMode', 'employer');
        renderUsageModeNavigation('employer');
        navigateToPage('workers');
        await openWorkerProfileModal();
      }
      const pendingPostModal = sessionStorage.getItem('pendingPostModal');
      sessionStorage.removeItem('pendingPostModal');
      if (state.user && pendingPostModal) {
        sessionStorage.setItem('communityUsageMode', 'employer');
        renderUsageModeNavigation('employer');
        navigateToPage('workers');
        openPostModal(pendingPostModal === 'new' ? null : pendingPostModal);
      } else if (state.user && !pendingWorkerProfile) {
        const savedUsageMode = sessionStorage.getItem('communityUsageMode');
        if (savedUsageMode === 'seeker' || savedUsageMode === 'employer') {
          renderUsageModeNavigation(savedUsageMode);
          navigateToPage(savedUsageMode === 'employer' ? 'workers' : 'jobs');
        } else {
          openUsageModeChooser();
        }
      } else if (!state.user) {
        sessionStorage.removeItem('pendingWorkerProfile');
        sessionStorage.removeItem('pendingPostModal');
        sessionStorage.removeItem('communityUsageMode');
        openFacebookLoginRequiredModal();
      }
      updateJobFilterSummary();
      renderJobsList();

      const pendingContactJobId = sessionStorage.getItem('pendingContactJobId');
      sessionStorage.removeItem('pendingContactJobId');
      if (state.user && pendingContactJobId) {
        const job = state.jobs.find(item => item.id === pendingContactJobId && item.approved);
        if (job) openJobDetail(job.id);
      }

      if (state.isAdmin) {
        renderAdminPanel();
      }

      window.setInterval(() => {
        if (state.user && !document.hidden) {
          void loadOwnerNotifications();
          if (state.currentPage === 'my-jobs') void loadJobApplications();
        }
      }, 60000);
    });
