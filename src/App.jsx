import React, { useState, useEffect } from 'react';
import alamMayangImg from './assets/alam-mayang.jpg';

// Gambar kolase untuk section Konservasi Alam
import collageImg1 from './assets/alam-1.jpg';
import collageImg2 from './assets/alam-2.jpg';
import collageImg3 from './assets/alam-3.jpg';
import collageImg4 from './assets/alam-4.jpg';

// TRANSLATIONS DATA FOR ALAM MAYANG PEKANBARU
const TRANSLATIONS = {
  id: {
    nav: {
      menuTitle: 'Menu Navigasi',
      home: 'Beranda',
      services: 'Wahana & Tiket',
      workflow: 'Cara Berkunjung',
      calculator: 'Kalkulator Tiket',
      tracking: 'Cek Tiket',
      dashboard: 'Member Wisata',
      faq: 'FAQ & Bantuan',
      testimonials: 'Ulasan Pengunjung',
      booking: 'Reservasi Tiket',
    },
    hero: {
      badge: 'Destinasi Wisata Alam & Keluarga Terpadu',
      title: 'Serunya Liburan Santai di Alam Mayang Pekanbaru',
      desc: 'Taman rekreasi favorit keluarga di Pekanbaru. Pas banget buat tempat kumpul, mancing di danau, main outbond, atau sekadar jalan-jalan menikmati udara segar.',
      btnConsult: 'Tanya via WhatsApp',
      btnServices: 'Lihat Wahana',
    },
    marquee: [
      'danau pemancingan luas & asri',
      'wahana outbond & flying fox',
      'spot foto instagramable',
      'danau pemancingan luas & asri',
      'wahana outbond & flying fox',
      'spot foto instagramable'
    ],
    workflowSection: {
      badge: 'Panduan Berkunjung',
      title: '4 Langkah Mudah Main ke Sini',
      desc: 'Nggak perlu ribet, ikuti langkah simpel ini buat pesan tiket dan nikmati liburan kamu bareng keluarga.',
      step1: { num: '01', title: 'Pilih Wahana & Tiket', desc: 'Tentukan mau masuk aja atau sekalian coba wahana seru.' },
      step2: { num: '02', title: 'Reservasi Online', desc: 'Isi form pemesanan atau langsung chat admin WhatsApp kami.' },
      step3: { num: '03', title: 'Pembayaran & E-Ticket', desc: 'Lakukan pembayaran dan e-ticket bakal langsung dikirim.' },
      step4: { num: '04', title: 'Nikmati Liburan', desc: 'Tunjukkan e-ticket di pintu masuk dan siap seru-seruan!' }
    },
    services: {
      badge: 'Daftar Wahana & Harga',
      title: 'Tiket & Aktivitas Favorit',
      desc: 'Pilihan paket terjangkau buat liburan seru bareng keluarga, teman, atau acara rombongan.',
      btnSelect: 'Pilih Tiket Ini',
      starter: {
        name: 'Tiket Masuk Reguler',
        price: 'Rp 20.000 / orang',
        features: ['Akses Bebas Area Taman', 'Spot Foto Selfie Alam', 'Fasilitas Toilet & Musholla', 'Area Kumpul Keluarga', 'Suasana Rindang & Sejuk']
      },
      business: {
        name: 'Paket Outbond & Flying Fox',
        price: 'Rp 45.000 / orang',
        popular: 'Paling Diminati',
        features: ['Tiket Masuk Utama', '1x Main Flying Fox', 'Akses Jembatan Gantung', 'Area Outbond Team Building', 'Pemandu Keselamatan']
      },
      professional: {
        name: 'Sewa Lapak Pancing & Perahu',
        price: 'Mulai Rp 35.000',
        features: ['Sewa Perahu Bebek / Angsa', 'Akses Pemancingan Harian', 'Sewa Tikar & Gazebo Santai', 'Pemandangan Danau Tenang', 'Cocok Buat Santai & Hobi']
      }
    },
    calculator: {
      badge: 'Kalkulator Wisata',
      headingBadge: 'Wahana & Kalkulator',
      headingTitle: 'Hitung Biaya Rekreasi & Promo',
      headingSub: 'Gunakan kalkulator estimasi tiket masuk serta nikmati penawaran paket rombongan terbaik.',
      title: 'Hitung Biaya Tiket',
      desc: 'Bisa cek estimasi biaya rekreasi kamu dulu sebelum berangkat ke lokasi.',
      typeLabel: 'Jenis Tiket / Paket',
      weightLabel: 'Jumlah Pengunjung',
      peopleUnit: 'Orang',
      speedLabel: 'Hari Kunjungan',
      deliveryLabel: 'Tambahan Sewa Gazebo',
      deliveryYes: 'Ya (+Rp 30.000)',
      deliveryNo: 'Tidak (Tanpa Gazebo)',
      resultTitle: 'Estimasi Total Biaya',
      btnOrderNow: 'Pesan Tiket Sekarang',
      options: {
        regular: 'Tiket Masuk Reguler (Rp 20.000/org)',
        outbond: 'Paket Outbond & Flying Fox (Rp 45.000/org)',
        fishing: 'Sewa Lapak Pancing & Perahu (Rp 35.000/org)',
        group: 'Tiket Rombongan (Min 20 Org) (Rp 15.000/org)',
        weekday: 'Hari Biasa (Senin - Jumat)',
        weekend: 'Akhir Pekan / Libur Nasional'
      }
    },
    tracking: {
      badge: 'Cek E-Ticket',
      title: 'Cek Status E-Ticket',
      desc: 'Ketik kode booking atau nomor WhatsApp kamu buat lihat status pemesanan tiket.',
      placeholder: 'Contoh: AM-8821 atau 081234567890',
      btnCheck: 'Cek Status Tiket',
      checkingText: 'Mengecek...',
      resultHeader: 'Detail Status E-Ticket',
      statusLabel: 'STATUS E-TICKET:',
      currentBadge: 'Status Saat Ini',
      sampleService: 'Tiket Wisata Alam Mayang',
      stepsList: [
        'Formulir Diterima',
        'Menunggu Konfirmasi Admin',
        'Pembayaran Terverifikasi',
        'E-Ticket Aktif & Terbit',
        'Siap Digunakan di Pintu Masuk',
        'Kunjungan Selesai & Selamat Berlibur'
      ]
    },
    dashboard: {
      badge: 'Fitur Khusus Member',
      title: 'Area Member Wisata',
      desc: 'Pantau riwayat kunjungan, kumpulkan poin reward, dan klaim voucher diskon khusus member.',
      loginTitle: 'Masuk Member Wisata',
      loginSub: 'Ketik nomor HP / WhatsApp Anda (contoh: 081234567890)',
      loginBtn: 'Masuk Member',
      connectedHp: 'Nomor HP Terhubung:',
      changeHp: 'Ganti Nomor',
      visitCountTitle: 'Total Kunjungan',
      visitCountVal: '5 Kali Kunjungan',
      visitCountSub: 'Total rekreasi keluarga',
      pointsTitle: 'Poin Wisata',
      pointsVal: '420 Poin',
      pointsSub: 'Dapat ditukar tiket gratis',
      activeTicketTitle: 'Tiket Aktif',
      activeTicketVal: 'AM-8821 (Tiket Terbit)',
      activeTicketSub: 'Jadwal: Minggu, 09:00 WIB',
      historyTitle: 'Riwayat Kunjungan',
      historyTableCode: 'Kode Booking',
      historyTableService: 'Paket Wisata',
      historyTableTotal: 'Total',
      historyTableStatus: 'Status',
      statusDone: 'Selesai',
      statusProcess: 'Aktif',
      availableVouchers: 'Voucher Wahana',
      voucherItem1: 'Diskon 50% Tiket Masuk Anak (Weekend)',
      voucherItem1Sub: 'Berlaku hingga akhir bulan ini',
      voucherItem2: 'Gratis 1x Sewa Perahu Angsa Danau',
      voucherItem2Sub: 'Klaim khusus kunjungan weekend',
      voucherItem3: 'Cashback Rp 15.000 Kuliner Area Taman',
      voucherItem3Sub: 'Gunakan di tenant kuliner Alam Mayang'
    },
    eco: {
      badge: 'Wisata Berkelanjutan',
      title: 'Jaga Alam Tetap Asri',
      desc: 'Alam Mayang selalu berkomitmen merawat ribuan pohon lindung, menjaga kebersihan danau, dan mengurangi sampah plastik.',
      machineTitle: 'Kawasan Hijau Rindang',
      machineDesc: 'Ribuan pohon besar bikin udara sekitar tetap sejuk dan jadi tempat tinggal alami flora & fauna.',
      detergentTitle: 'Danau Bersih & Merawat Ekosistem',
      detergentDesc: 'Air danau pemancingan dikelola dengan baik supaya tetap alami dan bebas dari limbah.',
      plasticTitle: 'Kurangi Sampah Plastik',
      plasticDesc: 'Kami menyediakan tempat sampah terpilah di berbagai titik agar kawasan tetap bersih.',
      reusableTitle: 'Area Piknik Nyaman',
      reusableDesc: 'Tersedia tempat sewa tikar dan gazebo kayu tradisional buat tempat kumpul keluarga.'
    },
    perfume: {
      badge: 'Kenyamanan Fasilitas',
      title: 'Pilihan Zona Wisata',
      desc: 'Kamu bisa pilih mau santai di tepi danau, main di area outbond anak, atau jalan-jalan ke taman bunga.',
      selectLabel: 'Pilih Zona Tujuan Utama Kamu',
      options: ['Zona Danau & Pemancingan', 'Zona Outbond & Flying Fox', 'Zona Taman Bunga & Selfie', 'Zona Kuliner & Panggung Seni']
    },
    promo: {
      badge: 'Promo Spesial',
      title: 'Diskon Rombongan & Acara',
      desc: 'Ada harga khusus buat acara sekolah, gathering kantor, reuni keluarga, atau rombongan besar.',
      loyaltyTitle: 'Kumpulkan Poin Tiap Kunjungan',
      loyaltyDesc: 'Tiap beli tiket kamu bakal dapat poin yang nantinya bisa ditukar tiket gratis atau suvenir.',
      membershipTitle: 'Paket Rombongan & Gathering',
      membershipDesc: 'Diskon spesial dan fasilitas sound system gratis buat rombongan minimal 30 orang.',
      promoTitle: 'Hiburan Akhir Pekan',
      promoDesc: 'Nikmati panggung musik dan hiburan rakyat gratis setiap hari Minggu dan hari libur.'
    },
    testimonials: {
      badge: 'Ulasan Pengunjung',
      title: 'Cerita Seru Pengunjung Kami',
      desc: 'Senang banget bisa jadi tempat pilihan keluarga buat lepas penat dan ngumpul bareng.',
      item1: { text: 'Tempat rekreasi langganan dari dulu di Pekanbaru. Masih tetap asri dan sejuk. Anak-anak seneng banget naik perahu bebek di danau!', name: 'Rian Hidayat', role: 'Warga Pekanbaru', category: 'Wisata Keluarga' },
      item2: { text: 'Acara gathering kantor kemarin sukses banget main outbond di sini. Tempatnya luas, adem banyak pohon gede.', name: 'Dewi Lestari', role: 'HRD Perusahaan', category: 'Outbond & Gathering' },
      item3: { text: 'Banyak spot foto baru yang keren. Harga tiket masuknya juga terjangkau banget buat liburan seharian.', name: 'Ahmad Fauzi', role: 'Mahasiswa', category: 'Spot Selfie Alam' }
    },
    faq: {
      badge: 'FAQ & Pertanyaan Umum',
      title: 'Hal yang Sering Ditanyakan',
      desc: 'Informasi lengkap seputar jam operasional, fasilitas, dan tiket Alam Mayang Pekanbaru.',
      items: [
        { q: 'Berapa jam operasional Taman Rekreasi Alam Mayang?', a: 'Alam Mayang buka setiap hari mulai pukul 07.00 - 18.00 WIB, termasuk pada akhir pekan dan hari libur nasional.' },
        { q: 'Apakah boleh membawa makanan & minuman dari luar?', a: 'Boleh! Pengunjung diperbolehkan membawa makanan dari luar untuk piknik bersama keluarga di area gazebo atau taman.' },
        { q: 'Bagaimana cara booking untuk rombongan / acara gathering?', a: 'Untuk reservasi rombongan (minimal 20 orang), Anda dapat mengisi formulir reservasi online di website ini atau langsung menghubungi WhatsApp admin kami untuk promo paket.' },
        { q: 'Fasilitas umum apa saja yang tersedia di dalam area wisata?', a: 'Tersedia musholla luas, toilet umum bersih, tempat parkir kendaraan yang luas, gazebo kayu, tempat sewa tikar, dan area kuliner.' }
      ]
    },
    chatbot: {
      header: 'Asisten Alam Mayang',
      subHeader: 'Siap membantu pertanyaan Anda secara otomatis',
      welcome: 'Halo! Saya asisten virtual Alam Mayang. Silahkan tanyakan jam operasional, tiket, lokasi, atau makanan dari luar.',
      placeholder: 'Ketik pertanyaan (misal: jam berapa buka?)...',
      sendBtn: 'Kirim',
      responses: {
        jam: 'Taman Rekreasi Alam Mayang buka setiap hari mulai pukul 07.00 s/d 18.00 WIB (termasuk tanggal merah dan libur nasional).',
        tiket: 'Harga tiket masuk reguler mulai Rp 20.000/orang, Paket Outbond & Flying Fox Rp 45.000/orang, dan Sewa Perahu/Pemancingan mulai Rp 35.000.',
        makanan: 'Ya, boleh! Anda diperbolehkan membawa makanan dan minuman dari luar untuk piknik di taman atau gazebo.',
        lokasi: 'Taman Rekreasi Alam Mayang berlokasi di Jl. Imam Munandar (Harapan Raya), Pekanbaru, Riau.',
        rombongan: 'Untuk acara rombongan/gathering (min 20 orang) ada diskon spesial! Silahkan isi form booking di bawah atau hubungi WhatsApp kami.',
        default: 'Maaf, saya kurang memahami pertanyaan Anda. Silahkan tanyakan seputar "jam buka", "harga tiket", "lokasi", "makanan luar", atau hubungi CS via WhatsApp.'
      }
    },
    booking: {
      badge: 'Reservasi Cepat',
      title: 'Form Booking Tiket Online',
      desc: 'Isi data kunjungan kamu di bawah ini, nanti tim kami bakal bantu proses e-ticket dengan cepat.',
      fieldName: 'Nama Lengkap Pemesan',
      fieldWa: 'Nomor WhatsApp Aktif',
      fieldCategory: 'Pilihan Paket Wisata',
      fieldPackage: 'Jadwal Kunjungan (Sesi)',
      fieldDate: 'Tanggal Kunjungan',
      fieldNotes: 'Catatan Khusus / Jumlah Orang',
      btnSubmit: 'Kirim Reservasi via WhatsApp',
      optionsCategory: ['Tiket Masuk Reguler', 'Paket Outbond & Flying Fox', 'Sewa Lapak Pancing & Perahu', 'Tiket Rombongan (Min 20 Org)', 'Lainnya'],
      optionsPackage: ['Reguler (Hari Biasa)', 'Akhir Pekan / Libur Nasional']
    },
    socialMedia: {
      badge: 'Galeri & Media Sosial',
      title: 'Instagram @alammayangpekanbaru',
      desc: 'Lihat serunya momen para pengunjung, acara musik weekend, dan suasana asri lewat Instagram kami.',
      followBtn: 'Ikuti @alammayangpekanbaru',
      viewPost: 'Lihat postingan ini di Instagram'
    },
    mobileBar: {
      book: 'Pesan Tiket Online',
      wa: 'WA Admin'
    },
    footer: {
      desc: 'Taman Rekreasi Alam & Keluarga Favorit di Pekanbaru, Riau.',
      address: 'Taman Rekreasi Alam Mayang - Jl. Imam Munandar, Pekanbaru',
      rights: '© 2026 Taman Rekreasi Alam Mayang. All rights reserved.'
    }
  },
  en: {
    nav: {
      menuTitle: 'Navigation Menu',
      home: 'Home',
      services: 'Attractions & Tickets',
      workflow: 'How to Visit',
      calculator: 'Ticket Calculator',
      tracking: 'Check Ticket',
      dashboard: 'Visitor Member',
      faq: 'FAQ & Help',
      testimonials: 'Visitor Reviews',
      booking: 'Ticket Reservation',
    },
    hero: {
      badge: 'INTEGRATED NATURE & FAMILY RECREATION',
      title: 'Enjoy the Beauty & Fun of Alam Mayang Pekanbaru',
      desc: 'A legendary family recreation park in Pekanbaru featuring fishing lakes, outbond rides, Instagrammable photo spots, and a lush green atmosphere.',
      btnConsult: 'Ask via WhatsApp',
      btnServices: 'View Attractions',
    },
    marquee: [
      'scenic & spacious fishing lake',
      'outbond rides & flying fox',
      'instagrammable photo spots',
      'scenic & spacious fishing lake',
      'outbond rides & flying fox',
      'instagrammable photo spots'
    ],
    workflowSection: {
      badge: 'Visitor Guide',
      title: '4 Easy Steps to Visit',
      desc: 'A fast, transparent, and efficient ticket booking and visit process for your family vacation.',
      step1: { num: '01', title: 'Choose Rides & Tickets', desc: 'Determine the number of entrance tickets and preferred adventure rides.' },
      step2: { num: '02', title: 'Online Reservation', desc: 'Fill out the ticket booking form or contact our WhatsApp service.' },
      step3: { num: '03', title: 'Payment & E-Ticket', desc: 'Receive instant confirmation and your digital e-ticket.' },
      step4: { num: '04', title: 'Enjoy Your Vacation', desc: 'Present your e-ticket at the entrance and enjoy an amazing day at Alam Mayang.' }
    },
    services: {
      badge: 'Ticket Price List',
      title: 'Rides & Exciting Activities',
      desc: 'Affordable prices for a great holiday with family, friends, or corporate groups.',
      btnSelect: 'Choose This Ticket',
      starter: {
        name: 'Regular Entrance Ticket',
        price: 'Rp 20.000 / person',
        features: ['Park Area Access', 'Nature Selfie Photo Spots', 'Toilet & Prayer Facilities', 'Family Relaxing Areas', 'Lush & Cool Atmosphere']
      },
      business: {
        name: 'Outbond & Flying Fox Package',
        price: 'Rp 45.000 / person',
        popular: 'Most Popular',
        features: ['Main Entrance Ticket', '1x Flying Fox Ride', 'Suspension Bridge Access', 'Team Building Outbond Area', 'Professional Safety Guides']
      },
      professional: {
        name: 'Fishing & Boat Rental',
        price: 'From Rp 35.000',
        features: ['Duck / Swan Boat Rental', 'Daily Fishing Lake Access', 'Mat & Gazebo Rental', 'Peaceful Lake View', 'Ideal for Hobby & Relaxation']
      }
    },
    calculator: {
      badge: 'Ticket Calculator',
      headingBadge: 'Attractions & Calculator',
      headingTitle: 'Calculate Recreation Cost & Promos',
      headingSub: 'Use the instant ticket cost estimator and enjoy the best group package offers.',
      title: 'Ticket Cost Estimator',
      desc: 'Calculate your estimated recreation cost instantly before heading to the location.',
      typeLabel: 'Ticket / Package Type',
      weightLabel: 'Number of Visitors',
      peopleUnit: 'People',
      speedLabel: 'Visit Day',
      deliveryLabel: 'Gazebo Rental Add-on',
      deliveryYes: 'Yes (+Rp 30.000)',
      deliveryNo: 'No (Without Gazebo)',
      resultTitle: 'Estimated Total Cost',
      btnOrderNow: 'Book Tickets Now',
      options: {
        regular: 'Regular Entrance Ticket (Rp 20.000/person)',
        outbond: 'Outbond & Flying Fox Package (Rp 45.000/person)',
        fishing: 'Fishing Spot & Boat Rental (Rp 35.000/person)',
        group: 'Group Ticket (Min 20 People) (Rp 15.000/person)',
        weekday: 'Weekday (Monday - Friday)',
        weekend: 'Weekend / National Holiday'
      }
    },
    tracking: {
      badge: 'E-Ticket Check',
      title: 'Check E-Ticket Status',
      desc: 'Enter your booking code or WhatsApp number to check your recreation reservation status.',
      placeholder: 'Example: AM-8821 or 081234567890',
      btnCheck: 'Check Ticket Status',
      checkingText: 'Checking...',
      resultHeader: 'E-Ticket Status Details',
      statusLabel: 'E-TICKET STATUS:',
      currentBadge: 'Current Status',
      sampleService: 'Alam Mayang Recreation Ticket',
      stepsList: [
        'Form Received',
        'Waiting for Admin Confirmation',
        'Payment Verified',
        'E-Ticket Active & Issued',
        'Ready to Use at Entrance Gate',
        'Visit Completed & Have a Great Day'
      ]
    },
    dashboard: {
      badge: 'Visitor Special Feature',
      title: 'Visitor Member Area',
      desc: 'Member area to view visit history, total reward points, and attraction discount vouchers.',
      loginTitle: 'Visitor Member Login',
      loginSub: 'Enter your phone / WhatsApp number (e.g. 081234567890)',
      loginBtn: 'Member Login',
      connectedHp: 'Connected Phone:',
      changeHp: 'Change Number',
      visitCountTitle: 'Total Visits',
      visitCountVal: '5 Visits',
      visitCountSub: 'Total family trips',
      pointsTitle: 'Tourism Points',
      pointsVal: '420 Points',
      pointsSub: 'Redeemable for free tickets',
      activeTicketTitle: 'Active Ticket',
      activeTicketVal: 'AM-8821 (Ticket Issued)',
      activeTicketSub: 'Schedule: Sunday, 09:00 WIB',
      historyTitle: 'Visit History',
      historyTableCode: 'Booking ID',
      historyTableService: 'Tourism Package',
      historyTableTotal: 'Total',
      historyTableStatus: 'Status',
      statusDone: 'Completed',
      statusProcess: 'Active',
      availableVouchers: 'Attraction Vouchers',
      voucherItem1: '50% Off Child Entrance (Weekend)',
      voucherItem1Sub: 'Valid until the end of this month',
      voucherItem2: 'Free 1x Swan Lake Boat Ride',
      voucherItem2Sub: 'Claim on weekend visits',
      voucherItem3: 'Rp 15.000 Park Food Court Cashback',
      voucherItem3Sub: 'Use at Alam Mayang culinary tenants'
    },
    eco: {
      badge: 'Green Tourism',
      title: 'Nature Conservation',
      desc: 'Alam Mayang Recreation Park is committed to preserving thousands of shady trees, lake cleanliness, and single-use plastic reduction.',
      machineTitle: 'Lush Green Conservation Area',
      machineDesc: 'Thousands of shady trees provide fresh air and a natural habitat for various flora & fauna.',
      detergentTitle: 'Clean Lake Ecosystem',
      detergentDesc: 'Eco-friendly fishing lake management free from hazardous chemical waste.',
      plasticTitle: 'Plastic Reduction Campaign',
      plasticDesc: 'Awareness campaigns and waste management facilities available across the park.',
      reusableTitle: 'Family Picnic Area',
      reusableDesc: 'Traditional wooden gazebo and mat rental facilities for visitor convenience.'
    },
    perfume: {
      badge: 'Extra Comfort',
      title: 'Recreation Zone Options',
      desc: 'Visitors can choose favorite zones such as Main Lake Area, Kids Outbond Zone, Open Stage, or Flower Garden.',
      selectLabel: 'Choose Your Main Destination Zone',
      options: ['Lake & Fishing Zone', 'Outbond & Flying Fox Zone', 'Flower Garden & Selfie Zone', 'Culinary & Open Stage Zone']
    },
    promo: {
      badge: 'Special Promo',
      title: 'Group & Event Discounts',
      desc: 'Get special rates for school groups, company gatherings, office outings, and family reunions.',
      loyaltyTitle: 'Earn Points Every Visit',
      loyaltyDesc: 'Every ticket purchase earns points redeemable for free tickets or exclusive souvenirs.',
      membershipTitle: 'Group & Gathering Packages',
      membershipDesc: 'Special discounts and complimentary sound system facilities for group bookings of 30+ people.',
      promoTitle: 'Weekend Special Promo',
      promoDesc: 'Enjoy free live music entertainment every Sunday and national holidays.'
    },
    testimonials: {
      badge: 'Visitor Reviews',
      title: 'What Do Visitors Say About Us?',
      desc: 'Family satisfaction and smiles are the greatest pride for the Alam Mayang management team.',
      item1: { text: 'A legendary recreation spot in Pekanbaru that remains shady and cool. The kids love riding the swan boat on the lake!', name: 'Rian Hidayat', role: 'Pekanbaru Local', category: 'Family Tourism' },
      item2: { text: 'Had an amazing office gathering with outbond activities here. Complete facilities, fresh air with lots of big trees.', name: 'Dewi Lestari', role: 'Corporate HR', category: 'Outbond & Gathering' },
      item3: { text: 'Lots of new and instagrammable photo spots. The entrance ticket is also very budget-friendly for a whole day trip.', name: 'Ahmad Fauzi', role: 'College Student', category: 'Nature Selfie Spots' }
    },
    faq: {
      badge: 'FAQ & Help',
      title: 'Frequently Asked Questions',
      desc: 'Complete info about operational hours, facilities, and tickets at Alam Mayang Pekanbaru.',
      items: [
        { q: 'What are the operating hours of Alam Mayang Recreation Park?', a: 'Alam Mayang is open daily from 07:00 AM to 06:00 PM WIB, including weekends and national holidays.' },
        { q: 'Can we bring outside food and drinks?', a: 'Yes! Visitors are allowed to bring outside food and picnic with family in gazebo or park areas.' },
        { q: 'How do I make a group / gathering booking?', a: 'For group reservations (min 20 people), fill out the online reservation form on this website or chat directly with our WhatsApp admin for promo packages.' },
        { q: 'What public facilities are available inside the park?', a: 'A spacious prayer room (musholla), clean public toilets, large parking spaces, wooden gazebos, picnic mat rental, and food courts are available.' }
      ]
    },
    chatbot: {
      header: 'Alam Mayang Assistant',
      subHeader: 'Automated assistant for quick answers',
      welcome: 'Hello! I am Alam Mayang virtual assistant. Ask me about opening hours, tickets, location, or bringing outside food.',
      placeholder: 'Type a question (e.g., ticket price?)...',
      sendBtn: 'Send',
      responses: {
        jam: 'Alam Mayang Recreation Park is open daily from 07:00 AM to 06:00 PM WIB (including public holidays).',
        tiket: 'Regular entrance tickets start from Rp 20,000/person, Outbond Package at Rp 45,000/person, and Boat/Fishing starting from Rp 35,000.',
        makanan: 'Yes! Outside food and drinks are allowed for picnics in our gazebo or park areas.',
        lokasi: 'Alam Mayang is located on Jl. Imam Munandar (Harapan Raya), Pekanbaru, Riau.',
        rombongan: 'Special discounts are available for group bookings (min 20 people). Please fill out our booking form or contact us on WhatsApp.',
        default: 'I am sorry, I did not catch that. Feel free to ask about "opening hours", "ticket price", "location", or contact our WhatsApp support.'
      }
    },
    booking: {
      badge: 'Quick Reservation',
      title: 'Online Ticket Booking Form',
      desc: 'Fill in your recreation visit details below, and our team will process your e-ticket right away.',
      fieldName: 'Full Name',
      fieldWa: 'Active WhatsApp Number',
      fieldCategory: 'Tourism Package Choice',
      fieldPackage: 'Visit Schedule (Session)',
      fieldDate: 'Visit Date',
      fieldNotes: 'Special Notes / Total Visitors',
      btnSubmit: 'Submit Reservation via WhatsApp',
      optionsCategory: ['Regular Entrance Ticket', 'Outbond & Flying Fox Package', 'Fishing Spot & Boat Rental', 'Group Ticket (Min 20 People)', 'Other'],
      optionsPackage: ['Regular (Weekday)', 'Weekend / National Holiday']
    },
    socialMedia: {
      badge: 'Gallery & Social Media',
      title: 'Instagram @tamanrekreasialammayang',
      desc: 'Catch a glimpse of visitor excitement, weekend music events, and scenic views from our official Instagram.',
      followBtn: 'Follow @tamanrekreasialammayang',
      viewPost: 'View this post on Instagram'
    },
    mobileBar: {
      book: 'Book Tickets Online',
      wa: 'WA Admin'
    },
    footer: {
      desc: 'The Best Family Nature Recreation Tourism Destination in Pekanbaru, Riau.',
      address: 'Taman Rekreasi Alam Mayang - Jl. Imam Munandar, Pekanbaru',
      rights: '© 2026 Taman Rekreasi Alam Mayang. All rights reserved.'
    }
  }
};

export default function AlamMayangApp() {
  const [lang, setLang] = useState('id');
  const t = TRANSLATIONS[lang];

  const [isNavOpen, setIsNavOpen] = useState(false);

  // FAQ State
  const [activeFaq, setActiveFaq] = useState(null);

  // Chatbot State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');

  useEffect(() => {
    setChatMessages([
      { sender: 'bot', text: t.chatbot.welcome }
    ]);
  }, [lang]);

  // JAWABAN OTOMATIS BERBASIS DETEKSI KATA KUNCI FAQ
  const handleSendChatMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput.toLowerCase();
    setChatMessages(prev => [...prev, { sender: 'user', text: chatInput }]);
    setChatInput('');

    let botReply = t.chatbot.responses.default;

    if (userText.includes('jam') || userText.includes('buka') || userText.includes('tutup') || userText.includes('operasional') || userText.includes('time') || userText.includes('hour')) {
      botReply = t.chatbot.responses.jam;
    } else if (userText.includes('tiket') || userText.includes('harga') || userText.includes('biaya') || userText.includes('bayar') || userText.includes('price') || userText.includes('ticket')) {
      botReply = t.chatbot.responses.tiket;
    } else if (userText.includes('makan') || userText.includes('minum') || userText.includes('luar') || userText.includes('membawa') || userText.includes('food')) {
      botReply = t.chatbot.responses.makanan;
    } else if (userText.includes('lokasi') || userText.includes('alamat') || userText.includes('di mana') || userText.includes('dimana') || userText.includes('location')) {
      botReply = t.chatbot.responses.lokasi;
    } else if (userText.includes('rombongan') || userText.includes('acara') || userText.includes('gathering') || userText.includes('group')) {
      botReply = t.chatbot.responses.rombongan;
    }

    setTimeout(() => {
      setChatMessages(prev => [...prev, { sender: 'bot', text: botReply }]);
    }, 500);
  };

  // Kalkulator States
  const [calcType, setCalcType] = useState('regular');
  const [calcWeight, setCalcWeight] = useState(3);
  const [calcSpeed, setCalcSpeed] = useState('weekend');
  const [calcDelivery, setCalcDelivery] = useState(true);

  // Kalkulasi Harga Otomatis
  let baseRatePerPerson = 20000;
  if (calcType === 'outbond') baseRatePerPerson = 45000;
  if (calcType === 'fishing') baseRatePerPerson = 35000;
  if (calcType === 'group') baseRatePerPerson = 15000;

  let speedMultiplier = 0;
  if (calcSpeed === 'weekend') speedMultiplier = 5000;

  const deliveryCost = calcDelivery ? 30000 : 0;
  const estimatedTotal = (baseRatePerPerson + speedMultiplier) * calcWeight + deliveryCost;

  // Tracking States
  const [trackingInput, setTrackingInput] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);
  const [isTrackingLoading, setIsTrackingLoading] = useState(false);

  const handleCheckTracking = (e) => {
    e.preventDefault();
    if (!trackingInput) return;
    setIsTrackingLoading(true);
    setTrackingResult(null);
    
    setTimeout(() => {
      const randomStep = Math.floor(Math.random() * 5) + 1;
      setTrackingResult({
        code: trackingInput.toUpperCase(),
        stepIndex: randomStep,
        date: '10:30 WIB',
        service: t.tracking.sampleService
      });
      setIsTrackingLoading(false);
    }, 800);
  };

  const [loginPhoneInput, setLoginPhoneInput] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [customerPhone, setCustomerPhone] = useState('');

  const handleDashboardLogin = (e) => {
    e.preventDefault();
    if (!loginPhoneInput) return;
    setCustomerPhone(loginPhoneInput);
    setIsLoggedIn(true);
  };

  const [selectedPerfume, setSelectedPerfume] = useState(t.perfume.options[0]);

  useEffect(() => {
    setSelectedPerfume(t.perfume.options[0]);
  }, [lang]);

  const [bookingForm, setBookingForm] = useState({
    name: '',
    wa: '',
    category: '',
    packageChoice: '',
    date: '',
    notes: ''
  });

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const cat = bookingForm.category || t.booking.optionsCategory[0];
    const pkg = bookingForm.packageChoice || t.booking.optionsPackage[0];
    const msg = `Halo *Taman Rekreasi Alam Mayang*, saya ingin reservasi tiket:\n\n*Nama:* ${bookingForm.name}\n*No. WA:* ${bookingForm.wa}\n*Paket:* ${cat}\n*Jadwal:* ${pkg}\n*Zona Favorit:* ${selectedPerfume}\n*Tanggal Kunjungan:* ${bookingForm.date}\n*Catatan & Jumlah:* ${bookingForm.notes || '-'}`;
    window.open(`https://wa.me/6281378487119?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleConsultation = () => {
    const msg = `Halo *Taman Rekreasi Alam Mayang*, saya mau tanya informasi tiket masuk dan jadwal buka wahana.`;
    window.open(`https://wa.me/6281378487119?text=${encodeURIComponent(msg)}`, '_blank');
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.15 });

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <div style={styles.appContainer}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        * { 
          box-sizing: border-box; 
          font-family: 'Poppins', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        
        html, body { 
          margin: 0; 
          padding: 0; 
          width: 100%; 
          overflow-x: hidden; 
          scroll-behavior: smooth; 
          background-color: #f0fdf4; 
          color: #1e293b; 
        }

        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #f1f5f9; }
        ::-webkit-scrollbar-thumb { background: #16a34a; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #15803d; }

        select.custom-dropdown {
          appearance: none;
          -webkit-appearance: none;
          -moz-appearance: none;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2315803d' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 16px center;
          background-size: 16px;
          padding-right: 48px !important;
          background-color: #ffffff !important;
          border: 1.5px solid #cbd5e1 !important;
          color: #0f172a !important;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        select.custom-dropdown:hover {
          border-color: #16a34a !important;
          background-color: #f0fdf4 !important;
          box-shadow: 0 4px 12px rgba(22, 163, 74, 0.12);
        }

        select.custom-dropdown:focus {
          border-color: #16a34a !important;
          box-shadow: 0 0 0 4px rgba(22, 163, 74, 0.2) !important;
          background-color: #ffffff !important;
        }

        .animate-on-scroll {
          opacity: 0;
          transform: translateY(35px);
          transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .animate-on-scroll.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .delay-100 { transition-delay: 100ms; }
        .delay-200 { transition-delay: 200ms; }
        .delay-300 { transition-delay: 300ms; }

        .fade-in {
          animation: fadeIn 0.5s ease-in-out forwards;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(1deg); }
        }

        .floating-element {
          animation: floatSlow 5s ease-in-out infinite;
        }

        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(22, 163, 74, 0.4); }
          50% { box-shadow: 0 0 0 10px rgba(22, 163, 74, 0); }
        }

        .pulse-badge {
          animation: pulseGlow 2.5s infinite;
        }

        .marquee-wrapper {
          overflow: hidden;
          white-space: nowrap;
          background: linear-gradient(90deg, #dcfce7 0%, #bbf7d0 50%, #dcfce7 100%);
          border-top: 1px solid #bbf7d0;
          border-bottom: 1px solid #bbf7d0;
          padding: 14px 0;
          box-shadow: inset 0 2px 4px rgba(0,0,0,0.02);
        }

        .marquee-content {
          display: inline-block;
          animation: marquee 22s linear infinite;
        }

        .marquee-item {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin: 0 28px;
          font-size: 13px;
          font-weight: 700;
          color: #15803d;
          text-transform: lowercase;
          letter-spacing: 0.5px;
        }

        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }

        .card-interactive {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 20px;
          padding: 32px 26px;
          position: relative;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.03);
          overflow: hidden;
          z-index: 1;
        }

        .card-interactive::before {
          content: "";
          position: absolute;
          top: 0; left: 0; width: 100%; height: 4px;
          background: linear-gradient(90deg, #16a34a, #15803d);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s ease;
        }

        .card-interactive:hover {
          border-color: rgba(22, 163, 74, 0.3);
          transform: translateY(-8px);
          box-shadow: 0 20px 35px -10px rgba(22, 163, 74, 0.18);
        }

        .card-interactive:hover::before {
          transform: scaleX(1);
        }

        /* STYLES FOR PHOTO COLLAGE */
        .collage-container {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-top: 32px;
        }

        .collage-item {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          height: 180px;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
          border: 1px solid #bbf7d0;
          transition: all 0.4s ease;
        }

        .collage-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .collage-item:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 30px rgba(22, 163, 74, 0.2);
        }

        .collage-item:hover img {
          transform: scale(1.08);
        }

        /* EQUAL HEIGHT TESTIMONIALS & INSTAGRAM SECTION */
        .equal-grid-wrapper {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 28px;
          align-items: stretch;
        }

        .equal-grid-col {
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        /* FAQ ACCORDION STYLES */
        .faq-item {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          margin-bottom: 14px;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .faq-item:hover {
          border-color: #16a34a;
        }

        .faq-question {
          padding: 18px 24px;
          font-size: 15px;
          font-weight: 700;
          color: #0f172a;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          user-select: none;
        }

        .faq-answer {
          padding: 0 24px 20px 24px;
          font-size: 14px;
          color: #475569;
          line-height: 1.6;
        }

        /* CHATBOT FLOATING WIDGET LIGHT */
        .chatbot-trigger {
          position: fixed;
          bottom: 28px;
          right: 28px;
          width: 58px;
          height: 58px;
          border-radius: 50%;
          background: linear-gradient(135deg, #15803d, #166534);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 25px rgba(22, 163, 74, 0.4);
          cursor: pointer;
          z-index: 2100;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          border: 2px solid #ffffff;
        }

        .chatbot-trigger:hover {
          transform: scale(1.08) rotate(5deg);
        }

        .chatbot-box {
          position: fixed;
          bottom: 96px;
          right: 28px;
          width: 350px;
          max-width: calc(100vw - 40px);
          height: 460px;
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
          border: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          z-index: 2100;
          animation: fadeIn 0.3s ease;
        }

        .chatbot-header {
          background: linear-gradient(135deg, #15803d, #166534);
          color: #ffffff;
          padding: 16px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .chatbot-messages {
          flex: 1;
          padding: 16px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 12px;
          background: #f8fafc;
        }

        .chat-msg {
          max-width: 85%;
          padding: 10px 14px;
          border-radius: 14px;
          font-size: 13px;
          line-height: 1.5;
        }

        .chat-msg.bot {
          background: #ffffff;
          color: #1e293b;
          border: 1px solid #e2e8f0;
          align-self: flex-start;
          border-bottom-left-radius: 4px;
        }

        .chat-msg.user {
          background: #15803d;
          color: #ffffff;
          align-self: flex-end;
          border-bottom-right-radius: 4px;
        }

        .chatbot-footer {
          padding: 12px;
          background: #ffffff;
          border-top: 1px solid #e2e8f0;
          display: flex;
          gap: 8px;
        }

        @media (max-width: 768px) {
          .collage-container {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }
          .collage-item {
            height: 140px;
          }
          .mobile-bottom-bar {
            display: flex;
            gap: 10px;
            align-items: center;
          }
          .hero-title-responsive {
            font-size: 32px !important;
          }
          .hero-grid-split {
            flex-direction: column !important;
            text-align: left !important;
            gap: 24px !important;
          }
          .hero-action-right {
            justify-content: flex-start !important;
            width: 100% !important;
          }
          .chatbot-trigger {
            bottom: 80px;
            right: 16px;
          }
          .chatbot-box {
            bottom: 148px;
            right: 16px;
          }
        }

        .input-enhanced {
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .input-enhanced:focus {
          border-color: #16a34a !important;
          box-shadow: 0 0 0 4px rgba(22, 163, 74, 0.18) !important;
          background-color: #ffffff !important;
          transform: translateY(-1px);
        }

        .btn-interactive {
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }

        .btn-interactive:active {
          transform: scale(0.96) !important;
        }

        .btn-primary-hover:hover {
          background-color: #166534 !important;
          box-shadow: 0 10px 25px -5px rgba(22, 101, 52, 0.5) !important;
          transform: translateY(-3px);
        }

        .btn-secondary-hover:hover {
          background-color: #f0fdf4 !important;
          border-color: #16a34a !important;
          color: #15803d !important;
          transform: translateY(-3px);
        }

        .dropdown-menu {
          position: absolute;
          top: 55px;
          left: 0px;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(16px);
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 12px;
          min-width: 240px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.12);
          display: flex;
          flex-direction: column;
          gap: 4px;
          z-index: 1100;
          opacity: 0;
          transform: translateY(-12px) scale(0.95);
          pointer-events: none;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .dropdown-menu.open {
          opacity: 1;
          transform: translateY(0) scale(1);
          pointer-events: auto;
        }

        .dropdown-item {
          text-decoration: none;
          color: #334155;
          font-size: 13px;
          font-weight: 600;
          padding: 10px 14px;
          border-radius: 10px;
          transition: all 0.25s ease;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .dropdown-item:hover {
          background-color: #f0fdf4;
          color: #15803d;
          padding-left: 20px;
        }

        .lang-switch {
          display: inline-flex;
          align-items: center;
          background: #f1f5f9;
          border-radius: 20px;
          padding: 3px;
          border: 1px solid #e2e8f0;
        }

        .lang-btn {
          border: none;
          background: transparent;
          padding: 5px 14px;
          border-radius: 16px;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          color: #64748b;
          transition: all 0.25s ease;
        }

        .lang-btn.active {
          background: #15803d;
          color: #ffffff;
          box-shadow: 0 2px 8px rgba(21, 128, 61, 0.3);
        }

        .mobile-bottom-bar {
          display: none;
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(12px);
          border-top: 1px solid #e2e8f0;
          padding: 12px 16px;
          z-index: 2000;
          box-shadow: 0 -4px 20px rgba(0,0,0,0.05);
        }
      `}</style>

      {/* NAVBAR FIXED STICKY */}
      <nav style={styles.navbar}>
        <div style={styles.navInner}>
          <div style={styles.navBrandWrapper}>
            <button onClick={() => setIsNavOpen(!isNavOpen)} style={styles.dropdownToggleBtn} className="btn-interactive">
              <span style={{ fontSize: '13px', fontWeight: '700' }}>Menu</span>
            </button>

            <div className={`dropdown-menu ${isNavOpen ? 'open' : ''}`}>
              <div style={styles.dropdownHeader}>
                {t.nav.menuTitle}
              </div>
              <a href="#beranda" className="dropdown-item" onClick={() => setIsNavOpen(false)}>{t.nav.home}</a>
              <a href="#alur" className="dropdown-item" onClick={() => setIsNavOpen(false)}>{t.nav.workflow}</a>
              <a href="#kalkulator" className="dropdown-item" onClick={() => setIsNavOpen(false)}>{t.nav.calculator}</a>
              <a href="#tracking" className="dropdown-item" onClick={() => setIsNavOpen(false)}>{t.nav.tracking}</a>
              <a href="#dashboard" className="dropdown-item" onClick={() => setIsNavOpen(false)}>{t.nav.dashboard}</a>
              <a href="#dampak" className="dropdown-item" onClick={() => setIsNavOpen(false)}>{t.eco.badge}</a>
              <a href="#testimoni" className="dropdown-item" onClick={() => setIsNavOpen(false)}>{t.nav.testimonials}</a>
              <a href="#faq" className="dropdown-item" onClick={() => setIsNavOpen(false)}>{t.nav.faq}</a>
              <a href="#booking" className="dropdown-item" onClick={() => setIsNavOpen(false)}>{t.nav.booking}</a>
            </div>

            <span style={styles.brandTitle}>ExploreAlamMayang</span>
          </div>

          <div style={styles.navRightWrapper}>
            <div className="lang-switch">
              <button className={`lang-btn ${lang === 'id' ? 'active' : ''}`} onClick={() => setLang('id')}>ID</button>
              <button className={`lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>EN</button>
            </div>

            <button onClick={handleConsultation} style={styles.navConsultBtn} className="btn-interactive btn-primary-hover">
              <span>{t.hero.btnConsult}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header id="beranda" style={styles.hero}>
        <div style={styles.heroOverlayContent} className="animate-on-scroll floating-element">
          <div className="hero-grid-split" style={styles.heroGridSplit}>
            <div style={styles.heroTextLeft}>
              <div className="pulse-badge" style={styles.heroBadgeWrapper}>
                <span style={styles.heroBadgeText}>{t.hero.badge}</span>
              </div>
              <h1 className="hero-title-responsive" style={styles.heroTitle}>{t.hero.title}</h1>
              <p style={styles.heroDesc}>{t.hero.desc}</p>
            </div>

            <div className="hero-action-right" style={styles.heroActionGroupRight}>
              <button onClick={handleConsultation} style={styles.btnPrimary} className="btn-interactive btn-primary-hover">
                {t.hero.btnConsult}
              </button>
              <a href="#kalkulator" style={styles.btnSecondary} className="btn-interactive btn-secondary-hover">
                {t.hero.btnServices}
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* MARQUEE RUNNING TEXT */}
      <div className="marquee-wrapper">
        <div className="marquee-content">
          {t.marquee.map((item, i) => (
            <span key={i} className="marquee-item">{item}</span>
          ))}
        </div>
      </div>

      {/* ALUR KUNJUNGAN */}
      <section id="alur" style={styles.sectionLight}>
        <div style={styles.containerCenter}>
          <div className="animate-on-scroll">
            <span style={styles.sectionBadge}>{t.workflowSection.badge}</span>
            <h2 style={styles.sectionHeading}>{t.workflowSection.title}</h2>
            <p style={styles.sectionSubheading}>{t.workflowSection.desc}</p>
          </div>

          <div style={styles.grid4Col}>
            <div className="card-interactive animate-on-scroll delay-100" style={styles.cardAlignLeft}>
              <span style={styles.stepNumBadge}>{t.workflowSection.step1.num}</span>
              <h3 style={styles.stepCardTitle}>{t.workflowSection.step1.title}</h3>
              <p style={styles.stepCardDesc}>{t.workflowSection.step1.desc}</p>
            </div>
            <div className="card-interactive animate-on-scroll delay-200" style={styles.cardAlignLeft}>
              <span style={styles.stepNumBadge}>{t.workflowSection.step2.num}</span>
              <h3 style={styles.stepCardTitle}>{t.workflowSection.step2.title}</h3>
              <p style={styles.stepCardDesc}>{t.workflowSection.step2.desc}</p>
            </div>
            <div className="card-interactive animate-on-scroll delay-300" style={styles.cardAlignLeft}>
              <span style={styles.stepNumBadge}>{t.workflowSection.step3.num}</span>
              <h3 style={styles.stepCardTitle}>{t.workflowSection.step3.title}</h3>
              <p style={styles.stepCardDesc}>{t.workflowSection.step3.desc}</p>
            </div>
            <div className="card-interactive animate-on-scroll delay-100" style={styles.cardAlignLeft}>
              <span style={styles.stepNumBadge}>{t.workflowSection.step4.num}</span>
              <h3 style={styles.stepCardTitle}>{t.workflowSection.step4.title}</h3>
              <p style={styles.stepCardDesc}>{t.workflowSection.step4.desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* COMBINED SECTION: WAHANA & KALKULATOR TIKET */}
      <section id="kalkulator" style={styles.sectionWhite}>
        <div style={styles.containerWide}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }} className="animate-on-scroll">
            <span style={styles.sectionBadge}>{t.calculator.headingBadge}</span>
            <h2 style={styles.sectionHeading}>{t.calculator.headingTitle}</h2>
            <p style={styles.sectionSubheading}>{t.calculator.headingSub}</p>
          </div>

          <div style={styles.grid2ColSideBySide}>
            <div style={styles.calcBox} className="animate-on-scroll delay-100">
              <span style={styles.sectionBadge}>{t.calculator.badge}</span>
              <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#0f172a', margin: '8px 0 20px 0' }}>{t.calculator.title}</h3>
              
              <div style={styles.grid2Col}>
                <div>
                  <label style={styles.labelForm}>{t.calculator.typeLabel}</label>
                  <select 
                    className="custom-dropdown"
                    style={styles.selectForm}
                    value={calcType}
                    onChange={(e) => setCalcType(e.target.value)}
                  >
                    <option value="regular">{t.calculator.options.regular}</option>
                    <option value="outbond">{t.calculator.options.outbond}</option>
                    <option value="fishing">{t.calculator.options.fishing}</option>
                    <option value="group">{t.calculator.options.group}</option>
                  </select>
                </div>

                <div className="fade-in">
                  <label style={styles.labelForm}>
                    {t.calculator.weightLabel}: <strong style={{ color: '#16a34a', fontSize: '15px' }}>{calcWeight} {t.calculator.peopleUnit}</strong>
                  </label>
                  <input 
                    type="range" 
                    min="1" 
                    max="50" 
                    value={calcWeight}
                    onChange={(e) => setCalcWeight(parseInt(e.target.value))}
                    style={styles.rangeInput}
                  />
                </div>
              </div>

              <div style={{ ...styles.grid2Col, marginTop: '20px' }}>
                <div>
                  <label style={styles.labelForm}>{t.calculator.speedLabel}</label>
                  <select 
                    className="custom-dropdown"
                    style={styles.selectForm}
                    value={calcSpeed}
                    onChange={(e) => setCalcSpeed(e.target.value)}
                  >
                    <option value="weekday">{t.calculator.options.weekday}</option>
                    <option value="weekend">{t.calculator.options.weekend}</option>
                  </select>
                </div>

                <div>
                  <label style={styles.labelForm}>{t.calculator.deliveryLabel}</label>
                  <select 
                    className="custom-dropdown"
                    style={styles.selectForm}
                    value={calcDelivery ? 'yes' : 'no'}
                    onChange={(e) => setCalcDelivery(e.target.value === 'yes')}
                  >
                    <option value="yes">{t.calculator.deliveryYes}</option>
                    <option value="no">{t.calculator.deliveryNo}</option>
                  </select>
                </div>
              </div>

              <div style={styles.calcResultBox}>
                <div>
                  <div style={styles.calcResultTitle}>{t.calculator.resultTitle}</div>
                  <div style={styles.calcResultAmount}>
                    Rp {estimatedTotal.toLocaleString('id-ID')}
                  </div>
                  <div style={styles.calcResultDesc}>
                    {t.calculator.options[calcType]} • {calcWeight} {t.calculator.peopleUnit} • {t.calculator.options[calcSpeed]} <br/> 
                    {calcDelivery ? `${t.calculator.deliveryLabel}: ${t.calculator.deliveryYes}` : `${t.calculator.deliveryLabel}: ${t.calculator.deliveryNo}`}
                  </div>
                </div>
                <a href="#booking" style={{ ...styles.btnPrimary, padding: '14px 28px' }} className="btn-interactive btn-primary-hover">
                  {t.calculator.btnOrderNow}
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} className="animate-on-scroll delay-200">
              <div className="card-interactive" style={styles.cardAlignLeft}>
                <h3 style={styles.stepCardTitle}>{t.promo.loyaltyTitle}</h3>
                <p style={styles.stepCardDesc}>{t.promo.loyaltyDesc}</p>
              </div>
              <div className="card-interactive" style={styles.cardAlignLeft}>
                <h3 style={styles.stepCardTitle}>{t.promo.membershipTitle}</h3>
                <p style={styles.stepCardDesc}>{t.promo.membershipDesc}</p>
              </div>
              <div className="card-interactive" style={styles.cardAlignLeft}>
                <h3 style={styles.stepCardTitle}>{t.promo.promoTitle}</h3>
                <p style={styles.stepCardDesc}>{t.promo.promoDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRACKING / CEK STATUS TIKET */}
      <section id="tracking" style={styles.sectionLight}>
        <div style={styles.containerMediumCenter}>
          <div className="animate-on-scroll">
            <span style={styles.sectionBadge}>{t.tracking.badge}</span>
            <h2 style={styles.sectionHeading}>{t.tracking.title}</h2>
            <p style={styles.sectionSubheading}>{t.tracking.desc}</p>
          </div>

          <form onSubmit={handleCheckTracking} style={styles.trackingFormBox} className="animate-on-scroll delay-100">
            <div style={styles.flexGap12Wrap}>
              <input 
                type="text" 
                required
                placeholder={t.tracking.placeholder}
                className="input-enhanced"
                style={{ ...styles.inputForm, flex: 1 }}
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
              />
              <button type="submit" style={styles.btnPrimary} className="btn-interactive btn-primary-hover" disabled={isTrackingLoading}>
                {isTrackingLoading ? t.tracking.checkingText : t.tracking.btnCheck}
              </button>
            </div>
          </form>

          {trackingResult && (
            <div style={styles.trackingResultContainer} className="fade-in">
              <div style={styles.trackingResultHeader}>
                <div>
                  <div style={styles.trackingOrderCode}>Kode Booking: {trackingResult.code}</div>
                  <div style={styles.trackingServiceTitle}>{trackingResult.service}</div>
                </div>
                <div style={styles.trackingTimeBadge}>
                  {trackingResult.date}
                </div>
              </div>

              <div style={{ textAlign: 'left' }}>
                <div style={styles.trackingProgressLabel}>{t.tracking.statusLabel}</div>
                <div style={styles.flexColGap16}>
                  {t.tracking.stepsList.map((stepText, index) => {
                    const isPassed = index <= trackingResult.stepIndex;
                    const isCurrent = index === trackingResult.stepIndex;
                    return (
                      <div 
                        key={index} 
                        style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '14px', 
                          opacity: isPassed ? 1 : 0.4, 
                          transition: 'all 0.3s ease' 
                        }}
                      >
                        <div style={{ 
                          width: '32px', 
                          height: '32px', 
                          borderRadius: '50%', 
                          backgroundColor: isCurrent ? '#16a34a' : (isPassed ? '#15803d' : '#cbd5e1'), 
                          color: '#fff', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          fontSize: '13px', 
                          fontWeight: '800',
                          boxShadow: isCurrent ? '0 0 15px rgba(22, 163, 74, 0.5)' : 'none',
                          transform: isCurrent ? 'scale(1.1)' : 'scale(1)',
                          transition: 'all 0.3s ease'
                        }}>
                          {isPassed ? '✓' : index + 1}
                        </div>
                        <span style={{ fontSize: '14px', fontWeight: isCurrent ? '700' : '500', color: isCurrent ? '#15803d' : '#334155' }}>
                          {stepText} 
                          {isCurrent && (
                            <span style={styles.currentStepBadge}>
                              {t.tracking.currentBadge}
                            </span>
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* DASHBOARD MEMBER PENGUNJUNG */}
      <section id="dashboard" style={styles.sectionWhite}>
        <div style={styles.containerWide}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }} className="animate-on-scroll">
            <span style={styles.sectionBadge}>{t.dashboard.badge}</span>
            <h2 style={styles.sectionHeading}>{t.dashboard.title}</h2>
            <p style={styles.sectionSubheading}>{t.dashboard.desc}</p>
          </div>

          {!isLoggedIn ? (
            <div style={{ maxWidth: '500px', margin: '0 auto' }} className="animate-on-scroll delay-100">
              <form onSubmit={handleDashboardLogin} style={styles.trackingFormBox}>
                <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0f172a', margin: '0 0 6px 0' }}>{t.dashboard.loginTitle}</h3>
                  <p style={{ fontSize: '13px', color: '#64748b', margin: 0 }}>{t.dashboard.loginSub}</p>
                </div>
                <div style={styles.flexGap12Wrap}>
                  <input 
                    type="tel" 
                    required
                    placeholder="Nomor HP / WhatsApp..."
                    className="input-enhanced"
                    style={{ ...styles.inputForm, flex: 1 }}
                    value={loginPhoneInput}
                    onChange={(e) => setLoginPhoneInput(e.target.value)}
                  />
                  <button type="submit" style={styles.btnPrimary} className="btn-interactive btn-primary-hover">
                    {t.dashboard.loginBtn}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="fade-in">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', background: '#f0fdf4', padding: '12px 20px', borderRadius: '14px', border: '1px solid #bbf7d0' }}>
                <span style={{ fontSize: '13px', fontWeight: '700', color: '#166534' }}>{t.dashboard.connectedHp} {customerPhone}</span>
                <button onClick={() => setIsLoggedIn(false)} style={{ background: 'transparent', border: 'none', color: '#15803d', fontSize: '12px', fontWeight: '700', cursor: 'pointer', textDecoration: 'underline' }}>
                  {t.dashboard.changeHp}
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                <div className="card-interactive" style={{ padding: '20px 22px', textAlign: 'left' }}>
                  <div style={styles.dashCardTitle}>{t.dashboard.visitCountTitle}</div>
                  <div style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a', margin: '4px 0' }}>{t.dashboard.visitCountVal}</div>
                  <p style={styles.dashCardSub}>{t.dashboard.visitCountSub}</p>
                </div>

                <div className="card-interactive" style={{ padding: '20px 22px', textAlign: 'left' }}>
                  <div style={styles.dashCardTitle}>{t.dashboard.pointsTitle}</div>
                  <div style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a', margin: '4px 0' }}>{t.dashboard.pointsVal}</div>
                  <p style={styles.dashCardSub}>{t.dashboard.pointsSub}</p>
                </div>

                <div className="card-interactive" style={{ padding: '20px 22px', textAlign: 'left' }}>
                  <div style={styles.dashCardTitle}>{t.dashboard.activeTicketTitle}</div>
                  <div style={{ fontSize: '15px', fontWeight: '800', color: '#16a34a', margin: '4px 0' }}>{t.dashboard.activeTicketVal}</div>
                  <p style={styles.dashCardSub}>{t.dashboard.activeTicketSub}</p>
                </div>
              </div>

              <div style={styles.grid2ColSideBySide}>
                <div className="card-interactive" style={{ padding: '24px', textAlign: 'left' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0f172a', marginBottom: '14px' }}>{t.dashboard.historyTitle}</h3>
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
                      <thead>
                        <tr style={{ borderBottom: '2px solid #e2e8f0', color: '#64748b' }}>
                          <th style={{ padding: '8px' }}>{t.dashboard.historyTableCode}</th>
                          <th style={{ padding: '8px' }}>{t.dashboard.historyTableService}</th>
                          <th style={{ padding: '8px' }}>{t.dashboard.historyTableTotal}</th>
                          <th style={{ padding: '8px' }}>{t.dashboard.historyTableStatus}</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                          <td style={{ padding: '10px 8px', fontWeight: '700', color: '#15803d' }}>AM-8821</td>
                          <td style={{ padding: '10px 8px' }}>{t.services.business.name}</td>
                          <td style={{ padding: '10px 8px' }}>Rp 135.000</td>
                          <td style={{ padding: '10px 8px' }}><span style={{ backgroundColor: '#dcfce7', color: '#15803d', padding: '3px 8px', borderRadius: '99px', fontSize: '11px', fontWeight: '700' }}>{t.dashboard.statusProcess}</span></td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                          <td style={{ padding: '10px 8px', fontWeight: '700', color: '#15803d' }}>AM-8102</td>
                          <td style={{ padding: '10px 8px' }}>{t.services.starter.name}</td>
                          <td style={{ padding: '10px 8px' }}>Rp 80.000</td>
                          <td style={{ padding: '10px 8px' }}><span style={{ backgroundColor: '#d1fae5', color: '#059669', padding: '3px 8px', borderRadius: '99px', fontSize: '11px', fontWeight: '700' }}>{t.dashboard.statusDone}</span></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="card-interactive" style={{ padding: '24px', textAlign: 'left' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0f172a', marginBottom: '14px' }}>{t.dashboard.availableVouchers}</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ ...styles.voucherCardItem, padding: '10px 12px' }}>
                      <div>
                        <div style={{ fontSize: '12px', fontWeight: '700', color: '#0f172a' }}>{t.dashboard.voucherItem1}</div>
                        <div style={{ fontSize: '11px', color: '#64748b' }}>{t.dashboard.voucherItem1Sub}</div>
                      </div>
                    </div>
                    <div style={{ ...styles.voucherCardItem, padding: '10px 12px' }}>
                      <div>
                        <div style={{ fontSize: '12px', fontWeight: '700', color: '#0f172a' }}>{t.dashboard.voucherItem2}</div>
                        <div style={{ fontSize: '11px', color: '#64748b' }}>{t.dashboard.voucherItem2Sub}</div>
                      </div>
                    </div>
                    <div style={{ ...styles.voucherCardItem, padding: '10px 12px' }}>
                      <div>
                        <div style={{ fontSize: '12px', fontWeight: '700', color: '#0f172a' }}>{t.dashboard.voucherItem3}</div>
                        <div style={{ fontSize: '11px', color: '#64748b' }}>{t.dashboard.voucherItem3Sub}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* KONSERVASI LINGKUNGAN / DAMPAK + KOLASE FOTO */}
      <section id="dampak" style={styles.sectionLight}>
        <div style={styles.containerMediumCenter}>
          <div className="animate-on-scroll">
            <span style={styles.sectionBadge}>{t.eco.badge}</span>
            <h2 style={styles.sectionHeading}>{t.eco.title}</h2>
            <p style={styles.sectionSubheading}>{t.eco.desc}</p>
          </div>

          <div style={styles.grid2Col}>
            <div className="card-interactive animate-on-scroll delay-100" style={styles.cardAlignLeft}>
              <h3 style={styles.stepCardTitle}>{t.eco.machineTitle}</h3>
              <p style={styles.stepCardDesc}>{t.eco.machineDesc}</p>
            </div>
            <div className="card-interactive animate-on-scroll delay-200" style={styles.cardAlignLeft}>
              <h3 style={styles.stepCardTitle}>{t.eco.detergentTitle}</h3>
              <p style={styles.stepCardDesc}>{t.eco.detergentDesc}</p>
            </div>
          </div>

          {/* GRID KOLASE FOTO ALAM MAYANG */}
          <div className="collage-container animate-on-scroll delay-300">
            <div className="collage-item">
              <img src={collageImg1} alt="Alam Mayang Scene 1" />
            </div>
            <div className="collage-item">
              <img src={collageImg2} alt="Alam Mayang Scene 2" />
            </div>
            <div className="collage-item">
              <img src={collageImg3} alt="Alam Mayang Scene 3" />
            </div>
            <div className="collage-item">
              <img src={collageImg4} alt="Alam Mayang Scene 4" />
            </div>
          </div>

        </div>
      </section>

      {/* TESTIMONI & EMBED INSTAGRAM (SEJAJAR SEPENUHNYA - EQUAL HEIGHT) */}
      <section id="testimoni" style={styles.sectionWhite}>
        <div style={styles.containerWide}>
          <div className="equal-grid-wrapper">
            
            {/* SISI KIRI: TESTIMONI */}
            <div className="equal-grid-col animate-on-scroll">
              <span style={styles.sectionBadge}>{t.testimonials.badge}</span>
              <h2 style={{ ...styles.sectionHeading, textAlign: 'left' }}>{t.testimonials.title}</h2>
              <p style={{ ...styles.sectionSubheading, textAlign: 'left', margin: '0 0 24px 0' }}>{t.testimonials.desc}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1, justifyContent: 'space-between' }}>
                {[t.testimonials.item1, t.testimonials.item2, t.testimonials.item3].map((item, idx) => (
                  <div key={idx} className="card-interactive" style={{ ...styles.testiCard, padding: '20px 24px', flex: 1 }}>
                    <p style={{ ...styles.testiText, margin: '0 0 12px 0' }}>"{item.text}"</p>
                    <div style={styles.testiFooter}>
                      <div>
                        <div style={styles.testiName}>{item.name}</div>
                        <div style={styles.testiRole}>{item.role}</div>
                      </div>
                      <span style={styles.testiCategoryTag}>{item.category}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SISI KANAN: EMBED INSTAGRAM TERBARU */}
            <div className="equal-grid-col animate-on-scroll delay-200">
              <div style={{ ...styles.formBox, padding: '24px 20px', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <span style={styles.sectionBadge}>{t.socialMedia.badge}</span>
                  <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a', margin: '6px 0 4px 0' }}>{t.socialMedia.title}</h3>
                  <p style={{ fontSize: '12px', color: '#64748b', lineHeight: '1.4', marginBottom: '14px' }}>{t.socialMedia.desc}</p>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', borderRadius: '12px', background: '#fff', border: '1px solid #e2e8f0', margin: '10px 0', flex: 1 }}>
                  <blockquote 
                    className="instagram-media" 
                    data-instgrm-permalink="https://www.instagram.com/p/DS6baW7Ad2U/" 
                    data-instgrm-version="14"
                    style={{ background: '#FFF', border: '0', borderRadius: '10px', margin: '0', maxWidth: '300px', width: '100%' }}
                  >
                    <a href="https://www.instagram.com/p/DS6baW7Ad2U/" target="_blank" rel="noopener noreferrer">{t.socialMedia.viewPost}</a>
                  </blockquote>
                  <script async src="//www.instagram.com/embed.js"></script>
                </div>

                <a 
                  href="https://instagram.com/tamanrekreasialammayang" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ ...styles.btnSecondary, width: '100%', textAlign: 'center', display: 'block', padding: '12px', textDecoration: 'none', fontSize: '12px', marginTop: '10px' }}
                  className="btn-interactive btn-secondary-hover"
                >
                  {t.socialMedia.followBtn}
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION FAQ */}
      <section id="faq" style={styles.sectionLight}>
        <div style={styles.containerMediumCenter}>
          <div className="animate-on-scroll">
            <span style={styles.sectionBadge}>{t.faq.badge}</span>
            <h2 style={styles.sectionHeading}>{t.faq.title}</h2>
            <p style={styles.sectionSubheading}>{t.faq.desc}</p>
          </div>

          <div style={{ textAlign: 'left', marginTop: '24px' }} className="animate-on-scroll delay-100">
            {t.faq.items.map((item, index) => {
              const isOpen = activeFaq === index;
              return (
                <div key={index} className="faq-item">
                  <div className="faq-question" onClick={() => setActiveFaq(isOpen ? null : index)}>
                    <span>{item.q}</span>
                    <span style={{ fontSize: '18px', color: '#16a34a', transition: 'transform 0.3s ease', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>▼</span>
                  </div>
                  {isOpen && (
                    <div className="faq-answer fade-in">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOOKING / RESERVASI TIKET */}
      <section id="booking" style={styles.sectionWhite}>
        <div style={styles.containerForm}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }} className="animate-on-scroll">
            <span style={styles.sectionBadge}>{t.booking.badge}</span>
            <h2 style={styles.sectionHeading}>{t.booking.title}</h2>
            <p style={styles.sectionSubheading}>{t.booking.desc}</p>
          </div>

          <form onSubmit={handleBookingSubmit} style={styles.formBox} className="animate-on-scroll delay-100">
            <div style={styles.grid2ColGap20}>
              <div>
                <label style={styles.labelForm}>{t.booking.fieldName}</label>
                <input 
                  type="text" 
                  required 
                  placeholder="Budi Santoso"
                  className="input-enhanced"
                  style={styles.inputForm}
                  value={bookingForm.name}
                  onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                />
              </div>

              <div>
                <label style={styles.labelForm}>{t.booking.fieldWa}</label>
                <input 
                  type="tel" 
                  required 
                  placeholder="081234567890"
                  className="input-enhanced"
                  style={styles.inputForm}
                  value={bookingForm.wa}
                  onChange={(e) => setBookingForm({ ...bookingForm, wa: e.target.value })}
                />
              </div>
            </div>

            <div style={{ ...styles.grid2ColGap20, marginTop: '20px' }}>
              <div>
                <label style={styles.labelForm}>{t.booking.fieldCategory}</label>
                <select 
                  className="custom-dropdown"
                  style={styles.selectForm}
                  value={bookingForm.category}
                  onChange={(e) => setBookingForm({ ...bookingForm, category: e.target.value })}
                >
                  {t.booking.optionsCategory.map((opt, i) => (
                    <option key={i} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={styles.labelForm}>{t.booking.fieldPackage}</label>
                <select 
                  className="custom-dropdown"
                  style={styles.selectForm}
                  value={bookingForm.packageChoice}
                  onChange={(e) => setBookingForm({ ...bookingForm, packageChoice: e.target.value })}
                >
                  {t.booking.optionsPackage.map((opt, i) => (
                    <option key={i} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ marginTop: '20px' }}>
              <label style={styles.labelForm}>{t.perfume.selectLabel}</label>
              <select 
                className="custom-dropdown"
                style={styles.selectForm}
                value={selectedPerfume}
                onChange={(e) => setSelectedPerfume(e.target.value)}
              >
                {t.perfume.options.map((zoneName, i) => (
                  <option key={i} value={zoneName}>{zoneName}</option>
                ))}
              </select>
            </div>

            <div style={{ marginTop: '20px' }}>
              <label style={styles.labelForm}>{t.booking.fieldDate}</label>
              <input 
                type="date" 
                required 
                className="input-enhanced"
                style={styles.inputForm}
                value={bookingForm.date}
                onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
              />
            </div>

            <div style={{ marginTop: '20px' }}>
              <label style={styles.labelForm}>{t.booking.fieldNotes}</label>
              <textarea 
                rows="4" 
                placeholder="..." 
                className="input-enhanced"
                style={styles.textareaForm}
                value={bookingForm.notes}
                onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
              ></textarea>
            </div>

            <button 
              type="submit" 
              style={{ ...styles.btnPrimary, width: '100%', marginTop: '28px', fontSize: '15px', padding: '16px' }} 
              className="btn-interactive btn-primary-hover"
            >
              {t.booking.btnSubmit}
            </button>
          </form>
        </div>
      </section>

      {/* CHATBOT FLOATING WIDGET */}
      <div className="chatbot-trigger" onClick={() => setIsChatOpen(!isChatOpen)}>
        <span style={{ fontSize: '24px' }}>{isChatOpen ? '✕' : '💬'}</span>
      </div>

      {isChatOpen && (
        <div className="chatbot-box">
          <div className="chatbot-header">
            <div>
              <div style={{ fontWeight: '800', fontSize: '14px' }}>{t.chatbot.header}</div>
              <div style={{ fontSize: '11px', opacity: 0.9 }}>{t.chatbot.subHeader}</div>
            </div>
            <button onClick={() => setIsChatOpen(false)} style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: '16px', cursor: 'pointer' }}>✕</button>
          </div>

          <div className="chatbot-messages">
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`chat-msg ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
          </div>

          <form onSubmit={handleSendChatMessage} className="chatbot-footer">
            <input 
              type="text" 
              placeholder={t.chatbot.placeholder}
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              style={{ flex: 1, padding: '8px 12px', border: '1px solid #cbd5e1', borderRadius: '10px', fontSize: '12px', outline: 'none' }}
            />
            <button type="submit" style={{ backgroundColor: '#15803d', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: '10px', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}>
              {t.chatbot.sendBtn}
            </button>
          </form>
        </div>
      )}

      {/* MOBILE STICKY BOTTOM BAR */}
      <div className="mobile-bottom-bar">
        <a 
          href="#booking" 
          style={{ ...styles.btnPrimary, flex: 1, textAlign: 'center', fontSize: '13px', padding: '14px', textDecoration: 'none' }} 
          className="btn-interactive btn-primary-hover"
        >
          {t.mobileBar.book}
        </a>
        <button 
          onClick={handleConsultation} 
          style={{ ...styles.btnSecondary, flex: 1, textAlign: 'center', fontSize: '13px', padding: '14px' }} 
          className="btn-interactive btn-secondary-hover"
        >
          {t.mobileBar.wa}
        </button>
      </div>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <div>
            <h4 style={styles.footerBrandTitle}>ExploreAlamMayang</h4>
            <p style={{ margin: 0, fontSize: '14px', color: '#64748b' }}>{t.footer.desc}</p>
          </div>
          <div style={styles.footerRight}>
            <p style={{ margin: '0 0 6px 0', fontWeight: '600' }}>{t.footer.address}</p>
            <p style={{ margin: 0 }}>{t.footer.rights}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// STYLES OBJECT LIGHT THEME
const styles = {
  appContainer: { 
    backgroundColor: '#f0fdf4', 
    minHeight: '100vh', 
    color: '#1e293b' 
  },
  containerCenter: { 
    maxWidth: '1100px', 
    margin: '0 auto', 
    textAlign: 'center' 
  },
  containerWide: { 
    maxWidth: '1140px', 
    margin: '0 auto' 
  },
  containerMediumCenter: { 
    maxWidth: '900px', 
    margin: '0 auto', 
    textAlign: 'center' 
  },
  containerForm: { 
    maxWidth: '750px', 
    margin: '0 auto' 
  },
  grid2Col: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
    gap: '20px' 
  },
  grid2ColSideBySide: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
    gap: '28px',
    alignItems: 'start'
  },
  grid2ColGap20: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
    gap: '20px' 
  },
  grid4Col: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
    gap: '24px' 
  },
  flexGap12Wrap: { 
    display: 'flex', 
    gap: '12px', 
    flexWrap: 'wrap' 
  },
  flexColGap16: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '16px' 
  },

  /* NAVBAR TERAPKAN POSITION FIXED (MELAYANG DAN TETAP SAAT DI-SCROLL DOWN) */
  navbar: { 
    backgroundColor: 'rgba(255, 255, 255, 0.92)', 
    backdropFilter: 'blur(16px)', 
    borderBottom: '1px solid #e2e8f0', 
    position: 'fixed', 
    top: 0, 
    left: 0,
    width: '100%',
    zIndex: 1000, 
    padding: '16px 24px', 
    boxShadow: '0 4px 25px rgba(0,0,0,0.06)' 
  },

  navInner: { 
    maxWidth: '1200px', 
    margin: '0 auto', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'space-between' 
  },
  navBrandWrapper: { 
    position: 'relative', 
    display: 'flex', 
    alignItems: 'center', 
    gap: '14px' 
  },
  navRightWrapper: { 
    display: 'flex', 
    alignItems: 'center', 
    gap: '12px' 
  },
  dropdownToggleBtn: { 
    backgroundColor: '#ffffff', 
    color: '#15803d', 
    border: '1px solid #cbd5e1', 
    padding: '8px 16px', 
    borderRadius: '12px', 
    display: 'flex', 
    alignItems: 'center', 
    gap: '10px', 
    cursor: 'pointer', 
    outline: 'none', 
    boxShadow: '0 2px 6px rgba(0,0,0,0.02)' 
  },
  dropdownHeader: { 
    fontSize: '11px', 
    fontWeight: '800', 
    color: '#15803d', 
    textTransform: 'uppercase', 
    letterSpacing: '0.8px', 
    padding: '6px 14px' 
  },
  brandTitle: { 
    fontWeight: '800', 
    fontSize: '22px', 
    letterSpacing: '-0.5px', 
    color: '#15803d' 
  },
  navConsultBtn: { 
    backgroundColor: '#15803d', 
    color: '#ffffff', 
    padding: '10px 22px', 
    borderRadius: '99px', 
    fontWeight: '700', 
    fontSize: '13px', 
    border: 'none', 
    cursor: 'pointer', 
    boxShadow: '0 4px 12px rgba(21, 128, 61, 0.25)' 
  },

  /* HERO PADDING TOP DISESUAIKAN AGAR TIDAK TERTUTUP NAVBAR FIXED */
  hero: { 
    position: 'relative', 
    color: '#fff', 
    padding: '180px 24px 100px 24px', 
    backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0.6) 100%), url(${alamMayangImg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  },

  heroOverlayContent: { 
    maxWidth: '1140px', 
    margin: '0 auto', 
    position: 'relative', 
    zIndex: 2 
  },
  heroGridSplit: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '40px',
  },
  heroTextLeft: {
    flex: '1',
    textAlign: 'left',
  },
  heroBadgeWrapper: { 
    display: 'inline-flex', 
    alignItems: 'center', 
    backgroundColor: 'rgba(255, 255, 255, 0.25)', 
    border: '1px solid rgba(255, 255, 255, 0.4)', 
    padding: '6px 18px', 
    borderRadius: '99px', 
    marginBottom: '20px', 
    backdropFilter: 'blur(8px)' 
  },
  heroBadgeText: { 
    fontSize: '11px', 
    fontWeight: '800', 
    color: '#ffffff', 
    textTransform: 'uppercase', 
    letterSpacing: '1px' 
  },
  heroTitle: { 
    fontSize: '44px', 
    fontWeight: '800', 
    margin: '12px 0 16px 0', 
    lineHeight: '1.2', 
    color: '#ffffff', 
    letterSpacing: '-0.5px' 
  },
  heroDesc: { 
    fontSize: '16px', 
    color: '#f0fdf4', 
    margin: '0', 
    lineHeight: '1.6', 
    fontWeight: '500',
    maxWidth: '650px'
  },
  heroActionGroupRight: { 
    display: 'flex', 
    gap: '14px', 
    alignItems: 'center',
    justifyContent: 'flex-end',
    flexWrap: 'wrap',
    flexShrink: 0
  },
  btnPrimary: { 
    backgroundColor: '#15803d', 
    color: '#ffffff', 
    padding: '14px 32px', 
    borderRadius: '99px', 
    fontWeight: '700', 
    textDecoration: 'none', 
    fontSize: '14px', 
    border: 'none', 
    boxShadow: '0 10px 20px -5px rgba(21, 128, 61, 0.4)', 
    display: 'inline-block', 
    textAlign: 'center', 
    cursor: 'pointer' 
  },
  btnSecondary: { 
    backgroundColor: '#ffffff', 
    color: '#15803d', 
    padding: '14px 32px', 
    borderRadius: '99px', 
    fontWeight: '700', 
    textDecoration: 'none', 
    fontSize: '14px', 
    border: '1px solid #e2e8f0', 
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)', 
    display: 'inline-block', 
    textAlign: 'center', 
    cursor: 'pointer' 
  },
  sectionWhite: { 
    padding: '90px 24px', 
    backgroundColor: '#ffffff' 
  },
  sectionLight: { 
    padding: '90px 24px', 
    backgroundColor: '#f0fdf4' 
  },
  sectionBadge: { 
    display: 'inline-flex', 
    width: 'fit-content',
    fontSize: '11px', 
    fontWeight: '800', 
    color: '#15803d', 
    backgroundColor: '#dcfce7', 
    border: '1px solid #bbf7d0',
    padding: '6px 16px', 
    borderRadius: '99px', 
    textTransform: 'uppercase', 
    letterSpacing: '1px', 
    marginBottom: '16px' 
  },
  sectionHeading: { 
    fontSize: '34px', 
    color: '#0f172a', 
    margin: '0 0 16px 0', 
    fontWeight: '800', 
    letterSpacing: '-0.5px' 
  },
  sectionSubheading: { 
    fontSize: '15px', 
    color: '#64748b', 
    marginBottom: '48px', 
    fontWeight: '400', 
    maxWidth: '640px', 
    margin: '0 auto 48px auto', 
    lineHeight: '1.6' 
  },
  cardAlignLeft: { 
    textAlign: 'left' 
  },
  stepNumBadge: { 
    display: 'inline-block', 
    backgroundColor: '#dcfce7', 
    color: '#15803d', 
    fontSize: '12px', 
    fontWeight: '800', 
    padding: '6px 12px', 
    borderRadius: '8px', 
    marginBottom: '16px' 
  },
  stepCardTitle: { 
    fontSize: '18px', 
    fontWeight: '700', 
    color: '#0f172a', 
    margin: '0 0 10px 0' 
  },
  stepCardDesc: { 
    fontSize: '14px', 
    color: '#64748b', 
    margin: 0, 
    lineHeight: '1.6' 
  },
  dashCardTitle: {
    fontSize: '12px',
    fontWeight: '800',
    color: '#15803d',
    textTransform: 'uppercase',
    letterSpacing: '0.8px',
    marginBottom: '4px'
  },
  dashCardSub: {
    fontSize: '11px',
    color: '#64748b',
    margin: 0
  },
  voucherCardItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: '#f0fdf4',
    borderRadius: '12px',
    border: '1px solid #bbf7d0'
  },
  calcBox: { 
    backgroundColor: '#ffffff', 
    padding: '32px', 
    borderRadius: '24px', 
    border: '1px solid #e2e8f0', 
    boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.05)', 
    textAlign: 'left' 
  },
  rangeInput: { 
    width: '100%', 
    accentColor: '#16a34a', 
    marginTop: '12px', 
    cursor: 'pointer' 
  },
  calcResultBox: { 
    marginTop: '28px', 
    padding: '24px', 
    backgroundColor: '#f0fdf4', 
    border: '1px solid #bbf7d0', 
    borderRadius: '20px', 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    flexWrap: 'wrap', 
    gap: '16px' 
  },
  calcResultTitle: { 
    fontSize: '12px', 
    color: '#15803d', 
    fontWeight: '800', 
    textTransform: 'uppercase', 
    letterSpacing: '0.8px' 
  },
  calcResultAmount: { 
    fontSize: '32px', 
    fontWeight: '800', 
    color: '#16a34a', 
    margin: '4px 0', 
    transition: 'all 0.3s ease', 
    letterSpacing: '-0.5px' 
  },
  calcResultDesc: { 
    fontSize: '13px', 
    color: '#475569', 
    fontWeight: '500', 
    lineHeight: '1.5' 
  },
  trackingFormBox: { 
    backgroundColor: '#ffffff', 
    padding: '28px', 
    borderRadius: '20px', 
    border: '1px solid #e2e8f0', 
    boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.05)', 
    maxWidth: '650px', 
    margin: '0 auto 32px auto' 
  },
  trackingResultContainer: { 
    backgroundColor: '#ffffff', 
    padding: '32px', 
    borderRadius: '20px', 
    border: '1px solid #e2e8f0', 
    boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.05)', 
    maxWidth: '650px', 
    margin: '0 auto', 
    textAlign: 'left' 
  },
  trackingResultHeader: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    borderBottom: '1px solid #e2e8f0', 
    paddingBottom: '16px', 
    marginBottom: '24px', 
    flexWrap: 'wrap', 
    gap: '12px' 
  },
  trackingOrderCode: { 
    fontSize: '12px', 
    color: '#15803d', 
    textTransform: 'uppercase', 
    fontWeight: '800', 
    letterSpacing: '0.8px' 
  },
  trackingServiceTitle: { 
    fontSize: '18px', 
    fontWeight: '800', 
    color: '#0f172a', 
    marginTop: '4px' 
  },
  trackingTimeBadge: { 
    fontSize: '12px', 
    backgroundColor: '#dcfce7', 
    color: '#15803d', 
    padding: '8px 16px', 
    borderRadius: '99px', 
    fontWeight: '700' 
  },
  trackingProgressLabel: { 
    fontSize: '12px', 
    fontWeight: '800', 
    color: '#15803d', 
    marginBottom: '18px', 
    letterSpacing: '0.8px', 
    textTransform: 'uppercase' 
  },
  currentStepBadge: { 
    fontSize: '12px', 
    backgroundColor: '#dcfce7', 
    color: '#15803d', 
    padding: '2px 8px', 
    borderRadius: '6px', 
    marginLeft: '8px', 
    fontWeight: '700' 
  },
  testiCard: { 
    display: 'flex', 
    flexDirection: 'column', 
    justifyContent: 'space-between', 
    textAlign: 'left' 
  },
  testiText: { 
    fontSize: '14px', 
    color: '#475569', 
    lineHeight: '1.7', 
    fontStyle: 'italic', 
    margin: '0 0 24px 0' 
  },
  testiFooter: { 
    borderTop: '1px solid #f1f5f9', 
    paddingTop: '16px', 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center' 
  },
  testiName: { 
    fontSize: '14px', 
    fontWeight: '700', 
    color: '#0f172a' 
  },
  testiRole: { 
    fontSize: '12px', 
    color: '#64748b' 
  },
  testiCategoryTag: { 
    fontSize: '11px', 
    color: '#16a34a', 
    backgroundColor: '#f0fdf4', 
    border: '1px solid #bbf7d0', 
    padding: '4px 12px', 
    borderRadius: '99px', 
    fontWeight: '700' 
  },
  formBox: { 
    backgroundColor: '#ffffff', 
    padding: '42px', 
    borderRadius: '24px', 
    border: '1px solid #e2e8f0', 
    textAlign: 'left', 
    boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.05)' 
  },
  labelForm: { 
    display: 'block', 
    fontSize: '12px', 
    fontWeight: '800', 
    color: '#15803d', 
    marginBottom: '10px', 
    textTransform: 'uppercase', 
    letterSpacing: '0.8px' 
  },
  inputForm: { 
    width: '100%', 
    padding: '14px 18px', 
    borderRadius: '14px', 
    border: '1px solid #cbd5e1', 
    backgroundColor: '#f8fafc', 
    color: '#0f172a', 
    fontSize: '14px', 
    outline: 'none' 
  },
  selectForm: { 
    width: '100%', 
    padding: '14px 18px', 
    borderRadius: '14px', 
    color: '#0f172a', 
    fontSize: '14px', 
    outline: 'none', 
    cursor: 'pointer' 
  },
  textareaForm: { 
    width: '100%', 
    padding: '14px 18px', 
    borderRadius: '14px', 
    border: '1px solid #cbd5e1', 
    backgroundColor: '#f8fafc', 
    color: '#0f172a', 
    fontSize: '14px', 
    resize: 'vertical', 
    outline: 'none' 
  },
  footer: { 
    backgroundColor: '#ffffff', 
    padding: '50px 24px 90px 24px', 
    borderTop: '1px solid #e2e8f0' 
  },
  footerInner: { 
    maxWidth: '1200px', 
    margin: '0 auto', 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    flexWrap: 'wrap', 
    gap: '20px' 
  },
  footerBrandTitle: { 
    margin: '0 0 6px 0', 
    color: '#15803d', 
    fontSize: '22px', 
    fontWeight: '800' 
  },
  footerRight: { 
    fontSize: '13px', 
    color: '#64748b', 
    textAlign: 'right' 
  }
};